const LEARNED_SKILLS = [
    { barId: 'skillsplaceexploration', key: 'exploration', label: 'exploration', descriptionKey: 'exploration' },
    { barId: 'skillsplaceforage', key: 'forage', label: 'forage', descriptionKey: 'exploration' },
    { barId: 'skillsplacerest', key: 'rest', label: 'rest', descriptionKey: 'rest' },
    { barId: 'skillsplaceregeneration', key: 'regeneration', label: 'Regeneration', descriptionKey: 'regeneration' },
    { barId: 'skillsplaceathletics', key: 'athletics', label: 'Athletics', descriptionKey: 'athletics' },
    { barId: 'skillsplacefocus', key: 'focus', label: 'Focus', descriptionKey: 'focus' },
    { barId: 'skillsplacemeditation', key: 'meditation', label: 'Meditation', descriptionKey: 'meditation' },
    { barId: 'skillsplacetactics', key: 'tactics', label: 'Tactics', descriptionKey: 'tactics' },
    { barId: 'skillsplaceanatomy', key: 'anatomy', label: 'Anatomy', descriptionKey: 'anatomy' },
    { barId: 'skillsplacedodging', key: 'dodging', label: 'Dodging', descriptionKey: 'dodging' },
    { barId: 'skillsplacebullseye', key: 'bullseye', label: 'BullsEye', descriptionKey: 'bullseye' },
    { barId: 'skillsplacewizardy', key: 'wizardy', label: 'Wizardy', descriptionKey: 'wizardy' },
    { barId: 'skillsplacealchemy', key: 'alchemy', label: 'Alchemy', descriptionKey: 'alchemy' },
    { barId: 'skillsplacemasonry', key: 'masonry', label: 'Masonry', descriptionKey: 'masonry' },
    { barId: 'skillsplacepottery', key: 'pottery', label: 'Pottery', descriptionKey: 'pottery' },
    { barId: 'skillsplaceautism', key: 'autism', label: 'Autism', descriptionKey: 'autism' },
    { barId: 'skillsplacescience', key: 'science', label: 'Science', descriptionKey: 'science' },
    { barId: 'skillsplacetraveling', key: 'traveling', label: 'Traveling', descriptionKey: 'traveling' },
    { barId: 'skillsplacedreammastery', key: 'dreammastery', label: 'DreamMastery', descriptionKey: 'dreammastery' },
    { barId: 'skillsplacesurvival', key: 'survival', label: 'Survival', descriptionKey: 'survival' },
    { barId: 'skillsplaceropemaking', key: 'ropemaking', label: 'Ropemaking', descriptionKey: 'ropemaking' },
    { barId: 'skillsplacetailoring', key: 'tailoring', label: 'Tailoring', descriptionKey: 'tailoring' },
    { barId: 'skillsplacebookscraft', key: 'bookscraft', label: 'BooksCraft', descriptionKey: 'bookscraft' },
    { barId: 'skillsplacefishing', key: 'fishing', label: 'Fishing', descriptionKey: 'fishing' },
    { barId: 'skillsplacefarming', key: 'farming', label: 'Farming', descriptionKey: 'farming' },
    { barId: 'skillsplacesocial', key: 'social', label: 'Social', descriptionKey: 'social' },
    { barId: 'skillsplacejewerly', key: 'jewerly', label: 'Jewelry', descriptionKey: 'jewerly' },
    { barId: 'skillsplacecarpentry', key: 'carpentry', label: 'Carpentry', descriptionKey: 'carpentry' },
    { barId: 'skillsplacearchitecture', key: 'architecture', label: 'Architecture', descriptionKey: 'architecture' },
    { barId: 'skillsplacegardening', key: 'gardening', label: 'Gardening', descriptionKey: 'gardening' },
    { barId: 'skillsplacedigging', key: 'digging', label: 'Digging', descriptionKey: 'digging' },
    { barId: 'skillsplacelumberjack', key: 'lumberjack', label: 'Lumberjack', descriptionKey: 'lumberjack' },
    { barId: 'skillsplacemining', key: 'mining', label: 'Mining', descriptionKey: 'mining' },
    { barId: 'skillsplacesmithing', key: 'smithing', label: 'Smithing', descriptionKey: 'smithing' },
    { barId: 'skillsplaceclockworks', key: 'clockworks', label: 'Clockworks', descriptionKey: 'clockworks' },
    { barId: 'skillsplacecooking', key: 'cooking', label: 'Cooking', descriptionKey: 'cooking' },
    { barId: 'skillsplacemilling', key: 'milling', label: 'Milling', descriptionKey: 'milling' },
    { barId: 'skillsplaceaxechopping', key: 'axechopping', label: 'Axe chopping', descriptionKey: 'axechopping' },
    { barId: 'skillsplaceswordsswingin', key: 'swordsswingin', label: 'Swords swingin', descriptionKey: 'swordsswingin' },
    { barId: 'skillsplaceknifesstabbing', key: 'knifesstabbing', label: 'Knifes stabbing', descriptionKey: 'knifesstabbing' },
    { barId: 'skillsplacespearsspooning', key: 'spearsspooning', label: 'Spears spooning', descriptionKey: 'spearsspooning' },
    { barId: 'skillsplacebrawlbaps', key: 'brawlbaps', label: 'Brawl Baps', descriptionKey: 'brawlbaps' },
    { barId: 'skillsplacehammerscrushworks', key: 'hammerscrushworks', label: 'Hammers crushworks', descriptionKey: 'hammerscrushworks' },
    { barId: 'skillsplacedodgedancing', key: 'dodgedancing', label: 'Dodge dancing', descriptionKey: 'dodgedancing' },
    { barId: 'skillsplacecritomancy', key: 'critomancy', label: 'Critomancy', descriptionKey: 'critomancy' },
    { barId: 'skillsplacespiritspeak', key: 'spiritspeak', label: 'Spirit speak', descriptionKey: 'spiritspeak' },
    { barId: 'skillsplacecallofnature', key: 'callofnature', label: 'Call Of Nature', descriptionKey: 'callofnature' },
    { barId: 'skillsplacedigestomancy', key: 'digestomancy', label: 'Digestomancy', descriptionKey: 'digestomancy' },
    { barId: 'skillsplacemanaspanking', key: 'manaspanking', label: 'ManaSpanking', descriptionKey: 'manaspanking' },
    { barId: 'skillsplacehacking', key: 'hacking', label: 'Hacking', descriptionKey: 'hacking' },
];

function updateCharacterHeader() {
    const nameInput = document.getElementById("charactername");
    if (nameInput && document.activeElement !== nameInput) {
        nameInput.value = player.name;
    }

    const levelText = document.getElementById("characterlevel");
    if (levelText) levelText.innerText = "lv" + player.lvl;
}

function refreshNumberFormatDisplay() {
    if (typeof logScroll !== "undefined" && logScroll) {
        Array.prototype.forEach.call(logScroll.children, function (entry) {
            const textSpan = entry.querySelector(".log-text");
            if (!textSpan) return;
            const rawHtml = entry.dataset.logHtml;
            if (typeof rawHtml === "string") {
                textSpan.innerHTML = rawHtml;
            } else if (entry.dataset.logText) {
                textSpan.innerHTML = highlightLogText(entry.dataset.logText);
            }
        });
    }
    if (typeof activeCombat !== "undefined" && activeCombat
        && typeof renderCombatOverlay === "function") {
        renderCombatOverlay();
    }
    if (typeof updateGUI === "function") updateGUI();
    if (typeof renderCraftPanels === "function") renderCraftPanels();
    if (typeof renderBuildPanels === "function") renderBuildPanels();
    if (typeof renderBuildingsPanels === "function") renderBuildingsPanels();
    if (typeof renderHousesPanels === "function") renderHousesPanels();
    if (typeof renderFurniturePanels === "function") renderFurniturePanels();
    if (typeof renderImprovePanels === "function") renderImprovePanels();
    if (typeof renderInventorySlots === "function") renderInventorySlots();
    if (typeof renderEquipmentItems === "function") renderEquipmentItems();
    if (typeof updateLearnedSkillsGUI === "function") updateLearnedSkillsGUI();
    if (typeof renderHabitCategories === "function") renderHabitCategories();
    if (typeof updateHabitSettings === "function") updateHabitSettings();
}

const HEAVY_GUI_INTERVAL_ACTIVE_MS = 2000;
const HEAVY_GUI_INTERVAL_IDLE_MS = 500;
let lastHeavyGuiUpdate = 0;

function hasActiveTimedActionForGui() {
    if (typeof ACTIONS === "undefined"
        || typeof actionStates === "undefined"
        || typeof Activity === "undefined"
        || typeof ACTION_KIND === "undefined") {
        return false;
    }
    return ACTIONS.some(function (action) {
        return action.kind === ACTION_KIND.Timed
            && actionStates[action.id] === Activity.Active;
    });
}

function updateGUI(forceHeavy) {
    calculateStats();
    updateCharacterHeader();
    updateStatusBars();
    updateMenuStatus();
    if (typeof renderGameClock === "function") renderGameClock();
    updateCoreStatsGUI();
    updateLearnedSkillsGUI();

    const now = Date.now();
    const heavyInterval = hasActiveTimedActionForGui()
        ? HEAVY_GUI_INTERVAL_ACTIVE_MS
        : HEAVY_GUI_INTERVAL_IDLE_MS;
    if (forceHeavy !== true
        && now - lastHeavyGuiUpdate < heavyInterval) {
        return;
    }

    lastHeavyGuiUpdate = now;
    if (typeof updateCharacterPowerGUI === "function") updateCharacterPowerGUI();
    renderResources();
    if (typeof refreshCraftAvailability === "function") refreshCraftAvailability();
    if (typeof refreshBuildAvailability === "function") refreshBuildAvailability();
    if (typeof refreshImproveAvailability === "function") refreshImproveAvailability();
    renderStatusIcons();
    removeStaleTooltips();
    if (typeof refreshTabVisibility === "function") refreshTabVisibility();
}

function formatBarValue(value) {
    const number = Number(value);
    if (!Number.isFinite(number)) return "0";

    const absolute = Math.abs(number);
    // The Number Format option applies to bar values above 10000. Standard
    // mode keeps the compact bar form below; the other modes use the same
    // suffix/scientific/engineering rules as the rest of the interface.
    if (absolute > 10000
        && typeof formatGameNumber === "function"
        && typeof getNumberFormat === "function"
        && getNumberFormat() !== "standard") {
        return formatGameNumber(number);
    }

    // toFixed() falls back to a full-precision exponential above 1e21, which
    // produced values like 4.398928904881553e+107. Bars are narrow, so very
    // large numbers use a short exponential with two decimal places.
    if (absolute >= 1e9) {
        const exponent = Math.floor(Math.log10(absolute));
        const scale = Math.pow(10, exponent);
        const mantissa = Math.trunc((number / scale) * 100) / 100;
        return mantissa.toFixed(2) + "e+" + exponent;
    }

    return String(round2(number));
}

// Fill width for the status bars. Negative or non-finite values must clear the
// fill completely instead of leaving an invalid CSS width behind (browsers
// ignore negative/NaN widths, which kept the previous fill visible). Positive
// values keep their original proportional width; a non-positive maximum is an
// empty bar.
function getBarWidth(current, maximum) {
    const currentValue = Number(current);
    const maximumValue = Number(maximum);
    if (!Number.isFinite(currentValue) || !Number.isFinite(maximumValue)
        || currentValue <= 0 || maximumValue <= 0) {
        return "0%";
    }
    const width = PERCENT * (currentValue / maximumValue);
    return Number.isFinite(width) && width > 0 ? width + "%" : "0%";
}

function updateBar(barId, textId, current, maximum, label) {
    document.getElementById(textId).innerHTML = "<b>" + formatBarValue(current) + "/" + formatBarValue(maximum) + label + "</b>";
    document.getElementById(barId).style.width = getBarWidth(current, maximum);
}

function updateStatusBars() {
    updateBar("hpbar", "hpbartext", player.hp, player.maxhp, "HP");
    updateBar("manabar", "manabartext", player.mana, player.maxmana, "MANA");
    updateBar("staminabar", "staminabartext", player.stamina, player.maxstamina, "SP");
    updateBar("expbar", "expbartext", player.exp, player.maxexp, "EXP");
}

function updateSleepyness(diff) {
    if (!player) return;
    if (!Number.isFinite(diff) || diff <= 0) return;

    // One point per second for every action running at the same time.
    const activeActions = getActiveActionCount();
    if (activeActions <= 0) return;

    // Vitality may resist the whole increase for this tick.
    if (Math.random() < getSleepynessResistChance()) return;

    player.sleepyness = clampSleepyness(
        (Number(player.sleepyness) || 0) + diff * activeActions
    );
}

// 1 / sqrt(vit), capped at 99%. Higher vitality means sleep pressure is
// resisted more often.
function getSleepynessResistChance() {
    const vit = getEffectiveLevel("vit");
    if (!Number.isFinite(vit) || vit <= 0) return SLEEPYNESS_RESIST_MAX_CHANCE;

    return Math.min(SLEEPYNESS_RESIST_MAX_CHANCE, 1 / Math.sqrt(vit));
}

function getActiveActionCount() {
    let count = 0;
    Object.keys(actionStates).forEach(function (actionId) {
        if (actionStates[actionId] !== Activity.Active) return;
        const action = typeof getAction === "function"
            ? getAction(actionId)
            : null;
        if (action && action.kind === "timed") count += 1;
    });
    return count;
}

function getActiveSleepynessStatuses() {
    const sleepyness = Number(player && player.sleepyness) || 0;
    return SLEEPYNESS_STATUSES.filter(function (status) {
        return isSleepynessStatusActive(status, sleepyness);
    });
}

// Energetic / Snoozy / Sleepy modify gameplay by a few plain fractions.
// Active statuses are summed, so both Snoozy and Sleepy count at 950.
function getSleepynessEffectTotals() {
    const totals = { actionEffectiveness: 0, travelTime: 0, staminaRegen: 0 };

    getActiveSleepynessStatuses().forEach(function (status) {
        const effects = status.effects || {};
        Object.keys(totals).forEach(function (key) {
            const value = Number(effects[key]);
            if (Number.isFinite(value)) totals[key] += value;
        });
    });

    return totals;
}

// --- Hunger ---------------------------------------------------------------
// Hunger is hidden from the UI as a number. It rises by 1 for every 10 points
// of stamina (SP) or mana spent and never exceeds maxHunger. Debuffs are
// tiered: only the strongest active tier applies.
const HUNGER_MAX_BASE = 1000;
const HUNGER_MAX_PER_VIT = 5;
const HUNGER_MAX_PER_SOU = 3;
const HUNGER_MAX_CHARACTER_LEVEL_MULTIPLIER = 1.01;
const HUNGER_POINTS_PER_SPEND = 10;
const WELL_FED_HUNGER_THRESHOLD = 100;
const WELL_FED_REGEN_MULTIPLIER = 1.15;
const WELL_FED_ACTION_QUALITY_MULTIPLIER = 1.10;

const HUNGER_TIERS = Object.freeze([
    {
        id: "hungry",
        name: "Hungry",
        threshold: 0.5,
        aboveOnly: true,
        actionMultiplier: 0.8,
        regenMultiplier: 0.8,
        color: "#e0a029",
        icon: "fa-cutlery",
    },
    {
        id: "very-hungry",
        name: "Very hungry",
        threshold: 0.7,
        aboveOnly: false,
        actionMultiplier: 0.5,
        regenMultiplier: 0.5,
        color: "#e05c1a",
        icon: "fa-cutlery",
    },
    {
        id: "starving",
        name: "Starving",
        threshold: 0.9,
        aboveOnly: false,
        actionMultiplier: 0.5,
        regenMultiplier: 0,
        color: "#c81e1e",
        icon: "fa-cutlery",
    },
]);

// When a large deferred time span is simulated, restoring the full stamina/HP
// amount would add a big hunger spike and force a slow auto-cook batch. The
// flag lets that one simulation restore stamina/HP without the hunger cost.
let regenHungerSuppressed = false;

function getHungerMax() {
    const vit = Math.max(0, Number(getEffectiveLevel("vit")) || 0);
    const sou = Math.max(0, Number(getEffectiveLevel("sou")) || 0);
    const characterLevel = Math.max(
        0,
        Number(player && player.lvl) || 0
    );
    return Math.max(
        1,
        (HUNGER_MAX_BASE + vit * HUNGER_MAX_PER_VIT + sou * HUNGER_MAX_PER_SOU)
        * getGlobalPropertyMultiplier("maxHunger")
        * (1 + Math.max(0, Number(getEffectiveLevel("digestomancy")) || 0) * 0.01)
        * Math.pow(
            HUNGER_MAX_CHARACTER_LEVEL_MULTIPLIER,
            characterLevel
        )
    );
}

// ReduceHungerUse is stored as a positive reduction. The equipped item's
// unified power becomes ChantPower: hunger use is reduced by x / (1 + x),
// i.e. multiplied by 1 / (1 + x), where x = ChantPower * 0.03. It stays
// positive, so hunger can never decrease from spending.
function getHungerUseMultiplier() {
    if (typeof getEquippedChantCostMultiplier === "function") {
        return getEquippedChantCostMultiplier(["reduceHungerUse"]);
    }

    const reduction = Math.max(
        0,
        Number(getGlobalPropertyMultiplier("reduceHungerUse")) - 1
    );
    return Math.max(0, 1 - reduction);
}

function getHungerValue() {
    const hunger = Number(player && player.hunger);
    return Number.isFinite(hunger) && hunger > 0 ? hunger : 0;
}

function getActiveHungerTier() {
    const max = getHungerMax();
    const hunger = getHungerValue();

    // Strongest tier first, so only one debuff is ever active.
    for (let index = HUNGER_TIERS.length - 1; index >= 0; index--) {
        const tier = HUNGER_TIERS[index];
        const active = tier.aboveOnly
            ? hunger > max * tier.threshold
            : hunger >= max * tier.threshold;
        if (active) {
            markHungerDebuffExperienced();
            return tier;
        }
    }

    return null;
}

function markHungerDebuffExperienced() {
    if (!player || player.hasExperiencedHunger === true) return;
    player.hasExperiencedHunger = true;
    if (typeof updateActionButton === "function") {
        updateActionButton("treesharvest");
    }
}

function hasExperiencedHunger() {
    return !!(player && player.hasExperiencedHunger === true);
}

function getHungerActionMultiplier() {
    const tier = getActiveHungerTier();
    return tier ? tier.actionMultiplier : 1;
}

// Hungry and Very hungry reduce HP and stamina regeneration. Starving stops
// every regeneration, which is handled by the per-resource multipliers below.
function getHungerRegenMultiplier() {
    const tier = getActiveHungerTier();
    return tier ? tier.regenMultiplier : 1;
}

function getHungerManaRegenMultiplier() {
    const tier = getActiveHungerTier();
    return tier && tier.id === "starving" ? 0 : 1;
}

function getRawHungerValue() {
    const hunger = Number(player && player.hunger);
    return Number.isFinite(hunger) ? hunger : 0;
}

function isWellFedActive() {
    return getRawHungerValue() < WELL_FED_HUNGER_THRESHOLD;
}

function getWellFedRegenMultiplier() {
    return isWellFedActive() ? WELL_FED_REGEN_MULTIPLIER : 1;
}

function getWellFedActionQualityMultiplier() {
    return isWellFedActive() ? WELL_FED_ACTION_QUALITY_MULTIPLIER : 1;
}

function applyWellFedActionQuality(value) {
    const numeric = Number(value);
    return round2((Number.isFinite(numeric) ? numeric : 0)
        * getWellFedActionQualityMultiplier());
}

function getWellFedStatus() {
    if (!isWellFedActive()) return null;

    return {
        id: "well-fed",
        name: "Well fed",
        kind: "buff",
        color: "#5fbf4f",
        icon: "fa-cutlery",
        tooltip: [
            "<b>Well fed</b>",
            "+15% HP, mana and stamina regeneration",
            "+10% action quality",
            "Hunger is below 100.",
        ].join("<br>"),
    };
}

const hungerSpendRemainders = { stamina: 0, mana: 0 };

// Digestomancy reduces hunger gain by dividing it by the requested formula.
// Level 0 leaves hunger unchanged; higher levels approach a 100% reduction.
function getDigestomancyHungerDivisor() {
    const level = Math.max(
        0,
        Number(getEffectiveLevel("digestomancy")) || 0
    );
    if (level <= 0) return 1;
    const scaled = level * 0.05;
    return (1 + scaled) / scaled;
}

function getCaloriesBoosterHungerDivisor() {
    if (typeof isCaloriesBoosterActive !== "function"
        || !isCaloriesBoosterActive()) {
        return 1;
    }
    const level = Math.max(
        0,
        Number(getEffectiveLevel("digestomancy")) || 0
    );
    return 1 + 0.01 * level;
}

function addHunger(amount) {
    const numeric = Number(amount);
    if (!Number.isFinite(numeric) || numeric <= 0) return;

    const gained = numeric
        * getHungerUseMultiplier()
        / getDigestomancyHungerDivisor()
        / getCaloriesBoosterHungerDivisor();
    const before = getRawHungerValue();
    const rawAfter = Math.min(
        getHungerMax(),
        round2(before + gained)
    );
    let actualGain = Math.max(0, round2(rawAfter - before));
    if (typeof applyManaDigestionToHunger === "function") {
        actualGain = applyManaDigestionToHunger(actualGain);
    }
    const after = round2(Math.min(
        getHungerMax(),
        before + actualGain
    ));
    player.hunger = after;

    // Digestomancy is trained by the hunger points that were actually added
    // after all multipliers and the hunger cap, not by the raw amount.
    actualGain = Math.max(0, round2(after - before));
    if (actualGain > 0
        && player.digestomancy
        && typeof player.digestomancy.addexp === "function") {
        player.digestomancy.addexp(actualGain);
    }
}

// Spending is tracked per resource with a remainder, so 10 spent points give
// exactly 1 hunger and smaller amounts are not lost.
function trackHungerSpending(resource, amount) {
    const numeric = Number(amount);
    if (!Number.isFinite(numeric) || numeric <= 0) return;

    const key = resource === "mana" ? "mana" : "stamina";
    let spending = numeric;
    if (key === "stamina"
        && typeof getActiveHungerTier === "function") {
        const tier = getActiveHungerTier();
        if (tier && tier.id === "starving") spending *= 4;
    }
    const total = (hungerSpendRemainders[key] || 0) + spending;
    const points = Math.floor(total / HUNGER_POINTS_PER_SPEND);

    hungerSpendRemainders[key] = total - points * HUNGER_POINTS_PER_SPEND;
    if (points > 0) addHunger(points);
}

function getHungerStatus() {
    const tier = getActiveHungerTier();
    if (!tier) return null;

    const lines = ["<b>" + tier.name + "</b>"];
    if (tier.id === "starving") {
        lines.push("-50% action effectiveness");
        lines.push("All regeneration stopped");
        lines.push("Lose 1% of max HP every 40-59 seconds");
    } else {
        const penalty = Math.round((1 - tier.actionMultiplier) * PERCENT);
        lines.push("-" + penalty + "% action effectiveness");
        lines.push("-" + penalty + "% HP and SP regeneration");
    }
    lines.push("Hunger is hidden. It rises when you spend SP or mana.");
    lines.push("You automatically eat edible resources while hungry.");

    return {
        id: tier.id,
        name: tier.name,
        kind: "debuff",
        color: tier.color,
        icon: tier.icon,
        tooltip: lines.join("<br>"),
    };
}

// The starving damage timer is runtime state only: it is not saved and starts
// fresh after a load or after leaving the Starving tier.
let hungerStarvationTimer = null;

function rollHungerStarvationInterval() {
    // rand(20) + 40 seconds, i.e. 40-59 seconds.
    return 40 + Math.floor(Math.random() * 20);
}

function updateHungerStarvationTick(diff) {
    const tier = getActiveHungerTier();
    if (!tier || tier.id !== "starving") {
        hungerStarvationTimer = null;
        return;
    }

    if (hungerStarvationTimer == null) {
        hungerStarvationTimer = rollHungerStarvationInterval();
    }

    const seconds = Number(diff) || 0;
    if (!Number.isFinite(seconds) || seconds <= 0) return;

    hungerStarvationTimer -= seconds;
    let starvationGuard = 0;
    while (hungerStarvationTimer <= 0 && starvationGuard < 1000) {
        starvationGuard += 1;
        hungerStarvationTimer += rollHungerStarvationInterval();

        const damage = Math.max(0.01, round2(player.maxhp * 0.01));
        player.hp = Math.max(0, round2(player.hp - damage));
        logMessage("Starving: you lose " + damage + " HP");
    }

    if (typeof checkPlayerDeath === "function") {
        checkPlayerDeath("You starved to death.");
    }
}

// Base hunger restored by one unit of an edible resource before quality and
// feast multipliers.
const RESOURCE_BASE_HUNGER_RESTORE = Object.freeze({
    meat: 10,
    nut: 10,
    grain: 5,
    vegetable: 3,
    fruit: 3,
    other: 1,
});

function getResourceBaseHungerRestore(resourceId) {
    const id = Number(resourceId);
    const definition = RESOURCE_DEFS[id];
    if (definition && definition.meat === true) {
        return RESOURCE_BASE_HUNGER_RESTORE.meat;
    }
    if (typeof NUT_RESOURCE_IDS !== "undefined"
        && NUT_RESOURCE_IDS.indexOf(id) !== -1) {
        return RESOURCE_BASE_HUNGER_RESTORE.nut;
    }
    if (typeof isCropResource === "function" && isCropResource(id)) {
        return RESOURCE_BASE_HUNGER_RESTORE.grain;
    }
    if (typeof VEGETABLE_RESOURCE_IDS !== "undefined"
        && VEGETABLE_RESOURCE_IDS.indexOf(id) !== -1) {
        return RESOURCE_BASE_HUNGER_RESTORE.vegetable;
    }
    if (typeof FRUIT_RESOURCE_IDS !== "undefined"
        && FRUIT_RESOURCE_IDS.indexOf(id) !== -1) {
        return RESOURCE_BASE_HUNGER_RESTORE.fruit;
    }
    return RESOURCE_BASE_HUNGER_RESTORE.other;
}

function getResourceHungerRestoreForQuality(resourceId, quality, includeFeast) {
    const numericQuality = Number(quality);
    const safeQuality = Number.isFinite(numericQuality) && numericQuality > 0
        ? numericQuality
        : RESOURCE_DEFAULT_QUALITY;
    const feastMultiplier = includeFeast === false
        ? 1
        : (typeof getEquippedFeastEfficiencyMultiplier === "function"
            ? getEquippedFeastEfficiencyMultiplier()
            : 1);
    return getResourceBaseHungerRestore(resourceId)
        * (1 + Math.pow(safeQuality, 1.2))
        * feastMultiplier;
}

function getResourceHungerRestorePerUnit(resourceId) {
    const stack = resources[resourceId];
    if (!stack) return 0;
    const quality = Number.isFinite(stack.quality) && stack.quality > 0
        ? stack.quality
        : RESOURCE_DEFAULT_QUALITY;
    return round2(getResourceHungerRestoreForQuality(resourceId, quality, true));
}

// Automatic eating uses the canonical resource tag, not a hardcoded list of
// edible categories. Everything tagged "Edible" can be eaten raw.
function getEdibleResourceIds(excludedId) {
    const ids = [];
    Object.keys(RESOURCE_DEFS).forEach(function (resourceIdText) {
        const resourceId = Number(resourceIdText);
        if (resourceId === excludedId) return;

        const stack = resources[resourceId];
        if (!hasResourceTag(resourceId, RESOURCE_TAGS.Edible)) return;
        if (!stack || !(Number(stack.amount) > 0)) return;

        ids.push(resourceId);
    });
    return ids;
}

function getInventoryFoodIndices() {
    const indices = [];
    if (!player || !Array.isArray(player.equipinventory)) return indices;

    player.equipinventory.forEach(function (item, index) {
        if (item && typeof isConsumableFoodItem === "function" && isConsumableFoodItem(item)) {
            indices.push(index);
        }
    });
    return indices;
}

function foodMatchesDietPriority(item, priorityStat) {
    if (!item || !priorityStat) return false;

    if (item.potentialBonuses
        && Number(item.potentialBonuses[priorityStat]) > 0) {
        return true;
    }

    return item.sourceResourceId != null
        && typeof getFoodStatBinding === "function"
        && getFoodStatBinding(item.sourceResourceId) === priorityStat;
}

// DietBasics 3: cooked food in the inventory is eaten before raw resources.
// The level 2 priority stat is honoured when the cooked food grants it.
function getAutoEatInventoryFoodIndex() {
    const indices = getInventoryFoodIndices();
    if (!indices.length) return -1;

    const priorityStat = typeof getDietPriorityStat === "function"
        ? getDietPriorityStat()
        : null;
    let pool = indices;
    if (priorityStat) {
        const preferred = indices.filter(function (index) {
            return foodMatchesDietPriority(player.equipinventory[index], priorityStat);
        });
        if (preferred.length) pool = preferred;
    }

    return pool[Math.floor(Math.random() * pool.length)];
}

// DietBasics level 2 can prioritise food bound to one stat. If no such food is
// available, or the stack runs out, the normal random selection is used.
function getAutoEatCandidates(excludedId) {
    const candidates = getEdibleResourceIds(excludedId);
    const priorityStat = typeof getDietPriorityStat === "function"
        ? getDietPriorityStat()
        : null;
    if (!priorityStat) return candidates;

    const prioritized = candidates.filter(function (resourceId) {
        return typeof getFoodStatBinding === "function"
            && getFoodStatBinding(resourceId) === priorityStat;
    });
    return prioritized.length ? prioritized : candidates;
}

// Hunger measures how hungry the character is: 0 is full and getHungerMax() is
// the maximum. Auto-eat starts when hunger reaches the configured share of the
// effective maximum (50% by default), so the trigger scales with MaxHunger.
// The threshold only starts a meal: once active, eating continues until hunger
// is 0 (full) or no suitable food is left, which makes meals periodic instead
// of constant top-ups. DietBasics 3 eats cooked food from the inventory first;
// level 4 may cook a dish when no cooked food remains. Raw resources are the
// final fallback. One unit restores (1 + quality^1.2) hunger, so the amount
// needed for the current hunger is Hunger / (1 + ql^1.2). If a stack is too
// small, it is consumed completely and another edible resource is tried.
function getAutoEatThresholdHunger() {
    return getHungerMax() * getDietAutoEatThresholdPercent() / PERCENT;
}

let autoCookLogBatch = null;
let autoCookDishCount = 0;

function beginAutoCookLogBatch() {
    autoCookLogBatch = [];
    autoCookDishCount = 0;
}

function isAutoCookLogBatchActive() {
    return Array.isArray(autoCookLogBatch);
}

function queueAutoCookLog(text, options) {
    if (!isAutoCookLogBatchActive()) return false;
    autoCookLogBatch.push({ text: text, options: options || null });
    return true;
}

function noteAutoCookDish() {
    if (isAutoCookLogBatchActive()) autoCookDishCount += 1;
}

function endAutoCookLogBatch() {
    if (!isAutoCookLogBatchActive()) return;

    const entries = autoCookLogBatch;
    const dishCount = autoCookDishCount;
    autoCookLogBatch = null;
    autoCookDishCount = 0;

    if (dishCount > 1) {
        logMessage("You cook and ate " + dishCount + " dishes");
    } else {
        entries.forEach(function (entry) {
            logMessage(entry.text, entry.options || undefined);
        });
    }

    if (dishCount <= 0) return;
    if (typeof isOfflineSimulationRunning === "function"
        && isOfflineSimulationRunning()) {
        return;
    }

    // The per-dish renders were skipped during the batch; refresh once now.
    if (typeof renderResources === "function") renderResources();
    if (typeof renderInventorySlots === "function") renderInventorySlots();
    if (typeof renderCraftPanels === "function") renderCraftPanels();
}

function updateAutoHungerEating() {
    let hunger = getHungerValue();
    if (hunger <= 0) {
        player.autoEatActive = false;
        return;
    }

    // A running meal is never interrupted by the threshold: it keeps eating
    // until hunger reaches 0 or no suitable food is left.
    if (player.autoEatActive !== true) {
        if (typeof DIET_BASICS_TECHNOLOGY !== "undefined"
            && DIET_BASICS_TECHNOLOGY.level >= 1) {
            if (hunger < getAutoEatThresholdHunger()) return;
        } else {
            // Without DietBasics the first-hunger experience unlock still has
            // to be recorded, but the meal starts at the same proportional
            // threshold as with DietBasics.
            getActiveHungerTier();
            if (hunger < getAutoEatThresholdHunger()) return;
        }
        player.autoEatActive = true;
    }

    let excludedId = null;
    let safety = 0;
    const autoCookPlan = typeof createAutoCookPlan === "function"
        ? createAutoCookPlan()
        : null;
    const autoCookLogging = typeof beginAutoCookLogBatch === "function";
    if (autoCookLogging) beginAutoCookLogBatch();
    const autoCookRenderBatch = typeof beginCraftPanelRenderBatch === "function";
    if (autoCookRenderBatch) beginCraftPanelRenderBatch();
    let autoCookCooked = false;

    try {
    while (hunger > 0 && safety < 1000) {
        safety += 1;

        // DietBasics 3: inventory food comes before raw edible resources.
        if (DIET_BASICS_TECHNOLOGY.level >= 3) {
            const foodIndex = getAutoEatInventoryFoodIndex();
            if (foodIndex !== -1) {
                const foodCount = typeof getInventoryFoodConsumeCount === "function"
                    ? getInventoryFoodConsumeCount(foodIndex)
                    : 1;
                const ate = typeof consumeInventoryFood === "function"
                    && consumeInventoryFood(foodIndex, foodCount);
                if (ate) {
                    hunger = getHungerValue();
                    if (hunger <= 0) break;
                    continue;
                }
            }

            // DietBasics 4: no cooked food left, so try to cook one. If
            // cooking is impossible (no power, ingredients or free slot), the
            // loop falls back to raw edible resources below.
            if (DIET_BASICS_TECHNOLOGY.level >= 4
                && typeof autoCookDietFood === "function") {
                const batchTarget = typeof getAutoCookBatchTarget === "function"
                    ? getAutoCookBatchTarget(hunger)
                    : 1;
                if (autoCookPlan) autoCookPlan.targetDishes = batchTarget;
                if (autoCookDietFood(autoCookPlan)) {
                    autoCookCooked = true;
                    if (typeof noteAutoCookDish === "function") {
                        noteAutoCookDish();
                    }
                    // autoCookDietFood now cooks the whole batch in one
                    // performCraftBatch call, so there is no per-dish loop.
                    continue;
                }
            }
        }

        const candidates = getAutoEatCandidates(excludedId);
        if (!candidates.length) break;

        const candidateIndex = Math.min(
            candidates.length - 1,
            Math.floor(Math.random() * candidates.length)
        );
        const resourceId = candidates[candidateIndex];
        const stack = resources[resourceId];
        const definition = RESOURCE_DEFS[resourceId];
        if (!stack || !definition) break;

        const available = Math.max(0, Number(stack.amount) || 0);
        if (available <= 0) {
            excludedId = resourceId;
            continue;
        }

        const restorePerUnit = getResourceHungerRestorePerUnit(resourceId);
        const needed = hunger / restorePerUnit;
        const consumed = Math.min(needed, available);

        stack.amount = round2(Math.max(0, available - consumed));
        hunger = round2(Math.max(0, hunger - consumed * restorePerUnit));
        player.hunger = hunger;
        if (typeof startFocusFoodCooldown === "function") {
            startFocusFoodCooldown();
        }

        if (typeof consumeCaloriesBoosterMana === "function") {
            consumeCaloriesBoosterMana();
        }
        // Vitamins rush charges once per food stack eaten and multiplies the
        // potential restored by that food.
        const vitaminsMultiplier = typeof consumeVitaminsRushMana === "function"
            ? consumeVitaminsRushMana()
            : 1;

        // Eating also restores the bound stat's potential. One unit restores
        // 1 + ResourceQuality / 10 potential; the best SittingPlace building's
        // FeastModifier increases that gain by BuildingQuality percent.
        const statKey = typeof getFoodStatBinding === "function"
            ? getFoodStatBinding(resourceId)
            : null;
        const boundStat = statKey && player ? player[statKey] : null;
        if (boundStat) {
            const feastMultiplier = typeof getFeastModifier === "function"
                ? 1 + getFeastModifier(currentTile) / 100
                : 1;
            const quality = typeof getResourceQuality === "function"
                ? getResourceQuality(resourceId)
                : (Number(stack.quality) || 1);
            increasePotential(
                boundStat,
                consumed * (1 + quality / 10)
                    * feastMultiplier * vitaminsMultiplier
            );
        }

        logMessage(
            "You eat " + round2(consumed) + " " + definition.name
            + (hunger > 0 ? " (still hungry)" : "")
        );

        if (hunger <= 0) {
            player.hunger = 0;
            break;
        }

        // The selected stack could not finish the job; the next iteration must
        // use a different edible resource.
        excludedId = resourceId;
    }
    } finally {
        if (autoCookRenderBatch) endCraftPanelRenderBatch();
        if (autoCookLogging) endAutoCookLogBatch();
    }

    if (autoCookRenderBatch && autoCookCooked
        && typeof renderCraftPanels === "function") {
        renderCraftPanels();
    }

    if (getHungerValue() <= 0) {
        player.hunger = 0;
    }
    // The meal is over: either hunger is full or nothing edible is left. The
    // configured threshold starts the next meal after hunger rises again.
    player.autoEatActive = false;
}

