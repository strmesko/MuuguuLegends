"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const itemDefsSource = fs.readFileSync(path.join(root, "deepjs", "itemdefs.js"), "utf8");
const actionsSource = fs.readFileSync(path.join(root, "deepjs", "actions.js"), "utf8");
const engineSource = fs.readFileSync(path.join(root, "deepjs", "engine.js"), "utf8");
const itemsSource = fs.readFileSync(path.join(root, "deepjs", "items.js"), "utf8");

function sliceBetween(source, startMarker, endMarker) {
    const start = source.indexOf(startMarker);
    const end = source.indexOf(endMarker);
    assert.ok(start !== -1 && end > start, "found source slice: " + startMarker);
    return source.slice(start, end);
}

function createContext(extra) {
    const context = Object.assign({
        console: console,
        round2: function(value) { return +Number(value).toFixed(2); },
        Math: Math,
        Number: Number,
        Object: Object,
        Array: Array,
        Set: Set,
        Map: Map,
        Infinity: Infinity,
        NaN: NaN,
        getRarityMultiplier: function(rarity) {
            return ({ Common: 1, Rare: 2, Unique: 3 })[rarity] || 1;
        },
    }, extra || {});
    vm.createContext(context);
    return context;
}

const itemDefsContext = createContext();
vm.runInContext(
    sliceBetween(itemDefsSource, "function getItemPowerMultiplier", "function getEquippedStatMultiplier"),
    itemDefsContext
);
vm.runInContext(
    sliceBetween(actionsSource, "function getFocusCostMultiplier", "// Seconds actually skipped"),
    itemDefsContext
);

function makeItem(properties, options) {
    const settings = options || {};
    return {
        properties: properties,
        quality: settings.quality == null ? 1 : settings.quality,
        rarityId: settings.rarityId || "Common",
        powerVariance: settings.powerVariance == null ? 1 : settings.powerVariance,
    };
}

function property(key, percent, type) {
    return { type: type || "global", key: key, percent: percent == null ? 0.05 : percent, effect: "special" };
}

test("chant cost multiplier reduces costs monotonically with item power", () => {
    const multiplier = itemDefsContext.getChantCostMultiplier;
    assert.equal(multiplier(0), 1);
    assert.equal(multiplier(-5), 1);
    assert.ok(Math.abs(multiplier(1) - 1 / 1.03) < 1e-12);
    assert.ok(Math.abs(multiplier(10) - 1 / 1.3) < 1e-12);
    // A weak/common item must be a modest reduction, not an inverted near-free cost.
    assert.ok(multiplier(1) < 1 && multiplier(1) > 0.9);
    assert.ok(multiplier(10) < multiplier(1));
    assert.ok(multiplier(100) < multiplier(10));
    assert.ok(multiplier(100) > 0);
    assert.equal(multiplier(Infinity), 0);
});

test("equipped focusCost affixes reduce Focus cost and stack by item power", () => {
    const player = { equipment: {} };
    itemDefsContext.player = player;
    const focusMultiplier = itemDefsContext.getFocusCostMultiplier;

    assert.equal(focusMultiplier(), 1);

    player.equipment.ring1 = makeItem([property("focusCost", 0.05)]);
    const oneItem = focusMultiplier();
    assert.ok(Math.abs(oneItem - 1 / 1.03) < 1e-12);

    player.equipment.ring2 = makeItem([property("focusCost", 0.05)], { quality: 4, rarityId: "Rare" });
    const expectedPower = 1 + Math.sqrt(4 * 2);
    assert.ok(Math.abs(focusMultiplier() - 1 / (1 + expectedPower * 0.03)) < 1e-12);
    assert.ok(focusMultiplier() < oneItem);

    // Duplicate affixes on one item count its power once.
    player.equipment.ring1 = makeItem([
        property("focusCost", 0.05),
        property("focusCost", 0.10),
    ]);
    player.equipment.ring2 = null;
    assert.ok(Math.abs(focusMultiplier() - 1 / 1.03) < 1e-12);

    // Non-focus affixes and zero-value focusCost properties do not count.
    player.equipment.ring1 = makeItem([
        property("reduceHungerUse", 0.5),
        property("maxhp", 0.5),
        property("focusCost", 0),
    ]);
    assert.equal(focusMultiplier(), 1);
});

