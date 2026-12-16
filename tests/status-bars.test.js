"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

// Load the real bar rendering functions from engine.js without booting the
// whole game. Everything from formatBarValue through updateStatusBars is
// self-contained apart from PERCENT, round2 and document/player.
const engineSource = fs.readFileSync(
    path.join(__dirname, "..", "deepjs", "engine.js"),
    "utf8"
);
const start = engineSource.indexOf("function formatBarValue");
const end = engineSource.indexOf("function updateSleepyness");
assert.ok(start !== -1 && end > start, "bar functions found in engine.js");
const barSource = engineSource.slice(start, end);

function createContext(initialPlayer) {
    const elements = new Map();
    function getElement(id) {
        if (!elements.has(id)) {
            elements.set(id, { id, style: { width: "" }, innerHTML: "" });
        }
        return elements.get(id);
    }
    const context = {
        PERCENT: 100,
        round2: function(number) { return +number.toFixed(2); },
        document: { getElementById: getElement },
        player: Object.assign({
            hp: 100, maxhp: 100,
            mana: 50, maxmana: 100,
            stamina: 25, maxstamina: 100,
            exp: 10, maxexp: 100
        }, initialPlayer || {})
    };
    vm.createContext(context);
    vm.runInContext(barSource, context);
    return { context, elements, getElement };
}

test("getBarWidth returns 0% for negative, zero and non-finite values", () => {
    const { context } = createContext();
    const cases = [
        [-5, 100],
        [-0.01, 100],
        [0, 100],
        [0, 0],
        [10, 0],
        [10, -100],
        [NaN, 100],
        [10, NaN],
        [Infinity, 100],
        [10, Infinity],
        [-Infinity, 100],
        [undefined, 100],
        [10, undefined],
        [1e308, 1e-308]
    ];
    for (const [current, maximum] of cases) {
        assert.equal(
            context.getBarWidth(current, maximum),
            "0%",
            `current=${current}, maximum=${maximum}`
        );
    }
});

test("getBarWidth preserves normal positive proportional widths", () => {
    const { context } = createContext();
    assert.equal(context.getBarWidth(1, 4), "25%");
    assert.equal(context.getBarWidth(50, 100), "50%");
    assert.equal(context.getBarWidth(100, 100), "100%");
    assert.equal(context.getBarWidth(250, 100), "250%");
    assert.equal(context.getBarWidth(50.5, 101), (100 * (50.5 / 101)) + "%");
});

test("getBarWidth preserves large positive values", () => {
    const { context } = createContext();
    assert.equal(context.getBarWidth(1e12, 2e12), "50%");
    assert.equal(context.getBarWidth(1e30, 1e30), "100%");
    assert.equal(context.getBarWidth(1e100, 2e100), "50%");
});

test("updateBar clears a previously filled bar when HP becomes negative", () => {
    const { context, getElement } = createContext();
    context.updateBar("hpbar", "hpbartext", 75, 100, "HP");
    assert.equal(getElement("hpbar").style.width, "75%");
    assert.equal(getElement("hpbartext").innerHTML, "<b>75/100HP</b>");

    context.updateBar("hpbar", "hpbartext", -5, 100, "HP");
    assert.equal(getElement("hpbar").style.width, "0%");
    // Numeric label keeps the raw value; only the visual fill is clamped.
    assert.equal(getElement("hpbartext").innerHTML, "<b>-5/100HP</b>");
});

test("updateStatusBars empties negative HP and SP while other bars keep working", () => {
    const { context, getElement } = createContext({
        hp: -10, maxhp: 100,
        mana: 40, maxmana: 80,
        stamina: -3, maxstamina: 30,
        exp: 25, maxexp: 100
    });
    // Seed non-empty fills so an ignored/invalid width would be visible.
    for (const id of ["hpbar", "manabar", "staminabar", "expbar"]) {
        getElement(id).style.width = "80%";
    }

    context.updateStatusBars();

    assert.equal(getElement("hpbar").style.width, "0%");
    assert.equal(getElement("staminabar").style.width, "0%");
    assert.equal(getElement("manabar").style.width, "50%");
    assert.equal(getElement("expbar").style.width, "25%");

    assert.equal(getElement("hpbartext").innerHTML, "<b>-10/100HP</b>");
    assert.equal(getElement("staminabartext").innerHTML, "<b>-3/30SP</b>");
    assert.equal(getElement("manabartext").innerHTML, "<b>40/80MANA</b>");
    assert.equal(getElement("expbartext").innerHTML, "<b>25/100EXP</b>");
});

test("updateStatusBars handles zero and full values", () => {
    const { context, getElement } = createContext({
        hp: 0, maxhp: 100,
        mana: 0, maxmana: 100,
        stamina: 0, maxstamina: 100,
        exp: 0, maxexp: 100
    });
    context.updateStatusBars();
    assert.equal(getElement("hpbar").style.width, "0%");
    assert.equal(getElement("manabar").style.width, "0%");
    assert.equal(getElement("staminabar").style.width, "0%");
    assert.equal(getElement("expbar").style.width, "0%");

    context.player.hp = 100;
    context.player.stamina = 100;
    context.updateStatusBars();
    assert.equal(getElement("hpbar").style.width, "100%");
    assert.equal(getElement("staminabar").style.width, "100%");
});

test("updateStatusBars renders large HP/SP values with existing formatting", () => {
    const { context, getElement } = createContext({
        hp: 5e11, maxhp: 1e12,
        stamina: 1e12, maxstamina: 1e12
    });
    context.updateStatusBars();
    assert.equal(getElement("hpbar").style.width, "50%");
    assert.equal(getElement("staminabar").style.width, "100%");
    assert.equal(getElement("hpbartext").innerHTML, "<b>5.00e+11/1.00e+12HP</b>");
    assert.equal(getElement("staminabartext").innerHTML, "<b>1.00e+12/1.00e+12SP</b>");
});