// Output of timed actions: Energetic +20%, Sleepy -20%, Snoozy -10%, the
// active hunger tier's penalty and the current weather penalty.
function getActionEffectivenessMultiplier(action) {
    return Math.max(
        0.01,
        (1 + getSleepynessEffectTotals().actionEffectiveness)
            * getHungerActionMultiplier()
            * (typeof getGameWeatherActionMultiplier === "function"
                ? getGameWeatherActionMultiplier(action)
                : 1)
            * (typeof getCatchedColdActionMultiplier === "function"
                ? getCatchedColdActionMultiplier()
                : 1)
            * (typeof getEarthShakingActionMultiplier === "function"
                ? getEarthShakingActionMultiplier()
                : 1)
    );
}

// Shared hunger + weather multiplier for production actions that do not use
// getActionEffectivenessMultiplier directly. A completed WorkBench on the
// current tile additionally scales only actions tagged Production.
function getActionProductionMultiplier(actionId) {
    let workBenchMultiplier = 1;
    if (typeof getWorkBenchProductionMultiplier === "function"
        && typeof getAction === "function"
        && typeof hasActionTag === "function") {
        const action = getAction(actionId);
        if (action && hasActionTag(action, "Production")) {
            workBenchMultiplier = getWorkBenchProductionMultiplier(currentTile);
        }
    }

    return getHungerActionMultiplier()
        * (typeof getGameWeatherActionMultiplier === "function"
            ? getGameWeatherActionMultiplier(actionId)
            : 1)
        * (typeof getCatchedColdActionMultiplier === "function"
            ? getCatchedColdActionMultiplier()
            : 1)
        * (typeof getEarthShakingActionMultiplier === "function"
            ? getEarthShakingActionMultiplier()
            : 1)
        * workBenchMultiplier;
}

// Tile-to-tile travel duration: Energetic -20%, Sleepy +20%, Snoozy +10%.
function getTravelSleepynessMultiplier() {
    return Math.max(0.01, 1 + getSleepynessEffectTotals().travelTime);
}

// Stamina (SP) regen: Energetic +50%, Sleepy -50%, Snoozy -25%, multiplied by
// the best SittingPlace building bonus on the tile.
function getStaminaRegenMultiplier() {
    const sittingPlaceMultiplier = typeof getSittingPlaceStaminaRegenMultiplier === "function"
        ? getSittingPlaceStaminaRegenMultiplier(currentTile)
        : 1;
    return Math.max(0, 1 + getSleepynessEffectTotals().staminaRegen)
        * sittingPlaceMultiplier
        * (1 + Math.max(0, getEffectiveLevel("athletics") || 0) * 0.01);
}

function formatSleepynessEffectPercent(value) {
    const percent = round2(value * PERCENT);
    return (percent > 0 ? "+" : "") + percent + "%";
}

function getSleepynessEffectDescriptions(status) {
    const effects = status.effects || {};
    const lines = [];

    if (effects.actionEffectiveness) {
        lines.push(formatSleepynessEffectPercent(effects.actionEffectiveness)
            + " action effectiveness");
    }
    if (effects.travelTime) {
        lines.push(formatSleepynessEffectPercent(effects.travelTime) + " travel time");
    }
    if (effects.staminaRegen) {
        lines.push(formatSleepynessEffectPercent(effects.staminaRegen) + " stamina regen");
    }
    if (status.id === "needs-to-sleep") {
        lines.push("Chance to fall asleep: "
            + round2(getForcedSleepChance() * PERCENT) + "% per second");
    }

    return lines;
}

// --- Sleep action --------------------------------------------------------
function getDreamMasteryLevel() {
    const level = getEffectiveLevel("dreammastery");
    return Number.isFinite(level) && level > 0 ? level : 0;
}

// Sleep is available above this sleepyness. DreamMastery lowers the bar.
function getSleepThreshold() {
    const wonderland = typeof getWonderlandSleepMultiplier === "function"
        ? getWonderlandSleepMultiplier()
        : 1;
    return Math.max(0, SLEEP_THRESHOLD_BASE * wonderland - getDreamMasteryLevel());
}

// 1 + sqrt((ins + sou) / 2 * DreamMastery)
function getSleepQuality() {
    const ins = Math.max(0, getEffectiveLevel("ins") || 0);
    const sou = Math.max(0, getEffectiveLevel("sou") || 0);
    const mastery = getDreamMasteryLevel();

    let quality = 1 + Math.sqrt(((ins + sou) / 2) * mastery);

    // A completed Leaf Bedroll on the current tile adds 1 + quality/100.
    // Only the best completed bedroll applies (see build.js).
    if (typeof getSleepQualityBuildingBonus === "function") {
        quality += getSleepQualityBuildingBonus(currentTile);
    }

    // SleepSpeed is an efficiency multiplier: it scales regeneration,
    // sleepyness drain and sleep experience together with the base quality.
    quality *= getSleepSpeedMultiplier();
    quality *= getHearthfireSleepMultiplier();
    if (typeof getDarkSleepQualityMultiplier === "function") {
        quality *= getDarkSleepQualityMultiplier();
    }

    return quality;
}

// Multiplier from equipped SleepSpeed item properties. Percent globals are
// already rolled with 50%-150% variance and rarity scaling in itemdefs.js.
function getSleepSpeedMultiplier() {
    return Math.max(0, getGlobalPropertyMultiplier("sleepSpeed"));
}

function isSleeping() {
    return typeof actionStates !== "undefined"
        && actionStates.sleep === Activity.Active;
}

// While sleeping, every HP / MANA / SP regeneration tick is multiplied by
// SleepQuality.
function getSleepRegenMultiplier() {
    return isSleeping() ? getSleepQuality() : 1;
}

function runSleepProduction(diff) {
    if (actionStates.sleep !== Activity.Active) return;

    const quality = getSleepQuality();
    const weatherMultiplier = typeof getGameWeatherActionMultiplier === "function"
        ? getGameWeatherActionMultiplier("sleep")
        : 1;
    const sleepDiff = Math.max(0, Number(diff) || 0) * weatherMultiplier;

    // Sleep removes SleepQuality sleepyness every second.
    const drained = quality * sleepDiff * getGlobalPropertyMultiplier("sleepRegen");
    player.sleepyness = clampSleepyness(
        (Number(player.sleepyness) || 0) - drained
    );

    // Sleeping is how DreamMastery is trained.
    if (player.dreammastery) player.dreammastery.addexp(sleepDiff);

    // A deep sleep also trains Insight and Soul: SleepQuality / 2 exp each.
    const statExp = (quality / 2) * sleepDiff;
    if (player.ins) player.ins.addexp(statExp);
    if (player.sou) player.sou.addexp(statExp);

    // A good dream can permanently raise one random skill's potential.
    tryDreamPotentialGain(sleepDiff);

    trySleepTileDiscovery(sleepDiff);
}

const SLEEP_TILE_DISCOVERY_SECONDS = 60;
let sleepTileDiscoveryElapsed = 0;
let sleepTileDiscoveryAwarded = false;

function resetSleepTileDiscovery() {
    sleepTileDiscoveryElapsed = 0;
    sleepTileDiscoveryAwarded = false;
}

function trySleepTileDiscovery(seconds) {
    if (sleepTileDiscoveryAwarded) return;
    sleepTileDiscoveryElapsed += Math.max(0, Number(seconds) || 0);
    if (sleepTileDiscoveryElapsed < SLEEP_TILE_DISCOVERY_SECONDS) return;

    sleepTileDiscoveryAwarded = true;
    if (!window.mapView
        || typeof window.mapView.discoverOneNewTile !== "function"
        || typeof currentTile === "undefined"
        || !currentTile) {
        return;
    }

    const discovery = window.mapView.discoverOneNewTile(
        currentTile.x,
        currentTile.y,
        12
    );
    if (!discovery) return;

    logMessage("You dream of a distant place: " + discovery.name
        + " at X: " + discovery.x + ", Y: " + discovery.y + ".");
    if (typeof window.mapView.refresh === "function") {
        window.mapView.refresh();
    }
}

// --- Hearthfire buff ------------------------------------------------------
// A completed Campfire on the current tile grants Hearthfire. The buff has
// Quality * Rarity stacks and burns 1 Stick + 1 Leaf every 50 seconds.
const HEARTHFIRE_STACK_REGEN_BONUS = 0.05;
const HEARTHFIRE_STACK_SLEEP_BONUS = 0.05;
const HEARTHFIRE_FUEL_INTERVAL_SECONDS = 50;
const HEARTHFIRE_FUEL_STICKS = 1;
const HEARTHFIRE_FUEL_LEAVES = 1;
const HEARTHFIRE_ASH_PER_SECOND = 0.01;

let hearthfireStacks = 0;
let hearthfireFuelElapsed = 0;
let hearthfireActiveCampfireUid = null;

function getHearthfireRegenMultiplier() {
    return 1 + Math.max(0, hearthfireStacks) * HEARTHFIRE_STACK_REGEN_BONUS;
}

function getHearthfireSleepMultiplier() {
    return 1 + Math.max(0, hearthfireStacks) * HEARTHFIRE_STACK_SLEEP_BONUS;
}

function clearHearthfire(silent) {
    const wasActive = hearthfireStacks > 0;
    hearthfireStacks = 0;
    hearthfireFuelElapsed = 0;
    hearthfireActiveCampfireUid = null;

    if (!silent && wasActive) {
        logMessage("The Hearthfire fades away.");
    }
}

function getHearthfireStatus() {
    if (!(hearthfireStacks > 0)) return null;

    const regenBonus = round2(
        hearthfireStacks * HEARTHFIRE_STACK_REGEN_BONUS * PERCENT
    );
    const sleepBonus = round2(
        hearthfireStacks * HEARTHFIRE_STACK_SLEEP_BONUS * PERCENT
    );
    const nextFuel = Math.max(
        0,
        HEARTHFIRE_FUEL_INTERVAL_SECONDS - hearthfireFuelElapsed
    );

    const lines = [
        "<b>Hearthfire</b>",
        "Stacks: " + round2(hearthfireStacks),
    ];

    const campfireInfo = typeof getBestCampfireOnTile === "function"
        ? getBestCampfireOnTile(currentTile)
        : null;
    if (campfireInfo
        && typeof getBuildingRarityId === "function"
        && typeof getRarityLabel === "function") {
        lines.push(
            "Campfire: Q" + round2(campfireInfo.building.quality)
            + " | " + getRarityLabel(getBuildingRarityId(campfireInfo.building))
        );
    }

    lines.push(
        "HP, Mana and SP regen: +" + regenBonus + "%",
        "Sleep quality: +" + sleepBonus + "%",
        "Ash: +" + HEARTHFIRE_ASH_PER_SECOND + "/s while burning",
        "Fuel: " + HEARTHFIRE_FUEL_STICKS + " Stick + "
            + HEARTHFIRE_FUEL_LEAVES + " Leaf every "
            + HEARTHFIRE_FUEL_INTERVAL_SECONDS + " seconds.",
        "Next fuel in: " + round2(nextFuel) + "s"
    );

    return {
        id: "hearthfire",
        kind: "buff",
        name: "Hearthfire",
        color: "#ff9a1f",
        icon: "fa-fire",
        stacks: hearthfireStacks,
        tooltip: lines.join("<br>"),
    };
}

function getHearthfireFuelUnits() {
    const sticks = resources[RESOURCE_IDS.STICKS];
    const leaves = resources[RESOURCE_IDS.LEAVES];
    const stickAmount = sticks ? Math.max(0, Number(sticks.amount) || 0) : 0;
    const leafAmount = leaves ? Math.max(0, Number(leaves.amount) || 0) : 0;

    return Math.min(
        Math.floor(stickAmount / HEARTHFIRE_FUEL_STICKS),
        Math.floor(leafAmount / HEARTHFIRE_FUEL_LEAVES)
    );
}

// Ash is a slow by-product of a burning Hearthfire. It accumulates only while
// the campfire is active, i.e. has fuel and grants its buff.
function produceHearthfireAsh(seconds) {
    if (!(hearthfireStacks > 0)) return;
    if (!(seconds > 0)) return;
    addResource(RESOURCE_IDS.ASH, HEARTHFIRE_ASH_PER_SECOND * seconds);
}

function consumeHearthfireFuel(intervals) {
    const sticks = resources[RESOURCE_IDS.STICKS];
    const leaves = resources[RESOURCE_IDS.LEAVES];
    const available = getHearthfireFuelUnits();
    const consumed = Math.min(intervals, available);

    if (consumed > 0) {
        sticks.amount = round2(Math.max(
            0,
            (Number(sticks.amount) || 0) - consumed * HEARTHFIRE_FUEL_STICKS
        ));
        leaves.amount = round2(Math.max(
            0,
            (Number(leaves.amount) || 0) - consumed * HEARTHFIRE_FUEL_LEAVES
        ));
    }

    return consumed;
}

function runHearthfireProduction(diff) {
    const seconds = Math.max(0, Number(diff) || 0);
    if (seconds <= 0) return;

    // The character must actually be standing on the tile, not travelling.
    if (typeof isTraveling === "function" && isTraveling()) {
        clearHearthfire();
        return;
    }

    const campfireInfo = typeof getBestCampfireOnTile === "function"
        ? getBestCampfireOnTile(currentTile)
        : null;

    if (!campfireInfo || campfireInfo.stacks <= 0) {
        clearHearthfire();
        return;
    }

    // A cold campfire cannot light without at least one full fuel payment.
    if (!(hearthfireStacks > 0) && getHearthfireFuelUnits() < 1) {
        clearHearthfire(true);
        return;
    }

    // Keep the fuel interval running when the best campfire on the tile
    // changes; only leaving the tile resets it.
    if (hearthfireActiveCampfireUid !== campfireInfo.building.uid) {
        hearthfireActiveCampfireUid = campfireInfo.building.uid;
    }

    hearthfireStacks = campfireInfo.stacks;

    // Only the time actually covered by available fuel produces Ash. This
    // prevents a long background tick from paying Ash after the fire is out.
    const fuelSeconds = getHearthfireFuelUnits() * HEARTHFIRE_FUEL_INTERVAL_SECONDS;
    produceHearthfireAsh(Math.min(seconds, fuelSeconds));

    hearthfireFuelElapsed += seconds;

    const intervals = Math.floor(
        hearthfireFuelElapsed / HEARTHFIRE_FUEL_INTERVAL_SECONDS
    );
    if (intervals <= 0) return;

    const consumed = consumeHearthfireFuel(intervals);
    hearthfireFuelElapsed -= consumed * HEARTHFIRE_FUEL_INTERVAL_SECONDS;

    if (consumed < intervals) {
        logMessage("The campfire burns out: not enough sticks and leaves.");
        clearHearthfire(true);
        return;
    }

    // The last payment kept the previous interval alive. Without fuel for the
    // next interval the campfire goes out now instead of granting it for free.
    if (getHearthfireFuelUnits() < 1) {
        logMessage("The campfire burns out.");
        clearHearthfire(true);
    }
}

// 1 / (100 - luck / 10) per second of sleep. Guarded so it never leaves 0..1.
function getSleepPotentialChance() {
    const luck = Math.max(0, getEffectiveLevel("luck") || 0);
    const denominator = Math.max(
        1,
        SLEEP_POTENTIAL_CHANCE_BASE - luck / SLEEP_POTENTIAL_LUCK_DIVISOR
    );
    const baseChance = Math.min(1, 1 / denominator);
    const dreamCatcherMultiplier = typeof getDreamCatcherSleepEventMultiplier === "function"
        ? getDreamCatcherSleepEventMultiplier(currentTile)
        : 1;
    return Math.min(1, baseChance * dreamCatcherMultiplier);
}

// Every Skill on the character, discovered dynamically: skills added in the
// future are included automatically, stats (Stat class) are never included.
function getPotentialSkills() {
    if (!player) return [];

    return Object.keys(player)
        .map(function (key) { return player[key]; })
        .filter(function (value) { return value instanceof Skill; });
}

function tryDreamPotentialGain(diff) {
    const seconds = Math.max(0, Number(diff) || 0);
    if (seconds <= 0) return;

    // Convert the per-second chance into one roll for the whole tick.
    const chancePerSecond = getSleepPotentialChance();
    const chance = 1 - Math.pow(1 - chancePerSecond, seconds);
    if (Math.random() >= chance) return;

    const skills = getPotentialSkills();
    if (skills.length === 0) return;

    const skill = skills[Math.floor(Math.random() * skills.length)];
    const requested = getSleepQuality();
    const gained = increasePotential(skill, getMaxPotential() * requested / PERCENT);

    if (gained > 0) {
        logMessage("You dream about " + skill.name
            + " and its potential grows by " + round2(gained) + "%");
    } else {
        logMessage("You dream about " + skill.name
            + ", but its potential is already at maximum");
    }
}

function getMainMenuText() {
    let text = document.getElementById("mainmenutext");
    if (text) return text;

    // The coordinates live in their own span, so the status icons in the same
    // bar survive the per-tick text update.
    text = document.createElement("span");
    text.id = "mainmenutext";
    text.className = "mainmenutext";
    mainMenu.insertBefore(text, mainMenu.firstChild);
    return text;
}

function updateMenuStatus() {
    const travelStatus = activeTravel
        ? " Traveling. Time left: " + formatTravelTime(activeTravel.remaining) + "."
        : "";
    getMainMenuText().innerHTML = "Coordinates " + currentTile.x + ", " + currentTile.y + ". Scouted " + round2(currentTile.revealed) + "% and thereis " + round2(currentTile.investigated) + "% explored. Search units: " + round2(currentTile.hiddenstuff) + "." + travelStatus;
}

function updateCoreStatsGUI() {
    CORE_STAT_NAMES.forEach(function (statName) {
        const stat = player[statName];
        updateSkillGUI(statName, stat.lvl, stat.exp, stat.description, stat.potential);
    });
}

function updateLearnedSkillsGUI() {
    const skillBars = document.getElementsByClassName('skillsbar');
    for (let index = CORE_STAT_COUNT; index < skillBars.length; index++) {
        const skill = LEARNED_SKILLS.find(function (entry) {
            return entry.barId === skillBars[index].id;
        });
        if (!skill) continue;

        const playerSkill = player[skill.key];
        const descriptionSkill = player[skill.descriptionKey];
        if (!playerSkill || !descriptionSkill) continue;

        updateSkillGUI(
            skill.label,
            playerSkill.lvl,
            playerSkill.exp,
            descriptionSkill.description,
            playerSkill.potential
        );
    }
}

function removeStaleTooltips() {
    const elements = document.getElementsByClassName("tooltip");
    while (elements.length > 1) elements[0].remove();
}
function calculateStats(){
    player.maxhp = round2(Math.pow((getEffectiveLevel("str") + getEffectiveLevel("vit") * 3 + getEffectiveLevel("sou")), (1.01 + (0.01 * player.lvl))) * getGlobalPropertyMultiplier("maxhp"));
    player.maxmana = round2(Math.pow((getEffectiveLevel("int") * 2 + getEffectiveLevel("sou") + getEffectiveLevel("ins") * 2), (1.01 + (0.01 * player.lvl))) * getGlobalPropertyMultiplier("maxmana"));
    player.maxstamina = round2(Math.pow((getEffectiveLevel("str") + getEffectiveLevel("agi") +  getEffectiveLevel("vit") * 2 + getEffectiveLevel("sou")), (1.01 + (0.01 * player.lvl))) * getGlobalPropertyMultiplier("maxsp"));
    player.maxHunger = round2(getHungerMax());
    if (player.hunger > player.maxHunger) {player.hunger = player.maxHunger};
    if (player.hp > player.maxhp) {player.hp = player.maxhp};
    if (player.mana > player.maxmana) {player.mana = player.maxmana};
    if (player.stamina > player.maxstamina) {player.stamina = player.maxstamina};
    //updateGUI();
    }



function updateSkillGUI(skillName, lvl, exp, description, potential) {
    const skillKey = getSkillBarKey(skillName);
    let place = document.getElementById('skillsplace'+skillKey);
    let bar = document.getElementById('skillbar'+skillKey);
    if (!place || !bar) {
        // A save can contain a skill whose bar was not rebuilt yet. Create it
        // instead of throwing during loadGame, which would leave the whole
        // inventory unrendered.
        if (typeof createSkillBar === "function") createSkillBar(skillName);
        place = document.getElementById('skillsplace'+skillKey);
        bar = document.getElementById('skillbar'+skillKey);
    }
    if (!place || !bar || !place.childNodes || !place.childNodes[0]) return;

    const experienceRequired = getExperienceRequiredForLevel(lvl);
    place.childNodes[0].nodeValue = skillName+ " LVL:" + lvl + " EXP remain:" + round2(round2(exp / experienceRequired) * PERCENT) + "%"; //double dounded because paranoid
    bar.style.width = (PERCENT - PERCENT*(exp/experienceRequired)) + '%';

    // Clothing bonuses are listed under the usual level/exp line, but only
    // when something equipped actually affects this stat or skill.
    const clothingBonuses = getEquippedPropertyTooltipHtml(skillKey);
    const potentialValue = Math.max(0, Number(potential) || 0);
    const currentPotential = round2(potentialValue);
    const maxPotential = round2(getMaxPotential());
    const minPotential = round2(getMinPotential());
    const potentialLabel = currentPotential + "% / " + maxPotential + "%";
    // Learnable skills have a matching achievement node; stats do not, and the
    // helper returns nothing for them.
    const achievementHint = typeof getAchievementTooltipHintHtml === "function"
        ? getAchievementTooltipHintHtml("skill", skillKey)
        : "";
    const tooltip = description + "<br> LVL:" + lvl + " EXP remain:" + round2(exp)
        + "<br>Potential: " + potentialLabel
        + "<br>Minimum potential: " + minPotential + "%"
        + (clothingBonuses ? "<br>" + clothingBonuses : "")
        + achievementHint;
    place.setAttribute('data-tooltip', tooltip);
// $('#skillsbar' + skillname).contents()[0].nodeValue = skillname + " LVL:" + lvl + " EXP remain:" + exp;
//    document.getElementById('skillsbar'+ skillname).= skillname + " LVL:" + lvl + " EXP remain:" + exp;

}

function runPhotosynthesisHunger(diff) {
    const level = typeof getPhotosynthesisLevel === "function"
        ? getPhotosynthesisLevel()
        : 0;
    if (level <= 0) return;
    if (typeof gameTime === "undefined"
        || typeof gameMinutesToDateTime !== "function"
        || typeof isGameNight !== "function") {
        return;
    }

    const dateTime = gameMinutesToDateTime(gameTime.totalMinutes);
    if (isGameNight(dateTime.minuteOfDay)) return;

    const weather = typeof getGameWeather === "function"
        ? getGameWeather()
        : null;
    if (!weather || (weather.id !== "clear" && weather.id !== "partly-cloudy")) {
        return;
    }

    const seconds = Math.max(0, Number(diff) || 0);
    const reduction = level * seconds;
    if (reduction <= 0) return;

    player.hunger = round2(Math.max(
        -100,
        getRawHungerValue() - reduction
    ));
    if (player.hunger <= 0) player.autoEatActive = false;
}

// Quartermaster habits are tracked per habit id. Several habits can share the
// same action (Sticks and Leaves both use Forage), so stopping one habit must
// not stop an action another active habit still needs.
const quartermisterAutoStates = {};

function getQuartermisterAutoAction(habit) {
    return habit && typeof getAction === "function"
        ? getAction(habit.actionId)
        : null;
}

function isQuartermisterActionNeeded(habit) {
    if (!habit) return false;
    if (getQuartermisterTarget(habit.id) <= 0) return false;
    if (getQuartermisterResourceAmount(habit) > getQuartermisterTarget(habit.id)) {
        return false;
    }
    return isQuartermisterActionAvailable(habit);
}

function isQuartermisterActionNeededByOtherHabit(actionId, exceptHabitId) {
    return getQuartermisterHabits().some(function (habit) {
        if (habit.id === exceptHabitId) return false;
        if (habit.actionId !== actionId) return false;
        return isQuartermisterActionNeeded(habit);
    });
}

function startQuartermisterAutoAction(habit) {
    if (!habit || quartermisterAutoStates[habit.id]) return false;
    if (typeof isCombatActive === "function" && isCombatActive()) return false;
    if (typeof isTraveling === "function" && isTraveling()) return false;
    if (typeof isNpcDialogueActive === "function"
        && isNpcDialogueActive()) return false;

    const action = getQuartermisterAutoAction(habit);
    if (!action || !isQuartermisterActionAvailable(habit)) return false;

    // The action may already be running for another Quartermaster habit
    // (Sticks and Leaves both use Forage). Register this habit as an owner
    // only when the action is already managed; a manually started action is
    // left alone and is taken over after it stops.
    if (isActionActive(action.id)) {
        const managed = getQuartermisterHabits().some(function (entry) {
            return quartermisterAutoStates[entry.id]
                && entry.actionId === action.id;
        });
        if (managed) quartermisterAutoStates[habit.id] = true;
        return true;
    }

    if (typeof actionsCount !== "undefined" && actionsCount <= 0) return false;

    if (typeof startTimedAction === "function"
        && startTimedAction(action, { remember: false })) {
        quartermisterAutoStates[habit.id] = true;
        return true;
    }
    return false;
}

function stopQuartermisterAutoAction(habitId) {
    delete quartermisterAutoStates[habitId];
    const habit = getQuartermisterHabit(habitId);
    const action = getQuartermisterAutoAction(habit);
    if (!action || !isActionActive(action.id)) return;
    if (isQuartermisterActionNeededByOtherHabit(action.id, habitId)) return;
    if (typeof stopTimedAction === "function") {
        stopTimedAction(action);
    }
}

function updateQuartermisterAutomation(diff) {
    if (typeof QUARTERMISTER_TECHNOLOGY === "undefined"
        || QUARTERMISTER_TECHNOLOGY.level < 1) {
        return;
    }
    if (typeof isOfflineSimulationRunning === "function"
        && isOfflineSimulationRunning()) {
        return;
    }
    if (typeof isCombatActive === "function" && isCombatActive()) return;
    if (typeof isTraveling === "function" && isTraveling()) return;
    if (typeof isNpcDialogueActive === "function"
        && isNpcDialogueActive()) return;

    if (typeof updateQuartermisterStatusLabels === "function") {
        updateQuartermisterStatusLabels();
    }

    // Drop states whose action was stopped or whose target is satisfied.
    Object.keys(quartermisterAutoStates).forEach(function (habitId) {
        const habit = getQuartermisterHabit(habitId);
        const action = getQuartermisterAutoAction(habit);
        if (!habit || !action || !isActionActive(action.id)
            || !isQuartermisterActionNeeded(habit)) {
            stopQuartermisterAutoAction(habitId);
        }
    });

    // Rest and sleep are recovery and must keep running.
    const resting = ACTIONS.some(function (action) {
        return action.kind === ACTION_KIND.Timed
            && isActionActive(action.id)
            && typeof isRestorationAction === "function"
            && isRestorationAction(action);
    });
    if (resting) return;

    // Fill every free action slot with the first needed resources. Habits that
    // share an already running action are registered without a new slot.
    const habits = getQuartermisterHabits();
    for (let index = 0; index < habits.length; index += 1) {
        const habit = habits[index];
        if (quartermisterAutoStates[habit.id]) continue;
        if (!isQuartermisterActionNeeded(habit)) continue;
        startQuartermisterAutoAction(habit);
    }
}

function productionLoop(diff, options) {
    if (diff == null) diff = 1;
    diff = Number(diff);
    if (!Number.isFinite(diff) || diff < 0) diff = 0;

    if (actionStates.sleep !== Activity.Active) {
        resetSleepTileDiscovery();
    }

    // No mana cost exists yet; a net mana loss during the tick is treated as
    // spending so future mana costs feed hunger automatically.
    const manaBefore = Number(player.mana) || 0;
    const skipManaRegen = !!(options && options.skipManaRegen);
    const skipRegenHunger = !!(options && options.skipRegenHunger);

    // Remember whether the tick started with low stamina before regeneration
    // fills it. Auto rest uses this so huge regen does not hide exhaustion.
    if (typeof autoRestRequested !== "undefined") {
        autoRestRequested = typeof getAutoRestStaminaThreshold === "function"
            && player.stamina <= getAutoRestStaminaThreshold()
            && player.stamina < player.maxstamina;
    }

    runHearthfireProduction(diff);
    const previousRegenHungerSuppressed = regenHungerSuppressed;
    regenHungerSuppressed = skipRegenHunger;
    try {
        staminaRegen(diff);
        hpRegen(diff);
    } finally {
        regenHungerSuppressed = previousRegenHungerSuppressed;
    }
    if (!skipManaRegen) {
        if (typeof tryAutoFocusMana === "function") tryAutoFocusMana();
        manaRegen(diff);
    }
    runPhotosynthesisHunger(diff);
    updateDayDreamUnlock(diff);
    if (typeof tryStartBullyCombat === "function") {
        tryStartBullyCombat();
    }
    runTravelProduction(diff);
    runActiveActions(diff);
    if (typeof updateAssPoison === "function") updateAssPoison(diff);
    if (typeof updateCombat === "function") updateCombat(diff);
    if (typeof checkPlayerDeath === "function") {
        checkPlayerDeath("Your body gave out.");
    }

    const manaAfter = Number(player.mana) || 0;
    if (manaAfter < manaBefore) {
        trackHungerSpending("mana", manaBefore - manaAfter);
    }

    if (typeof flushPendingFocusSkipTime === "function") {
        flushPendingFocusSkipTime();
    }
    const offlineSimulation = typeof isOfflineSimulationRunning === "function"
        && isOfflineSimulationRunning();
    if (typeof runPlayerBehavior === "function") {
        // Offline time skips must be able to start and advance actions too,
        // otherwise a save with no running action produces nothing while the
        // clock is fast-forwarded.
        runPlayerBehavior("tick", offlineSimulation
            ? { allowOfflineSimulation: true }
            : undefined);
    }
    // TileHabits is covered by the regular behavior chain above during an
    // offline skip, so the offline-only pass is used for live ticks only.
    if (!offlineSimulation
        && typeof runTileHabitOfflineBehavior === "function") {
        runTileHabitOfflineBehavior();
    }
    if (typeof autoRestRequested !== "undefined") {
        autoRestRequested = false;
    }
    // Automatic action switches happen at the end of the tick, after the
    // regular auto-focus check. Check once more so a newly started non-rest
    // action can use Focus immediately instead of waiting for the next tick.
    if (!skipManaRegen && typeof tryAutoFocusMana === "function") {
        tryAutoFocusMana();
    }
}

// Fast-forwards the whole simulation by `seconds`. Used by instant actions
// such as Focus: active actions, regeneration, hunger, starvation, sleep
// pressure and the game clock all advance exactly as they would in mainLoop.
// Focus passes skipManaRegen so the skipped time never refills mana.
// Long periods are processed in slices: while a timed action is running the
// slice stays short so the action (and the behavior that may switch it) reacts
// quickly; idle time is consumed in a few large slices so a very long offline
// period does not turn into thousands of ticks.
const SIMULATION_ACTIVE_SLICE_SECONDS = 300;
const SIMULATION_IDLE_MAX_SLICE_SECONDS = 18000;

function hasAnyActiveTimedAction() {
    if (typeof ACTIONS === "undefined" || typeof actionStates === "undefined"
        || typeof Activity === "undefined" || typeof ACTION_KIND === "undefined") {
        return false;
    }
    for (let index = 0; index < ACTIONS.length; index += 1) {
        const action = ACTIONS[index];
        if (action && action.kind === ACTION_KIND.Timed
            && actionStates[action.id] === Activity.Active) {
            return true;
        }
    }
    return false;
}

function getSimulationSliceSeconds(total, hasActiveAction) {
    if (hasActiveAction) return SIMULATION_ACTIVE_SLICE_SECONDS;
    return Math.max(
        SIMULATION_ACTIVE_SLICE_SECONDS,
        Math.min(SIMULATION_IDLE_MAX_SLICE_SECONDS, total / 200)
    );
}

// Skipped time is not watched by the player, so ambient flavour (NPC chatter)
// must not be written to the log for it. Focus, auto-Focus flushes, Time Shift
// and offline catch-up all pass through simulateTimePassage, which raises this
// depth for the whole (possibly chunked) skip.
var timeSkipSimulationDepth = 0;

function isTimeSkipSimulationRunning() {
    return timeSkipSimulationDepth > 0;
}

function simulateTimePassage(seconds, options) {
    const value = Math.max(0, Number(seconds) || 0);
    if (!Number.isFinite(value) || value <= 0) return;

    let remaining = value;
    timeSkipSimulationDepth += 1;
    try {
        while (remaining > 0.0001) {
            const slice = Math.min(
                remaining,
                getSimulationSliceSeconds(value, hasAnyActiveTimedAction())
            );
            remaining = round2(remaining - slice);

            updateSleepyness(slice);
            tryFallAsleep(slice);
            productionLoop(slice, options);
            updateAutoHungerEating();
            updateHungerStarvationTick(slice);
            if (typeof advanceGameClock === "function") {
                advanceGameClock(slice, { skipBanner: true });
            }
            if (typeof processAutomaticBuildings === "function") {
                processAutomaticBuildings();
            }
            if (typeof processBookKnowledgeXp === "function") {
                processBookKnowledgeXp();
            }
            if (typeof updateDrama === "function") updateDrama(slice);
        }
    } finally {
        timeSkipSimulationDepth -= 1;
    }
    if (!options || options.skipGUI !== true) {
        updateGUI();
        if (typeof refreshActionButtons === "function") {
            refreshActionButtons(true);
        }
    }
}

// --- offline catch-up ------------------------------------------------------
// A save can be days, months or years behind. Replaying every tick of such an
// absence is slow and repetitive, so long skips are handled hierarchically:
//
//   1. one full game day is simulated normally (the "reference day");
//   2. the measured deltas of that day are replayed for the remaining whole
//      days, scaled by the skill growth of the reference day;
//   3. the replay walks the tail in year, then month, then day steps, and the
//      leftover seconds are simulated normally.
//
// Replicated steps never run production loops with a huge diff, so the recent
// gathering safeguards (capGatheringSeconds / GATHERING_MAX_SECONDS_PER_LOOP /
// resolvePerSecondResourceRolls) keep applying to everything that is actually
// simulated.
const OFFLINE_DAY_SECONDS = GAME_MINUTES_PER_DAY / GAME_MINUTES_PER_REAL_SECOND;
const OFFLINE_MONTH_DAYS = 30;
const OFFLINE_YEAR_DAYS = 365;
// Replicated gains grow with the levels gained on the reference day, but the
// square root and this cap keep a multi-year catch-up from snowballing.
const OFFLINE_GROWTH_EXPONENT = 0.5;
const OFFLINE_GROWTH_MIN = 0.5;
const OFFLINE_GROWTH_MAX = 3;

// True while a copied chunk is advancing the clock. Daily NPC work that would
// otherwise repeat for every copied day (and double the replicated results)
// checks this flag.
var offlineBulkReplicationRunning = false;

function isOfflineBulkReplicationRunning() {
    return offlineBulkReplicationRunning === true;
}

function isOfflineBulkSimulationApplicable(totalSeconds) {
    const total = Number(totalSeconds);
    return Number.isFinite(total) && total > OFFLINE_DAY_SECONDS;
}