test("calculateStats applies and removes max HP/mana/stamina bonuses with clamping", () => {
    const calculateSource = sliceBetween(engineSource, "function calculateStats", "function updateSkillGUI");
    const player = {
        lvl: 1,
        hp: 1,
        mana: 1,
        stamina: 1,
        hunger: 50,
        equipment: {},
    };
    const context = createContext({
        player: player,
        getEffectiveLevel: function() { return 1; },
        getHungerMax: function() { return 100; },
    });
    vm.runInContext(
        sliceBetween(itemDefsSource, "function getEquippedGlobalPropertyBonus", "function getEquippedStatMultiplier"),
        context
    );
    context.getGlobalPropertyMultiplier = function(key) {
        return context.getEquippedGlobalPropertyMultiplier(key);
    };
    vm.runInContext(calculateSource, context);

    const base = Math.pow(5, 1.02);
    const expected = function(multiplier) {
        return +(base * multiplier).toFixed(2);
    };

    // No equipment: base values and existing current values preserved.
    player.hp = 0.5;
    player.mana = 0.5;
    player.stamina = 0.5;
    context.calculateStats();
    assert.equal(player.maxhp, expected(1));
    assert.equal(player.maxmana, expected(1));
    assert.equal(player.maxstamina, expected(1));
    assert.equal(player.hp, 0.5);

    // Equip stacked bonuses: max rises, current values stay preserved.
    player.equipment.ring1 = makeItem([
        property("maxhp", 0.5),
        property("maxmana", 0.25),
        property("maxsp", 0.5),
    ]);
    player.equipment.ring2 = makeItem([property("maxhp", 0.25)]);
    context.calculateStats();
    assert.equal(player.maxhp, expected(1.75));
    assert.equal(player.maxmana, expected(1.25));
    assert.equal(player.maxstamina, expected(1.5));
    assert.equal(player.hp, 0.5);
    assert.equal(player.mana, 0.5);
    assert.equal(player.stamina, 0.5);

    // While at boosted max, unequipping clamps current values to new maxima.
    player.hp = expected(1.75);
    player.mana = expected(1.25);
    player.stamina = expected(1.5);
    player.equipment = {};
    context.calculateStats();
    assert.equal(player.maxhp, expected(1));
    assert.equal(player.maxmana, expected(1));
    assert.equal(player.maxstamina, expected(1));
    assert.equal(player.hp, expected(1));
    assert.equal(player.mana, expected(1));
    assert.equal(player.stamina, expected(1));
});

test("equipment moves refresh derived stats immediately and inventory swaps do not", () => {
    const moveSource = sliceBetween(itemsSource, "function logItemEquipChange", "function setItemDropTarget");
    const calls = { calculateStats: 0, updateStatusBars: 0, updateCharacterPowerGUI: 0, refreshActionButtons: 0, combatRefresh: 0 };
    const item = makeItem([property("maxhp", 0.5)]);
    const context = createContext({
        player: {
            equipinventory: [item, null],
            equipment: { ring1: null },
        },
        getEffectiveInventorySlots: function() { return 10; },
        getInventoryItemName: function(item) { return item && item.name; },
        logMessage: function() {},
        calculateStats: function() { calls.calculateStats += 1; },
        updateStatusBars: function() { calls.updateStatusBars += 1; },
        updateCharacterPowerGUI: function() { calls.updateCharacterPowerGUI += 1; },
        refreshActionButtons: function() { calls.refreshActionButtons += 1; },
        activeCombat: { player: { kind: "player" } },
        refreshPlayerCombatantStats: function() { calls.combatRefresh += 1; },
    });
    vm.runInContext(moveSource, context);

    assert.equal(
        context.performItemMove(
            { type: "inventory", index: 0 },
            { type: "equipment", slotId: "ring1" }
        ),
        true
    );
    assert.equal(context.player.equipment.ring1, item);
    assert.equal(calls.calculateStats, 1);
    assert.equal(calls.updateStatusBars, 1);
    assert.equal(calls.updateCharacterPowerGUI, 1);
    assert.equal(calls.refreshActionButtons, 1);
    assert.equal(calls.combatRefresh, 1);

    // Inventory-only swaps do not require a stat/UI refresh.
    context.player.equipinventory[0] = makeItem([], {});
    context.performItemMove(
        { type: "inventory", index: 0 },
        { type: "inventory", index: 1 }
    );
    assert.equal(calls.calculateStats, 1);
    assert.equal(calls.updateStatusBars, 1);

    assert.equal(
        context.performItemMove(
            { type: "equipment", slotId: "ring1" },
            { type: "inventory", index: 0 }
        ),
        true
    );
    assert.equal(context.player.equipment.ring1, null);
    assert.equal(calls.calculateStats, 2);
    assert.equal(calls.updateStatusBars, 2);
});