function getOfflineProgressEntryKeys() {
    const keys = [];
    if (typeof CORE_STAT_NAMES !== "undefined") {
        CORE_STAT_NAMES.forEach(function (key) { keys.push(key); });
    }
    if (typeof LEARNABLE_SKILL_KEYS !== "undefined") {
        LEARNABLE_SKILL_KEYS.forEach(function (key) {
            if (keys.indexOf(key) === -1) keys.push(key);
        });
    }
    return keys;
}

// Experience entries store the remaining progress of the current level, and a
// level-up refills it. Converting to lifetime experience makes the delta of a
// simulated day meaningful and repeatable through addexp().
function getOfflineEntryTotalExperience(entry) {
    if (!entry || typeof getExperienceRequiredForLevel !== "function") return 0;
    const level = Math.max(1, Math.floor(Number(entry.lvl) || 1));
    let total = 0;
    for (let value = 1; value < level; value += 1) {
        total += getExperienceRequiredForLevel(value);
    }
    const remaining = Number(entry.exp);
    if (Number.isFinite(remaining)) {
        total += Math.max(0, getExperienceRequiredForLevel(level) - remaining);
    }
    return total;
}

function getOfflineCharacterTotalExperience(character) {
    if (!character || typeof getCharacterExperienceRequiredForLevel !== "function") {
        return 0;
    }
    const level = Math.max(1, Math.floor(Number(character.lvl) || 1));
    let total = 0;
    for (let value = 1; value < level; value += 1) {
        total += getCharacterExperienceRequiredForLevel(value);
    }
    total += Math.max(0, Number(character.exp) || 0);
    return total;
}

function captureOfflineProgressEntries(owner) {
    const entries = {};
    getOfflineProgressEntryKeys().forEach(function (key) {
        const entry = owner ? owner[key] : null;
        if (!entry) return;
        entries[key] = {
            exp: getOfflineEntryTotalExperience(entry),
            level: Math.max(1, Math.floor(Number(entry.lvl) || 1)),
            potential: Number(entry.potential),
        };
    });
    return entries;
}

// addexp() scales incoming experience by potential / maxPotential. The stored
// exp values are already in those scaled units, so the measured delta is
// converted back to raw input before it is fed through the pipeline again.
function getOfflineSnapshotPotentialRate(entrySnapshot) {
    const potential = Number(entrySnapshot && entrySnapshot.potential);
    const maximum = typeof getMaxPotential === "function"
        ? Number(getMaxPotential())
        : 0;
    if (!(potential > 0) || !(maximum > 0)) return 1;
    return Math.min(1, potential / maximum);
}

function captureOfflineProgressSnapshot() {
    const snapshot = {
        entries: captureOfflineProgressEntries(player),
        resources: {},
        npcs: [],
        player: {
            exp: getOfflineCharacterTotalExperience(player),
            hunger: Number(player && player.hunger) || 0,
            stamina: Number(player && player.stamina) || 0,
        },
        research: null,
    };

    Object.keys(resources).forEach(function (resourceId) {
        const stack = resources[resourceId];
        if (!stack) return;
        snapshot.resources[resourceId] = {
            amount: Number(stack.amount) || 0,
            quality: Number(stack.quality) || RESOURCE_DEFAULT_QUALITY,
        };
    });

    if (typeof npcs !== "undefined" && Array.isArray(npcs)) {
        snapshot.npcs = npcs.map(function (npc) {
            return {
                uid: npc.uid,
                entries: captureOfflineProgressEntries(npc),
                mood: Number(npc.mood) || 0,
                favor: Number(npc.favor) || 0,
                boredom: Number(npc.boredom) || 0,
                happy: Number(npc.happy) || 0,
                angryOmeter: Number(npc.angryOmeter) || 0,
            };
        });
    }

    if (typeof activeResearchTechnology !== "undefined"
        && activeResearchTechnology) {
        snapshot.research = {
            name: activeResearchTechnology.name,
            points: Number(activeResearchTechnology.researchPoints) || 0,
        };
    }

    return snapshot;
}

function getOfflineProgressDelta(before, after) {
    const delta = {
        entries: {},
        resources: {},
        npcs: [],
        player: {
            exp: 0,
            hunger: 0,
            stamina: 0,
        },
        research: 0,
        growthKeys: [],
    };

    Object.keys(after.entries).forEach(function (key) {
        const previous = before.entries[key];
        const gained = after.entries[key].exp - (previous ? previous.exp : 0);
        if (!(gained > 0)) return;
        const rate = getOfflineSnapshotPotentialRate(after.entries[key]);
        delta.entries[key] = rate > 0 ? gained / rate : gained;
        delta.growthKeys.push(key);
    });

    // Only gains are replayed. Consumption is not repeated because the items,
    // buildings or research it paid for are not replayed either; draining a
    // whole year of inputs into nothing would be worse than a slightly
    // generous resource balance.
    Object.keys(after.resources).forEach(function (resourceId) {
        const previous = before.resources[resourceId];
        const gained = after.resources[resourceId].amount
            - (previous ? previous.amount : 0);
        if (!(gained > 0)) return;
        delta.resources[resourceId] = {
            amount: gained,
            quality: after.resources[resourceId].quality,
        };
    });

    delta.player.exp = Math.max(0, after.player.exp - before.player.exp);
    delta.player.hunger = after.player.hunger - before.player.hunger;
    delta.player.stamina = after.player.stamina - before.player.stamina;

    const previousNpcs = {};
    before.npcs.forEach(function (npc) {
        previousNpcs[String(npc.uid)] = npc;
    });
    after.npcs.forEach(function (npc) {
        const previous = previousNpcs[String(npc.uid)];
        if (!previous) return;
        const npcDelta = {
            uid: npc.uid,
            entries: {},
            mood: npc.mood - previous.mood,
            favor: npc.favor - previous.favor,
            boredom: npc.boredom - previous.boredom,
            happy: npc.happy - previous.happy,
            angryOmeter: npc.angryOmeter - previous.angryOmeter,
        };
        Object.keys(npc.entries).forEach(function (key) {
            const previousEntry = previous.entries[key];
            const gained = npc.entries[key].exp
                - (previousEntry ? previousEntry.exp : 0);
            if (!(gained > 0)) return;
            const rate = getOfflineSnapshotPotentialRate(npc.entries[key]);
            npcDelta.entries[key] = rate > 0 ? gained / rate : gained;
        });
        delta.npcs.push(npcDelta);
    });

    if (before.research && after.research
        && before.research.name === after.research.name) {
        delta.research = Math.max(
            0,
            before.research.points - after.research.points
        );
    }

    // Research progress awards its spent points as Science experience, and the
    // replication awards it again. Remove that part from the copied Science
    // gain so the replayed research does not train Science twice.
    if (delta.research > 0 && delta.entries.science > 0) {
        delta.entries.science = Math.max(
            0,
            delta.entries.science - delta.research
        );
        if (delta.entries.science <= 0) {
            delete delta.entries.science;
            delta.growthKeys = delta.growthKeys.filter(function (key) {
                return key !== "science";
            });
        }
    }

    return delta;
}

// Mirrors the multipliers that addexp() applies, so a measured gain is not
// multiplied a second time when it is fed back through the same pipeline.
function getOfflineExperienceGainDivisor(key) {
    let divisor = 1;
    const isStat = typeof CORE_STAT_NAMES !== "undefined"
        && CORE_STAT_NAMES.indexOf(key) !== -1;
    const propertyType = isStat ? "stat" : "skill";
    if (typeof getAscensionMultiplier === "function") {
        const ascension = Number(getAscensionMultiplier(propertyType));
        if (Number.isFinite(ascension) && ascension > 0) divisor *= ascension;
    }
    if (typeof getEquippedPropertyMultiplier === "function") {
        const multiplier = Number(
            getEquippedPropertyMultiplier(propertyType, key)
        );
        if (Number.isFinite(multiplier) && multiplier > 0) divisor *= multiplier;
    }
    return divisor > 0 ? divisor : 1;
}

function getOfflineSkillGrowthFactor(delta) {
    const keys = delta && Array.isArray(delta.growthKeys)
        ? delta.growthKeys
        : [];
    let baseline = 0;
    keys.forEach(function (key) {
        const entry = delta.entryBaseline ? delta.entryBaseline[key] : null;
        if (entry) baseline += entry;
    });
    if (!(baseline > 0)) return 1;

    let current = 0;
    keys.forEach(function (key) {
        const entry = player ? player[key] : null;
        if (!entry) return;
        current += Math.max(1, Math.floor(Number(entry.lvl) || 1));
    });

    const ratio = Math.max(0, current / baseline);
    const factor = Math.pow(ratio, OFFLINE_GROWTH_EXPONENT);
    return Math.min(OFFLINE_GROWTH_MAX, Math.max(OFFLINE_GROWTH_MIN, factor));
}

function applyOfflineReplicatedResearch(power) {
    let remaining = Math.max(0, Number(power) || 0);
    if (!(remaining > 0)) return;
    if (typeof activeResearchTechnology === "undefined") return;

    // A year of research can finish several levels; the loop is capped so a
    // pathological queue can never hang the load.
    for (let step = 0; step < 500 && remaining > 0; step += 1) {
        const technology = activeResearchTechnology;
        if (!technology) return;
        const before = Math.max(0, Number(technology.researchPoints) || 0);
        const levelCompleted = technology.applyResearchProgress(
            remaining,
            player
        );
        const spent = Math.max(
            0,
            before - Math.max(0, Number(technology.researchPoints) || 0)
        );
        remaining -= levelCompleted ? Math.max(spent, 1) : spent;
        if (!levelCompleted) return;
        handleCompletedResearchLevel(technology);
    }
}

function applyOfflineReplicatedChunk(delta, days) {
    const scale = Math.max(0, Number(days) || 0);
    if (!(scale > 0) || !delta) return 0;

    const growth = getOfflineSkillGrowthFactor(delta);
    const factor = scale * growth;

    Object.keys(delta.resources).forEach(function (resourceId) {
        const gain = delta.resources[resourceId].amount * factor;
        if (!(gain > 0) || typeof addResource !== "function") return;
        addResource(
            Number(resourceId),
            gain,
            delta.resources[resourceId].quality
        );
    });

    Object.keys(delta.entries).forEach(function (key) {
        const entry = player ? player[key] : null;
        const gain = delta.entries[key] * factor;
        if (!(gain > 0) || !entry || typeof entry.addexp !== "function") return;
        entry.addexp(gain / getOfflineExperienceGainDivisor(key));
    });

    if (delta.player.exp > 0 && typeof addPlayerExp === "function") {
        const multiplier = typeof getGlobalPropertyMultiplier === "function"
            ? Number(getGlobalPropertyMultiplier("characterExp")) || 1
            : 1;
        addPlayerExp(delta.player.exp * factor / multiplier);
    }

    if (player) {
        const maxHunger = Math.max(0, Number(player.maxHunger) || 0);
        if (delta.player.hunger !== 0 && maxHunger > 0) {
            player.hunger = round2(Math.max(
                0,
                Math.min(
                    maxHunger,
                    (Number(player.hunger) || 0) + delta.player.hunger * scale
                )
            ));
        }
        const maxStamina = Math.max(0, Number(player.maxstamina) || 0);
        if (delta.player.stamina !== 0 && maxStamina > 0) {
            player.stamina = round2(Math.max(
                0,
                Math.min(
                    maxStamina,
                    (Number(player.stamina) || 0) + delta.player.stamina * scale
                )
            ));
        }
    }

    delta.npcs.forEach(function (npcDelta) {
        const npc = typeof getNpcByUid === "function"
            ? getNpcByUid(npcDelta.uid)
            : null;
        if (!npc) return;

        Object.keys(npcDelta.entries).forEach(function (key) {
            const entry = npc[key];
            const gain = npcDelta.entries[key] * factor;
            if (!(gain > 0) || !entry || typeof entry.addexp !== "function") {
                return;
            }
            const adjusted = gain / getOfflineExperienceGainDivisor(key);
            if (typeof addNpcSkillExperience === "function") {
                addNpcSkillExperience(npc, entry, adjusted);
            } else {
                entry.addexp(adjusted);
            }
        });

        if (npcDelta.mood && typeof clampNpcMood === "function") {
            npc.mood = clampNpcMood(npc.mood + npcDelta.mood * scale);
        }
        if (npcDelta.favor && typeof adjustNpcFavor === "function") {
            adjustNpcFavor(npc, npcDelta.favor * scale);
        }
        // Boredom, happiness and the Angry-O-Meter are not replayed here:
        // advanceGameClock() already runs updateNpcsForGameHours() for every
        // copied day, so replaying the reference day's drift as well would
        // double their decay on load.
        if (typeof refreshNpcMoodDescription === "function") {
            refreshNpcMoodDescription(npc);
        }
    });

    if (delta.research > 0) {
        applyOfflineReplicatedResearch(delta.research * factor);
    }

    return growth;
}

// Entry point for load-time catch-up. Skips of at most one game day are
// simulated tick by tick as before; longer absences use the hierarchy above.
function simulateOfflineTimePassage(totalSeconds, options) {
    const total = Math.max(0, Number(totalSeconds) || 0);
    if (!Number.isFinite(total) || total <= 0) return;

    if (!isOfflineBulkSimulationApplicable(total)) {
        simulateTimePassage(total, options);
        return;
    }

    // The reference day must not swallow the whole saved backlog: the bulk
    // replay represents the skipped days, so start automatic building stamps
    // at the saved time instead of producing days of catch-up in day one.
    if (typeof syncAutomaticBuildingTimers === "function") {
        syncAutomaticBuildingTimers();
    }
    if (typeof syncBookKnowledgeXpTimer === "function") {
        syncBookKnowledgeXpTimer();
    }

    const before = captureOfflineProgressSnapshot();
    simulateTimePassage(OFFLINE_DAY_SECONDS, options);
    if (typeof playerDeathInProgress !== "undefined"
        && playerDeathInProgress) {
        return;
    }

    const after = captureOfflineProgressSnapshot();
    const delta = getOfflineProgressDelta(before, after);

    // Levels reached on the reference day become the growth baseline for the
    // replay, so a day spent training Mining makes every copied day worth more.
    delta.entryBaseline = {};
    delta.growthKeys.forEach(function (key) {
        const entry = after.entries[key];
        if (entry) delta.entryBaseline[key] = entry.level;
    });

    const remainingSeconds = Math.max(0, total - OFFLINE_DAY_SECONDS);
    const wholeDays = Math.floor(remainingSeconds / OFFLINE_DAY_SECONDS);
    const leftoverSeconds = remainingSeconds - wholeDays * OFFLINE_DAY_SECONDS;

    const chunks = [];
    let daysLeft = wholeDays;
    while (daysLeft >= OFFLINE_YEAR_DAYS) {
        chunks.push(OFFLINE_YEAR_DAYS);
        daysLeft -= OFFLINE_YEAR_DAYS;
    }
    while (daysLeft >= OFFLINE_MONTH_DAYS) {
        chunks.push(OFFLINE_MONTH_DAYS);
        daysLeft -= OFFLINE_MONTH_DAYS;
    }
    for (let index = 0; index < daysLeft; index += 1) chunks.push(1);

    chunks.forEach(function (days) {
        applyOfflineReplicatedChunk(delta, days);
        offlineBulkReplicationRunning = true;
        try {
            if (typeof advanceGameClock === "function") {
                advanceGameClock(days * OFFLINE_DAY_SECONDS, {
                    skipBanner: true,
                });
            }
        } finally {
            offlineBulkReplicationRunning = false;
        }
    });

    // The replayed chunks already covered the skipped days; move the stamps
    // forward so the next normal tick does not produce the same period again.
    if (typeof syncAutomaticBuildingTimers === "function") {
        syncAutomaticBuildingTimers();
    }
    if (typeof syncBookKnowledgeXpTimer === "function") {
        syncBookKnowledgeXpTimer();
    }

    if (leftoverSeconds > 0.5) {
        simulateTimePassage(leftoverSeconds, options);
    }

    if (!options || options.skipGUI !== true) {
        updateGUI();
        if (typeof refreshActionButtons === "function") {
            refreshActionButtons(true);
        }
    }
}

// --- passive book knowledge ------------------------------------------------
// Stored books teach their owner a little every in-game hour. The hourly tick
// follows the game-hour index, exactly like automatic buildings, so a time
// skip awards every elapsed hour at once. Offline bulk replay measures one
// reference day (including its hourly XP) and copies it for the skipped days;
// syncBookKnowledgeXpTimer() moves the stamp across those copied days so the
// same hours are never paid twice.
const BOOK_KNOWLEDGE_MAX_CATCHUP_HOURS = 24 * 30;

let lastBookKnowledgeXpHour = null;

function getBookKnowledgeHourIndex() {
    if (typeof gameTime === "undefined"
        || !Number.isFinite(Number(gameTime.totalMinutes))) {
        return 0;
    }
    return Math.floor(Number(gameTime.totalMinutes) / GAME_MINUTES_PER_HOUR);
}

function getBookKnowledgeXpPerHour() {
    if (typeof resources === "undefined" || !resources) return 0;
    const amountOf = function (resourceId) {
        const stack = resources[resourceId];
        return stack ? Math.max(0, Number(stack.amount) || 0) : 0;
    };
    return amountOf(RESOURCE_IDS.SCROLL) * SCROLL_KNOWLEDGE_XP_PER_HOUR
        + amountOf(RESOURCE_IDS.BOOK) * BOOK_KNOWLEDGE_XP_PER_HOUR
        + amountOf(RESOURCE_IDS.TOME) * TOME_KNOWLEDGE_XP_PER_HOUR;
}

function processBookKnowledgeXp() {
    const nowHour = getBookKnowledgeHourIndex();
    if (lastBookKnowledgeXpHour === null) {
        lastBookKnowledgeXpHour = nowHour;
        return;
    }
    if (nowHour <= lastBookKnowledgeXpHour) return;

    const hours = Math.min(
        nowHour - lastBookKnowledgeXpHour,
        BOOK_KNOWLEDGE_MAX_CATCHUP_HOURS
    );
    lastBookKnowledgeXpHour = nowHour;

    const perHour = getBookKnowledgeXpPerHour();
    if (!(perHour > 0)) return;
    if (player && player.bookscraft
        && typeof player.bookscraft.addexp === "function") {
        player.bookscraft.addexp(perHour * hours);
    }
}

function syncBookKnowledgeXpTimer() {
    lastBookKnowledgeXpHour = getBookKnowledgeHourIndex();
}

function runExploreProduction(diff) {
    if (actionStates.explore !== Activity.Active) return;
    if (currentTile.revealed >= EXPLORATION_COMPLETE) return;

    const distanceDivisor = 1 + Math.abs(currentTile.x + currentTile.y) / 10;
    currentTile.revealed = Math.min(EXPLORATION_COMPLETE, currentTile.revealed + EXPLORATION_PROGRESS_RATE * (Math.sqrt(getEffectiveLevel("per") * getEffectiveLevel("exploration"))) * diff / distanceDivisor * getActionEffectivenessMultiplier("explore"));
    if (currentTile.revealed >= EXPLORATION_COMPLETE && player) {
        player.hasFullyScoutedTile = true;
    }
    if (window.mapView && typeof window.mapView.refresh === "function") {
        window.mapView.refresh();
    }
    player.per.addexp(0.5 * diff);
    player.exploration.addexp(1 * diff);
}

const LAND_ROLLS = {
    0: [["water", 1]],
    1: [["water", 1]],
    2: [["water", 0.9], ["rocks", 1]],
    3: [["grass", 0.6], ["trees", 0.8], ["rocks", 1]],
    4: [["grass", 0.7], ["trees", 0.8], ["water", 0.95], ["rocks", 1]],
    5: [["trees", 0.6], ["grass", 0.85], ["rocks", 0.95], ["water", 1]],
    6: [["trees", 0.9], ["rocks", 0.95], ["water", 1]],
    7: [["grass", 0.4], ["trees", 0.2], ["rocks", 1]],
    8: [["rocks", 0.9], ["trees", 0.15], ["water", 1]],
    9: [["rocks", 0.7], ["water", 1]],
    10: [["rocks", 0.7], ["water", 0.9], ["grass", 1]],
    11: [["grass", 0.8], ["trees", 0.9], ["water", 1]],
    12: [["trees", 0.7], ["grass", 0.9], ["rocks", 1]],
    13: [["grass", 0.6], ["rocks", 1]],
    14: [["water", 0.5], ["grass", 0.8], ["trees", 0.95], ["rocks", 1]],
    15: [["trees", 0.9], ["grass", 0.95], ["water", 1]],
    16: [["rocks", 0.8], ["water", 1]],
    17: [["water", 0.8], ["rocks", 1]],
    18: [["water", 0.5], ["grass", 0.6], ["rocks", 1]],
    19: [["grass", 0.5], ["trees", 0.8], ["water", 1]],
    20: [["water", 0.9], ["grass", 1]],
    86: [["water", 0.6], ["grass", 0.9], ["trees", 1]],
    87: [["rocks", 0.9], ["water", 1]],
    88: [["rocks", 1]],
    89: [["trees", 0.9], ["grass", 0.95], ["rocks", 1]],
    90: [["trees", 0.9], ["grass", 0.95], ["rocks", 1]],
    91: [["grass", 0.8], ["trees", 0.9], ["water", 1]],
    92: [["water", 1]],
    93: [["rocks", 1]],
    94: [["rocks", 1]],
    95: [["rocks", 1]],
    96: [["rocks", 1]],
    97: [["water", 0.6], ["grass", 0.8], ["rocks", 1]],
    98: [["rocks", 1]],
    99: [["rocks", 1]],
};
const DEFAULT_LAND_ROLLS = [["grass", 0.6], ["trees", 0.8], ["rocks", 0.95], ["water", 1]];

function generateLand(tile) {
    if (!tile) return;

    const rolls = LAND_ROLLS[tile.type] || DEFAULT_LAND_ROLLS;
    const value = Math.random();
    const roll = rolls.find(([, threshold]) => value < threshold) || rolls[rolls.length - 1];
    const resource = roll[0];

    if (!tile.land) tile.land = { trees: 0, grass: 0, rocks: 0, water: 0 };
    landTotals[resource] += 1;
    tile.land[resource] += 1;
}

// Long offline ticks can ask for millions of generated lands, so large batches
// are sampled with binomial counts per land type instead of iterating every
// single roll. The distribution matches the per-roll version.
function addLandRolls(tile, attempts) {
    const count = Math.max(0, Math.floor(Number(attempts) || 0));
    if (count <= 0 || !tile) return;

    if (count <= HYBRID_EXACT_ROLL_LIMIT) {
        for (let index = 0; index < count; index++) generateLand(tile);
        return;
    }

    const rolls = LAND_ROLLS[tile.type] || DEFAULT_LAND_ROLLS;
    if (!tile.land) tile.land = { trees: 0, grass: 0, rocks: 0, water: 0 };

    let previous = 0;
    rolls.forEach(function (roll, index) {
        const resource = roll[0];
        const threshold = Math.max(0, Math.min(1, Number(roll[1]) || 0));
        const chance = index === rolls.length - 1
            ? Math.max(0, 1 - previous)
            : Math.max(0, threshold - previous);
        previous = Math.max(previous, threshold);
        if (!(chance > 0)) return;
        const hits = sampleBinomialCount(count, chance);
        if (hits <= 0) return;
        landTotals[resource] += hits;
        tile.land[resource] += hits;
    });
}

function runSearchProduction(diff) {
    if (actionStates.search !== Activity.Active) return;
    if (currentTile.revealed <= 0) return;

    const seconds = capGatheringSeconds(diff);
    if (seconds <= 0) return;

    const distanceDivisor = 1 + Math.abs(currentTile.x + currentTile.y) / 10;
    const searchPower = (Math.sqrt(getEffectiveLevel("per") * getEffectiveLevel("exploration"))) * seconds / distanceDivisor * getActionEffectivenessMultiplier("search");
    const searchGain = SEARCH_UNITS_RATE * searchPower;
    const previousMax = Math.max(
        Number(currentTile.maxSearchUnits) || 0,
        Number(currentTile.hiddenstuff) || 0
    );
    currentTile.hiddenstuff = round2(currentTile.hiddenstuff + searchGain);
    currentTile.maxSearchUnits = round2(previousMax + searchGain);
    currentTile.investigated = Math.min(currentTile.revealed, currentTile.investigated + SEARCH_INVESTIGATION_RATE * searchPower);
    addLandRolls(currentTile, round2(searchPower));
    player.per.addexp(0.5 * seconds);
    player.exploration.addexp(1 * seconds);
}

function getRestManaRegenPerSecond() {
    const meditation = Math.max(0, Number(getEffectiveLevel("meditation")) || 0);
    if (meditation < 10) return 0;

    const soul = Math.max(0, Number(getEffectiveLevel("sou")) || 0);
    return Math.sqrt(soul * meditation) * 0.1;
}

function runRestProduction(diff) {
    if (actionStates.rest !== Activity.Active) return;

    const restMultiplier = typeof getGameWeatherActionMultiplier === "function"
        ? getGameWeatherActionMultiplier("rest")
        : 1;
    const restAmount = diff * (2 + (0.1 * (getEffectiveLevel("rest") + getEffectiveLevel("vit") / 5)))
        * restMultiplier;

    staminaRegen(restAmount);
    if (player.stamina > player.maxstamina) player.stamina = player.maxstamina;

    const restMana = getRestManaRegenPerSecond() * diff * restMultiplier;
    if (restMana > 0) {
        player.mana = Math.min(
            Number(player.maxmana) || 0,
            round2((Number(player.mana) || 0) + restMana)
        );
    }

    player.rest.addexp(restAmount);
    player.vit.addexp(restAmount / 10);
}

// Bulky Science has infinite levels, so the extra-completion chain is also
// bounded by a hard safety cap to keep a single tick from spinning forever.
const BULKY_SCIENCE_CHAIN_LIMIT = 500;

function getBulkyScienceExtraCompletions() {
    if (typeof BULKY_SCIENCE_TECHNOLOGY === "undefined"
        || !BULKY_SCIENCE_TECHNOLOGY) {
        return 0;
    }
    const level = Math.max(
        0,
        Math.floor(Number(BULKY_SCIENCE_TECHNOLOGY.level) || 0)
    );
    return Math.min(level, BULKY_SCIENCE_CHAIN_LIMIT);
}

// Applies one live research tick. The first completion behaves exactly like
// before; Bulky Science then spends the leftover points of the same tick on
// further completions, up to one extra completion per technology level.
function applyResearchTickProgress(researchPower) {
    const technology = activeResearchTechnology;
    if (!technology) return;

    const remainingBefore = Math.max(0, Number(technology.researchPoints) || 0);
    if (!technology.applyResearchProgress(researchPower, player)) return;

    let leftover = Math.max(0, Number(researchPower) || 0) - remainingBefore;
    let extraCompletions = getBulkyScienceExtraCompletions();
    handleCompletedResearchLevel(technology);

    while (leftover > 0 && extraCompletions > 0) {
        const nextTechnology = activeResearchTechnology;
        if (!nextTechnology) return;

        const nextRemaining = Math.max(
            0,
            Number(nextTechnology.researchPoints) || 0
        );
        if (!nextTechnology.applyResearchProgress(leftover, player)) return;

        leftover -= nextRemaining;
        extraCompletions -= 1;
        handleCompletedResearchLevel(nextTechnology);
    }
}

// Picks the next technology after one research level finishes. Shared by the
// live research tick and the offline replication so both follow the same queue.
function handleCompletedResearchLevel(technology) {
    if (!technology) return;

    logMessage(technology.status === TechnologyStatus.Completed
        ? technology.name + " has been fully researched"
        : technology.name + " has been researched to level " + technology.level);

    const nextTechnology = getNextQueuedResearch();
    if (nextTechnology) {
        beginResearch(nextTechnology);
        logMessage("Now researching " + nextTechnology.name);
        return;
    }

    const autoTechnology = COZY_SCIENCE_TECHNOLOGY.level >= 2 && isHabitEnabled("cozyScienceAutoNext")
        ? getCheapestAvailableResearch()
        : null;
    if (autoTechnology) {
        beginResearch(autoTechnology);
        logMessage("Cozy science starts researching " + autoTechnology.name);
        return;
    }

    researchUnlocked = false;
    activeResearchTechnology = null;
    updateTechnologyButtons();
}

function runResearchProduction(diff) {
    if (actionStates.research !== Activity.Active) return;

    const technology = activeResearchTechnology;
    if (!technology) return;

    const bookCaseMultiplier = typeof getBookCaseResearchMultiplier === "function"
        ? getBookCaseResearchMultiplier()
        : 1;
    const researchPower = getEffectiveLevel("int") * getEffectiveLevel("science") * diff
        * getActionEffectivenessMultiplier("research")
        * bookCaseMultiplier;
    applyResearchTickProgress(researchPower);
}

// --- Call Of Nature ------------------------------------------------------
// Power follows the fishing pattern: the average of Charisma, Insight and
// Soul multiplied by the effective Call Of Nature level.
const CALL_OF_NATURE_MANA_FRACTION = 0.3;
const CALL_OF_NATURE_HP_MANA_CHANCE = 0.05;
const CALL_OF_NATURE_HP_MANA_RESTORE = 0.05;
const CALL_OF_NATURE_FAIRY_CHANCE = 0.001;
const CALL_OF_NATURE_MAX_FAIRIES = 3;
const CALL_OF_NATURE_SEARCH_CHANCE = 0.05;
const CALL_OF_NATURE_SEARCH_RESTORE = 0.05;
const CALL_OF_NATURE_TERRAIN_CHANCE = 0.01;

function getCallOfNatureActionPower() {
    const cha = Math.max(1, Number(getEffectiveLevel("cha")) || 0);
    const ins = Math.max(1, Number(getEffectiveLevel("ins")) || 0);
    const sou = Math.max(1, Number(getEffectiveLevel("sou")) || 0);
    const level = Math.max(1, Number(getEffectiveLevel("callofnature")) || 0);
    return Math.sqrt(((cha + ins + sou) / 3) * level);
}

function getCallOfNatureManaCostPerSecond() {
    return getCallOfNatureActionPower() * CALL_OF_NATURE_MANA_FRACTION;
}

// One random check per event per production tick. A successful check returns
// a uniform 0..1 value that the caller uses to pick the outcome, so an event
// such as the HP/mana restore or the terrain shift never needs a second roll
// in the same tick. Returns null when the event does not happen.
function rollCallOfNatureEvent(chancePerSecond, seconds) {
    const chance = Math.max(0, Math.min(1, Number(chancePerSecond) || 0));
    const duration = Math.max(0, Number(seconds) || 0);
    const eventChance = 1 - Math.pow(1 - chance, duration);
    if (!(eventChance > 0)) return null;
    const roll = Math.random();
    if (roll >= eventChance) return null;
    return roll / eventChance;
}

function getCallOfNatureTileTreeCount(tile) {
    const space = tile && tile.space;
    if (!space) return 0;

    let total = 0;
    Object.keys(space).forEach(function (name) {
        if (typeof isTreeSpaceElement === "function" && isTreeSpaceElement(name)) {
            total += Math.max(0, Number(space[name]) || 0);
        }
    });
    return total;
}

function restoreCallOfNatureSearchUnits(tile) {
    const maxSearchUnits = Math.max(0, Number(tile.maxSearchUnits) || 0);
    if (maxSearchUnits <= 0) return 0;

    const before = Math.max(0, Number(tile.hiddenstuff) || 0);
    tile.hiddenstuff = round2(Math.min(
        maxSearchUnits,
        before + maxSearchUnits * CALL_OF_NATURE_SEARCH_RESTORE
    ));
    return tile.hiddenstuff - before;
}

// One randomly chosen vegetation step. The number of converted objects grows
// with every 50 levels above 50. The step comes from the event roll instead of
// a second random check, so one tick never rolls the terrain event twice.
function convertCallOfNatureTerrain(tile, level, eventRoll) {
    if (!tile || !tile.space) return null;

    const steps = [
        { from: "FertileLand", to: "Grass", landDelta: { grass: 1 } },
        { from: "Grass", to: "Bushes", landDelta: { grass: -1 } },
        { from: "Bushes", to: "Tree", landDelta: { trees: 1 } },
    ].filter(function (step) {
        return (Number(tile.space[step.from]) || 0) >= 1;
    });
    if (steps.length === 0) return null;

    const outcome = Math.max(0, Math.min(1, Number(eventRoll) || 0));
    const step = steps[Math.min(steps.length - 1, Math.floor(outcome * steps.length))];
    const requested = 1 + Math.floor(
        Math.max(0, Number(level) - 50) / 50
    );
    const available = Math.max(0, Math.floor(Number(tile.space[step.from]) || 0));
    const amount = Math.min(requested, available);
    if (amount <= 0) return null;

    const setSpace = function (name, value) {
        const rounded = round2(Math.max(0, value));
        if (rounded > 0) {
            tile.space[name] = rounded;
        } else {
            delete tile.space[name];
        }
    };
    setSpace(step.from, (Number(tile.space[step.from]) || 0) - amount);
    setSpace(step.to, (Number(tile.space[step.to]) || 0) + amount);

    // Keep the generated land counters roughly in sync where a matching
    // counter exists. FertileLand and Bushes have no land counter.
    if (!tile.land) tile.land = { trees: 0, grass: 0, rocks: 0, water: 0 };
    if (step.landDelta.grass) {
        tile.land.grass = round2(Math.max(0,
            (Number(tile.land.grass) || 0) + step.landDelta.grass * amount));
    }
    if (step.landDelta.trees) {
        tile.land.trees = round2(Math.max(0,
            (Number(tile.land.trees) || 0) + step.landDelta.trees * amount));
    }

    return { from: step.from, to: step.to, amount: amount };
}

function runCommuneWithNatureProduction(diff) {
    if (actionStates.communewithnature !== Activity.Active) return;

    const seconds = capGatheringSeconds(diff);
    if (seconds <= 0) return;

    const power = getCallOfNatureActionPower();
    const manaCost = power * CALL_OF_NATURE_MANA_FRACTION * seconds;
    const mana = Number(player.mana) || 0;
    if (mana < manaCost) {
        logMessage("You cannot pay " + round2(manaCost)
            + " mana to commune with nature.");
        stopTimedAction(getAction("communewithnature"));
        return;
    }

    const spend = typeof spendPlayerMana === "function"
        ? spendPlayerMana(manaCost)
        : { after: Math.max(0, mana - manaCost) };
    player.mana = spend.after;

    if (player.callofnature) player.callofnature.addexp(power * seconds);

    const level = Math.max(1, Number(getEffectiveLevel("callofnature")) || 0);
    const tile = typeof currentTile !== "undefined" ? currentTile : null;
    if (!tile) return;

    // Level 10: restore a little HP or mana. One roll decides both whether
    // the event happens and which resource it restores.
    const hpManaRoll = level >= 10
        ? rollCallOfNatureEvent(CALL_OF_NATURE_HP_MANA_CHANCE, seconds)
        : null;
    if (hpManaRoll !== null) {
        const useMana = hpManaRoll < 0.5;
        if (useMana) {
            const maxMana = Math.max(0, Number(player.maxmana) || 0);
            const before = Math.max(0, Number(player.mana) || 0);
            player.mana = round2(Math.min(
                maxMana,
                before + maxMana * CALL_OF_NATURE_HP_MANA_RESTORE
            ));
            const restored = player.mana - before;
            if (restored > 0) {
                logMessage("Nature's calm restores " + round2(restored)
                    + " mana.");
            }
        } else {
            const maxHp = Math.max(0, Number(player.maxhp) || 0);
            const before = Math.max(0, Number(player.hp) || 0);
            player.hp = round2(Math.min(
                maxHp,
                before + maxHp * CALL_OF_NATURE_HP_MANA_RESTORE
            ));
            const restored = player.hp - before;
            if (restored > 0) {
                logMessage("Nature's touch restores " + round2(restored)
                    + " hp.");
            }
        }
    }

    // Level 20: fairies may appear on a tile with trees. The base limit is
    // three; Fairy swarms raises it by one per level.
    if (level >= 20
        && getCallOfNatureTileTreeCount(tile) > 0
        && typeof getNpcsAtTile === "function"
        && typeof spawnNpc === "function"
        && rollCallOfNatureEvent(CALL_OF_NATURE_FAIRY_CHANCE, seconds) !== null) {
        const fairies = getNpcsAtTile(tile.x, tile.y).filter(function (npc) {
            return npc && npc.type === NPC_TYPE_IDS.FAIRY;
        }).length;
        const fairyLimit = typeof getFairyTileLimit === "function"
            ? getFairyTileLimit()
            : CALL_OF_NATURE_MAX_FAIRIES;
        if (fairies < fairyLimit) {
            spawnNpc(NPC_TYPE_IDS.FAIRY, tile.x, tile.y);
            logMessage("A Fairy appears among the trees.");
        }
    }

    // Level 50: recover search units and slowly reshape the land. Each event
    // makes its own single check per tick; the terrain check also picks the
    // vegetation step from the same roll.
    if (level >= 50) {
        const searchRoll = rollCallOfNatureEvent(
            CALL_OF_NATURE_SEARCH_CHANCE,
            seconds
        );
        if (searchRoll !== null) {
            const restored = restoreCallOfNatureSearchUnits(tile);
            if (restored > 0) {
                logMessage("The land reveals " + round2(restored)
                    + " search units.");
            }
        }

        const terrainRoll = rollCallOfNatureEvent(
            CALL_OF_NATURE_TERRAIN_CHANCE,
            seconds
        );
        if (terrainRoll !== null) {
            const change = convertCallOfNatureTerrain(tile, level, terrainRoll);
            if (change) {
                logMessage("Nature shifts " + change.amount + " "
                    + change.from + " into " + change.to + ".");
                const offline = typeof isOfflineSimulationRunning === "function"
                    && isOfflineSimulationRunning();
                if (!offline && window.mapView
                    && typeof window.mapView.refresh === "function") {
                    window.mapView.refresh();
                }
            }
        }
    }
}

function runDayDreamProduction(diff) {
    if (actionStates.daydream !== Activity.Active) return;

    if (getEffectiveLevel("int") > 1) {
        player.autism.addexp(((getEffectiveLevel("int") + getEffectiveLevel("ins") + getEffectiveLevel("sou")) / 3) * diff);
    }

    const chance = 1 - Math.pow(1 - DAYDREAM_EXP_CHANCE, diff);
    if (Math.random() >= chance) return;

    const stats = [player.int, player.ins, player.sou];
    const stat = stats[Math.floor(Math.random() * stats.length)];
    stat.addexp(25 * getActionEffectivenessMultiplier("daydream"));

    const dayDreamMessages = [
        "Your mind wanders and you gain a little " + stat.name + " experience",
        "A random thought grants you some " + stat.name + " experience",
        "You daydream about something useful and gain " + stat.name + " experience",
        "Your imagination sharpens your " + stat.name + " a little",
        "Lost in thought, you learn something new about " + stat.name,
        "You stare at the clouds and suddenly understand your " + stat.name,
        "A stray idea bumps into your " + stat.name + " and leaves some experience",
        "While doing absolutely nothing, your " + stat.name + " grows a tiny bit",
        "Your " + stat.name + " benefits from a thoroughly unproductive daydream",
        "You imagine something absurd and your " + stat.name + " quietly improves",
        "A pointless thought turns out to be surprisingly educational for your " + stat.name,
        "You get lost in a daydream and return with a little " + stat.name + " experience",
        "Somewhere in your wandering thoughts, your " + stat.name + " finds a spark",
        "Your " + stat.name + " absorbs a random daydream",
        "You ponder the meaning of nothing and gain " + stat.name + " experience",
        "A lazy epiphany adds a little to your " + stat.name,
        "Your " + stat.name + " levels up its imagination, slightly",
        "You mentally chase a butterfly and catch some " + stat.name + " experience",
        "Nothing happens, but your " + stat.name + " learns something anyway",
        "You blankly stare ahead and your " + stat.name + " makes a small leap",
        "An intrusive thought donates a bit of experience to your " + stat.name,
        "You daydream about a better world and your " + stat.name + " approves",
        "Your " + stat.name + " quietly appreciates this moment of wasted time",
        "A fleeting fantasy leaves a faint trace of " + stat.name + " experience",
        "You wonder why you are even doing this and your " + stat.name + " rewards you with experience",
    ];
    logMessage(dayDreamMessages[Math.floor(Math.random() * dayDreamMessages.length)]);
}

function getForagePower() {
    const tile = typeof currentTile !== "undefined" && currentTile ? currentTile : {};
    const land = tile.land || {};
    const space = tile.space || {};

    // Local land only: what was actually generated on this tile. Global
    // landTotals grows forever and made remote exploration buff every tile.
    const localLand = Math.max(1,
        (Number(land.trees) || 0)
        + (Number(land.grass) || 0)
        + (Number(space.Bushes) || 0));

    const explorationFactor = 0.5 + getEffectiveLevel("exploration") / 10;

    return Math.pow(
        getEffectiveLevel("agi") * 0.9 * getEffectiveLevel("forage") * explorationFactor,
        1 / 3
    ) * (1 + Math.log(localLand) / 10);
}

function getActionEffectiveness(actionId) {
    const distanceDivisor = 1 + Math.abs(currentTile.x + currentTile.y) / 10;

    switch (actionId) {
        case "explore":
        case "search":
            return Math.sqrt(getEffectiveLevel("per") * getEffectiveLevel("exploration")) / distanceDivisor;
        case "research":
            return getEffectiveLevel("int") * getEffectiveLevel("science");
        case "forage":
            return getForagePower();
        case "makefibers":
            return getMakeFibersEffectiveness();
        case "daydream":
            return (getEffectiveLevel("int") + getEffectiveLevel("ins") + getEffectiveLevel("sou")) / 3;
        case "rest":
            return 1 + (0.1 * (getEffectiveLevel("rest") + getEffectiveLevel("vit") / 5));
        default:
            return 1;
    }
}

function consumeActionStamina(action, diff) {
    const staminaPerSecond = typeof action.staminaPerSecond === "function"
        ? action.staminaPerSecond()
        : action.staminaPerSecond;
    if (!staminaPerSecond) return;

    const consumption = staminaPerSecond * getActionEffectiveness(action.id) * diff;
    const staminaBefore = player.stamina;
    player.stamina = Math.max(0, player.stamina - consumption);
    trackHungerSpending("stamina", staminaBefore - player.stamina);
}

function runForageProduction(diff) {
    if (actionStates.forage !== Activity.Active) return;
    if (currentTile.hiddenstuff <= 0) return;

    const powerPerSecond = getForagePower()
        * getActionEffectivenessMultiplier("forage")
        * (typeof getDarkForageMultiplier === "function"
            ? getDarkForageMultiplier()
            : 1);
    if (powerPerSecond <= 0) return;

    // Resource generation has its own clock: one generation tick every
    // FORAGE_RESOURCE_TICK_SECONDS seconds. Each tick processes one second of
    // forage power, so resources come 10x slower than before while
    // experience keeps its old per-second rate.
    currentTile.forageTickProgress =
        (currentTile.forageTickProgress || 0) + diff;

    let ticks = Math.floor(
        currentTile.forageTickProgress / FORAGE_RESOURCE_TICK_SECONDS
    );
    if (ticks <= 0) return;

    // Full ticks are consumed even when the safety cap drops some of them, so
    // a background tab does not leave a huge backlog behind it.
    currentTile.forageTickProgress -= ticks * FORAGE_RESOURCE_TICK_SECONDS;
    ticks = Math.min(ticks, FORAGE_MAX_RESOURCE_TICKS_PER_LOOP);

    for (let tick = 0; tick < ticks; tick++) {
        if (currentTile.hiddenstuff <= 0) break;
        runForageGenerationTick(powerPerSecond);
    }
}

function runForageGenerationTick(powerPerSecond) {
    const foragePower = Math.min(powerPerSecond, currentTile.hiddenstuff);
    if (foragePower <= 0) return;

    const forageBudget = (currentTile.forageRemainder || 0) + foragePower;
    const forageBatches = Math.min(
        Math.floor(forageBudget),
        FORAGE_MAX_BATCHES_PER_TICK
    );

    currentTile.forageRemainder = forageBudget - forageBatches;
    currentTile.hiddenstuff = round2(
        Math.max(0, currentTile.hiddenstuff - foragePower)
    );

    // One tick replaces 10 seconds of the old per-second experience gain.
    player.per.addexp(
        (1 + FORAGE_PERCEPTION_EXP_PER_UNIT * foragePower)
        * FORAGE_RESOURCE_TICK_EXP_MULTIPLIER
    );
    player.forage.addexp(
        (1 + FORAGE_EXP_PER_UNIT * foragePower * 50)
        * FORAGE_RESOURCE_TICK_EXP_MULTIPLIER
    );

    if (forageBatches > 0) forage(forageBatches);
}

function getProductionResourceQuality(resourceId) {
    const stack = resources[resourceId];
    return stack && Number.isFinite(stack.quality)
        ? stack.quality
        : RESOURCE_DEFAULT_QUALITY;
}

// Recipe quality is the average of the involved skill levels and input
// resource qualities. This one formula covers fibers, woodworking, mortar and
// smelting, which previously repeated the same averaging by hand.
function getProductionQuality(skillKeys, inputResourceIds) {
    const values = [];

    (skillKeys || []).forEach(function (skillKey) {
        values.push(getEffectiveLevel(skillKey));
    });
    (inputResourceIds || []).forEach(function (resourceId) {
        values.push(getProductionResourceQuality(resourceId));
    });

    if (!values.length) return applyWellFedActionQuality(RESOURCE_DEFAULT_QUALITY);

    return applyWellFedActionQuality(
        values.reduce(function (sum, value) { return sum + value; }, 0) / values.length
    );
}

// Common woodworking formula: sqrt(stat * skill), optionally increased by a
// tool power type.
function getCraftingEffectiveness(statKey, skillKey, toolPowerType, powerSpeed) {
    const base = Math.sqrt(
        getEffectiveLevel(statKey) * getEffectiveLevel(skillKey)
    );

    if (!toolPowerType) return base;

    const power = typeof getCharacterToolPower === "function"
        ? Math.max(0, getCharacterToolPower(toolPowerType) || 0)
        : 0;

    return base * (1 + power * (Number(powerSpeed) || 0));
}

// "Make fibers": each effectiveness unit processes 10 grass into 0.1 fibers.
// Agility is used as the dexterity value in the formula.
function getMakeFibersEffectiveness() {
    const dexterity = getEffectiveLevel("agi");
    const survival = getEffectiveLevel("survival");
    const ropemaking = getEffectiveLevel("ropemaking");
    const tailoring = getEffectiveLevel("tailoring");

    return Math.sqrt(
        dexterity * (survival * 5 + ropemaking * 3 + tailoring * 2) / 5
    );
}

function getMakeFibersQuality() {
    return getProductionQuality(
        ["survival", "ropemaking", "tailoring"],
        [RESOURCE_IDS.GRASS]
    );
}

// Fractional batch work for whole-item crafts, keyed by action id. Values stay
// below one batch and are never saved.
const discreteBatchProgress = Object.create(null);

// Shared Production action loop. A recipe only describes its inputs, outputs,
// stamina cost, skill/stat formula and experience rewards.
function runBatchProduction(diff, recipe) {
    if (!recipe) return;

    const actionId = recipe.actionId;
    if (actionStates[actionId] !== Activity.Active) return;

    const seconds = Math.max(0, Number(diff) || 0);
    if (seconds <= 0) return;

    const action = typeof getAction === "function" ? getAction(actionId) : null;
    const stopAction = function () {
        if (action) stopTimedAction(action);
    };

    // Fixed-ratio conversions (Sawdust -> Heat Units, Sawdust -> Paper) must
    // keep their exact input/output amounts, so equipment that discounts
    // inputs or boosts production yield does not apply to them.
    const fixedRatio = recipe.fixedRatio === true;
    const rawCostMultiplier = !fixedRatio
        && typeof getActionInputCostMultiplier === "function"
        ? Number(getActionInputCostMultiplier(actionId))
        : 1;
    const costMultiplier = Number.isFinite(rawCostMultiplier)
        ? Math.max(0, Math.min(1, rawCostMultiplier))
        : 1;

    if (typeof recipe.validate === "function") {
        const error = recipe.validate();
        if (error) {
            logMessage(error);
            stopAction();
            return;
        }
    }

    const inputs = (recipe.inputs || []).map(function (requirement) {
        return {
            requirement: requirement,
            stack: resources[requirement.resourceId],
        };
    });

    for (let index = 0; index < inputs.length; index++) {
        const input = inputs[index];
        if (!input.stack || Number(input.stack.amount) <= 0) return;
    }

    if (typeof recipe.validateAfterInputs === "function") {
        const error = recipe.validateAfterInputs();
        if (error) {
            logMessage(error);
            stopAction();
            return;
        }
    }

    const effectiveness = recipe.getEffectiveness()
        * getActionProductionMultiplier(actionId);
    if (!(effectiveness > 0)) return;

    const staminaPerBatch = Math.max(0, Number(recipe.staminaPerBatch) || 0);
    const healthPerBatch = Math.max(0, Number(recipe.healthPerBatch) || 0);
    const manaPerBatch = Math.max(0, Number(recipe.manaPerBatch) || 0);
    const speedBatches = effectiveness * seconds;
    const otherLimits = [];

    if (staminaPerBatch > 0) {
        otherLimits.push(player.stamina / staminaPerBatch);
    }
    if (healthPerBatch > 0) {
        otherLimits.push(player.hp / healthPerBatch);
    }
    if (manaPerBatch > 0) {
        otherLimits.push((Number(player.mana) || 0) / manaPerBatch);
    }

    inputs.forEach(function (input) {
        const perBatch = (Number(input.requirement.amountPerBatch) || 0)
            * costMultiplier;
        if (perBatch > 0) otherLimits.push(input.stack.amount / perBatch);
    });

    const otherLimit = otherLimits.length
        ? Math.min.apply(Math, otherLimits)
        : Infinity;
    let batches = Math.min(speedBatches, otherLimit);

    // Whole-item crafts (scrolls, books, tomes) keep the fractional work of a
    // tick instead of dropping it. A craft slower than one batch per second
    // would otherwise floor to zero forever; the carry makes the next tick
    // finish the item. Inputs, stamina and mana still gate completed batches.
    if (recipe.integerBatches === true) {
        const progressKey = recipe.actionId;
        const stored = Math.max(
            0,
            Number(discreteBatchProgress[progressKey]) || 0
        );
        const accumulated = otherLimit >= 1 ? stored + speedBatches : stored;
        const workBatches = Math.floor(accumulated + 1e-9);
        discreteBatchProgress[progressKey] = accumulated - workBatches;
        const wholeOtherLimit = otherLimit === Infinity
            ? Infinity
            : Math.floor(otherLimit + 1e-9);
        batches = Math.min(workBatches, wholeOtherLimit);
    }

    if (batches <= 0) {
        if (staminaPerBatch > 0 && player.stamina < staminaPerBatch) {
            logMessage(recipe.tiredMessage || "You are too tired");
            stopAction();
        } else if (healthPerBatch > 0 && player.hp < healthPerBatch) {
            logMessage(recipe.weakMessage || recipe.tiredMessage
                || "You are too weak");
            stopAction();
        }
        return;
    }

    const precision = Number.isInteger(recipe.precision) ? recipe.precision : 2;
    const factor = Math.pow(10, precision);
    const roundAmount = function (value) {
        return Math.round(value * factor) / factor;
    };

    let sawdustProduced = 0;
    inputs.forEach(function (input) {
        const rawConsumed = batches * input.requirement.amountPerBatch
            * costMultiplier;
        const consumed = recipe.roundConsumed
            ? roundAmount(rawConsumed)
            : rawConsumed;
        input.stack.amount = recipe.roundConsumed
            ? Math.max(0, input.stack.amount - consumed)
            : roundAmount(Math.max(0, input.stack.amount - consumed));

        // Woodworking recipes drop Sawdust equal to 10% of the wood they
        // actually consumed. The player's stat/output bonuses do not change
        // this byproduct, so it always mirrors the real input.
        if (recipe.sawdustSourceResourceId != null
            && input.requirement.resourceId === recipe.sawdustSourceResourceId) {
            sawdustProduced += rawConsumed * SAWDUST_BYPRODUCT_RATE;
        }
    });

    // Optional inputs run alongside the main recipe. They never gate the
    // action: each one is processed for as many batches as its own stock
    // allows, capped by the batches the main recipe can handle this tick.
    const optionalBatches = [];
    (recipe.optionalInputs || []).forEach(function (optional) {
        if (!optional || optional.resourceId == null
            || optional.outputResourceId == null) {
            return;
        }
        const stack = resources[optional.resourceId];
        const perBatch = (Number(optional.amountPerBatch) || 0) * costMultiplier;
        if (!stack || perBatch <= 0) return;

        const usedBatches = Math.min(
            batches,
            Math.max(0, Number(stack.amount) || 0) / perBatch
        );
        if (!(usedBatches > 0)) return;

        const consumed = roundAmount(
            usedBatches * optional.amountPerBatch * costMultiplier
        );
        stack.amount = roundAmount(Math.max(0, Number(stack.amount) - consumed));
        optionalBatches.push({ optional: optional, batches: usedBatches });
    });

    // A recipe made only of optional inputs (Make fibers) charges stamina and
    // experience for the largest recipe that actually ran this tick, so an
    // empty stock costs nothing and a single available recipe still works.
    let appliedBatches = batches;
    if (recipe.useOptionalBatchCount) {
        appliedBatches = optionalBatches.reduce(function (max, entry) {
            return Math.max(max, entry.batches);
        }, 0);
        if (!(appliedBatches > 0)) return;
    }

    if (staminaPerBatch > 0) {
        const staminaBefore = player.stamina;
        player.stamina = round2(Math.max(
            0,
            player.stamina - appliedBatches * staminaPerBatch
        ));
        trackHungerSpending("stamina", staminaBefore - player.stamina);
    }

    if (healthPerBatch > 0) {
        player.hp = round2(Math.max(
            0,
            player.hp - appliedBatches * healthPerBatch
        ));
    }

    // Mana is spent only for batches that actually completed. When mana is
    // short nothing is consumed and the action simply waits for regeneration.
    if (manaPerBatch > 0 && appliedBatches > 0) {
        player.mana = round2(Math.max(
            0,
            (Number(player.mana) || 0) - appliedBatches * manaPerBatch
        ));
    }

    const quality = typeof recipe.getQuality === "function"
        ? recipe.getQuality()
        : RESOURCE_DEFAULT_QUALITY;
    const outputMultiplier = fixedRatio
        ? 1
        : getActionResourceAmountMultiplier(actionId);

    (recipe.outputs || []).forEach(function (output) {
        addResource(
            output.resourceId,
            roundAmount(batches * output.amountPerBatch * outputMultiplier),
            quality
        );
    });

    const sawdustFactor = Math.pow(10, SAWDUST_BYPRODUCT_PRECISION);
    const sawdustAmount = Math.round(sawdustProduced * sawdustFactor)
        / sawdustFactor;
    if (sawdustAmount > 0) {
        addResource(RESOURCE_IDS.SAWDUST, sawdustAmount, quality);
    }

    optionalBatches.forEach(function (entry) {
        addResource(
            entry.optional.outputResourceId,
            roundAmount(
                entry.batches
                * entry.optional.outputAmountPerBatch
                * outputMultiplier
            ),
            quality
        );
    });

    (recipe.experience || []).forEach(function (reward) {
        const entry = player[reward.key];
        if (entry && typeof entry.addexp === "function") {
            entry.addexp(appliedBatches * reward.amountPerBatch);
        }
    });

    if (typeof recipe.afterApply === "function") {
        recipe.afterApply(appliedBatches);
    }
}

// Clock gears exist for every smithing metal. One recipe is generated per
// metal so the Consumes/Produces panel and the production loop share the exact
// same inputs, outputs and experience rewards as the action definitions.
function createClockGearProductionRecipe(metal) {
    const actionId = "make" + metal.name.toLowerCase() + "clockgears";
    return [actionId, Object.freeze({
        actionId: actionId,
        inputs: Object.freeze([
            Object.freeze({
                resourceId: metal.barId,
                amountPerBatch: CLOCK_GEAR_BARS_PER_BATCH,
            }),
            Object.freeze({
                resourceId: metal.ids[3],
                amountPerBatch: CLOCK_GEAR_PLATES_PER_BATCH,
            }),
            Object.freeze({
                resourceId: metal.ids[0],
                amountPerBatch: CLOCK_GEAR_NAILS_PER_BATCH,
            }),
        ]),
        outputs: Object.freeze([
            Object.freeze({
                resourceId: metal.clockGearId,
                amountPerBatch: CLOCK_GEAR_OUTPUT_PER_BATCH,
            }),
        ]),
        staminaPerBatch: CLOCK_GEAR_STAMINA_PER_BATCH,
        getEffectiveness: getClockGearProductionEffectiveness,
        getQuality: function () {
            return getClockGearProductionQuality(
                metal.barId,
                metal.ids[3],
                metal.ids[0]
            );
        },
        experience: Object.freeze([
            Object.freeze({
                key: "clockworks",
                amountPerBatch: CLOCK_GEAR_CLOCKWORKS_EXP,
            }),
            Object.freeze({ key: "agi", amountPerBatch: CLOCK_GEAR_AGI_EXP }),
        ]),
        validate: function () {
            if (typeof isContentActionUnlocked === "function"
                && !isContentActionUnlocked(actionId)) {
                return "You need a higher Dwarf works level to work this metal";
            }
            return null;
        },
        validateAfterInputs: function () {
            if (typeof getCharacterHousePower !== "function"
                || getCharacterHousePower("smelt") < 1) {
                return "You need Smelt power to work metal";
            }
            return null;
        },
        tiredMessage: "You are too tired to make clock gears",
        precision: 4,
        roundConsumed: true,
    })];
}

const CLOCK_GEAR_PRODUCTION_RECIPES = Object.freeze(Object.fromEntries(
    SMITHING_METALS.map(createClockGearProductionRecipe)
));

const PRODUCTION_RECIPES = Object.freeze({
    ...CLOCK_GEAR_PRODUCTION_RECIPES,
    makefibers: Object.freeze({
        actionId: "makefibers",
        inputs: Object.freeze([]),
        outputs: Object.freeze([]),
        // All four fiber recipes are independent. Whichever ones have stock
        // run at the same time; missing ingredients are simply skipped.
        optionalInputs: Object.freeze([
            Object.freeze({
                resourceId: RESOURCE_IDS.GRASS,
                amountPerBatch: FIBER_GRASS_PER_BATCH,
                outputResourceId: RESOURCE_IDS.FIBERS,
                outputAmountPerBatch: FIBER_OUTPUT_PER_BATCH,
            }),
            Object.freeze({
                resourceId: HEMP_RESOURCE_ID,
                amountPerBatch: FIBER_PLANT_PER_BATCH,
                outputResourceId: RESOURCE_IDS.FIBERS,
                outputAmountPerBatch: FIBER_PLANT_OUTPUT_PER_BATCH,
            }),
            Object.freeze({
                resourceId: COTTON_RESOURCE_ID,
                amountPerBatch: FIBER_PLANT_PER_BATCH,
                outputResourceId: RESOURCE_IDS.FIBERS,
                outputAmountPerBatch: FIBER_PLANT_OUTPUT_PER_BATCH,
            }),
            Object.freeze({
                resourceId: FLAX_RESOURCE_ID,
                amountPerBatch: FIBER_PLANT_PER_BATCH,
                outputResourceId: RESOURCE_IDS.FIBERS,
                outputAmountPerBatch: FIBER_PLANT_OUTPUT_PER_BATCH,
            }),
        ]),
        useOptionalBatchCount: true,
        staminaPerBatch: FIBER_STAMINA_PER_BATCH,
        getEffectiveness: getMakeFibersEffectiveness,
        getQuality: getMakeFibersQuality,
        experience: Object.freeze([
            Object.freeze({ key: "survival", amountPerBatch: FIBER_SURVIVAL_EXP }),
            Object.freeze({ key: "ropemaking", amountPerBatch: FIBER_ROPEMAKING_EXP }),
            Object.freeze({ key: "tailoring", amountPerBatch: FIBER_TAILORING_EXP }),
        ]),
        validate: function () {
            return typeof isContentUnlocked === "function"
                && isContentUnlocked("action", "makefibers")
                ? null
                : "You need Survival 101 level 1 to make fibers";
        },
        tiredMessage: "You are too tired to make fibers",
        precision: 2,
    }),
    makelinencloth: Object.freeze({
        actionId: "makelinencloth",
        inputs: Object.freeze([
            Object.freeze({
                resourceId: RESOURCE_IDS.FIBERS,
                amountPerBatch: LINEN_CLOTH_FIBERS_PER_BATCH,
            }),
        ]),
        outputs: Object.freeze([
            Object.freeze({
                resourceId: RESOURCE_IDS.LINEN_CLOTH,
                amountPerBatch: LINEN_CLOTH_OUTPUT_PER_BATCH,
            }),
        ]),
        staminaPerBatch: LINEN_CLOTH_STAMINA_PER_BATCH,
        getEffectiveness: getMakeLinenClothEffectiveness,
        getQuality: getMakeLinenClothQuality,
        experience: Object.freeze([
            Object.freeze({ key: "tailoring", amountPerBatch: LINEN_CLOTH_TAILORING_EXP }),
            Object.freeze({ key: "agi", amountPerBatch: LINEN_CLOTH_AGI_EXP }),
        ]),
        validate: function () {
            if (typeof isContentUnlocked === "function"
                && !isContentUnlocked("action", "makelinencloth")) {
                return "You need Linen works level 1 to make linen cloth";
            }
            return typeof hasLoom === "function" && hasLoom()
                ? null
                : "You need a completed Loom to make linen cloth";
        },
        tiredMessage: "You are too tired to make linen cloth",
        precision: 2,
    }),
    makequicklime: Object.freeze({
        actionId: "makequicklime",
        inputs: Object.freeze([
            Object.freeze({
                resourceId: RESOURCE_IDS.LIMESTONE,
                amountPerBatch: QUICK_LIME_LIMESTONE_PER_BATCH,
            }),
        ]),
        outputs: Object.freeze([
            Object.freeze({
                resourceId: RESOURCE_IDS.QUICK_LIME,
                amountPerBatch: QUICK_LIME_OUTPUT_PER_BATCH,
            }),
        ]),
        staminaPerBatch: QUICK_LIME_STAMINA_PER_BATCH,
        healthPerBatch: QUICK_LIME_HEALTH_PER_BATCH,
        getEffectiveness: getMakeQuickLimeEffectiveness,
        getQuality: getMakeQuickLimeQuality,
        experience: Object.freeze([
            Object.freeze({ key: "alchemy", amountPerBatch: QUICK_LIME_ALCHEMY_EXP }),
            Object.freeze({ key: "agi", amountPerBatch: QUICK_LIME_AGI_EXP }),
        ]),
        validate: function () {
            return hasWaterOnCurrentTile()
                ? null
                : "You need water to make quick lime";
        },
        tiredMessage: "You are too tired to make quick lime",
        weakMessage: "You are too weak to make quick lime",
        precision: 4,
        roundConsumed: true,
    }),
    makegildedcloth: Object.freeze({
        actionId: "makegildedcloth",
        inputs: Object.freeze([
            Object.freeze({
                resourceId: RESOURCE_IDS.LINEN_CLOTH,
                amountPerBatch: GILDED_CLOTH_LINEN_PER_BATCH,
            }),
            Object.freeze({
                resourceId: RESOURCE_IDS.QUICK_LIME,
                amountPerBatch: GILDED_CLOTH_QUICK_LIME_PER_BATCH,
            }),
            Object.freeze({
                resourceId: RESOURCE_IDS.GOLD_RIVETS,
                amountPerBatch: GILDED_CLOTH_GOLD_RIVETS_PER_BATCH,
            }),
            Object.freeze({
                resourceId: RESOURCE_IDS.GOLD_CHAIN,
                amountPerBatch: GILDED_CLOTH_GOLD_CHAIN_PER_BATCH,
            }),
        ]),
        outputs: Object.freeze([
            Object.freeze({
                resourceId: RESOURCE_IDS.GILDED_CLOTH,
                amountPerBatch: GILDED_CLOTH_OUTPUT_PER_BATCH,
            }),
        ]),
        staminaPerBatch: GILDED_CLOTH_STAMINA_PER_BATCH,
        getEffectiveness: getMakeLinenClothEffectiveness,
        getQuality: getMakeGildedClothQuality,
        experience: Object.freeze([
            Object.freeze({ key: "tailoring", amountPerBatch: GILDED_CLOTH_TAILORING_EXP }),
            Object.freeze({ key: "agi", amountPerBatch: GILDED_CLOTH_AGI_EXP }),
        ]),
        validate: function () {
            if (typeof isContentUnlocked === "function"
                && !isContentUnlocked("action", "makegildedcloth")) {
                return "You need Linen works level 1 to make gilded cloth";
            }
            return typeof hasLoom === "function" && hasLoom()
                ? null
                : "You need a completed Loom to make gilded cloth";
        },
        tiredMessage: "You are too tired to make gilded cloth",
        precision: 2,
    }),
    makeshafts: Object.freeze({
        actionId: "makeshafts",
        inputs: Object.freeze([
            Object.freeze({
                resourceId: RESOURCE_IDS.STICKS,
                amountPerBatch: SHAFT_STICKS_PER_BATCH,
            }),
        ]),
        outputs: Object.freeze([
            Object.freeze({
                resourceId: RESOURCE_IDS.SHAFTS,
                amountPerBatch: SHAFT_OUTPUT_PER_BATCH,
            }),
        ]),
        sawdustSourceResourceId: RESOURCE_IDS.STICKS,
        staminaPerBatch: SHAFT_STAMINA_PER_BATCH,
        getEffectiveness: getMakeShaftsEffectiveness,
        getQuality: getMakeShaftsQuality,
        experience: Object.freeze([
            Object.freeze({ key: "carpentry", amountPerBatch: SHAFT_CARPENTRY_EXP }),
            Object.freeze({ key: "agi", amountPerBatch: SHAFT_AGI_EXP }),
        ]),
        tiredMessage: "You are too tired to make shafts",
        precision: 2,
    }),
    makehandles: Object.freeze({
        actionId: "makehandles",
        inputs: Object.freeze([
            Object.freeze({
                resourceId: RESOURCE_IDS.SHAFTS,
                amountPerBatch: HANDLE_SHAFTS_PER_BATCH,
            }),
        ]),
        outputs: Object.freeze([
            Object.freeze({
                resourceId: RESOURCE_IDS.HANDLES,
                amountPerBatch: HANDLE_OUTPUT_PER_BATCH,
            }),
        ]),
        sawdustSourceResourceId: RESOURCE_IDS.SHAFTS,
        staminaPerBatch: HANDLE_STAMINA_PER_BATCH,
        getEffectiveness: getMakeHandlesEffectiveness,
        getQuality: getMakeHandlesQuality,
        experience: Object.freeze([
            Object.freeze({ key: "carpentry", amountPerBatch: HANDLE_CARPENTRY_EXP }),
            Object.freeze({ key: "agi", amountPerBatch: HANDLE_AGI_EXP }),
        ]),
        tiredMessage: "You are too tired to make handles",
        precision: 2,
    }),
    makeplanks: Object.freeze({
        actionId: "makeplanks",
        inputs: Object.freeze([
            Object.freeze({
                resourceId: RESOURCE_IDS.WOODEN_LOGS,
                amountPerBatch: PLANK_LOGS_PER_BATCH,
            }),
        ]),
        outputs: Object.freeze([
            Object.freeze({
                resourceId: RESOURCE_IDS.WOODEN_PLANK,
                amountPerBatch: PLANK_OUTPUT_PER_BATCH,
            }),
        ]),
        sawdustSourceResourceId: RESOURCE_IDS.WOODEN_LOGS,
        staminaPerBatch: PLANK_STAMINA_PER_BATCH,
        getEffectiveness: getMakePlanksEffectiveness,
        getQuality: getMakePlanksQuality,
        experience: Object.freeze([
            Object.freeze({ key: "carpentry", amountPerBatch: PLANK_CARPENTRY_EXP }),
            Object.freeze({ key: "agi", amountPerBatch: PLANK_AGI_EXP }),
        ]),
        tiredMessage: "You are too tired to make planks",
        precision: 4,
        roundConsumed: true,
    }),
    makewoodenbeams: Object.freeze({
        actionId: "makewoodenbeams",
        inputs: Object.freeze([
            Object.freeze({
                resourceId: RESOURCE_IDS.WOODEN_LOGS,
                amountPerBatch: BEAM_LOGS_PER_BATCH,
            }),
        ]),
        outputs: Object.freeze([
            Object.freeze({
                resourceId: RESOURCE_IDS.WOODEN_BEAMS,
                amountPerBatch: BEAM_OUTPUT_PER_BATCH,
            }),
        ]),
        sawdustSourceResourceId: RESOURCE_IDS.WOODEN_LOGS,
        staminaPerBatch: BEAM_STAMINA_PER_BATCH,
        getEffectiveness: getMakeWoodenBeamsEffectiveness,
        getQuality: getMakeWoodenBeamsQuality,
        experience: Object.freeze([
            Object.freeze({ key: "carpentry", amountPerBatch: BEAM_CARPENTRY_EXP }),
            Object.freeze({ key: "agi", amountPerBatch: BEAM_AGI_EXP }),
        ]),
        tiredMessage: "You are too tired to make wooden beams",
        precision: 4,
        roundConsumed: true,
    }),
    makewoodengears: Object.freeze({
        actionId: "makewoodengears",
        inputs: Object.freeze([
            Object.freeze({
                resourceId: RESOURCE_IDS.WOODEN_PLANK,
                amountPerBatch: GEAR_PLANKS_PER_BATCH,
            }),
        ]),
        outputs: Object.freeze([
            Object.freeze({
                resourceId: RESOURCE_IDS.WOODEN_GEARS,
                amountPerBatch: GEAR_OUTPUT_PER_BATCH,
            }),
        ]),
        sawdustSourceResourceId: RESOURCE_IDS.WOODEN_PLANK,
        staminaPerBatch: GEAR_STAMINA_PER_BATCH,
        getEffectiveness: getMakeWoodenGearsEffectiveness,
        getQuality: getMakeWoodenGearsQuality,
        experience: Object.freeze([
            Object.freeze({ key: "carpentry", amountPerBatch: GEAR_CARPENTRY_EXP }),
            Object.freeze({ key: "agi", amountPerBatch: GEAR_AGI_EXP }),
        ]),
        validate: function () {
            if (typeof isContentActionUnlocked === "function"
                && !isContentActionUnlocked("makewoodengears")) {
                return "You need TinkerZZZ level 1 to make wooden gears";
            }
            return null;
        },
        tiredMessage: "You are too tired to make wooden gears",
        precision: 4,
        roundConsumed: true,
    }),
    makemortar: Object.freeze({
        actionId: "makemortar",
        inputs: Object.freeze([
            Object.freeze({
                resourceId: RESOURCE_IDS.SAND,
                amountPerBatch: MORTAR_SAND_PER_BATCH,
            }),
            Object.freeze({
                resourceId: RESOURCE_IDS.CLAY,
                amountPerBatch: MORTAR_CLAY_PER_BATCH,
            }),
        ]),
        outputs: Object.freeze([
            Object.freeze({
                resourceId: RESOURCE_IDS.MORTAR,
                amountPerBatch: MORTAR_OUTPUT_PER_BATCH,
            }),
        ]),
        staminaPerBatch: MORTAR_STAMINA_PER_BATCH,
        getEffectiveness: getMakeMortarEffectiveness,
        getQuality: getMakeMortarQuality,
        experience: Object.freeze([
            Object.freeze({ key: "alchemy", amountPerBatch: MORTAR_ALCHEMY_EXP }),
            Object.freeze({ key: "agi", amountPerBatch: MORTAR_AGI_EXP }),
        ]),
        validate: function () {
            return hasWaterOnCurrentTile()
                ? null
                : "You need water to make mortar";
        },
        tiredMessage: "You are too tired to make mortar",
        precision: 4,
        roundConsumed: true,
    }),
    makesugarfromsugarcane: Object.freeze({
        actionId: "makesugarfromsugarcane",
        inputs: Object.freeze([
            Object.freeze({
                resourceId: SUGARCANE_RESOURCE_ID,
                amountPerBatch: SUGAR_INPUT_PER_BATCH,
            }),
        ]),
        outputs: Object.freeze([
            Object.freeze({
                resourceId: RESOURCE_IDS.SUGAR,
                amountPerBatch: SUGAR_OUTPUT_PER_BATCH,
            }),
        ]),
        staminaPerBatch: SUGAR_STAMINA_PER_BATCH,
        getEffectiveness: getMakeSugarEffectiveness,
        getQuality: function () {
            return getMakeSugarQuality(SUGARCANE_RESOURCE_ID);
        },
        experience: Object.freeze([
            Object.freeze({ key: "cooking", amountPerBatch: SUGAR_COOKING_EXP }),
            Object.freeze({ key: "vit", amountPerBatch: SUGAR_VIT_EXP }),
        ]),
        validate: getMakeSugarGrindingError,
        tiredMessage: "You are too tired to make sugar",
        precision: 4,
        roundConsumed: true,
    }),
    makesugarfrombeetroot: Object.freeze({
        actionId: "makesugarfrombeetroot",
        inputs: Object.freeze([
            Object.freeze({
                resourceId: BEETROOT_RESOURCE_ID,
                amountPerBatch: SUGAR_INPUT_PER_BATCH,
            }),
        ]),
        outputs: Object.freeze([
            Object.freeze({
                resourceId: RESOURCE_IDS.SUGAR,
                amountPerBatch: SUGAR_OUTPUT_PER_BATCH,
            }),
        ]),
        staminaPerBatch: SUGAR_STAMINA_PER_BATCH,
        getEffectiveness: getMakeSugarEffectiveness,
        getQuality: function () {
            return getMakeSugarQuality(BEETROOT_RESOURCE_ID);
        },
        experience: Object.freeze([
            Object.freeze({ key: "cooking", amountPerBatch: SUGAR_COOKING_EXP }),
            Object.freeze({ key: "vit", amountPerBatch: SUGAR_VIT_EXP }),
        ]),
        validate: getMakeSugarGrindingError,
        tiredMessage: "You are too tired to make sugar",
        precision: 4,
        roundConsumed: true,
    }),
    // Process paper needs water and a campfire on the tile. Intellect and
    // BooksCraft drive the work; 100 Sawdust become 1 Paper per batch.
    processpaper: Object.freeze({
        actionId: "processpaper",
        inputs: Object.freeze([
            Object.freeze({
                resourceId: RESOURCE_IDS.SAWDUST,
                amountPerBatch: PAPER_SAWDUST_PER_BATCH,
            }),
        ]),
        outputs: Object.freeze([
            Object.freeze({
                resourceId: RESOURCE_IDS.PAPER,
                amountPerBatch: PAPER_OUTPUT_PER_BATCH,
            }),
        ]),
        staminaPerBatch: PAPER_STAMINA_PER_BATCH,
        getEffectiveness: getProcessPaperEffectiveness,
        getQuality: getProcessPaperQuality,
        experience: Object.freeze([
            Object.freeze({
                key: "bookscraft",
                amountPerBatch: PAPER_BOOKSCRAFT_EXP,
            }),
            Object.freeze({ key: "int", amountPerBatch: PAPER_INT_EXP }),
        ]),
        validate: getProcessPaperStationError,
        tiredMessage: "You are too tired to process paper",
        fixedRatio: true,
        precision: 4,
        roundConsumed: true,
    }),
    // Heat from Sawdust is a plain timed Production action: 10 Sawdust become
    // 1 Heat Unit per batch, with no WorkPower or Smelt multiplier, so the
    // conversion stays exactly 10:1 at every level.
    makesawdustheat: Object.freeze({
        actionId: "makesawdustheat",
        inputs: Object.freeze([
            Object.freeze({
                resourceId: RESOURCE_IDS.SAWDUST,
                amountPerBatch: SAWDUST_HEAT_INPUT_PER_BATCH,
            }),
        ]),
        outputs: Object.freeze([
            Object.freeze({
                resourceId: RESOURCE_IDS.HEAT_UNITS,
                amountPerBatch: SAWDUST_HEAT_OUTPUT_PER_BATCH,
            }),
        ]),
        staminaPerBatch: SAWDUST_HEAT_STAMINA_PER_BATCH,
        getEffectiveness: function () { return 1; },
        getQuality: getSawdustHeatQuality,
        experience: Object.freeze([]),
        tiredMessage: "You are too tired to burn sawdust",
        fixedRatio: true,
        precision: 4,
        roundConsumed: true,
    }),
    // Scrolls, books and tomes are bound with mana and exact material piles.
    // Each completed batch produces one item; insufficient mana only pauses
    // the action until the next regeneration tick.
    bindscroll: Object.freeze({
        actionId: "bindscroll",
        inputs: Object.freeze([
            Object.freeze({
                resourceId: RESOURCE_IDS.PAPER,
                amountPerBatch: SCROLL_PAPER_PER_BATCH,
            }),
        ]),
        outputs: Object.freeze([
            Object.freeze({
                resourceId: RESOURCE_IDS.SCROLL,
                amountPerBatch: SCROLL_OUTPUT_PER_BATCH,
            }),
        ]),
        manaPerBatch: SCROLL_MANA_PER_BATCH,
        staminaPerBatch: SCROLL_STAMINA_PER_BATCH,
        getEffectiveness: getBindScrollEffectiveness,
        getQuality: getBindScrollQuality,
        experience: Object.freeze([
            Object.freeze({
                key: "bookscraft",
                amountPerBatch: SCROLL_BOOKSCRAFT_EXP,
            }),
            Object.freeze({ key: "int", amountPerBatch: SCROLL_INT_EXP }),
        ]),
        tiredMessage: "You are too tired to bind scrolls",
        fixedRatio: true,
        integerBatches: true,
        precision: 4,
        roundConsumed: true,
    }),
    bindbook: Object.freeze({
        actionId: "bindbook",
        inputs: Object.freeze([
            Object.freeze({
                resourceId: RESOURCE_IDS.LEATHER,
                amountPerBatch: BOOK_LEATHER_PER_BATCH,
            }),
            Object.freeze({
                resourceId: RESOURCE_IDS.SCROLL,
                amountPerBatch: BOOK_SCROLLS_PER_BATCH,
            }),
        ]),
        outputs: Object.freeze([
            Object.freeze({
                resourceId: RESOURCE_IDS.BOOK,
                amountPerBatch: BOOK_OUTPUT_PER_BATCH,
            }),
        ]),
        manaPerBatch: BOOK_MANA_PER_BATCH,
        staminaPerBatch: BOOK_STAMINA_PER_BATCH,
        getEffectiveness: getBindBookEffectiveness,
        getQuality: getBindBookQuality,
        experience: Object.freeze([
            Object.freeze({
                key: "bookscraft",
                amountPerBatch: BOOK_BOOKSCRAFT_EXP,
            }),
            Object.freeze({ key: "int", amountPerBatch: BOOK_INT_EXP }),
        ]),
        tiredMessage: "You are too tired to bind books",
        fixedRatio: true,
        integerBatches: true,
        precision: 4,
        roundConsumed: true,
    }),
    bindtome: Object.freeze({
        actionId: "bindtome",
        inputs: Object.freeze([
            Object.freeze({
                resourceId: RESOURCE_IDS.BOOK,
                amountPerBatch: TOME_BOOKS_PER_BATCH,
            }),
            Object.freeze({
                resourceId: RESOURCE_IDS.GOLD_CHAIN,
                amountPerBatch: TOME_GOLD_CHAIN_PER_BATCH,
            }),
        ]),
        outputs: Object.freeze([
            Object.freeze({
                resourceId: RESOURCE_IDS.TOME,
                amountPerBatch: TOME_OUTPUT_PER_BATCH,
            }),
        ]),
        manaPerBatch: TOME_MANA_PER_BATCH,
        staminaPerBatch: TOME_STAMINA_PER_BATCH,
        getEffectiveness: getBindTomeEffectiveness,
        getQuality: getBindTomeQuality,
        experience: Object.freeze([
            Object.freeze({
                key: "bookscraft",
                amountPerBatch: TOME_BOOKSCRAFT_EXP,
            }),
            Object.freeze({ key: "int", amountPerBatch: TOME_INT_EXP }),
        ]),
        tiredMessage: "You are too tired to bind tomes",
        fixedRatio: true,
        integerBatches: true,
        precision: 4,
        roundConsumed: true,
    }),
});

function runProductionRecipe(diff, recipeId) {
    const recipe = PRODUCTION_RECIPES[recipeId];
    if (recipe) runBatchProduction(diff, recipe);
}

function runMakeFibersProduction(diff) {
    runProductionRecipe(diff, "makefibers");
}

// "Make linen cloth": each effectiveness unit turns 10 fibers into 1 cloth.
// Tailoring and Agility drive the work; Loom quality increases throughput and
// adds a flat quality bonus on top of the standard production formula.
function getMakeLinenClothEffectiveness() {
    const loomQuality = typeof getLoomQuality === "function"
        ? Math.max(0, Number(getLoomQuality()) || 0)
        : 0;
    return getCraftingEffectiveness("agi", "tailoring")
        * (1 + 0.1 * loomQuality);
}

function getMakeLinenClothQuality() {
    const loomQuality = typeof getLoomQuality === "function"
        ? Math.max(0, Number(getLoomQuality()) || 0)
        : 0;
    return getProductionQuality(["tailoring"], [RESOURCE_IDS.FIBERS])
        + 0.1 * loomQuality;
}

function runMakeLinenClothProduction(diff) {
    runProductionRecipe(diff, "makelinencloth");
}

function getMakeQuickLimeEffectiveness() {
    return getCraftingEffectiveness("agi", "alchemy");
}

function getMakeQuickLimeQuality() {
    return getProductionQuality(["alchemy"], [RESOURCE_IDS.LIMESTONE]);
}

function runMakeQuickLimeProduction(diff) {
    runProductionRecipe(diff, "makequicklime");
}

function getMakeGildedClothQuality() {
    const loomQuality = typeof getLoomQuality === "function"
        ? Math.max(0, Number(getLoomQuality()) || 0)
        : 0;
    return getProductionQuality(["tailoring"], [
        RESOURCE_IDS.LINEN_CLOTH,
        RESOURCE_IDS.QUICK_LIME,
        RESOURCE_IDS.GOLD_RIVETS,
        RESOURCE_IDS.GOLD_CHAIN,
    ]) + 0.1 * loomQuality;
}

function runMakeGildedClothProduction(diff) {
    runProductionRecipe(diff, "makegildedcloth");
}

// "Make shafts": each effectiveness unit turns 1 stick into 1 shaft.
// Carpentry replaces Survival, and Cutting power speeds the work up.
function getMakeShaftsEffectiveness() {
    return getCraftingEffectiveness(
        "agi", "carpentry", "cutting", SHAFT_CUTTING_POWER_SPEED
    );
}

function getMakeShaftsQuality() {
    return getProductionQuality(["carpentry"], [RESOURCE_IDS.STICKS]);
}

function runMakeShaftsProduction(diff) {
    runProductionRecipe(diff, "makeshafts");
}

// "Make handle": each effectiveness unit turns 0.4 shafts into 1 handle.
// Everything else works exactly like Make shafts.
function getMakeHandlesEffectiveness() {
    return getCraftingEffectiveness(
        "agi", "carpentry", "cutting", HANDLE_CUTTING_POWER_SPEED
    );
}

function getMakeHandlesQuality() {
    return getProductionQuality(["carpentry"], [RESOURCE_IDS.SHAFTS]);
}

function runMakeHandlesProduction(diff) {
    runProductionRecipe(diff, "makehandles");
}

// "Make planks": each effectiveness unit consumes 0.01 Wooden logs and turns
// them into 0.1 Wooden Plank. Carpentry and Agility drive the work, and
// Chopping power speeds it up.
function getMakePlanksEffectiveness() {
    return getCraftingEffectiveness(
        "agi", "carpentry", "chopping", PLANK_CHOPPING_POWER_SPEED
    );
}

function getMakePlanksQuality() {
    return getProductionQuality(["carpentry"], [RESOURCE_IDS.WOODEN_LOGS]);
}

function runMakePlanksProduction(diff) {
    runProductionRecipe(diff, "makeplanks");
}

// "Make wooden beams": each effectiveness unit consumes 0.1 Wooden logs and
// turns them into 0.01 Wooden Beams. Carpentry and Agility drive the work, and
// Chopping power speeds it up.
function getMakeWoodenBeamsEffectiveness() {
    return getCraftingEffectiveness(
        "agi", "carpentry", "chopping", BEAM_CHOPPING_POWER_SPEED
    );
}

function getMakeWoodenBeamsQuality() {
    return getProductionQuality(["carpentry"], [RESOURCE_IDS.WOODEN_LOGS]);
}

function runMakeWoodenBeamsProduction(diff) {
    runProductionRecipe(diff, "makewoodenbeams");
}

// "Make wooden gears": each effectiveness unit consumes 1 Wooden Plank and
// turns it into 1 Wooden Gear. Carpentry and Agility drive the work, and
// Chopping power speeds it up exactly like Make wooden beams.
function getMakeWoodenGearsEffectiveness() {
    return getCraftingEffectiveness(
        "agi", "carpentry", "chopping", GEAR_CHOPPING_POWER_SPEED
    );
}

function getMakeWoodenGearsQuality() {
    return getProductionQuality(["carpentry"], [RESOURCE_IDS.WOODEN_PLANK]);
}

function runMakeWoodenGearsProduction(diff) {
    runProductionRecipe(diff, "makewoodengears");
}

// Water may come from the tile's generated space, a river, searched land or a
// water biome. Salt water is accepted too, since it is still water.
const WATER_TILE_TYPE_IDS = Object.freeze([0, 1, 2, 17, 20, 92]);

function hasWaterOnCurrentTile() {
    if (typeof currentTile === "undefined" || !currentTile) return false;

    // A completed Well is a permanent water source for Mortar and any future
    // water-based recipe.
    if (typeof BUILDING_IDS !== "undefined"
        && BUILDING_IDS.WELL
        && typeof getBestCompletedBuildingQuality === "function"
        && getBestCompletedBuildingQuality(BUILDING_IDS.WELL, currentTile) !== null) {
        return true;
    }

    const space = currentTile.space || {};
    if ((Number(space.Water) || 0) > 0
        || (Number(space.SaltWater) || 0) > 0) {
        return true;
    }
    if (currentTile.land && (Number(currentTile.land.water) || 0) > 0) {
        return true;
    }
    if (currentTile.river === true) return true;

    return WATER_TILE_TYPE_IDS.includes(Number(currentTile.type));
}

// Fishing distinguishes salt water from fresh water. River fish only appear
// where a river crosses the tile; lake fish can appear in any fresh water.
function getFishingWaterKind(tile) {
    const target = tile || (typeof currentTile !== "undefined" ? currentTile : null);
    if (!target) return null;

    const space = target.space || {};
    if ((Number(space.SaltWater) || 0) > 0) return "sea";

    const typeName = typeof getMovementTileTypeName === "function"
        ? getMovementTileTypeName(target)
        : "";
    if (/ocean|sea/i.test(typeName)) return "sea";

    const hasRiver = target.river === true
        || (Array.isArray(target.riverLinks) && target.riverLinks.length > 0);
    const hasFreshWater = (Number(space.Water) || 0) > 0
        || (target.land && (Number(target.land.water) || 0) > 0)
        || typeName === "Lake"
        || hasRiver;

    if (!hasFreshWater) return null;
    return hasRiver ? "river" : "lake";
}

function getFishingWaterAmount(tile) {
    const target = tile || (typeof currentTile !== "undefined" ? currentTile : null);
    if (!target) return 0;
    const space = target.space || {};
    return Math.max(0, Number(space.Water) || 0)
        + Math.max(0, Number(space.SaltWater) || 0)
        + Math.max(0, target.land && Number(target.land.water) || 0);
}

function getFishingWaterMultiplier(tile) {
    const amount = getFishingWaterAmount(tile);
    if (amount <= 0) return 1;
    return Math.max(0.25, Math.min(2, Math.sqrt(amount) / 10));
}

// The action's base power combines the average of Perception and Agility with
// the Fishing skill. The equipped fishing tool is a multiplier on top.
function getFishingActionPower(tile) {
    const perception = Math.max(1, getEffectiveLevel("per") || 0);
    const agility = Math.max(1, getEffectiveLevel("agi") || 0);
    const fishing = Math.max(1, getEffectiveLevel("fishing") || 0);
    const toolPower = typeof getCharacterToolPower === "function"
        ? Math.max(0, Number(getCharacterToolPower("fishing")) || 0)
        : 0;
    const base = Math.sqrt(((perception + agility) / 2) * fishing);
    return base * (1 + toolPower * 0.1);
}

function getFishingQuality(power) {
    const perception = Math.max(1, getEffectiveLevel("per") || 0);
    const agility = Math.max(1, getEffectiveLevel("agi") || 0);
    const fishing = Math.max(1, getEffectiveLevel("fishing") || 0);
    return applyWellFedActionQuality(
        (((perception + agility) / 2) + fishing
            + Math.max(0, Number(power) || 0) * 0.1) / 3
    );
}

function getFishingCandidates(tile) {
    const target = tile || (typeof currentTile !== "undefined" ? currentTile : null);
    const waterKind = getFishingWaterKind(target);
    if (!waterKind || typeof FISH_RESOURCE_IDS === "undefined") return [];

    const temperature = Number(target && target.temperature);
    const currentTemperature = Number.isFinite(temperature) ? temperature : 0;

    return FISH_RESOURCE_IDS.filter(function (resourceId) {
        const definition = RESOURCE_DEFS[resourceId];
        if (!definition || !definition.fish) return false;

        const biome = definition.fishBiome;
        if (waterKind === "sea") {
            if (biome !== "sea" && biome !== "any") return false;
        } else if (waterKind === "river") {
            if (biome !== "river" && biome !== "lake" && biome !== "any") {
                return false;
            }
        } else if (biome !== "lake" && biome !== "any") {
            return false;
        }

        const min = Number(definition.fishTempMin);
        const max = Number(definition.fishTempMax);
        if (Number.isFinite(min) && currentTemperature < min) return false;
        if (Number.isFinite(max) && currentTemperature > max) return false;
        return true;
    });
}

const FISHING_BASE_CHANCE_PER_TICK = 0.02;
const FISHING_TICK_SECONDS = 10;
const FISHING_MAX_CATCHES_PER_TICK = 10;
const fishingState = { progress: 0, emptyLogged: false };

function resetFishingState() {
    fishingState.progress = 0;
    fishingState.emptyLogged = false;
}

function runFishingProduction(diff) {
    if (actionStates.fish !== Activity.Active) return;
    const waterKind = getFishingWaterKind(currentTile);
    if (!waterKind) return;

    const power = getFishingActionPower(currentTile);
    if (!(power > 0)) return;

    const seconds = capGatheringSeconds(diff);
    if (seconds <= 0) return;

    fishingState.progress += seconds;
    let ticks = Math.floor(fishingState.progress / FISHING_TICK_SECONDS);
    fishingState.progress -= ticks * FISHING_TICK_SECONDS;
    if (ticks <= 0) return;
    ticks = Math.min(ticks, FISHING_MAX_CATCHES_PER_TICK);

    const candidates = getFishingCandidates(currentTile);
    if (!candidates.length) {
        if (!fishingState.emptyLogged) {
            logMessage("Nothing is biting here.");
            fishingState.emptyLogged = true;
        }
        return;
    }
    fishingState.emptyLogged = false;

    const waterMultiplier = getFishingWaterMultiplier(currentTile);
    const quality = getFishingQuality(power);
    const yieldMultiplier = getActionResourceAmountMultiplier("fish");
    let caught = 0;

    for (let tick = 0; tick < ticks; tick++) {
        for (let index = 0; index < candidates.length; index++) {
            if (caught >= FISHING_MAX_CATCHES_PER_TICK) break;
            const resourceId = candidates[index];
            const definition = RESOURCE_DEFS[resourceId];
            const difficulty = Math.max(1, Number(definition.fishDifficulty) || 1);
            const chancePerTick = FISHING_BASE_CHANCE_PER_TICK
                * (power / (power + difficulty))
                * waterMultiplier;
            if (Math.random() >= chancePerTick) continue;

            const amount = round2(Math.max(
                0.01,
                (Number(definition.fishSize) || 1) * yieldMultiplier
            ));
            addResource(resourceId, amount, quality);
            logMessage("You catch " + definition.name + " x"
                + round2(amount) + ".");
            if (player.fishing) {
                player.fishing.addexp(0.5 + difficulty * 0.05);
            }
            if (player.agi) player.agi.addexp(0.15);
            caught += 1;
        }
    }
}

// "Make mortar": each effectiveness unit consumes 20 Sand and 20 Clay and
// produces 1 Mortar. Agility and Alchemy drive the work.
function getMakeMortarEffectiveness() {
    return getCraftingEffectiveness("agi", "alchemy");
}

function getMakeMortarQuality() {
    return getProductionQuality(
        ["alchemy"],
        [RESOURCE_IDS.SAND, RESOURCE_IDS.CLAY]
    );
}

function runMakeMortarProduction(diff) {
    runProductionRecipe(diff, "makemortar");
}

// "Make sugar": 0.5 sugarcane or beetroot is ground into 0.1 sugar per
// effectiveness unit. Cooking and Vitality drive the work and require the Big
// Grinding stone, just like flour.
function getMakeSugarEffectiveness() {
    return getCraftingEffectiveness("vit", "cooking");
}

function getMakeSugarQuality(inputResourceId) {
    return getProductionQuality(["cooking"], [inputResourceId]);
}

function getMakeSugarGrindingError() {
    return typeof hasBigGrindingStone === "function" && hasBigGrindingStone()
        ? null
        : "You need a Big Grinding stone to make sugar";
}

function runMakeSugarFromSugarcaneProduction(diff) {
    runProductionRecipe(diff, "makesugarfromsugarcane");
}

function runMakeSugarFromBeetrootProduction(diff) {
    runProductionRecipe(diff, "makesugarfrombeetroot");
}

// "Process paper": water and a campfire turn 100 Sawdust into 1 Paper per
// effectiveness unit. Intellect and BooksCraft drive the work.
function getProcessPaperEffectiveness() {
    return getCraftingEffectiveness("int", "bookscraft");
}

function getProcessPaperQuality() {
    return getProductionQuality(["bookscraft"], [RESOURCE_IDS.SAWDUST]);
}

function getProcessPaperStationError() {
    if (typeof hasWaterOnCurrentTile !== "function"
        || !hasWaterOnCurrentTile()) {
        return "You need water to process paper";
    }
    if (typeof hasCampfireOnCurrentTile !== "function"
        || !hasCampfireOnCurrentTile()) {
        return "You need a campfire to process paper";
    }
    return null;
}

function canProcessPaper() {
    return getProcessPaperStationError() === null
        && getEffectiveLevel("bookscraft") >= 1
        && !!resources[RESOURCE_IDS.SAWDUST]
        && resources[RESOURCE_IDS.SAWDUST].amount >= PAPER_SAWDUST_PER_BATCH
        && player.stamina >= PAPER_STAMINA_PER_BATCH;
}

function isProcessPaperComplete() {
    return !canProcessPaper();
}

function runProcessPaperProduction(diff) {
    runProductionRecipe(diff, "processpaper");
}

// Heat Units from Sawdust keep the exact 10:1 conversion.
function getSawdustHeatQuality() {
    return getProductionQuality([], [RESOURCE_IDS.SAWDUST]);
}

function canMakeSawdustHeat() {
    return !!resources[RESOURCE_IDS.SAWDUST]
        && resources[RESOURCE_IDS.SAWDUST].amount >= SAWDUST_HEAT_INPUT_PER_BATCH
        && player.stamina >= SAWDUST_HEAT_STAMINA_PER_BATCH;
}

function isSawdustHeatComplete() {
    return !canMakeSawdustHeat();
}

function runSawdustHeatProduction(diff) {
    runProductionRecipe(diff, "makesawdustheat");
}

// "Bind Scroll": 10 Paper and 100 mana become one Scroll per completed batch.
// BooksCraft and Intellect drive the work; quality blends the skill with the
// paper's own quality.
function getBindScrollEffectiveness() {
    return getCraftingEffectiveness("int", "bookscraft");
}

function getBindScrollQuality() {
    return getProductionQuality(["bookscraft"], [RESOURCE_IDS.PAPER]);
}

function canBindScroll() {
    return getEffectiveLevel("bookscraft") >= 1
        && !!resources[RESOURCE_IDS.PAPER]
        && resources[RESOURCE_IDS.PAPER].amount >= SCROLL_PAPER_PER_BATCH;
}

function isBindScrollComplete() {
    return !resources[RESOURCE_IDS.PAPER]
        || resources[RESOURCE_IDS.PAPER].amount < SCROLL_PAPER_PER_BATCH;
}

function runBindScrollProduction(diff) {
    runProductionRecipe(diff, "bindscroll");
}

// "Bind Book": 1 Leather, 100 Scrolls and 10000 mana become one Book.
function getBindBookEffectiveness() {
    return getCraftingEffectiveness("int", "bookscraft");
}

function getBindBookQuality() {
    return getProductionQuality(
        ["bookscraft"],
        [RESOURCE_IDS.LEATHER, RESOURCE_IDS.SCROLL]
    );
}

function canBindBook() {
    return getEffectiveLevel("bookscraft") >= 1
        && !!resources[RESOURCE_IDS.LEATHER]
        && resources[RESOURCE_IDS.LEATHER].amount >= BOOK_LEATHER_PER_BATCH
        && !!resources[RESOURCE_IDS.SCROLL]
        && resources[RESOURCE_IDS.SCROLL].amount >= BOOK_SCROLLS_PER_BATCH;
}

function isBindBookComplete() {
    return !resources[RESOURCE_IDS.LEATHER]
        || resources[RESOURCE_IDS.LEATHER].amount < BOOK_LEATHER_PER_BATCH
        || !resources[RESOURCE_IDS.SCROLL]
        || resources[RESOURCE_IDS.SCROLL].amount < BOOK_SCROLLS_PER_BATCH;
}

function runBindBookProduction(diff) {
    runProductionRecipe(diff, "bindbook");
}

// "Bind Tome": 3 Books, 1 Gold chain and 1000000 mana become one Tome.
function getBindTomeEffectiveness() {
    return getCraftingEffectiveness("int", "bookscraft");
}

function getBindTomeQuality() {
    return getProductionQuality(
        ["bookscraft"],
        [RESOURCE_IDS.BOOK, RESOURCE_IDS.GOLD_CHAIN]
    );
}

function canBindTome() {
    return getEffectiveLevel("bookscraft") >= 1
        && !!resources[RESOURCE_IDS.BOOK]
        && resources[RESOURCE_IDS.BOOK].amount >= TOME_BOOKS_PER_BATCH
        && !!resources[RESOURCE_IDS.GOLD_CHAIN]
        && resources[RESOURCE_IDS.GOLD_CHAIN].amount >= TOME_GOLD_CHAIN_PER_BATCH;
}

function isBindTomeComplete() {
    return !resources[RESOURCE_IDS.BOOK]
        || resources[RESOURCE_IDS.BOOK].amount < TOME_BOOKS_PER_BATCH
        || !resources[RESOURCE_IDS.GOLD_CHAIN]
        || resources[RESOURCE_IDS.GOLD_CHAIN].amount < TOME_GOLD_CHAIN_PER_BATCH;
}

function runBindTomeProduction(diff) {
    runProductionRecipe(diff, "bindtome");
}

// "Smelt ore" actions: Vitality, Smithing and the current tile's Smelt power
// drive the work. A batch consumes 10 ore and 100 Heat Units and produces one
// metal bar. Richer metals require more Smelt power.
function getSmithingEffectiveness() {
    const vitality = Math.max(1, getEffectiveLevel("vit") || 0);
    const smithing = Math.max(1, getEffectiveLevel("smithing") || 0);
    const smeltPower = typeof getCharacterHousePower === "function"
        ? Math.max(0, getCharacterHousePower("smelt"))
        : 0;

    return Math.sqrt(vitality * smithing)
        * (1 + smeltPower * SMELT_POWER_SPEED);
}

function getSmeltingQuality(oreId) {
    return getProductionQuality(["smithing"], [oreId]);
}

function canSmeltOre(oreId, requiredPower) {
    if (typeof getCharacterHousePower !== "function") return false;
    if (getCharacterHousePower("smelt") < requiredPower) return false;
    if (getEffectiveLevel("smithing") < 1) return false;

    const oreStack = resources[oreId];
    const heatStack = resources[RESOURCE_IDS.HEAT_UNITS];
    return !!oreStack
        && oreStack.amount >= SMELT_ORE_PER_BATCH
        && !!heatStack
        && heatStack.amount >= SMELT_HEAT_PER_BATCH
        && player.stamina >= SMELT_STAMINA_PER_BATCH;
}

function isSmeltComplete(oreId, requiredPower) {
    if (typeof getCharacterHousePower !== "function") return true;
    if (getCharacterHousePower("smelt") < requiredPower) return true;

    const oreStack = resources[oreId];
    const heatStack = resources[RESOURCE_IDS.HEAT_UNITS];
    return !oreStack
        || oreStack.amount < SMELT_ORE_PER_BATCH
        || !heatStack
        || heatStack.amount < SMELT_HEAT_PER_BATCH;
}

function runSmeltProduction(diff, actionId, oreId, barId, requiredPower) {
    runBatchProduction(diff, {
        actionId: actionId,
        inputs: [
            { resourceId: oreId, amountPerBatch: SMELT_ORE_PER_BATCH },
            { resourceId: RESOURCE_IDS.HEAT_UNITS, amountPerBatch: SMELT_HEAT_PER_BATCH },
        ],
        outputs: [
            { resourceId: barId, amountPerBatch: SMELT_OUTPUT_PER_BATCH },
        ],
        staminaPerBatch: SMELT_STAMINA_PER_BATCH,
        getEffectiveness: getSmithingEffectiveness,
        getQuality: function () {
            return getSmeltingQuality(oreId);
        },
        experience: [
            { key: "smithing", amountPerBatch: SMELT_SMITHING_EXP },
            { key: "vit", amountPerBatch: SMELT_VIT_EXP },
        ],
        validate: function () {
            if (typeof isContentActionUnlocked === "function"
                && !isContentActionUnlocked(actionId)) {
                return "You need a higher Dwarf works level to smelt this metal";
            }
            return null;
        },
        validateAfterInputs: function () {
            if (typeof getCharacterHousePower !== "function"
                || getCharacterHousePower("smelt") < requiredPower) {
                return "You need at least " + requiredPower + " Smelt power";
            }
            return null;
        },
        tiredMessage: "You are too tired to smelt metal",
        precision: 4,
        roundConsumed: true,
    });
}

// Metal part actions share the smelting production formula: Vitality,
// Smithing and Smelt power drive the work, and each batch consumes metal bars
// plus Heat Units. Only the per-part input/output amounts differ.
function canMakeSmithingPart(barId, metalPerBatch, heatPerBatch) {
    if (typeof getCharacterHousePower !== "function") return false;
    if (getCharacterHousePower("smelt") < 1) return false;
    if (getEffectiveLevel("smithing") < 1) return false;

    const barStack = resources[barId];
    const heatStack = resources[RESOURCE_IDS.HEAT_UNITS];
    return !!barStack
        && barStack.amount >= metalPerBatch
        && !!heatStack
        && heatStack.amount >= heatPerBatch
        && player.stamina >= SMELT_STAMINA_PER_BATCH;
}

function isSmithingPartComplete(barId, metalPerBatch, heatPerBatch) {
    if (typeof getCharacterHousePower !== "function") return true;
    if (getCharacterHousePower("smelt") < 1) return true;

    const barStack = resources[barId];
    const heatStack = resources[RESOURCE_IDS.HEAT_UNITS];
    return !barStack
        || barStack.amount < metalPerBatch
        || !heatStack
        || heatStack.amount < heatPerBatch;
}

function getSmithingPartQuality(barId) {
    return getProductionQuality(["smithing"], [barId]);
}

function runSmithingPartProduction(diff, actionId, barId, outputId,
    metalPerBatch, heatPerBatch, outputPerBatch) {
    runBatchProduction(diff, {
        actionId: actionId,
        inputs: [
            { resourceId: barId, amountPerBatch: metalPerBatch },
            { resourceId: RESOURCE_IDS.HEAT_UNITS, amountPerBatch: heatPerBatch },
        ],
        outputs: [
            { resourceId: outputId, amountPerBatch: outputPerBatch },
        ],
        staminaPerBatch: SMELT_STAMINA_PER_BATCH,
        getEffectiveness: getSmithingEffectiveness,
        getQuality: function () {
            return getSmithingPartQuality(barId);
        },
        experience: [
            { key: "smithing", amountPerBatch: SMELT_SMITHING_EXP },
            { key: "vit", amountPerBatch: SMELT_VIT_EXP },
        ],
        validate: function () {
            if (typeof isContentActionUnlocked === "function"
                && !isContentActionUnlocked(actionId)) {
                return "You need a higher Dwarf works level to work this metal";
            }
            return null;
        },
        validateAfterInputs: function () {
            if (typeof getCharacterHousePower !== "function"
                || getCharacterHousePower("smelt") < 1) {
                return "You need Smelt power to work metal";
            }
            return null;
        },
        tiredMessage: "You are too tired to work metal",
        precision: 4,
        roundConsumed: true,
    });
}

// Clock gear production consumes one bar, one sheet plate and two nails and
// produces three gears. Unlike the other metal parts, Agility and Clockworks
// drive the work instead of Vitality and Smithing. A Smelter is still required.
function canMakeClockGears(barId, plateId, nailId) {
    if (typeof getCharacterHousePower !== "function") return false;
    if (getCharacterHousePower("smelt") < 1) return false;
    if (getEffectiveLevel("clockworks") < 1) return false;

    const barStack = resources[barId];
    const plateStack = resources[plateId];
    const nailStack = resources[nailId];
    return !!barStack
        && barStack.amount >= CLOCK_GEAR_BARS_PER_BATCH
        && !!plateStack
        && plateStack.amount >= CLOCK_GEAR_PLATES_PER_BATCH
        && !!nailStack
        && nailStack.amount >= CLOCK_GEAR_NAILS_PER_BATCH
        && player.stamina >= CLOCK_GEAR_STAMINA_PER_BATCH;
}

function isClockGearProductionComplete(barId, plateId, nailId) {
    if (typeof getCharacterHousePower !== "function") return true;
    if (getCharacterHousePower("smelt") < 1) return true;
    if (getEffectiveLevel("clockworks") < 1) return true;

    const barStack = resources[barId];
    const plateStack = resources[plateId];
    const nailStack = resources[nailId];
    return !barStack
        || barStack.amount < CLOCK_GEAR_BARS_PER_BATCH
        || !plateStack
        || plateStack.amount < CLOCK_GEAR_PLATES_PER_BATCH
        || !nailStack
        || nailStack.amount < CLOCK_GEAR_NAILS_PER_BATCH;
}

function getClockGearProductionEffectiveness() {
    return getCraftingEffectiveness("agi", "clockworks");
}

function getClockGearProductionQuality(barId, plateId, nailId) {
    return getProductionQuality(["clockworks"], [barId, plateId, nailId]);
}

function runClockGearProduction(diff, actionId) {
    runProductionRecipe(diff, actionId);
}

// Burning fuel is an instant Production action. WorkPower(STR, Smithing)
// scales the fuel cost, the Heat Units produced and the Ash produced. Smelt
// power multiplies that amount again.
function getBurnWorkPower() {
    const strength = Math.max(1, getEffectiveLevel("str") || 0);
    const smithing = Math.max(1, getEffectiveLevel("smithing") || 0);
    return 1 + Math.sqrt(strength * smithing);
}

function getBurnSmeltPower() {
    return typeof getCharacterHousePower === "function"
        ? Math.max(0, getCharacterHousePower("smelt"))
        : 0;
}

function getBurnMultiplier() {
    return getBurnWorkPower() * getBurnSmeltPower();
}

function getBurnScaledAmount(baseAmount) {
    const base = Math.max(0, Number(baseAmount) || 0);
    return round2(base * getBurnMultiplier());
}

function canBurnFuel(fuel) {
    if (!fuel) return false;
    if (typeof isContentActionUnlocked === "function"
        && !isContentActionUnlocked(fuel.id)) {
        return false;
    }
    if (getBurnMultiplier() <= 0) return false;

    const stack = resources[fuel.resourceId];
    return !!stack
        && stack.amount >= getBurnScaledAmount(fuel.baseAmount);
}

function performBurnFuel(fuel, options) {
    const opts = options || {};
    const silent = !!opts.silent;
    if (!fuel) return false;
    if (typeof isContentActionUnlocked === "function"
        && !isContentActionUnlocked(fuel.id)) {
        if (!silent) logMessage("You need Dwarf works level 1 to burn fuel");
        return false;
    }

    const multiplier = getBurnMultiplier();
    if (multiplier <= 0) {
        if (!silent) logMessage("You need Smelt power to burn fuel");
        return false;
    }

    const stack = resources[fuel.resourceId];
    const required = getBurnScaledAmount(fuel.baseAmount);
    if (!stack || stack.amount < required) {
        if (!silent) {
            const definition = RESOURCE_DEFS[fuel.resourceId];
            logMessage("Not enough " + (definition ? definition.name : "fuel") + " to burn");
        }
        return false;
    }

    const rawQuality = Number.isFinite(stack.quality) && stack.quality > 0
        ? stack.quality
        : RESOURCE_DEFAULT_QUALITY;
    const quality = applyWellFedActionQuality(rawQuality);
    const heat = getBurnScaledAmount(fuel.baseHeat);
    const ash = getBurnScaledAmount(fuel.baseAsh);
    const outputMultiplier = getActionResourceAmountMultiplier(fuel.id);
    const producedHeat = round2(heat * outputMultiplier);
    const producedAsh = round2(ash * outputMultiplier);

    stack.amount = round2(Math.max(0, stack.amount - required));
    addResource(RESOURCE_IDS.HEAT_UNITS, producedHeat, quality);
    addResource(RESOURCE_IDS.ASH, producedAsh, quality);

    if (!silent) {
        const definition = RESOURCE_DEFS[fuel.resourceId];
        logMessage("Burned " + required + " " + (definition ? definition.name : "fuel")
            + " for " + producedHeat + " Heat Units and " + producedAsh + " Ash.");
    }
    if (typeof opts.onBurned === "function") {
        opts.onBurned(producedHeat, producedAsh, fuel);
    }

    if (!silent) {
        if (typeof renderResources === "function") renderResources();
        if (typeof refreshActionButtons === "function") refreshActionButtons(true);
    }
    return true;
}

// Timed Heat Units production reuses the instant burn actions. It burns the
// first available fuel in BURN_ACTION_DEFS order, suppresses per-burn logs and
// refreshes the UI once per production call.
const HEAT_PRODUCTION_SECONDS_PER_BURN = 1;
const HEAT_PRODUCTION_MAX_BURNS_PER_LOOP = 300;
var heatProductionProgress = 0;

function getFirstBurnableFuel() {
    if (typeof BURN_ACTION_DEFS === "undefined") return null;
    for (let index = 0; index < BURN_ACTION_DEFS.length; index++) {
        if (canBurnFuel(BURN_ACTION_DEFS[index])) {
            return BURN_ACTION_DEFS[index];
        }
    }
    return null;
}

function canMakeHeatUnits() {
    if (typeof isContentActionUnlocked === "function"
        && !isContentActionUnlocked("makeheatunits")) {
        return false;
    }
    return getBurnSmeltPower() > 0 && !!getFirstBurnableFuel();
}

function isHeatProductionComplete() {
    return !canMakeHeatUnits();
}

function runHeatProduction(diff) {
    if (actionStates.makeheatunits !== Activity.Active) {
        heatProductionProgress = 0;
        return;
    }

    if (!canMakeHeatUnits()) {
        heatProductionProgress = 0;
        if (typeof getAction === "function" && typeof stopTimedAction === "function") {
            const action = getAction("makeheatunits");
            if (action) stopTimedAction(action);
        }
        return;
    }

    const seconds = capGatheringSeconds(diff);
    if (seconds <= 0) return;

    heatProductionProgress += seconds;
    let burns = 0;
    let totalHeat = 0;
    let totalAsh = 0;

    while (heatProductionProgress >= HEAT_PRODUCTION_SECONDS_PER_BURN
        && burns < HEAT_PRODUCTION_MAX_BURNS_PER_LOOP) {
        const fuel = getFirstBurnableFuel();
        if (!fuel) {
            heatProductionProgress = 0;
            break;
        }

        let burnedHeat = 0;
        let burnedAsh = 0;
        const burned = performBurnFuel(fuel, {
            silent: true,
            onBurned: function (heat, ash) {
                burnedHeat = heat;
                burnedAsh = ash;
            },
        });
        if (!burned) break;

        heatProductionProgress -= HEAT_PRODUCTION_SECONDS_PER_BURN;
        burns += 1;
        totalHeat += burnedHeat;
        totalAsh += burnedAsh;
    }

    if (burns <= 0) return;

    logMessage("Burned fuel for " + round2(totalHeat) + " Heat Units and "
        + round2(totalAsh) + " Ash.");
    if (typeof renderResources === "function") renderResources();
    if (typeof refreshActionButtons === "function") refreshActionButtons(true);
}

const FORAGE_ROLLS = [
    [3, RESOURCE_IDS.BLUEBERRY, 0.1],
    [5, RESOURCE_IDS.RASPBERRY, 0.1],
    [10, RESOURCE_IDS.CORNBERRY, 0.1],
    [15, RESOURCE_IDS.STRAWBERRY, 0.1],
    [18, RESOURCE_IDS.HONEYSUCKLE, 0.1],
    [20, RESOURCE_IDS.SEABUCKTHORN, 0.1],
    [25, RESOURCE_IDS.WATERMELON, 15],
    [4, RESOURCE_IDS.BLACKBERRY, 0.1],
    [6, RESOURCE_IDS.LINGONBERRY, 0.1],
    [8, RESOURCE_IDS.CLOUDBERRY, 0.1],
    [10, RESOURCE_IDS.GOOSEBERRY, 0.1],
    [12, RESOURCE_IDS.ELDERBERRY, 0.1],
    [9, RESOURCE_IDS.CURRANT, 0.1],
    [14, RESOURCE_IDS.CRANBERRY, 0.1],
    [20, RESOURCE_IDS.MULBERRY, 0.1],
    [3, RESOURCE_IDS.BUTTON_MUSHROOM, 0.15],
    [5, RESOURCE_IDS.MEADOW_MUSHROOM, 0.15],
    [6, RESOURCE_IDS.OYSTER_MUSHROOM, 0.15],
    [7, RESOURCE_IDS.HONEY_FUNGUS, 0.12],
    [8, RESOURCE_IDS.CHANTERELLE, 0.1],
    [9, RESOURCE_IDS.RUSSULA, 0.12],
    [10, RESOURCE_IDS.SHIITAKE, 0.1],
    [12, RESOURCE_IDS.PORCINI, 0.1],
    [14, RESOURCE_IDS.BOLETE, 0.08],
    [18, RESOURCE_IDS.MOREL, 0.08],
    [8, RESOURCE_IDS.BANANAS, 0.2],
    [9, RESOURCE_IDS.COCONUTS, 0.2],
    [4, RESOURCE_IDS.APPLES, 0.15],
    [5, RESOURCE_IDS.PEARS, 0.15],
    [7, RESOURCE_IDS.ORANGES, 0.15],
    [8, RESOURCE_IDS.LEMONS, 0.12],
    [8, RESOURCE_IDS.LIMES, 0.12],
    [5, RESOURCE_IDS.CHERRIES, 0.1],
    [5, RESOURCE_IDS.PLUMS, 0.12],
    [7, RESOURCE_IDS.PEACHES, 0.15],
    [7, RESOURCE_IDS.APRICOTS, 0.12],
    [8, RESOURCE_IDS.FIGS, 0.12],
    [9, RESOURCE_IDS.POMEGRANATES, 0.12],
    [8, RESOURCE_IDS.OLIVES, 0.1],
    [10, RESOURCE_IDS.MANGOES, 0.2],
    [10, RESOURCE_IDS.PAPAYAS, 0.2],
    [9, RESOURCE_IDS.AVOCADOS, 0.18],
    [8, RESOURCE_IDS.GRAPEFRUITS, 0.15],
    [6, RESOURCE_IDS.PERSIMMONS, 0.12],
    [5, RESOURCE_IDS.QUINCES, 0.12],
    [9, RESOURCE_IDS.GUAVAS, 0.15],
    [10, RESOURCE_IDS.LYCHEES, 0.12],
    [12, RESOURCE_IDS.DRAGONFRUITS, 0.15],
    [5, RESOURCE_IDS.MULBERRIES, 0.1],
    [4, RESOURCE_IDS.ROWAN_BERRIES, 0.1],
    [4, RESOURCE_IDS.BIRD_CHERRIES, 0.1],
    [5, RESOURCE_IDS.MEDLARS, 0.1],
    [4, RESOURCE_IDS.SERVICEBERRIES, 0.1],
    [6, RESOURCE_IDS.WALNUTS, 0.1],
    [5, RESOURCE_IDS.HAZELNUTS, 0.1],
    [8, RESOURCE_IDS.ALMONDS, 0.1],
    [6, RESOURCE_IDS.CHESTNUTS, 0.1],
    [8, RESOURCE_IDS.PECANS, 0.1],
    [9, RESOURCE_IDS.PISTACHIOS, 0.1],
    [10, RESOURCE_IDS.CASHEWS, 0.1],
    [10, RESOURCE_IDS.MACADAMIAS, 0.1],
    [12, RESOURCE_IDS.BRAZIL_NUTS, 0.1],
    [7, RESOURCE_IDS.HICKORY_NUTS, 0.1],
    [5, RESOURCE_IDS.BEECHNUTS, 0.08],
    [3, RESOURCE_IDS.ACORNS, 0.1],
    [4, RESOURCE_IDS.PINE_NUTS, 0.08],
    [2, RESOURCE_IDS.ROCKS, 1],
    [1, RESOURCE_IDS.BRANCHES, 0.5],
    [3, RESOURCE_IDS.STICKS, 1],
    [1, RESOURCE_IDS.LEAVES, 0.1],
    [1, RESOURCE_IDS.GRASS, 0.1],
    [4, RESOURCE_IDS.FLINT, 1],
];

const FORAGE_SPACE_DEPENDENCIES = Object.freeze({
    [RESOURCE_IDS.BLUEBERRY]: ["Bushes"],
    [RESOURCE_IDS.RASPBERRY]: ["Bushes"],
    [RESOURCE_IDS.CORNBERRY]: ["Bushes"],
    [RESOURCE_IDS.STRAWBERRY]: ["Bushes"],
    [RESOURCE_IDS.HONEYSUCKLE]: ["Bushes"],
    [RESOURCE_IDS.SEABUCKTHORN]: ["Bushes"],
    [RESOURCE_IDS.WATERMELON]: ["Bushes"],
    [RESOURCE_IDS.BLACKBERRY]: ["Bushes"],
    [RESOURCE_IDS.LINGONBERRY]: ["Bushes"],
    [RESOURCE_IDS.CLOUDBERRY]: ["Bushes"],
    [RESOURCE_IDS.GOOSEBERRY]: ["Bushes"],
    [RESOURCE_IDS.ELDERBERRY]: ["Bushes"],
    [RESOURCE_IDS.CURRANT]: ["Bushes"],
    [RESOURCE_IDS.CRANBERRY]: ["Bushes", "Swamp"],
    [RESOURCE_IDS.MULBERRY]: ["Bushes", "Tree"],
    [RESOURCE_IDS.BUTTON_MUSHROOM]: ["Bushes", "Grass"],
    [RESOURCE_IDS.OYSTER_MUSHROOM]: ["Tree"],
    [RESOURCE_IDS.CHANTERELLE]: ["Tree", "Bushes"],
    [RESOURCE_IDS.PORCINI]: ["Tree"],
    [RESOURCE_IDS.SHIITAKE]: ["Tree"],
    [RESOURCE_IDS.MOREL]: ["Grass", "FertileLand"],
    [RESOURCE_IDS.HONEY_FUNGUS]: ["Tree", "Bushes"],
    [RESOURCE_IDS.RUSSULA]: ["Bushes", "Tree"],
    [RESOURCE_IDS.BOLETE]: ["Tree", "Bushes"],
    [RESOURCE_IDS.MEADOW_MUSHROOM]: ["Grass"],
    [RESOURCE_IDS.BANANAS]: ["Banana Tree"],
    [RESOURCE_IDS.COCONUTS]: ["Coconut Palm"],
    [RESOURCE_IDS.APPLES]: ["Apple Tree"],
    [RESOURCE_IDS.PEARS]: ["Pear Tree"],
    [RESOURCE_IDS.ORANGES]: ["Orange Tree"],
    [RESOURCE_IDS.LEMONS]: ["Lemon Tree"],
    [RESOURCE_IDS.LIMES]: ["Lime Tree"],
    [RESOURCE_IDS.CHERRIES]: ["Cherry Tree"],
    [RESOURCE_IDS.PLUMS]: ["Plum Tree"],
    [RESOURCE_IDS.PEACHES]: ["Peach Tree"],
    [RESOURCE_IDS.APRICOTS]: ["Apricot Tree"],
    [RESOURCE_IDS.FIGS]: ["Fig Tree"],
    [RESOURCE_IDS.POMEGRANATES]: ["Pomegranate Tree"],
    [RESOURCE_IDS.OLIVES]: ["Olive Tree"],
    [RESOURCE_IDS.MANGOES]: ["Mango Tree"],
    [RESOURCE_IDS.PAPAYAS]: ["Papaya Tree"],
    [RESOURCE_IDS.AVOCADOS]: ["Avocado Tree"],
    [RESOURCE_IDS.GRAPEFRUITS]: ["Grapefruit Tree"],
    [RESOURCE_IDS.PERSIMMONS]: ["Persimmon Tree"],
    [RESOURCE_IDS.QUINCES]: ["Quince Tree"],
    [RESOURCE_IDS.GUAVAS]: ["Guava Tree"],
    [RESOURCE_IDS.LYCHEES]: ["Lychee Tree"],
    [RESOURCE_IDS.DRAGONFRUITS]: ["Dragonfruit Tree"],
    [RESOURCE_IDS.MULBERRIES]: ["Mulberry Tree"],
    [RESOURCE_IDS.ROWAN_BERRIES]: ["Rowan Tree"],
    [RESOURCE_IDS.BIRD_CHERRIES]: ["Bird Cherry Tree"],
    [RESOURCE_IDS.MEDLARS]: ["Medlar Tree"],
    [RESOURCE_IDS.SERVICEBERRIES]: ["Service Tree"],
    [RESOURCE_IDS.WALNUTS]: ["Walnut Tree"],
    [RESOURCE_IDS.HAZELNUTS]: ["Hazelnut Tree"],
    [RESOURCE_IDS.ALMONDS]: ["Almond Tree"],
    [RESOURCE_IDS.CHESTNUTS]: ["Chestnut Tree"],
    [RESOURCE_IDS.PECANS]: ["Pecan Tree"],
    [RESOURCE_IDS.PISTACHIOS]: ["Pistachio Tree"],
    [RESOURCE_IDS.CASHEWS]: ["Cashew Tree"],
    [RESOURCE_IDS.MACADAMIAS]: ["Macadamia Tree"],
    [RESOURCE_IDS.BRAZIL_NUTS]: ["Brazil Nut Tree"],
    [RESOURCE_IDS.HICKORY_NUTS]: ["Hickory Tree"],
    [RESOURCE_IDS.BEECHNUTS]: ["Beech Tree"],
    [RESOURCE_IDS.ACORNS]: ["Oak Tree"],
    [RESOURCE_IDS.PINE_NUTS]: ["Pine Tree"],
    [RESOURCE_IDS.ROCKS]: ["Rock"],
    [RESOURCE_IDS.BRANCHES]: ["Bushes", "Tree"],
    [RESOURCE_IDS.STICKS]: ["Bushes", "Tree"],
    [RESOURCE_IDS.LEAVES]: ["Bushes", "Tree"],
    [RESOURCE_IDS.GRASS]: ["Bushes", "Tree"],
    [RESOURCE_IDS.FLINT]: ["Rock"],
});

function getForageSpaceElementAmount(space, element) {
    if (element === "Tree") {
        // Every named fruit/nut tree counts as Tree for tree-dependent forage.
        return Object.keys(space).reduce(function (sum, name) {
            const isTree = typeof isTreeSpaceElement === "function"
                ? isTreeSpaceElement(name)
                : name === "Tree";
            return sum + (isTree ? (Number(space[name]) || 0) : 0);
        }, 0);
    }

    return Number(space[element]) || 0;
}

function getForageSpaceInfo(resourceId) {
    const dependencies = FORAGE_SPACE_DEPENDENCIES[resourceId];
    if (!dependencies) return null;

    const space = currentTile.space || {};
    const totalSpace = Object.values(space).reduce((sum, amount) => sum + (Number(amount) || 0), 0) || 1000;
    const amount = dependencies.reduce(function (sum, element) {
        return sum + getForageSpaceElementAmount(space, element);
    }, 0);
    return { amount, totalSpace };
}

function getForageSpaceMultiplier(resourceId) {
    const info = getForageSpaceInfo(resourceId);
    if (!info) return 1;
    return Math.min(1, info.amount / info.totalSpace);
}

function getForageQuantityMultiplier(resourceId) {
    const info = getForageSpaceInfo(resourceId);
    return info ? 1 + info.amount / 1000 : 1;
}

// Base amount produced by the tile/space curve. Equipment bonuses are applied
// after this function returns, so items never change the base forage formula.
function getForageBaseAmount(resourceId, profitAmount) {
    const resourceMultiplier = getResourceMultiplier(currentTile, resourceId);
    const spaceQuantityMultiplier = getForageQuantityMultiplier(resourceId);
    return profitAmount * resourceMultiplier * spaceQuantityMultiplier;
}

// Final forage amount: base formula first, equipped-item bonus strictly last.
function getForageAmount(resourceId, profitAmount) {
    const baseAmount = getForageBaseAmount(resourceId, profitAmount);
    const itemAmountMultiplier = getEquippedStatMultiplier("forageQuantity")
        * getActionResourceAmountMultiplier("forage");
    return baseAmount * itemAmountMultiplier / FORAGE_AMOUNT_DIVISOR;
}

const HYBRID_EXACT_ROLL_LIMIT = 24;
const HYBRID_OFFLINE_ROLL_THRESHOLD = 10000;

function randomNormalValue() {
    let u = 0;
    let v = 0;
    while (u === 0) u = Math.random();
    while (v === 0) v = Math.random();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

function getOfflineExpectedCount(trials, chance) {
    return Math.max(0, Math.min(trials, Math.round(trials * chance)));
}

function sampleBinomialCount(trials, chance) {
    if (!(trials > 0) || !(chance > 0)) return 0;
    if (chance >= 1) return trials;
    if (trials > HYBRID_OFFLINE_ROLL_THRESHOLD) {
        return getOfflineExpectedCount(trials, chance);
    }
    if (trials <= HYBRID_EXACT_ROLL_LIMIT) {
        let successes = 0;
        for (let attempt = 0; attempt < trials; attempt++) {
            if (Math.random() < chance) successes += 1;
        }
        return successes;
    }

    const mean = trials * chance;
    const variance = trials * chance * (1 - chance);
    if (variance <= 0) return Math.round(mean);
    return Math.max(
        0,
        Math.min(trials, Math.round(mean + Math.sqrt(variance) * randomNormalValue()))
    );
}

// Splits a whole batch between equally likely buckets without looping once per
// unit. Sequential binomial sampling matches picking a random bucket for every
// unit; sampleBinomialCount switches to expected counts for huge batches, so a
// big mining multiplier cannot turn this into an unbounded loop.
function sampleBatchedSplit(total, bucketCount) {
    const buckets = Math.max(0, Math.floor(Number(bucketCount) || 0));
    const counts = [];
    if (buckets <= 0) return counts;

    let remaining = Math.max(0, Math.floor(Number(total) || 0));
    for (let index = 0; index < buckets; index++) {
        if (index === buckets - 1) {
            counts.push(remaining);
            break;
        }
        const share = sampleBinomialCount(remaining, 1 / (buckets - index));
        counts.push(share);
        remaining -= share;
    }
    return counts;
}

function resolveHybridResourceRolls(attempts, entries) {
    const count = Math.max(0, Math.floor(Number(attempts) || 0));
    if (count <= 0 || !Array.isArray(entries) || !entries.length) return;

    if (count <= HYBRID_EXACT_ROLL_LIMIT) {
        for (let attempt = 0; attempt < count; attempt++) {
            entries.forEach(function (entry) {
                if (entry.chance > 0 && Math.random() < entry.chance) {
                    entry.add(entry.amount, entry.quality);
                }
            });
        }
        return;
    }

    entries.forEach(function (entry) {
        if (!(entry.chance > 0)) return;
        const successes = sampleBinomialCount(count, entry.chance);
        if (successes > 0) {
            entry.add(successes * entry.amount, entry.quality);
        }
    });
}

function resolveWeightedResourceRolls(attempts, entries) {
    const count = Math.max(0, Math.floor(Number(attempts) || 0));
    if (count <= 0 || !Array.isArray(entries) || !entries.length) return;

    const totalWeight = entries.reduce(function (sum, entry) {
        return sum + Math.max(0, Number(entry.weight) || 0);
    }, 0);
    if (totalWeight <= 0) return;

    if (count <= HYBRID_EXACT_ROLL_LIMIT) {
        for (let attempt = 0; attempt < count; attempt++) {
            let roll = Math.random() * totalWeight;
            let chosen = entries[entries.length - 1];
            for (let index = 0; index < entries.length; index++) {
                roll -= Math.max(0, Number(entries[index].weight) || 0);
                if (roll <= 0) {
                    chosen = entries[index];
                    break;
                }
            }
            if (chosen.chance > 0 && Math.random() < chosen.chance) {
                chosen.add(chosen.amount, chosen.quality);
            }
        }
        return;
    }

    entries.forEach(function (entry) {
        const chance = (Math.max(0, Number(entry.weight) || 0) / totalWeight)
            * entry.chance;
        const successes = sampleBinomialCount(count, chance);
        if (successes > 0) {
            entry.add(successes * entry.amount, entry.quality);
        }
    });
}

function resolveIntervalResourceRolls(seconds, entries) {
    const duration = Math.max(0, Number(seconds) || 0);
    if (duration <= 0 || !Array.isArray(entries)) return;

    entries.forEach(function (entry) {
        if (!(entry.chancePerSecond > 0)) return;
        const chance = 1 - Math.pow(1 - entry.chancePerSecond, duration);
        if (duration > HYBRID_OFFLINE_ROLL_THRESHOLD) {
            const expectedAmount = round2(
                entry.amountPerSecond * duration * chance
            );
            if (expectedAmount > 0) {
                entry.add(expectedAmount, entry.quality);
            }
            return;
        }
        if (Math.random() >= chance) return;
        const amount = entry.amountPerSecond * duration;
        if (amount > 0) entry.add(amount, entry.quality);
    });
}

// Independent per-second rolls over a whole span, without iterating every
// second. Whole seconds use the same hybrid binomial sampler as Forage, so a
// long background tick costs one roll per resource instead of one per second.
// The fractional tail keeps the old single-interval behaviour.
function resolvePerSecondResourceRolls(seconds, entries) {
    const duration = Math.max(0, Number(seconds) || 0);
    if (!(duration > 0) || !Array.isArray(entries) || !entries.length) return;

    const wholeSeconds = Math.floor(duration);
    if (wholeSeconds > 0) {
        resolveHybridResourceRolls(wholeSeconds, entries.map(function (entry) {
            return {
                chance: Math.max(0, Math.min(
                    1,
                    Number(entry.chancePerSecond) || 0
                )),
                amount: Math.max(0, Number(entry.amountPerSecond) || 0),
                quality: entry.quality,
                add: entry.add,
            };
        }));
    }

    const fractionalSecond = duration - wholeSeconds;
    if (fractionalSecond <= 0.0001) return;

    entries.forEach(function (entry) {
        const chancePerSecond = Math.max(0, Math.min(
            1,
            Number(entry.chancePerSecond) || 0
        ));
        if (!(chancePerSecond > 0)) return;

        const chance = 1 - Math.pow(1 - chancePerSecond, fractionalSecond);
        if (Math.random() >= chance) return;

        const amount = (Number(entry.amountPerSecond) || 0) * fractionalSecond;
        if (amount > 0) entry.add(amount, entry.quality);
    });
}

// Hard safety cap for one gathering production call. simulateTimePassage
// already slices running actions at SIMULATION_ACTIVE_SLICE_SECONDS; surplus
// time beyond this cap is dropped just like Forage drops surplus ticks, so a
// single oversized diff can never start an unbounded per-second loop.
const GATHERING_MAX_SECONDS_PER_LOOP = 300;
const GATHERING_MAX_LOG_ENTRIES = 12;

function capGatheringSeconds(diff, maxSeconds) {
    const total = Math.max(0, Number(diff) || 0);
    const cap = Math.max(
        0,
        Number(maxSeconds) || GATHERING_MAX_SECONDS_PER_LOOP
    );
    return Math.min(total, cap);
}

function getForageRollData(difficulty, resourceId, profitAmount, quality, findMultiplier) {
    const multiplier = getResourceMultiplier(currentTile, resourceId);
    const spaceMultiplier = getForageSpaceMultiplier(resourceId);
    if (spaceMultiplier <= 0) return null;

    const effectiveDifficulty = difficulty * multiplier;
    const foragePower = Math.sqrt(
        (getEffectiveLevel("per") * getEffectiveLevel("forage"))
        * (1 + getEffectiveLevel("luck") * 0.01)
    ) * spaceMultiplier;
    const baseChance = foragePower > 0
        ? Math.max(0, Math.min(1, 1 - effectiveDifficulty / foragePower))
        : 0;
    const chance = Math.min(1, baseChance * findMultiplier);
    if (chance <= 0) return null;

    return {
        chance: chance,
        amount: getForageAmount(resourceId, profitAmount),
    };
}

function buildForageStaticEntries(quality, findMultiplier) {
    const entries = [];
    FORAGE_ROLLS.forEach(function (roll) {
        const difficulty = roll[0];
        const resourceId = roll[1];
        const profitAmount = roll[2];
        const data = getForageRollData(
            difficulty,
            resourceId,
            profitAmount,
            quality,
            findMultiplier
        );
        if (!data) return;
        entries.push({
            chance: data.chance,
            amount: data.amount,
            quality: quality,
            add: function (amount, batchQuality) {
                addResource(resourceId, amount, batchQuality);
            },
        });
    });
    return entries;
}

function buildForageWeightedEntries(defs, quality, findMultiplier) {
    const entries = [];
    (Array.isArray(defs) ? defs : []).forEach(function (def) {
        const weight = Math.max(0, Number(def.weight) || 0);
        if (weight <= 0) return;
        const data = getForageRollData(
            def.difficulty,
            def.id,
            def.amount,
            quality,
            findMultiplier
        );
        if (!data) return;
        entries.push({
            weight: weight,
            chance: data.chance,
            amount: data.amount,
            quality: quality,
            add: function (amount, batchQuality) {
                addResource(def.id, amount, batchQuality);
            },
        });
    });
    return entries;
}

function forage(amount){
    const batches = Math.max(0, Math.floor(Number(amount) || 0));
    if (batches <= 0) return;

    const staminaCost = FORAGE_STAMINA_COST * getActionEffectiveness("forage");
    const maxBatches = staminaCost > 0
        ? Math.floor(Math.max(
            0,
            player.stamina - MIN_STAMINA_TO_FORAGE
        ) / staminaCost)
        : batches;
    const actualBatches = Math.min(batches, maxBatches);
    if (actualBatches <= 0) {
        clickAction("forage");
        return;
    }

    const staminaBefore = player.stamina;
    player.stamina = Math.max(0, player.stamina - actualBatches * staminaCost);
    trackHungerSpending("stamina", staminaBefore - player.stamina);

    const quality = getForageResourceQuality();
    const findMultiplier = getEquippedStatMultiplier("forageFindChance");

    resolveHybridResourceRolls(
        actualBatches,
        buildForageStaticEntries(quality, findMultiplier)
    );
    resolveWeightedResourceRolls(
        actualBatches,
        buildForageWeightedEntries(
            getEligibleHerbsOnTile(),
            quality,
            findMultiplier
        )
    );
    resolveWeightedResourceRolls(
        actualBatches,
        buildForageWeightedEntries(
            getEligiblePlantsOnTile(),
            quality,
            findMultiplier
        )
    );

    if (actualBatches < batches) clickAction("forage");
}

// A herb can be foraged only on a tile with a matching biome and tile
// temperature. The biome list and temperature range live in HERB_DEFS.
function isHerbAvailableOnTile(herb, tile) {
    const target = tile || (typeof currentTile !== "undefined" ? currentTile : null);
    if (!herb || !target) return false;

    const biome = Number(target.type);
    if (Number.isFinite(biome) && herb.biomes.indexOf(biome) === -1) {
        return false;
    }

    const temperature = Number(target.temperature);
    if (Number.isFinite(temperature)
        && (temperature < herb.tempMin || temperature > herb.tempMax)) {
        return false;
    }

    return true;
}

function getEligibleHerbsOnTile(tile) {
    if (typeof HERB_DEFS === "undefined" || !Array.isArray(HERB_DEFS)) return [];
    const target = tile || (typeof currentTile !== "undefined" ? currentTile : null);
    if (!target) return [];

    return HERB_DEFS.filter(function (herb) {
        return isHerbAvailableOnTile(herb, target);
    });
}

// Vegetables and crops follow the same climate rules as herbs: biome,
// temperature and (when restricted) humidity.
function isPlantAvailableOnTile(plant, tile) {
    const target = tile || (typeof currentTile !== "undefined" ? currentTile : null);
    if (!plant || !target) return false;

    const biome = Number(target.type);
    if (Number.isFinite(biome) && plant.biomes.indexOf(biome) === -1) {
        return false;
    }

    const temperature = Number(target.temperature);
    if (Number.isFinite(temperature)
        && (temperature < plant.tempMin || temperature > plant.tempMax)) {
        return false;
    }

    const humidity = Number(target.humidity);
    if (Number.isFinite(humidity)
        && (humidity < plant.humidityMin || humidity > plant.humidityMax)) {
        return false;
    }

    return true;
}

function getEligiblePlantsOnTile(tile, kind) {
    if (typeof PLANT_DEFS === "undefined" || !Array.isArray(PLANT_DEFS)) return [];
    const target = tile || (typeof currentTile !== "undefined" ? currentTile : null);
    if (!target) return [];

    return PLANT_DEFS.filter(function (plant) {
        if (kind && plant.kind !== kind) return false;
        return isPlantAvailableOnTile(plant, target);
    });
}

// Quality of a freshly gathered resource batch. Uses the same forage power
// that drives processing speed, not the per-resource roll power, so quality
// depends on the player and the tile and not on which resource was rolled.
function getForageResourceQuality() {
    return applyWellFedActionQuality(1 + getForagePower());
}

// --- Trees Harvest action ------------------------------------------------
// One random fruit or nut tree on the current tile is harvested for a minute.
// The tile stores only counts, so `harvestedTrees[species]` marks how many of
// that species are currently Harvested. The property is cleared at the start
// of every in-game month.
const treeHarvestState = {
    tileX: null,
    tileY: null,
    species: null,
    progress: 0,
};

function getTreeHarvestTile() {
    return typeof currentTile !== "undefined" && currentTile ? currentTile : null;
}

// Amount per second: sqrt((AGI + PER) / 2 * (Gardening + Foraging / 2)).
function getTreeHarvestPower() {
    const agi = Math.max(0, Number(getEffectiveLevel("agi")) || 0);
    const per = Math.max(0, Number(getEffectiveLevel("per")) || 0);
    const gardening = Math.max(0, Number(getEffectiveLevel("gardening")) || 0);
    const forage = Math.max(0, Number(getEffectiveLevel("forage")) || 0);

    return Math.sqrt(((agi + per) / 2) * (gardening + forage / 2));
}

function getTreeHarvestAmountPerSecond() {
    return getTreeHarvestPower()
        * getActionEffectivenessMultiplier("treesharvest")
        * getActionResourceAmountMultiplier("treesharvest")
        / TREE_HARVEST_AMOUNT_DIVISOR;
}

// Quality uses the same harvesting formula, offset like forage quality so it
// starts above 1 and grows smoothly with the relevant stats.
function getTreeHarvestQuality() {
    return applyWellFedActionQuality(1 + getTreeHarvestPower());
}

function getHarvestedTreeCount(tile, speciesName) {
    if (!tile || !tile.harvestedTrees) return 0;
    const amount = Number(tile.harvestedTrees[speciesName]);
    return Number.isFinite(amount) && amount > 0 ? amount : 0;
}

function getAvailableTreeHarvestCount(tile, speciesName) {
    const targetTile = tile || getTreeHarvestTile();
    if (!targetTile || !targetTile.space) return 0;

    const total = Math.max(0, Number(targetTile.space[speciesName]) || 0);
    return Math.max(0, total - getHarvestedTreeCount(targetTile, speciesName));
}

function getHarvestableTreeSpecies(tile) {
    const targetTile = tile || getTreeHarvestTile();
    if (!targetTile) return [];

    const options = [];
    TREE_SPECIES.forEach(function (species) {
        const amount = getAvailableTreeHarvestCount(targetTile, species.name);
        if (amount > 0 && TREE_HARVEST_RESOURCES[species.name] != null) {
            options.push({ name: species.name, amount: amount });
        }
    });
    return options;
}

function hasHarvestableTrees(tile) {
    return getHarvestableTreeSpecies(tile).length > 0;
}

function resetTreeHarvestTarget() {
    treeHarvestState.tileX = null;
    treeHarvestState.tileY = null;
    treeHarvestState.species = null;
    treeHarvestState.progress = 0;
}

function selectTreeHarvestTarget(tile) {
    let options = getHarvestableTreeSpecies(tile);
    if (!options.length) return null;

    // Harvest the yummies level 2: prefer trees whose harvested resource is
    // bound to the chosen stat. Fall back to all trees when none match.
    const priorityStat = typeof getHarvestTreePriorityStat === "function"
        ? getHarvestTreePriorityStat()
        : null;
    if (priorityStat && typeof getFoodStatBinding === "function") {
        const preferred = options.filter(function (option) {
            const resourceId = TREE_HARVEST_RESOURCES[option.name];
            return resourceId != null
                && getFoodStatBinding(resourceId) === priorityStat;
        });
        if (preferred.length) options = preferred;
    }

    const total = options.reduce(function (sum, option) {
        return sum + option.amount;
    }, 0);
    if (total <= 0) return null;

    let roll = Math.random() * total;
    for (let index = 0; index < options.length; index++) {
        roll -= options[index].amount;
        if (roll < 0) return options[index].name;
    }

    return options[options.length - 1].name;
}

function ensureTreeHarvestTarget(tile, quiet) {
    if (!tile) return null;

    if (treeHarvestState.tileX !== tile.x || treeHarvestState.tileY !== tile.y) {
        resetTreeHarvestTarget();
        treeHarvestState.tileX = tile.x;
        treeHarvestState.tileY = tile.y;
    }

    if (treeHarvestState.species
        && getAvailableTreeHarvestCount(tile, treeHarvestState.species) > 0) {
        return treeHarvestState.species;
    }

    const species = selectTreeHarvestTarget(tile);
    treeHarvestState.species = species;
    treeHarvestState.progress = 0;
    if (species && !quiet) logMessage("You start harvesting " + species);
    return species;
}

function markTreeHarvested(tile, speciesName) {
    if (!tile || !speciesName) return;

    const total = Math.max(0, Number(tile.space && tile.space[speciesName]) || 0);
    const harvested = getHarvestedTreeCount(tile, speciesName);
    if (harvested >= total) return;

    if (!tile.harvestedTrees) tile.harvestedTrees = {};
    tile.harvestedTrees[speciesName] = harvested + 1;
}

function getTreeHarvestSpeedBonus() {
    const speed = typeof getEffectiveLevel === "function"
        ? Math.max(0, Number(getEffectiveLevel("speed")) || 0)
        : 0;
    const cuttingPower = typeof getCharacterToolPower === "function"
        ? Math.max(0, Number(getCharacterToolPower("cutting")) || 0)
        : 0;
    return Math.max(0, (speed - 100) + cuttingPower * 2);
}

function getTreeHarvestTimeMultiplier() {
    const bonus = getTreeHarvestSpeedBonus();
    if (bonus <= 0) return 1;
    return (1 + bonus * 0.02) / (bonus * 0.02);
}

function runTreesHarvestProduction(diff) {
    if (actionStates.treesharvest !== Activity.Active) return;

    const tile = getTreeHarvestTile();
    if (!tile || !hasHarvestableTrees(tile)) return;

    let remaining = capGatheringSeconds(diff);
    if (!Number.isFinite(remaining) || remaining <= 0) return;

    const timeMultiplier = getTreeHarvestTimeMultiplier();
    const harvestDuration = TREE_HARVEST_DURATION_SECONDS / timeMultiplier;
    const amountPerSecond = getTreeHarvestAmountPerSecond() * timeMultiplier;
    const quality = getTreeHarvestQuality();
    if (!Number.isFinite(amountPerSecond) || amountPerSecond <= 0) return;

    // Batched ticks harvest several trees at once. Suppress the per-tree log
    // and report one summary line instead of flooding the log.
    const batching = remaining > 1.001;
    const harvested = [];
    const logHarvested = function (species) {
        if (batching) {
            harvested.push(species);
        } else {
            logMessage(species + " is now Harvested");
        }
    };

    let harvestGuard = 0;
    while (remaining > 0 && harvestGuard < 1000) {
        harvestGuard += 1;
        const species = ensureTreeHarvestTarget(tile, batching);
        if (!species) break;

        const resourceId = TREE_HARVEST_RESOURCES[species];
        if (resourceId == null) break;

        const secondsLeft = Math.max(
            0,
            harvestDuration - treeHarvestState.progress
        );

        if (secondsLeft <= 0) {
            markTreeHarvested(tile, species);
            logHarvested(species);
            treeHarvestState.species = null;
            treeHarvestState.progress = 0;
            continue;
        }

        const seconds = Math.min(remaining, secondsLeft);
        const amount = round2(amountPerSecond * seconds);
        if (amount > 0) addResource(resourceId, amount, quality);

        player.gardening.addexp(
            seconds * TREE_HARVEST_GARDENING_EXP_PER_SECOND
        );
        player.forage.addexp(
            seconds * TREE_HARVEST_FORAGE_EXP_PER_SECOND
        );

        treeHarvestState.progress += seconds;
        remaining -= seconds;

        if (treeHarvestState.progress >= harvestDuration) {
            markTreeHarvested(tile, species);
            logHarvested(species);
            treeHarvestState.species = null;
            treeHarvestState.progress = 0;
        }
    }

    if (harvested.length === 1) {
        logMessage(harvested[0] + " is now Harvested");
    } else if (harvested.length > 1) {
        const preview = harvested.slice(0, GATHERING_MAX_LOG_ENTRIES);
        const suffix = harvested.length > preview.length
            ? " and " + (harvested.length - preview.length) + " more"
            : "";
        logMessage("Harvested " + harvested.length + " trees: "
            + preview.join(", ") + suffix + ".");
    }
}

// Called by the game clock exactly when the calendar month changes.
const FARM_HARVEST_SECONDS = 30;
const FARM_HARVEST_AMOUNT = 100;
const FARM_HARVEST_QUALITY_BONUS = 10;
const farmHarvestState = {
    uid: null,
    progress: 0,
};

// A farm yields its base amount plus 10 units for every full quality level of
// that particular farm. Planted trees keep their flat base yield.
function getFarmHarvestAmount(building) {
    let amount = FARM_HARVEST_AMOUNT;
    if (building && building.defId === BUILDING_IDS.FARM_CROP) {
        const qualityLevel = Math.floor(Math.max(0, getBuildingQualityValue(building)));
        amount = FARM_HARVEST_AMOUNT + qualityLevel * FARM_HARVEST_QUALITY_BONUS;
    }
    return round2(amount * getActionResourceAmountMultiplier("harvestcrops"));
}

function resetFarmHarvestState() {
    farmHarvestState.uid = null;
    farmHarvestState.progress = 0;
}

function getRipeFarmCrops(tile) {
    const target = tile || (typeof currentTile !== "undefined" ? currentTile : null);
    if (!target || !Array.isArray(target.buildings)) return [];
    return target.buildings.filter(function (building) {
        return !!building
            && typeof isHarvestBuilding === "function"
            && isHarvestBuilding(building)
            && building.completed === true
            && building.farmRipe === true
            && typeof getBuildingHarvestResourceId === "function"
            && getBuildingHarvestResourceId(building) != null;
    });
}

function hasRipeFarmCrops(tile) {
    return getRipeFarmCrops(tile).length > 0;
}

function getFarmHarvestActionQuality() {
    const vitality = Math.max(1, getEffectiveLevel("vit") || 0);
    const farming = Math.max(1, getEffectiveLevel("farming") || 0);
    return applyWellFedActionQuality(Math.sqrt(vitality * farming));
}

function runFarmHarvestProduction(diff) {
    if (actionStates.harvestcrops !== Activity.Active) return;

    const ripeCrops = getRipeFarmCrops(currentTile);
    if (!ripeCrops.length) return;

    let target = ripeCrops.find(function (building) {
        return building.uid === farmHarvestState.uid;
    });
    if (!target) {
        target = ripeCrops[0];
        farmHarvestState.uid = target.uid;
        farmHarvestState.progress = 0;
    }

    const seconds = capGatheringSeconds(diff);
    if (seconds <= 0) return;

    farmHarvestState.progress += seconds;
    if (farmHarvestState.progress < FARM_HARVEST_SECONDS) return;

    farmHarvestState.progress -= FARM_HARVEST_SECONDS;
    farmHarvestState.uid = null;

    const harvestResourceId = getBuildingHarvestResourceId(target);
    const cropDefinition = RESOURCE_DEFS[harvestResourceId];
    if (!cropDefinition) return;

    const actionQuality = getFarmHarvestActionQuality();
    const farmQuality = Math.max(0, Number(target.quality) || 0);
    const quality = round2(farmQuality + actionQuality);
    const targetDef = getBuildingDefinition(target.defId);
    const sourceName = target.defId === BUILDING_IDS.FARM_CROP
        ? "the farm"
        : "the " + (targetDef ? targetDef.name.toLowerCase() : "tree");

    target.farmRipe = false;
    const harvestAmount = getFarmHarvestAmount(target);
    addResource(harvestResourceId, harvestAmount, quality);
    logMessage("You harvest " + harvestAmount + " "
        + cropDefinition.name + " from " + sourceName + ".");

    if (player.farming) player.farming.addexp(1 + quality * 0.2);
    if (player.vit) player.vit.addexp(0.25);

    if (typeof renderBuildingsPanels === "function") {
        renderBuildingsPanels();
    }
    if (typeof refreshMapCoordinates === "function") {
        refreshMapCoordinates(true);
    }
}

// Improving planted crops and trees spends Fertile Soil every 10 seconds and
// pulls the building quality halfway towards the action's target quality.
const PLANT_IMPROVE_SECONDS = 10;
const PLANT_IMPROVE_SOIL_AMOUNT = 10;
const PLANT_IMPROVE_REQUIRED_FARMING = 10;

const improveCropsState = { progress: 0 };
const improveTreesState = { progress: 0 };
const improveProductionBuildingsState = { progress: 0, afterUid: null };

function resetImproveCropsState() {
    improveCropsState.progress = 0;
}

function resetImproveTreesState() {
    improveTreesState.progress = 0;
}

function resetImproveProductionBuildingsState() {
    improveProductionBuildingsState.progress = 0;
    improveProductionBuildingsState.afterUid = null;
}

function getFertileSoilStack() {
    return typeof resources !== "undefined" && resources
        ? resources[RESOURCE_IDS.FERTILE_SOIL]
        : null;
}

function getFertileSoilQuality() {
    const stack = getFertileSoilStack();
    const quality = stack ? Number(stack.quality) : RESOURCE_DEFAULT_QUALITY;
    return Number.isFinite(quality) && quality > 0
        ? quality
        : RESOURCE_DEFAULT_QUALITY;
}

function getFertileSoilAmount() {
    const stack = getFertileSoilStack();
    return stack ? Math.max(0, Number(stack.amount) || 0) : 0;
}

function isFarmingLevelEnoughForImprove() {
    return typeof getEffectiveLevel === "function"
        && getEffectiveLevel("farming") >= PLANT_IMPROVE_REQUIRED_FARMING;
}

function getCompletedFarmCrops(tile) {
    const target = tile || (typeof currentTile !== "undefined" ? currentTile : null);
    if (!target || !Array.isArray(target.buildings)) return [];
    return target.buildings.filter(function (building) {
        return !!building
            && building.completed === true
            && building.defId === BUILDING_IDS.FARM_CROP;
    });
}

function getCompletedPlantedTrees(tile) {
    const target = tile || (typeof currentTile !== "undefined" ? currentTile : null);
    if (!target || !Array.isArray(target.buildings)) return [];
    return target.buildings.filter(function (building) {
        if (!building || building.completed !== true) return false;
        const def = typeof getBuildingDefinition === "function"
            ? getBuildingDefinition(building.defId)
            : null;
        return !!(def && def.plantedTree);
    });
}

function hasCompletedFarmCrops(tile) {
    return getCompletedFarmCrops(tile).length > 0;
}

function hasCompletedPlantedTrees(tile) {
    return getCompletedPlantedTrees(tile).length > 0;
}

function getPlantImproveActionQuality(skillKey) {
    const vitality = Math.max(1, getEffectiveLevel("vit") || 0);
    const skill = Math.max(1, getEffectiveLevel(skillKey) || 0);
    return applyWellFedActionQuality(Math.sqrt(vitality * skill));
}

function getPlantImproveTargetQuality(actionQuality) {
    return round2(getFertileSoilQuality() + (Number(actionQuality) || 0));
}

function getImprovedPlantQuality(building, actionQuality) {
    const current = Math.max(0, Number(getBuildingQualityValue(building)) || 0);
    const target = getPlantImproveTargetQuality(actionQuality);
    if (target <= current) return current;
    return round2((current + target) / 2);
}

function getPlantImproveCandidates(kind, actionQuality, tile) {
    const pool = kind === "crops"
        ? getCompletedFarmCrops(tile)
        : getCompletedPlantedTrees(tile);
    const target = getPlantImproveTargetQuality(actionQuality);
    return pool.filter(function (building) {
        return getBuildingQualityValue(building) < target;
    });
}

function canImproveFarmCrops(tile) {
    if (!isFarmingLevelEnoughForImprove()) return false;
    if (getFertileSoilAmount() < PLANT_IMPROVE_SOIL_AMOUNT) return false;
    return getPlantImproveCandidates(
        "crops",
        getPlantImproveActionQuality("farming"),
        tile
    ).length > 0;
}

function canImprovePlantedTrees(tile) {
    if (!isFarmingLevelEnoughForImprove()) return false;
    if (getFertileSoilAmount() < PLANT_IMPROVE_SOIL_AMOUNT) return false;
    return getPlantImproveCandidates(
        "trees",
        getPlantImproveActionQuality("gardening"),
        tile
    ).length > 0;
}

function runPlantImproveProduction(kind, state, skillKey, diff) {
    const actionQuality = getPlantImproveActionQuality(skillKey);
    const candidates = getPlantImproveCandidates(kind, actionQuality);
    if (!candidates.length) return;
    if (getFertileSoilAmount() < PLANT_IMPROVE_SOIL_AMOUNT) return;

    const seconds = capGatheringSeconds(diff);
    if (seconds <= 0) return;

    state.progress += seconds;
    if (state.progress < PLANT_IMPROVE_SECONDS) return;
    state.progress -= PLANT_IMPROVE_SECONDS;

    // Another action or a manual change may have emptied the stack in between.
    if (getFertileSoilAmount() < PLANT_IMPROVE_SOIL_AMOUNT) return;

    const target = candidates[Math.floor(Math.random() * candidates.length)];
    const oldQuality = getBuildingQualityValue(target);
    const newQuality = getImprovedPlantQuality(target, actionQuality);

    const soilStack = getFertileSoilStack();
    if (soilStack) {
        soilStack.amount = round2(Math.max(
            0,
            (Number(soilStack.amount) || 0) - PLANT_IMPROVE_SOIL_AMOUNT
        ));
    }

    target.quality = newQuality;

    const def = getBuildingDefinition(target.defId);
    const name = def ? def.name : "plant";
    logMessage("You improve " + name + " from Q" + round2(oldQuality)
        + " to Q" + round2(newQuality) + " using "
        + PLANT_IMPROVE_SOIL_AMOUNT + " Fertile Soil.");

    if (player && player[skillKey] && typeof player[skillKey].addexp === "function") {
        player[skillKey].addexp(1 + Math.max(0, newQuality - oldQuality) * 0.5);
    }
    if (player && player.vit && typeof player.vit.addexp === "function") {
        player.vit.addexp(0.25);
    }

    if (typeof renderBuildingsPanels === "function") {
        renderBuildingsPanels();
    }
    if (typeof renderImprovePanels === "function") {
        renderImprovePanels();
    }
    if (typeof refreshMapCoordinates === "function") {
        refreshMapCoordinates(true);
    }
}

function runImproveCropsProduction(diff) {
    if (actionStates.improvecrops !== Activity.Active) return;
    runPlantImproveProduction("crops", improveCropsState, "farming", diff);
}

function runImproveTreesProduction(diff) {
    if (actionStates.improvetrees !== Activity.Active) return;
    runPlantImproveProduction("trees", improveTreesState, "gardening", diff);
}

// Improve exactly one production building per update tick (one real second
// under the normal loop) and remember the last uid so the cycle advances in a
// stable order. Surplus time is deliberately dropped instead of looping, so a
// large catch-up tick can never improve the same building many times at once.
function runImproveProductionBuildingsProduction(diff) {
    if (actionStates.improveproductionbuildings !== Activity.Active) return;

    const seconds = Math.max(0, Number(diff) || 0);
    if (seconds <= 0) return;

    improveProductionBuildingsState.progress += seconds;
    if (improveProductionBuildingsState.progress < 1) return;
    improveProductionBuildingsState.progress = 0;

    const target = typeof getNextProductionBuildingImprovement === "function"
        ? getNextProductionBuildingImprovement(
            typeof currentTile !== "undefined" ? currentTile : null,
            improveProductionBuildingsState.afterUid
        )
        : null;
    if (!target) return;

    const targetUid = Number(target.uid) || 0;
    if (typeof performImprovement === "function" && performImprovement(target)) {
        improveProductionBuildingsState.afterUid = targetUid;
    }
}

function resetHarvestedTreesForNewMonth() {
    if (typeof window !== "undefined"
        && window.mapView
        && window.mapView.world
        && typeof window.mapView.world.resetHarvestedTrees === "function") {
        window.mapView.world.resetHarvestedTrees();
    }

    const tile = getTreeHarvestTile();
    if (tile && Number(tile.revealed) > 0) tile.harvestedTrees = {};
    resetTreeHarvestTarget();

    if (typeof ripenFarmCropsForNewMonth === "function") {
        ripenFarmCropsForNewMonth();
    }

    // The monthly growth changes tile space values, so refresh the visible map
    // and coordinate tooltip immediately.
    if (typeof refreshMapCoordinates === "function") {
        refreshMapCoordinates(true);
    }
}

// --- Cut Tree action -----------------------------------------------------
// One tree is felled exactly every two minutes. Generic Trees are used first;
// once only named fruit/nut species remain, one of them is chosen at random.
// Every felled tree yields Wooden logs and one Fertile Soil. Action power is
// sqrt(STR * Lumberjack) plus the best carried Chopping power, and scales both
// the amount and the quality of the logs.
const cutTreeState = {
    tileX: null,
    tileY: null,
    progress: 0,
};

function getCutTreeTile() {
    return typeof currentTile !== "undefined" && currentTile ? currentTile : null;
}

function getTileSpaceAmount(space, elementName) {
    if (!space) return 0;

    const target = String(elementName).toLowerCase();
    let amount = 0;
    Object.keys(space).forEach(function (key) {
        if (String(key).toLowerCase() !== target) return;
        amount += Math.max(0, Number(space[key]) || 0);
    });
    return amount;
}

function decrementTileSpace(space, elementName, amount) {
    if (!space) return false;

    const target = String(elementName).toLowerCase();
    let remaining = Math.max(0, Number(amount) || 0);
    Object.keys(space).forEach(function (key) {
        if (remaining <= 0 || String(key).toLowerCase() !== target) return;

        const current = Math.max(0, Number(space[key]) || 0);
        const taken = Math.min(current, remaining);
        const next = current - taken;
        remaining -= taken;

        if (next > 0) {
            space[key] = next;
        } else {
            delete space[key];
        }
    });

    return remaining <= 0;
}

function addTileSpace(space, elementName, amount) {
    if (!space) return;

    const target = String(elementName).toLowerCase();
    const existingKey = Object.keys(space).find(function (key) {
        return String(key).toLowerCase() === target;
    });
    const key = existingKey || elementName;
    space[key] = (Number(space[key]) || 0) + Math.max(0, Number(amount) || 0);
}

function getTileTreeOptions(tile) {
    const targetTile = tile || getCutTreeTile();
    if (!targetTile || !targetTile.space) return [];

    const options = [];
    const genericTrees = getTileSpaceAmount(targetTile.space, "Tree");
    if (genericTrees > 0) {
        options.push({ name: "Tree", amount: genericTrees, generic: true });
    }

    TREE_SPECIES.forEach(function (species) {
        const amount = getTileSpaceAmount(targetTile.space, species.name);
        if (amount > 0) {
            options.push({ name: species.name, amount: amount, generic: false });
        }
    });

    return options;
}

function getTileTreeCount(tile) {
    return getTileTreeOptions(tile).reduce(function (sum, option) {
        return sum + option.amount;
    }, 0);
}

function hasCuttableTrees(tile) {
    return getTileTreeCount(tile) > 0;
}

function clampHarvestedTreesAfterCut(tile, speciesName) {
    if (!tile || !tile.harvestedTrees || !speciesName) return;

    const total = getTileSpaceAmount(tile.space, speciesName);
    const harvested = getHarvestedTreeCount(tile, speciesName);
    if (harvested <= total) return;

    if (total > 0) {
        tile.harvestedTrees[speciesName] = total;
    } else {
        delete tile.harvestedTrees[speciesName];
    }
}

// Removes exactly one tree from the tile. Returns the removed space element
// name, or null when the tile has no trees left.
function removeOneTreeFromTile(tile) {
    const targetTile = tile || getCutTreeTile();
    const options = getTileTreeOptions(targetTile);
    if (!targetTile || options.length === 0) return null;

    const total = options.reduce(function (sum, option) {
        return sum + option.amount;
    }, 0);
    let roll = Math.random() * total;
    let chosen = options[options.length - 1];

    for (let index = 0; index < options.length; index++) {
        roll -= options[index].amount;
        if (roll < 0) {
            chosen = options[index];
            break;
        }
    }

    if (!decrementTileSpace(targetTile.space, chosen.name, 1)) return null;
    clampHarvestedTreesAfterCut(targetTile, chosen.name);
    return chosen.name;
}

function resetCutTreeProgress() {
    cutTreeState.tileX = null;
    cutTreeState.tileY = null;
    cutTreeState.progress = 0;
}

function setCutTreeTile(tile) {
    if (!tile) return;

    if (cutTreeState.tileX !== tile.x || cutTreeState.tileY !== tile.y) {
        resetCutTreeProgress();
        cutTreeState.tileX = tile.x;
        cutTreeState.tileY = tile.y;
    }
}

function getCutTreePower() {
    const strength = Math.max(1, Number(getEffectiveLevel("str")) || 0);
    const lumberjack = Math.max(1, Number(getEffectiveLevel("lumberjack")) || 0);
    const choppingPower = typeof getCharacterToolPower === "function"
        ? Math.max(0, Number(getCharacterToolPower("chopping")) || 0)
        : 0;

    return 1 + Math.sqrt(strength * lumberjack) + choppingPower;
}

function getCutTreeStaminaPerSecond() {
    const power = Math.max(0, Number(getCutTreePower()) || 0);
    return round2(power * CUT_TREE_STAMINA_PER_POWER_PER_SECOND);
}

function getCutTreeQuality(power) {
    return applyWellFedActionQuality(1 + power);
}

function getTreeBenderPower() {
    const sou = Math.max(1, Number(getEffectiveLevel("sou")) || 0);
    const callOfNature = Math.max(
        1,
        Number(getEffectiveLevel("callofnature")) || 0
    );
    return 1 + Math.sqrt(sou * callOfNature);
}

function getTreeBenderManaPerSecond() {
    return round2(
        getTreeBenderPower() * CUT_TREE_STAMINA_PER_POWER_PER_SECOND
    );
}

function runTreeBenderProduction(diff) {
    if (typeof player === "undefined" || !player
        || actionStates.treebender !== Activity.Active) return;

    const tile = getCutTreeTile();
    if (!tile || !hasCuttableTrees(tile)) {
        stopTimedAction(getAction("treebender"));
        return;
    }

    const seconds = capGatheringSeconds(diff);
    if (seconds <= 0) return;

    const power = getTreeBenderPower();
    const manaCost = round2(getTreeBenderManaPerSecond() * seconds);
    if (Number(player.mana) < manaCost) {
        logMessage("Not enough mana to keep bending the trees.");
        stopTimedAction(getAction("treebender"));
        return;
    }

    if (typeof spendPlayerMana === "function") {
        spendPlayerMana(manaCost, { deferDamage: true });
    } else {
        player.mana = round2(Math.max(0, Number(player.mana) - manaCost));
    }

    const quality = applyWellFedActionQuality(1 + power);
    const yieldMultiplier = typeof getActionResourceAmountMultiplier === "function"
        ? getActionResourceAmountMultiplier("treebender")
        : 1;
    const logs = round2(
        power * CUT_TREE_LOGS_PER_POWER * yieldMultiplier / 60 * seconds
    );
    const byproducts = round2(
        power * CUT_TREE_BYPRODUCTS_PER_POWER * yieldMultiplier / 60 * seconds
    );

    if (logs > 0) {
        addResource(RESOURCE_IDS.WOODEN_LOGS, logs, quality);
    }
    if (byproducts > 0) {
        addResource(RESOURCE_IDS.BRANCHES, byproducts, quality);
        addResource(RESOURCE_IDS.STICKS, byproducts, quality);
        addResource(RESOURCE_IDS.LEAVES, byproducts, quality);
    }

    if (player.sou && typeof player.sou.addexp === "function") {
        player.sou.addexp(seconds * CUT_TREE_STR_EXP_PER_SECOND);
    }
    if (player.callofnature && typeof player.callofnature.addexp === "function") {
        player.callofnature.addexp(
            seconds * CUT_TREE_LUMBERJACK_EXP_PER_SECOND
        );
    }
}

function runCutTreeProduction(diff) {
    if (actionStates.cuttree !== Activity.Active) return;

    const tile = getCutTreeTile();
    if (!tile || !hasCuttableTrees(tile)) return;

    // Elven Forest forbids felling its trees. This guard also covers an action
    // that was already running when the player arrived on the tile.
    if (typeof isCutTreeAllowedOnTile === "function"
        && !isCutTreeAllowedOnTile(tile)) {
        logMessage("The elves do not allow cutting trees in their forest.");
        stopTimedAction(getAction("cuttree"));
        return;
    }

    if (typeof getCharacterToolPower !== "function"
        || getCharacterToolPower("chopping") < 1) {
        logMessage("You need at least 1 Chopping power to cut trees");
        stopTimedAction(getAction("cuttree"));
        return;
    }

    const seconds = capGatheringSeconds(diff);
    if (seconds <= 0) return;

    setCutTreeTile(tile);

    // Only count time that can actually fell an available tree: a long
    // background tick must not train the skills after the last tree is gone.
    const availableSeconds = Math.max(
        0,
        getTileTreeCount(tile) * CUT_TREE_SECONDS_PER_TREE - cutTreeState.progress
    );
    const actualSeconds = Math.min(seconds, availableSeconds);
    if (actualSeconds <= 0) return;

    cutTreeState.progress += actualSeconds;

    const weatherPowerMultiplier = typeof getGameWeatherActionMultiplier === "function"
        ? getGameWeatherActionMultiplier("cuttree")
        : 1;
    const coldPowerMultiplier = typeof getCatchedColdActionMultiplier === "function"
        ? getCatchedColdActionMultiplier()
        : 1;
    const shakingPowerMultiplier = typeof getEarthShakingActionMultiplier === "function"
        ? getEarthShakingActionMultiplier()
        : 1;
    const power = getCutTreePower() * weatherPowerMultiplier
        * coldPowerMultiplier * shakingPowerMultiplier;
    const quality = getCutTreeQuality(power);
    // ChopYield and the generic harvest bonuses multiply everything Cut Tree
    // extracts from the tree, but explicitly not the Fertile Soil left behind.
    const chopYieldMultiplier = getActionResourceAmountMultiplier("cuttree");
    const logsPerTree = round2(
        power * CUT_TREE_LOGS_PER_POWER * chopYieldMultiplier
    );
    const byproductsPerTree = round2(
        power * CUT_TREE_BYPRODUCTS_PER_POWER * chopYieldMultiplier
    );

    while (cutTreeState.progress >= CUT_TREE_SECONDS_PER_TREE
        && hasCuttableTrees(tile)) {
        cutTreeState.progress -= CUT_TREE_SECONDS_PER_TREE;

        const treeName = removeOneTreeFromTile(tile);
        if (!treeName) break;

        // The felled tree leaves one patch of fertile land behind, and the
        // stump itself yields one unit of Fertile Soil.
        addTileSpace(tile.space, "FertileLand", 1);

        if (logsPerTree > 0) {
            addResource(RESOURCE_IDS.WOODEN_LOGS, logsPerTree, quality);
        }
        if (byproductsPerTree > 0) {
            addResource(RESOURCE_IDS.BRANCHES, byproductsPerTree, quality);
            addResource(RESOURCE_IDS.STICKS, byproductsPerTree, quality);
            addResource(RESOURCE_IDS.LEAVES, byproductsPerTree, quality);
        }
        addResource(RESOURCE_IDS.FERTILE_SOIL, 1, quality);

        logMessage(
            "You fell " + treeName + " and get "
            + RESOURCE_DEFS[RESOURCE_IDS.WOODEN_LOGS].name
            + " x" + round2(logsPerTree)
            + ", Branches x" + round2(byproductsPerTree)
            + ", Sticks x" + round2(byproductsPerTree)
            + ", Leaves x" + round2(byproductsPerTree)
            + " and Fertile Soil x1"
        );
    }

    if (player.str) player.str.addexp(actualSeconds * CUT_TREE_STR_EXP_PER_SECOND);
    if (player.lumberjack) {
        player.lumberjack.addexp(actualSeconds * CUT_TREE_LUMBERJACK_EXP_PER_SECOND);
    }
}

// --- Dig action ----------------------------------------------------------
// Digging is a repeatable timed action: it consumes stamina continuously and
// rolls every soil resource independently. Digging power is the best digging
// tool carried in the inventory or equipped.
const DIG_STAMINA_PER_SECOND = 1.75;
// The base chance is per second; harder soils are proportionally rarer.
const DIG_BASE_CHANCE_PER_SECOND = 0.2;
const DIG_RESOURCE_ROLLS = Object.freeze([
    Object.freeze({ difficulty: 1, resourceId: RESOURCE_IDS.DIRT, amount: 1 }),
    Object.freeze({ difficulty: 1, resourceId: RESOURCE_IDS.SAND, amount: 1 }),
    Object.freeze({ difficulty: 2, resourceId: RESOURCE_IDS.CLAY, amount: 0.5 }),
    Object.freeze({ difficulty: 4, resourceId: RESOURCE_IDS.FERTILE_SOIL, amount: 0.25 }),
    Object.freeze({ difficulty: 6, resourceId: RESOURCE_IDS.PEAT, amount: 0.2 }),
    Object.freeze({ difficulty: 8, resourceId: RESOURCE_IDS.TAR, amount: 0.1 }),
]);

// Soil resources only appear where the tile actually contains the matching
// SPACE_ELEMENT_NAMES. A resource with no matching space cannot be dug.
const DIG_SPACE_DEPENDENCIES = Object.freeze({
    [RESOURCE_IDS.DIRT]: Object.freeze(["EmptySpace", "Grass", "Bushes", "Moss"]),
    [RESOURCE_IDS.SAND]: Object.freeze(["Sand"]),
    [RESOURCE_IDS.CLAY]: Object.freeze(["Clay"]),
    [RESOURCE_IDS.FERTILE_SOIL]: Object.freeze(["FertileLand"]),
    [RESOURCE_IDS.PEAT]: Object.freeze(["Swamp"]),
    [RESOURCE_IDS.TAR]: Object.freeze(["Tar"]),
});

// Shared space-share multiplier for Dig and Mining. It normalises old
// lower-case space keys and returns the matching fraction of the whole tile.
function getSpaceShareMultiplier(dependencies) {
    if (!Array.isArray(dependencies) || dependencies.length === 0) return 1;

    const space = (typeof currentTile !== "undefined" && currentTile && currentTile.space)
        ? currentTile.space
        : {};
    const normalizedSpace = {};
    Object.keys(space).forEach(function (element) {
        const name = typeof normalizeSpaceElementName === "function"
            ? normalizeSpaceElementName(element)
            : element;
        normalizedSpace[name] = (normalizedSpace[name] || 0)
            + (Number(space[element]) || 0);
    });

    const totalSpace = Object.values(normalizedSpace).reduce(function (sum, amount) {
        return sum + (Number(amount) || 0);
    }, 0) || 1000;
    const amount = dependencies.reduce(function (sum, element) {
        return sum + (Number(normalizedSpace[element]) || 0);
    }, 0);

    // The resource's share of the whole tile directly scales its chance:
    // 60% matching space means 60% of the normal digging chance.
    if (amount <= 0) return 0;
    return Math.min(1, amount / totalSpace);
}

function getDigSpaceMultiplier(resourceId) {
    return getSpaceShareMultiplier(DIG_SPACE_DEPENDENCIES[resourceId]);
}

// True when the tile contains at least one space type used by the action.
function hasSpaceDependency(dependencies) {
    if (!dependencies || typeof dependencies !== "object") return false;

    return Object.keys(dependencies).some(function (resourceId) {
        return getSpaceShareMultiplier(dependencies[resourceId]) > 0;
    });
}

function hasDigSpace() {
    return hasSpaceDependency(DIG_SPACE_DEPENDENCIES);
}

function getDigPower() {
    const strength = Math.max(1, getEffectiveLevel("str") || 0);
    const vitality = Math.max(1, getEffectiveLevel("vit") || 0);
    const digging = Math.max(1, getEffectiveLevel("digging") || 0);
    const toolPower = typeof getCharacterToolPower === "function"
        ? Math.max(0, getCharacterToolPower("digging") || 0)
        : 0;

    return 1 + Math.sqrt(digging * ((strength + vitality) / 2)) + toolPower;
}

function getExtractionStaminaQuality(power) {
    return 1 + (Number(power) || 0);
}

// Dig quality is 1 + power. The same multiplier scales stamina drain, so
// stronger digging also costs more stamina per second.
function getDigQualityMultiplier(power) {
    if (power == null) {
        power = getDigPower() * getActionProductionMultiplier("dig");
    }
    return getExtractionStaminaQuality(power);
}

function getDigStaminaPerSecond() {
    return DIG_STAMINA_PER_SECOND * getDigQualityMultiplier();
}

function getDigResourceChance(difficulty, power) {
    if (!(power > 0)) return 0;
    return Math.min(
        1,
        DIG_BASE_CHANCE_PER_SECOND * power / (power + difficulty)
    );
}

function rollDigResources(power, seconds, quality, foundTotals) {
    const entries = [];
    const yieldMultiplier = getActionResourceAmountMultiplier("dig");
    DIG_RESOURCE_ROLLS.forEach(function (roll) {
        const spaceMultiplier = getDigSpaceMultiplier(roll.resourceId);
        if (spaceMultiplier <= 0) return;

        entries.push({
            chancePerSecond: getDigResourceChance(roll.difficulty, power)
                * spaceMultiplier,
            amountPerSecond: roll.amount * yieldMultiplier,
            quality: quality,
            add: function (amount) {
                const rounded = round2(amount);
                if (rounded <= 0) return;
                addResource(roll.resourceId, rounded, quality);
                foundTotals[roll.resourceId] =
                    (foundTotals[roll.resourceId] || 0) + rounded;
            }
        });
    });

    resolvePerSecondResourceRolls(seconds, entries);
}

function runExtractionSlice(seconds, config) {
    if (!config) return;

    const actionId = config.actionId;
    if (actionStates[actionId] !== Activity.Active) return;

    seconds = Math.max(0, Number(seconds) || 0);
    if (seconds <= 0) return;

    const action = typeof getAction === "function" ? getAction(actionId) : null;
    const stopAction = function () {
        if (action) stopTimedAction(action);
    };

    if (typeof getCharacterToolPower !== "function"
        || getCharacterToolPower(config.toolPowerType) < 1) {
        logMessage(config.toolPowerMessage);
        stopAction();
        return;
    }

    if (typeof config.hasSpace === "function" && !config.hasSpace()) {
        logMessage(config.noSpaceMessage);
        stopAction();
        return;
    }

    const power = config.getPower() * getActionProductionMultiplier(actionId);
    const staminaQuality = getExtractionStaminaQuality(power);
    const quality = applyWellFedActionQuality(staminaQuality);
    const staminaPerSecond = config.baseStaminaPerSecond * staminaQuality;

    if (player.stamina < staminaPerSecond) {
        logMessage(config.tiredMessage);
        stopAction();
        return;
    }

    // Do not let a long background tick consume more stamina than available.
    const actualSeconds = Math.min(
        seconds,
        player.stamina / staminaPerSecond
    );
    player.stamina = round2(Math.max(
        0,
        player.stamina - actualSeconds * staminaPerSecond
    ));
    trackHungerSpending("stamina", actualSeconds * staminaPerSecond);

    const foundTotals = Object.create(null);

    // One batched roll for the whole span: per-second chances are sampled with
    // the hybrid binomial helper instead of looping once per second.
    config.rollResources(power, actualSeconds, quality, foundTotals);

    (config.experience || []).forEach(function (reward) {
        const entry = player[reward.key];
        if (entry && typeof entry.addexp === "function") {
            entry.addexp(actualSeconds * reward.amountPerSecond);
        }
    });

    const foundParts = Object.keys(foundTotals).map(function (resourceId) {
        const definition = RESOURCE_DEFS[resourceId];
        return (definition ? definition.name : resourceId)
            + " x" + round2(foundTotals[resourceId]);
    });

    if (foundParts.length) {
        logMessage(config.foundPrefix + foundParts.join(", "));
    }
}

// One bounded batch per production call. Anything beyond the cap is dropped
// (simulateTimePassage already feeds at most SIMULATION_ACTIVE_SLICE_SECONDS).
function runExtractionProduction(diff, config) {
    if (!config) return;

    const actionId = config.actionId;
    if (actionStates[actionId] !== Activity.Active) return;

    const total = capGatheringSeconds(diff);
    if (total <= 0) return;

    runExtractionSlice(total, config);
}

const DIG_EXTRACTION = Object.freeze({
    actionId: "dig",
    baseStaminaPerSecond: DIG_STAMINA_PER_SECOND,
    toolPowerType: "digging",
    toolPowerMessage: "You need at least 1 Digging power to dig",
    hasSpace: hasDigSpace,
    noSpaceMessage: "There is no soil here that you can dig up",
    getPower: getDigPower,
    rollResources: rollDigResources,
    experience: Object.freeze([
        Object.freeze({ key: "str", amountPerSecond: 0.5 }),
        Object.freeze({ key: "digging", amountPerSecond: 0.5 }),
    ]),
    tiredMessage: "You are too tired to dig",
    foundPrefix: "You dig up ",
});

function runDigProduction(diff) {
    runExtractionProduction(diff, DIG_EXTRACTION);
}

// --- Mining action -------------------------------------------------------
// Mining uses the shared extraction loop with Mining power (the best carried
// or equipped mining tool) and rolls ore, stone, ice and coral resources tied
// to the tile's space composition.
const MINING_STAMINA_PER_SECOND = 6.25;
const MINING_BASE_CHANCE_PER_SECOND = 0.2;
// Every mined Rock has a 1-in-10 chance to be replaced by a special stone.
const MINING_SPECIAL_REPLACE_CHANCE = 0.1;
const MINING_SPECIAL_STONE_ROLLS = Object.freeze([
    Object.freeze({ resourceId: RESOURCE_IDS.LIMESTONE, requiredMiningPower: 10 }),
    Object.freeze({ resourceId: RESOURCE_IDS.COAL, requiredMiningPower: 10 }),
    Object.freeze({ resourceId: RESOURCE_IDS.ROCKSALT, requiredMiningPower: 20 }),
]);
const MINING_RESOURCE_ROLLS = Object.freeze([
    Object.freeze({ difficulty: 1, resourceId: RESOURCE_IDS.ROCKS, amount: 1 }),
    Object.freeze({ difficulty: 1, resourceId: RESOURCE_IDS.ICE, amount: 1 }),
    Object.freeze({ difficulty: 2, resourceId: RESOURCE_IDS.IRON_ORE, amount: 0.5 }),
    Object.freeze({ difficulty: 3, resourceId: RESOURCE_IDS.COPPER_ORE, amount: 0.5 }),
    Object.freeze({ difficulty: 3, resourceId: RESOURCE_IDS.CORALS, amount: 0.3 }),
    Object.freeze({ difficulty: 4, resourceId: RESOURCE_IDS.TIN_ORE, amount: 0.4 }),
    Object.freeze({ difficulty: 5, resourceId: RESOURCE_IDS.MARBLE_SLAB, amount: 0.3 }),
    Object.freeze({ difficulty: 7, resourceId: RESOURCE_IDS.OBSIDIAN_CHUNKS, amount: 0.2 }),
    Object.freeze({ difficulty: 8, resourceId: RESOURCE_IDS.GOLD_ORE, amount: 0.1 }),
]);

const MINING_SPACE_DEPENDENCIES = Object.freeze({
    [RESOURCE_IDS.ROCKS]: Object.freeze(["Rock"]),
    [RESOURCE_IDS.ICE]: Object.freeze(["Ice"]),
    [RESOURCE_IDS.IRON_ORE]: Object.freeze(["Iron"]),
    [RESOURCE_IDS.COPPER_ORE]: Object.freeze(["Copper"]),
    [RESOURCE_IDS.GOLD_ORE]: Object.freeze(["Gold"]),
    [RESOURCE_IDS.MARBLE_SLAB]: Object.freeze(["Marble"]),
    [RESOURCE_IDS.OBSIDIAN_CHUNKS]: Object.freeze(["Obsidian", "Magma"]),
    [RESOURCE_IDS.CORALS]: Object.freeze(["Coral"]),
    [RESOURCE_IDS.TIN_ORE]: Object.freeze(["Tin"]),
});

function getMiningSpaceMultiplier(resourceId) {
    return getSpaceShareMultiplier(MINING_SPACE_DEPENDENCIES[resourceId]);
}

function hasMiningSpace() {
    return hasSpaceDependency(MINING_SPACE_DEPENDENCIES);
}

function getMiningPower() {
    const strength = Math.max(1, getEffectiveLevel("str") || 0);
    const mining = Math.max(1, getEffectiveLevel("mining") || 0);
    const toolPower = typeof getCharacterToolPower === "function"
        ? Math.max(0, getCharacterToolPower("mining") || 0)
        : 0;

    return 1 + Math.sqrt(strength * mining) + toolPower;
}

// Mining quality is 1 + power. The same multiplier scales stamina drain, so
// stronger mining also costs more stamina per second.
function getMiningQualityMultiplier(power) {
    if (power == null) {
        power = getMiningPower() * getActionProductionMultiplier("mining");
    }
    return getExtractionStaminaQuality(power);
}

function getMiningStaminaPerSecond() {
    return MINING_STAMINA_PER_SECOND * getMiningQualityMultiplier();
}

function getMiningResourceChance(difficulty, power) {
    if (!(power > 0)) return 0;
    return Math.min(
        1,
        MINING_BASE_CHANCE_PER_SECOND * power / (power + difficulty)
    );
}

// Mining gems: the first gemstone type unlocks at Mining 50 and every 5 further
// Mining levels unlock one more type. Each unlocked type rolls its own 0.01%
// chance per second, and only buildings (Mine entrance quality and count) can
// raise that chance - level, Luck, gear and buffs do not.
const MINING_GEM_FIRST_LEVEL = 50;
const MINING_GEM_LEVELS_PER_TYPE = 5;
const MINING_GEM_BASE_CHANCE_PER_SECOND = 0.0001;
const MINING_GEM_RARITY_ORDER = Object.freeze([
    "uncommon", "somewhat-rare", "rare", "rare-rare", "unique",
]);
let miningGemProgression = null;

// Types unlock from the most common rarity upwards, so later Mining levels
// expose the rarer stones.
function getMiningGemProgression() {
    if (miningGemProgression) return miningGemProgression;

    const ids = (typeof GEMSTONE_RESOURCE_IDS !== "undefined"
        && Array.isArray(GEMSTONE_RESOURCE_IDS))
        ? GEMSTONE_RESOURCE_IDS.slice()
        : [];
    const rarityRank = function (resourceId) {
        const def = RESOURCE_DEFS[resourceId];
        const rank = def ? MINING_GEM_RARITY_ORDER.indexOf(def.gemRarity) : -1;
        return rank === -1 ? MINING_GEM_RARITY_ORDER.length : rank;
    };

    miningGemProgression = ids
        .map(function (resourceId, index) {
            return { id: resourceId, order: index };
        })
        .sort(function (left, right) {
            return rarityRank(left.id) - rarityRank(right.id)
                || left.order - right.order;
        })
        .map(function (entry) { return entry.id; });

    return miningGemProgression;
}

function getUnlockedMiningGemCount() {
    const progression = getMiningGemProgression();
    if (!progression.length) return 0;

    // The progression follows the trained Mining skill level, not the effective
    // level that equipment bonuses inflate.
    const entry = typeof player !== "undefined" && player ? player.mining : null;
    const mining = Math.max(0, Number(entry && entry.lvl) || 0);
    if (mining < MINING_GEM_FIRST_LEVEL) return 0;

    const extraTypes = Math.floor(
        (mining - MINING_GEM_FIRST_LEVEL) / MINING_GEM_LEVELS_PER_TYPE
    );
    return Math.min(progression.length, 1 + extraTypes);
}

// Buildings are the only source of a gemstone chance bonus.
function getMiningGemChancePerSecond() {
    const buildingMultiplier = typeof getMineEntranceMiningMultiplier === "function"
        ? Math.max(1, Number(getMineEntranceMiningMultiplier(currentTile)) || 1)
        : 1;
    return MINING_GEM_BASE_CHANCE_PER_SECOND * buildingMultiplier;
}

// Chance per second for one unlocked gemstone type (used by the wiki page).
function getMiningGemChance() {
    if (getUnlockedMiningGemCount() <= 0) return 0;
    return Math.min(1, getMiningGemChancePerSecond());
}

function getRandomMiningGemResourceId() {
    const progression = getMiningGemProgression();
    if (!progression.length) return null;
    return progression[Math.floor(Math.random() * progression.length)];
}

function rollMiningGem(seconds, quality, foundTotals) {
    const duration = Math.max(0, Number(seconds) || 0);
    if (!(duration > 0)) return null;

    const unlocked = getUnlockedMiningGemCount();
    if (unlocked <= 0) return null;

    const chancePerSecond = Math.min(1, getMiningGemChancePerSecond());
    if (!(chancePerSecond > 0)) return null;

    // Every unlocked type rolls independently each second. Batch the whole
    // span with the hybrid binomial sampler instead of looping per second.
    const progression = getMiningGemProgression();
    const found = [];
    const wholeSeconds = Math.floor(duration);
    const fractionalSecond = duration - wholeSeconds;
    const fractionalChance = fractionalSecond > 0.0001
        ? 1 - Math.pow(1 - chancePerSecond, fractionalSecond)
        : 0;

    for (let index = 0; index < unlocked; index++) {
        let hits = sampleBinomialCount(wholeSeconds, chancePerSecond);
        if (fractionalSecond > 0.0001 && Math.random() < fractionalChance) {
            hits += 1;
        }
        if (hits <= 0) continue;

        const resourceId = progression[index];
        if (resourceId == null) continue;
        addResource(resourceId, hits, quality);
        if (foundTotals) {
            foundTotals[resourceId] = (foundTotals[resourceId] || 0) + hits;
        }
        found.push(resourceId);
    }

    return found.length ? found : null;
}

function getAvailableMiningSpecialStones() {
    const miningPower = typeof getCharacterToolPower === "function"
        ? Math.max(0, getCharacterToolPower("mining") || 0)
        : 0;

    return MINING_SPECIAL_STONE_ROLLS.filter(function (roll) {
        return miningPower >= roll.requiredMiningPower;
    });
}

function addMiningRockOrSpecial(amount, quality, foundTotals) {
    const specialStones = getAvailableMiningSpecialStones();
    const wholeUnits = Math.max(0, Math.floor(amount));
    let rocks = amount - wholeUnits;

    // Batch the 1-in-10 special replacement instead of checking every rock.
    const specialChance = specialStones.length > 0
        ? MINING_SPECIAL_REPLACE_CHANCE
        : 0;
    const specialCount = specialChance > 0
        ? Math.min(wholeUnits, sampleBinomialCount(wholeUnits, specialChance))
        : 0;
    rocks += wholeUnits - specialCount;

    // Split the special replacement batch between stone types in one pass.
    // The old per-rock loop was O(amount), so a large Mine entrance multiplier
    // could freeze the game while distributing millions of rocks.
    if (specialCount > 0) {
        const split = sampleBatchedSplit(specialCount, specialStones.length);
        specialStones.forEach(function (special, index) {
            const count = split[index] || 0;
            if (count <= 0) return;
            addResource(special.resourceId, count, quality);
            foundTotals[special.resourceId] =
                (foundTotals[special.resourceId] || 0) + count;
        });
    }

    const roundedRocks = round2(rocks);
    if (roundedRocks <= 0) return;

    addResource(RESOURCE_IDS.ROCKS, roundedRocks, quality);
    foundTotals[RESOURCE_IDS.ROCKS] =
        (foundTotals[RESOURCE_IDS.ROCKS] || 0) + roundedRocks;
}

function rollMiningResources(power, seconds, quality, foundTotals, yieldMultiplier) {
    const multiplier = Number.isFinite(yieldMultiplier) && yieldMultiplier > 0
        ? yieldMultiplier
        : 1;
    const entries = [];

    MINING_RESOURCE_ROLLS.forEach(function (roll) {
        const spaceMultiplier = getMiningSpaceMultiplier(roll.resourceId);
        if (spaceMultiplier <= 0) return;

        const chancePerSecond = getMiningResourceChance(roll.difficulty, power)
            * spaceMultiplier;
        if (chancePerSecond <= 0) return;

        entries.push({
            chancePerSecond: chancePerSecond,
            amountPerSecond: roll.amount * multiplier,
            quality: quality,
            add: function (rawAmount) {
                const amount = round2(rawAmount);
                if (amount <= 0) return;
                if (roll.resourceId === RESOURCE_IDS.ROCKS) {
                    addMiningRockOrSpecial(amount, quality, foundTotals);
                    return;
                }
                addResource(roll.resourceId, amount, quality);
                foundTotals[roll.resourceId] =
                    (foundTotals[roll.resourceId] || 0) + amount;
            },
        });
    });

    resolvePerSecondResourceRolls(seconds, entries);
    rollMiningGem(seconds, quality, foundTotals);
}

const MINING_EXTRACTION = Object.freeze({
    actionId: "mining",
    baseStaminaPerSecond: MINING_STAMINA_PER_SECOND,
    toolPowerType: "mining",
    toolPowerMessage: "You need at least 1 Mining power to mine",
    hasSpace: hasMiningSpace,
    noSpaceMessage: "There is no stone or ore here that you can mine",
    getPower: getMiningPower,
    rollResources: function (power, seconds, quality, foundTotals) {
        const mineMultiplier = (typeof getMineEntranceMiningMultiplier === "function"
            ? Math.max(0, getMineEntranceMiningMultiplier(currentTile))
            : 1) * getActionResourceAmountMultiplier("mining");
        rollMiningResources(power, seconds, quality, foundTotals, mineMultiplier);
    },
    experience: Object.freeze([
        Object.freeze({ key: "str", amountPerSecond: 0.5 }),
        Object.freeze({ key: "mining", amountPerSecond: 0.5 }),
    ]),
    tiredMessage: "You are too tired to mine",
    foundPrefix: "You mine ",
});

function runMiningProduction(diff) {
    runExtractionProduction(diff, MINING_EXTRACTION);
}

const GRIND_STAMINA_PER_SECOND = 1.75;
const GRIND_SECONDS_PER_BATCH = 10;
const GRIND_MAX_SECONDS_PER_LOOP = 60;
const grindFlourState = { progress: 0 };

function getSeedResourceIds() {
    return typeof CROP_RESOURCE_IDS !== "undefined"
        ? CROP_RESOURCE_IDS
        : [];
}

function hasSeedResources() {
    return getAvailableSeedResourceIds().length > 0;
}

function getAvailableSeedResourceIds() {
    return getSeedResourceIds().filter(function (seedId) {
        const stack = resources[seedId];
        return !!stack && Number(stack.amount) >= 1;
    });
}

// Grinding uses Milling and Vitality. The stamina formula mirrors Digging:
// 1.75 * (1 + power), with power built from the relevant skill and stat.
function getGrindPower() {
    const milling = Math.max(1, getEffectiveLevel("milling") || 0);
    const vitality = Math.max(1, getEffectiveLevel("vit") || 0);
    return 1 + Math.sqrt(milling * vitality);
}

function getGrindQualityMultiplier(power) {
    if (power == null) {
        power = getGrindPower() * getActionProductionMultiplier("grindflour");
    }
    return 1 + power;
}

function getGrindStaminaPerSecond() {
    return GRIND_STAMINA_PER_SECOND * getGrindQualityMultiplier();
}

function getGrindFlourQuality(seedId) {
    const seedStack = resources[seedId];
    const seedQuality = seedStack && Number.isFinite(seedStack.quality)
        ? seedStack.quality
        : RESOURCE_DEFAULT_QUALITY;

    return applyWellFedActionQuality(
        (getEffectiveLevel("milling") + seedQuality) / 2
    );
}

function runGrindFlourProduction(diff) {
    if (actionStates.grindflour !== Activity.Active) return;

    if (typeof hasBigGrindingStone !== "function" || !hasBigGrindingStone()) {
        logMessage("You need a completed Big Grinding stone to grind flour");
        stopTimedAction(getAction("grindflour"));
        return;
    }

    if (!hasSeedResources()) {
        stopTimedAction(getAction("grindflour"));
        return;
    }

    const seconds = Math.min(
        Math.max(0, Number(diff) || 0),
        GRIND_MAX_SECONDS_PER_LOOP
    );
    if (seconds <= 0) return;

    const staminaPerSecond = getGrindStaminaPerSecond();
    if (player.stamina < staminaPerSecond) {
        logMessage("You are too tired to grind flour");
        stopTimedAction(getAction("grindflour"));
        return;
    }

    const actualSeconds = Math.min(
        seconds,
        player.stamina / staminaPerSecond
    );
    player.stamina = round2(Math.max(
        0,
        player.stamina - actualSeconds * staminaPerSecond
    ));
    trackHungerSpending("stamina", actualSeconds * staminaPerSecond);

    grindFlourState.progress += actualSeconds;
    let batches = Math.floor(
        grindFlourState.progress / GRIND_SECONDS_PER_BATCH
    );
    grindFlourState.progress -= batches * GRIND_SECONDS_PER_BATCH;

    let produced = 0;
    const yieldMultiplier = getActionResourceAmountMultiplier("grindflour");
    const rawCostMultiplier = typeof getActionInputCostMultiplier === "function"
        ? Number(getActionInputCostMultiplier("grindflour"))
        : 1;
    const costMultiplier = Number.isFinite(rawCostMultiplier)
        ? Math.max(0, Math.min(1, rawCostMultiplier))
        : 1;
    const seedCost = costMultiplier;
    for (let batch = 0; batch < batches; batch++) {
        const seedIds = getSeedResourceIds().filter(function (seedId) {
            const stack = resources[seedId];
            return seedCost > 0
                && !!stack
                && Number(stack.amount) >= seedCost;
        });
        if (!seedIds.length) break;

        seedIds.forEach(function (seedId) {
            const seedStack = resources[seedId];
            if (!seedStack || Number(seedStack.amount) < seedCost) return;

            const flourId = typeof getFlourResourceIdForSeed === "function"
                ? getFlourResourceIdForSeed(seedId)
                : null;
            if (!flourId) return;

            const quality = getGrindFlourQuality(seedId);
            seedStack.amount = round2(Math.max(
                0,
                Number(seedStack.amount) - seedCost
            ));
            addResource(flourId, round2(yieldMultiplier), quality);
            produced += 1;
        });
    }

    if (produced > 0) {
        logMessage("You grind " + produced
            + (produced === 1 ? " portion" : " portions") + " of flour.");
    }

    if (player.milling) player.milling.addexp(0.5 * actualSeconds);
    if (player.vit) player.vit.addexp(0.5 * actualSeconds);
}

const OIL_PRESS_STAMINA_PER_SECOND = 1.75;
const OIL_PRESS_SECONDS_PER_BATCH = 10;
const OIL_PRESS_MAX_SECONDS_PER_LOOP = 60;
const oilPressState = { progress: 0 };

function getOilSourceResourceIds() {
    return typeof OIL_SOURCE_RESOURCE_IDS !== "undefined"
        ? OIL_SOURCE_RESOURCE_IDS
        : [];
}

function getAvailableOilSourceResourceIds() {
    return getOilSourceResourceIds().filter(function (sourceId) {
        const stack = resources[sourceId];
        return !!stack && Number(stack.amount) >= 1;
    });
}

function hasOilSourceResources() {
    return getAvailableOilSourceResourceIds().length > 0;
}

// Oil pressing mirrors flour grinding: Cooking and Vitality drive the press,
// and the stamina cost grows with the same power curve.
function getOilPressPower() {
    const cooking = Math.max(1, getEffectiveLevel("cooking") || 0);
    const vitality = Math.max(1, getEffectiveLevel("vit") || 0);
    return 1 + Math.sqrt(cooking * vitality);
}

function getOilPressQualityMultiplier(power) {
    if (power == null) {
        power = getOilPressPower() * getActionProductionMultiplier("pressoil");
    }
    return 1 + power;
}

function getOilPressStaminaPerSecond() {
    return OIL_PRESS_STAMINA_PER_SECOND * getOilPressQualityMultiplier();
}

function getPressedOilQuality(sourceId) {
    const sourceStack = resources[sourceId];
    const sourceQuality = sourceStack && Number.isFinite(sourceStack.quality)
        ? sourceStack.quality
        : RESOURCE_DEFAULT_QUALITY;

    return applyWellFedActionQuality(
        (getEffectiveLevel("cooking") + sourceQuality) / 2
    );
}

function runPressOilProduction(diff) {
    if (actionStates.pressoil !== Activity.Active) return;

    if (typeof hasOilPress !== "function" || !hasOilPress()) {
        logMessage("You need a completed Oil press to press oil");
        stopTimedAction(getAction("pressoil"));
        return;
    }

    if (!hasOilSourceResources()) {
        stopTimedAction(getAction("pressoil"));
        return;
    }

    const seconds = Math.min(
        Math.max(0, Number(diff) || 0),
        OIL_PRESS_MAX_SECONDS_PER_LOOP
    );
    if (seconds <= 0) return;

    const staminaPerSecond = getOilPressStaminaPerSecond();
    if (player.stamina < staminaPerSecond) {
        logMessage("You are too tired to press oil");
        stopTimedAction(getAction("pressoil"));
        return;
    }

    const actualSeconds = Math.min(
        seconds,
        player.stamina / staminaPerSecond
    );
    player.stamina = round2(Math.max(
        0,
        player.stamina - actualSeconds * staminaPerSecond
    ));
    trackHungerSpending("stamina", actualSeconds * staminaPerSecond);

    oilPressState.progress += actualSeconds;
    let batches = Math.floor(
        oilPressState.progress / OIL_PRESS_SECONDS_PER_BATCH
    );
    oilPressState.progress -= batches * OIL_PRESS_SECONDS_PER_BATCH;

    let produced = 0;
    const yieldMultiplier = getActionResourceAmountMultiplier("pressoil");
    const rawCostMultiplier = typeof getActionInputCostMultiplier === "function"
        ? Number(getActionInputCostMultiplier("pressoil"))
        : 1;
    const costMultiplier = Number.isFinite(rawCostMultiplier)
        ? Math.max(0, Math.min(1, rawCostMultiplier))
        : 1;
    const sourceCost = costMultiplier;
    for (let batch = 0; batch < batches; batch++) {
        const sourceIds = getOilSourceResourceIds().filter(function (sourceId) {
            const stack = resources[sourceId];
            return sourceCost > 0
                && !!stack
                && Number(stack.amount) >= sourceCost;
        });
        if (!sourceIds.length) break;

        sourceIds.forEach(function (sourceId) {
            const sourceStack = resources[sourceId];
            if (!sourceStack || Number(sourceStack.amount) < sourceCost) return;

            const oilId = typeof getOilResourceIdForSource === "function"
                ? getOilResourceIdForSource(sourceId)
                : null;
            if (!oilId) return;

            const quality = getPressedOilQuality(sourceId);
            sourceStack.amount = round2(Math.max(
                0,
                Number(sourceStack.amount) - sourceCost
            ));
            addResource(oilId, round2(yieldMultiplier), quality);
            produced += 1;
        });
    }

    if (produced > 0) {
        logMessage("You press " + produced
            + (produced === 1 ? " portion" : " portions") + " of oil.");
    }

    if (player.cooking) player.cooking.addexp(0.5 * actualSeconds);
    if (player.vit) player.vit.addexp(0.5 * actualSeconds);
}

const HUNGER_PER_STAMINA_REGEN = 5;
const HUNGER_PER_HP_REGEN = 5;

// The item stat value is used as a divisor in the hunger formula:
// hunger * (value * 0.1) / (1 + value * 0.1).
// A value of 10 therefore halves the hunger gained from regeneration.
function getRegenHungerMultiplier(statKey) {
    const value = typeof getEquippedStatBonus === "function"
        ? Math.max(0, Number(getEquippedStatBonus(statKey)) || 0)
        : 0;
    if (value <= 0) return 1;
    const scaled = value * 0.1;
    return scaled / (1 + scaled);
}

function staminaRegen(timeAmount){
    var regenAmount = round2(Math.pow((getEffectiveLevel("vit") * getEffectiveLevel("rest") * (getEffectiveLevel("sou")* 0.01)), 1/2) * timeAmount * getStaminaRegenMultiplier() * getSleepRegenMultiplier() * getGlobalPropertyMultiplier("spregen") * getHearthfireRegenMultiplier() * getHungerRegenMultiplier() * getWellFedRegenMultiplier());
    let restored = 0;
    if (player.stamina == player.maxstamina) {}
    else if (player.stamina + regenAmount > player.maxstamina){
        player.rest.addexp(round2((player.maxstamina - player.stamina)/ regenAmount * timeAmount));
        player.vit.addexp(round2((player.maxstamina - player.stamina)/ regenAmount / 10 * timeAmount));
        restored = player.maxstamina - player.stamina;
        player.stamina = player.maxstamina;
        
    } else {
        player.vit.addexp(0.1);
        player.rest.addexp(1);
        restored = regenAmount;
        player.stamina += regenAmount;
        
    }
    player.stamina = round2(player.stamina);
    if (restored > 0 && player.athletics) {
        player.athletics.addexp(restored);
    }
    if (restored > 0 && !regenHungerSuppressed) {
        addHunger(round2(
            restored
            * HUNGER_PER_STAMINA_REGEN
            * getRegenHungerMultiplier("staminaRegenHungerReduction")
        ));
    }
}

function hpRegen(timeAmount){
    if (typeof getActiveHungerTier === "function") {
        const hungerTier = getActiveHungerTier();
        if (hungerTier && hungerTier.id === "starving") return;
    }
    var regenAmount = round2(Math.pow((getEffectiveLevel("vit") * getEffectiveLevel("regeneration") * (getEffectiveLevel("sou")* 0.01))/5, 1/2) * timeAmount * getSleepRegenMultiplier() * getGlobalPropertyMultiplier("hpregen") * getHearthfireRegenMultiplier() * getHungerRegenMultiplier() * getWellFedRegenMultiplier());
    let healed = 0;
    if (player.hp == player.maxhp) {}
    else if (player.hp + regenAmount > player.maxhp){
        player.regeneration.addexp(round2((player.maxhp - player.hp)/ regenAmount * timeAmount));
        player.vit.addexp(round2((player.maxhp - player.hp)/ regenAmount / 10 * timeAmount));
        healed = player.maxhp - player.hp;
        player.hp = player.maxhp;
        
    } else {
        player.vit.addexp(0.1);
        player.regeneration.addexp(1);
        healed = regenAmount;
        player.hp += regenAmount;
        
    }
    player.hp = round2(player.hp);
    if (healed > 0 && !regenHungerSuppressed) {
        addHunger(round2(
            healed
            * HUNGER_PER_HP_REGEN
            * getRegenHungerMultiplier("hpRegenHungerReduction")
        ));
    }
}
function getManaSpankingReduction() {
    const level = Math.max(0, Number(getEffectiveLevel("manaspanking")) || 0);
    const factor = level * 0.06;
    return factor / (1 + factor);
}

function getManaOverspendDamage(beforeMana, afterMana) {
    const afterNegative = Math.max(0, -(Number(afterMana) || 0));
    if (afterNegative <= 0) return 0;
    // No spend means no hit, even if the pool is already in debt.
    if ((Number(afterMana) || 0) >= (Number(beforeMana) || 0)) return 0;

    // Every mana spend made while the pool is already negative hurts for the
    // whole current debt. ManaSpanking reduces the hit, but never below zero.
    return round2(afterNegative * (1 - getManaSpankingReduction()));
}

function inflictManaOverspendDamage(damage) {
    const amount = Math.max(0, Number(damage) || 0);
    if (amount <= 0) return 0;

    if (player) {
        player.hp = round2(Math.max(
            0,
            (Number(player.hp) || 0) - amount
        ));
        if (player.manaspanking
            && typeof player.manaspanking.addexp === "function") {
            player.manaspanking.addexp(amount);
        }
        if (player.int && typeof player.int.addexp === "function") {
            player.int.addexp(amount / 20);
        }
        if (player.sou && typeof player.sou.addexp === "function") {
            player.sou.addexp(amount / 20);
        }
    }

    if (typeof logMessage === "function") {
        logMessage("Mana overspend tears through you for "
            + amount + " damage.");
    }
    return amount;
}

function applyManaOverspendDamage(beforeMana, afterMana) {
    return inflictManaOverspendDamage(
        getManaOverspendDamage(beforeMana, afterMana)
    );
}

function spendPlayerMana(amount, options) {
    if (typeof player === "undefined" || !player) {
        return { before: 0, after: 0, spent: 0, damage: 0 };
    }

    const before = Number(player.mana) || 0;
    const cost = Math.max(0, Number(amount) || 0);
    const after = round2(before - cost);
    player.mana = after;
    // Focus skips simulate time before the overspend damage lands, otherwise
    // the skipped hp regeneration immediately heals the whole hit.
    const deferDamage = !!(options && options.deferDamage === true);
    const damage = deferDamage
        ? getManaOverspendDamage(before, after)
        : applyManaOverspendDamage(before, after);
    const spent = Math.max(0, Math.min(before, cost));

    return { before: before, after: after, spent: spent, damage: damage };
}

function getManaRegenPerSecond() {
    return Math.pow((getEffectiveLevel("int") * getEffectiveLevel("meditation") * (getEffectiveLevel("sou") * 0.01)), 1 / 2)
        * getSleepRegenMultiplier()
        * getGlobalPropertyMultiplier("manaregen")
        * getHearthfireRegenMultiplier()
        * (typeof getDarkManaRegenMultiplier === "function" ? getDarkManaRegenMultiplier() : 1)
        * getHungerManaRegenMultiplier()
        * getWellFedRegenMultiplier();
}

function manaRegen(timeAmount){
    var regenAmount = round2(getManaRegenPerSecond() * timeAmount);
    if (player.mana == player.maxmana) {}
    else if (player.mana + regenAmount > player.maxmana){
        player.meditation.addexp(round2((player.maxmana - player.mana)/ regenAmount * timeAmount));
        player.int.addexp(round2((player.maxmana - player.mana)/ regenAmount / 10 * timeAmount));
        player.sou.addexp(round2((player.maxmana - player.mana)/ regenAmount / 50 * timeAmount));
        player.mana = player.maxmana;
        
    } else {
        player.int.addexp(0.1);
        player.sou.addexp(0.02);
        player.meditation.addexp(1);
        player.mana += regenAmount;
        
    }
    player.mana = round2(player.mana);
}
// Carry sub-second time between ticks. Using only whole seconds after updating
// lastUpdate at the END of the loop made most intervals 990-999ms, so parseInt
// often returned 0 and travel (and every other timed action) ran at half speed
// or worse. Keeping the remainder makes one real second always become one tick.
let mainLoopRemainderMilliseconds = 0;

function mainLoop(){
    const now = Date.now();
    if (offlineSimulationActive) {
        lastUpdate = now;
        return;
    }
    if (typeof playerDeathInProgress !== "undefined" && playerDeathInProgress) {
        lastUpdate = now;
        return;
    }
    const previousUpdate = Number(lastUpdate);
    const elapsedMilliseconds = Number.isFinite(previousUpdate)
        ? Math.max(0, now - previousUpdate)
        : 0;

    lastUpdate = now;
    mainLoopRemainderMilliseconds += elapsedMilliseconds;
    var diff = Math.floor(
        mainLoopRemainderMilliseconds / MILLISECONDS_PER_SECOND
    );
    mainLoopRemainderMilliseconds -= diff * MILLISECONDS_PER_SECOND;

    // Achievements are evaluated before automatic behavior can start a new
    // action on this tick, so the 30-second idle achievement is not stolen by
    // the DayDream auto-start. The tracker throttles its own heavy checks.
    if (typeof updateAchievements === "function") {
        updateAchievements(elapsedMilliseconds);
    }

    // Count actions before production may finish or cancel them: sleep builds
    // up for the actions that were running during this interval.
    updateSleepyness(diff);
    // Very high sleepyness can knock the character out and start Sleep.
    tryFallAsleep(diff);
    productionLoop(diff);
    // Hungry characters automatically eat edible resources until hunger is 0.
    updateAutoHungerEating();
    // Starving drains HP on its own 40-59 second timer.
    updateHungerStarvationTick(diff);
    // One real second is one in-game minute, including catch-up ticks.
    if (typeof advanceGameClock === "function") advanceGameClock(diff);
    if (typeof processAutomaticBuildings === "function") {
        processAutomaticBuildings();
    }
    if (typeof processBookKnowledgeXp === "function") {
        processBookKnowledgeXp();
    }
    // DramaMeter grows every second and periodically rolls a world event.
    if (typeof updateDrama === "function") updateDrama(diff);
    // Ambient NPC chatter is a normal-play flavour line, rate limited to one
    // line per five in-game minutes and muted for skipped time.
    if (typeof updateNpcAmbientLines === "function") {
        updateNpcAmbientLines(diff);
    }
    // The catch-up tick right after a load is over; level-ups log normally
    // again from the next tick on.
    suppressAutismLevelLogs = false;
    updateGUI();

    checkAddContent();
    if (typeof tryAutoSaveTick === "function") {
        tryAutoSaveTick();
    }
    //messagelog("retardability check");
    //mesasgelog(diff);
}

function checkAddContent() {
    refreshActionButtons();
}

var round2 = function(number){
    return +number.toFixed(2);
}

let logMessageCount = 0;
let logSuppressed = false;
let logHighlightRegex = null;
let showDebugMessages = true;
// While a loaded save replays offline time, the normal main loop must not
// advance the same seconds a second time.
var offlineSimulationActive = false;

function isOfflineSimulationRunning() {
    return offlineSimulationActive === true;
}

function setLogSuppressed(suppressed){
    logSuppressed = suppressed;
}

function clearLogMessages() {
    if (typeof logScroll !== "undefined" && logScroll) {
        logScroll.innerHTML = "";
    }
    logMessageCount = 0;
}

function updateDebugFilterButton() {
    const button = document.getElementById("debugfilterbutton");
    if (!button) return;

    button.innerHTML = '<i class="fa fa-bug"></i> Debug messages: ' + (showDebugMessages ? "ON" : "OFF");
    button.classList.toggle("active", showDebugMessages);
    button.setAttribute("aria-pressed", showDebugMessages ? "true" : "false");

    const panel = document.getElementById("gamelog");
    if (panel) panel.classList.toggle("hide-debug", !showDebugMessages);
    if (!showDebugMessages && typeof closeCheatMenu === "function") {
        closeCheatMenu();
    }
}

function toggleDebugMessages() {
    showDebugMessages = !showDebugMessages;
    updateDebugFilterButton();
}

function escapeLogTerm(term) {
    return String(term).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function getLogHighlightRegex() {
    if (logHighlightRegex) return logHighlightRegex;

    const skillTerms = ["HP", "MANA", "SP", "EXP", "Research points", "Research"];
    CORE_STAT_NAMES.forEach(function (statKey) {
        if (player[statKey] && player[statKey].name) skillTerms.push(player[statKey].name);
    });
    LEARNABLE_SKILL_KEYS.forEach(function (skillKey) {
        if (player[skillKey] && player[skillKey].name) skillTerms.push(player[skillKey].name);
    });

    const resourceTerms = Object.values(RESOURCE_DEFS).map(function (definition) {
        return definition.name;
    });

    const uniqueSkillTerms = Array.from(new Set(skillTerms)).sort(function (a, b) { return b.length - a.length; });
    const uniqueResourceTerms = Array.from(new Set(resourceTerms)).sort(function (a, b) { return b.length - a.length; });

    const skillPattern = "\\b(?:" + uniqueSkillTerms.map(escapeLogTerm).join("|") + ")\\b";
    const resourcePattern = "\\b(?:" + uniqueResourceTerms.map(escapeLogTerm).join("|") + ")\\b";

    logHighlightRegex = new RegExp("(\\d+(?:[.,]\\d+)?)|(" + skillPattern + ")|(" + resourcePattern + ")", "gi");
    return logHighlightRegex;
}

function escapeLogHtml(logText) {
    return String(logText)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
}

function highlightLogText(logText) {
    const escaped = escapeLogHtml(logText);

    return escaped.replace(getLogHighlightRegex(), function (match, number, skill, resource) {
        if (number !== undefined) return '<b class="log-number">' + number + '</b>';
        if (skill !== undefined) return '<b class="log-skill">' + skill + '</b>';
        if (resource !== undefined) return '<b class="log-resource">' + resource + '</b>';
        return match;
    });
}

function getLogTypeClass(logText) {
    const text = String(logText);
    if (/click$/i.test(text)
        || /foragerolls|berrydice|derpp|actionbtnid|ZERO IN VOLUME|Unknown resource id/i.test(text)
        || /whoa berry/i.test(text)
        || /%\s*<\s*.*%/i.test(text)
        || /^\d+(?:[.,]\d+)?>\d+(?:[.,]\d+)?$/.test(text)) {
        return "log-debug";
    }
    if (/are now level/i.test(text)) return "log-levelup";
    if (/has been researched|Game saved|Game loaded|Research complete|gained a little|are rested enough/i.test(text)) {
        return "log-success";
    }
    if (/No action points|No free actions|too tired|cannot|do not meet|turn off all your actions|already researching/i.test(text)) {
        return "log-warning";
    }
    return "log-info";
}

function updateLogCount(entry) {
    const count = Number(entry.dataset.count || "1");
    const counter = entry.querySelector(".log-count");
    if (counter) counter.textContent = count > 1 ? "×" + count : "";
}

function getLogEntryCount() {
    return logScroll.getElementsByClassName("logdiv").length;
}

function trimLog() {
    // Only log entries are trimmed; the status icon panel is not in this list.
    const entries = logScroll.getElementsByClassName("logdiv");
    while (entries.length > logLength) {
        logScroll.removeChild(entries[entries.length - 1]);
    }
}

function logMessage(logText, options){
    if (logSuppressed) return;

    const text = String(logText);
    const logType = getLogTypeClass(text);
    if (!showDebugMessages && logType === "log-debug") return;

    const newest = logScroll.firstElementChild;

    if (newest && newest.dataset.logText === text) {
        newest.dataset.count = String(Number(newest.dataset.count || "1") + 1);
        updateLogCount(newest);
        logScroll.scrollTop = 0;
        return;
    }

    const entry = document.createElement("div");
    entry.className = "logdiv " + logType + " " + (getLogEntryCount() % 2 === 0 ? "logdiv-even" : "logdiv-odd");
    entry.dataset.logText = text;
    entry.dataset.count = "1";

    // Callers may pass already-escaped HTML (for example a rarity-coloured
    // item name). Everything else goes through the normal highlighter.
    const html = options && typeof options.html === "string"
        ? options.html
        : highlightLogText(text);

    entry.dataset.logHtml = html;
    entry.innerHTML = '<span class="log-text">' + html + '</span><span class="log-count"></span>';

    logMessageCount++;
    logScroll.prepend(entry);
    trimLog();
    logScroll.scrollTop = 0;
}
setInterval(mainLoop, TICK_INTERVAL_MS);
