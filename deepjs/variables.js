// --- Limbo binding context, session and per-save storage helpers -----------
// Limbo progression belongs to one save slot (or to the active unslotted run),
// never to a browser-wide key. These helpers live in variables.js because the
// map seed is rolled and food bindings are initialized before limbo.js and
// save.js are parsed.
const LIMBO_SAVE_STORAGE_KEY = "data";
const LIMBO_SLOT_STORAGE_PREFIX = "data_slot_";
const LIMBO_SLOT_COUNT = 3;
const LAST_SAVE_SESSION_STORAGE_KEY = "muuguu_last_session";
const LIMBO_LEGACY_ASCENSION_STORAGE_KEY = "muuguu_ascension";
const LIMBO_LEGACY_BACKUP_STORAGE_KEY = "muuguu_ascension_legacy_backup";
const LIMBO_RUN_STORAGE_KEY = "muuguu_unslotted_limbo";
const LIMBO_PENDING_REBIRTH_STORAGE_KEY = "muuguu_rebirth_pending";
const LIMBO_LEGACY_PENDING_FIELDS = Object.freeze({
    smuggledItem: "muuguu_smuggled_item",
    transferredNpcs: "muuguu_transferred_npcs",
    nextWorldSeed: "muuguu_next_seed",
});

// "Start new game" in Options begins a run that ignores all permanent Limbo
// effects without touching save slots. The flag is read here, early in the
// load, because map seeds and food bindings are rolled before limbo.js and
// save.js run.
var runWithoutLimbo = false;
// Active Limbo binding: slot 1..3 when tied to a save slot, otherwise a
// per-run id used only by the current unslotted run.
var activeLimboSlot = 0;
var activeLimboRunId = "";
var activeLimboSessionKind = "none";
var activeLimboSessionNoLimbo = false;

function isLimboDisabledForRun() {
    return runWithoutLimbo === true;
}

function isValidLimboSlot(slot) {
    return Number.isInteger(slot) && slot >= 1 && slot <= LIMBO_SLOT_COUNT;
}

function createLimboRunId() {
    return Date.now().toString(36)
        + "-" + Math.random().toString(36).slice(2, 10);
}

function readLimboSessionRecord() {
    try {
        const raw = localStorage.getItem(LAST_SAVE_SESSION_STORAGE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== "object") return null;
        if (parsed.kind === "slot") {
            const slot = Math.floor(Number(parsed.slot));
            if (!isValidLimboSlot(slot)) return null;
            return {
                kind: "slot",
                slot: slot,
                noLimbo: false,
                limboSlot: 0,
                runId: "",
            };
        }
        if (parsed.kind === "newgame") {
            const noLimbo = parsed.noLimbo === true;
            const rawLimboSlot = Math.floor(Number(parsed.limboSlot));
            const limboSlot = !noLimbo && isValidLimboSlot(rawLimboSlot)
                ? rawLimboSlot
                : 0;
            const runId = typeof parsed.runId === "string"
                && /^[A-Za-z0-9_-]{1,96}$/.test(parsed.runId)
                ? parsed.runId
                : "";
            return {
                kind: "newgame",
                slot: 0,
                noLimbo: noLimbo,
                limboSlot: limboSlot,
                runId: runId,
            };
        }
        return null;
    } catch (error) {
        return null;
    }
}

function writeLimboSessionRecord(record) {
    try {
        localStorage.setItem(
            LAST_SAVE_SESSION_STORAGE_KEY,
            JSON.stringify(record)
        );
        return true;
    } catch (error) {
        return false;
    }
}

function getLimboSlotStorageKey(slot) {
    return LIMBO_SLOT_STORAGE_PREFIX + slot;
}

function readLimboSlotRawSave(slot) {
    if (!isValidLimboSlot(slot)) return null;
    try {
        const primary = localStorage.getItem(getLimboSlotStorageKey(slot));
        if (primary) return primary;
        if (slot === 1) return localStorage.getItem(LIMBO_SAVE_STORAGE_KEY);
    } catch (error) {
        // Storage problems behave like an unreadable slot.
    }
    return null;
}

function decodeLimboSaveText(raw) {
    if (!raw) return null;
    try {
        const text = typeof decodeSaveString === "function"
            ? decodeSaveString(raw)
            : raw;
        const parsed = JSON.parse(text);
        return parsed && typeof parsed === "object" ? parsed : null;
    } catch (error) {
        return null;
    }
}

function readLimboSlotSaveObject(slot) {
    return decodeLimboSaveText(readLimboSlotRawSave(slot));
}

function encodeLimboSaveObject(saveObject) {
    const text = JSON.stringify(saveObject);
    if (typeof encodeSaveString !== "function") return text;
    return encodeSaveString(text, {
        name: saveObject.name
            ?? (saveObject.player ? saveObject.player.name : null)
            ?? "You",
        savedAt: saveObject.savedAt ?? saveObject.lastUpdate ?? null,
        level: saveObject.player ? saveObject.player.lvl : null,
    });
}

function writeLimboSlotSaveObject(slot, saveObject) {
    if (!isValidLimboSlot(slot) || !saveObject) return false;
    try {
        localStorage.setItem(
            getLimboSlotStorageKey(slot),
            encodeLimboSaveObject(saveObject)
        );
        return true;
    } catch (error) {
        return false;
    }
}

function readLimboRunRecord(runId) {
    if (typeof runId !== "string" || !runId) return null;
    try {
        const raw = localStorage.getItem(LIMBO_RUN_STORAGE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== "object" || parsed.runId !== runId) {
            return null;
        }
        return parsed;
    } catch (error) {
        return null;
    }
}

function writeLimboRunRecordForId(runId, fields) {
    if (typeof runId !== "string" || !runId) return false;
    try {
        const existing = readLimboRunRecord(runId) || { runId: runId };
        Object.assign(existing, fields, { runId: runId });
        localStorage.setItem(LIMBO_RUN_STORAGE_KEY, JSON.stringify(existing));
        return true;
    } catch (error) {
        return false;
    }
}

function clearLimboRunRecordForId(runId) {
    if (typeof runId !== "string" || !runId) return false;
    try {
        if (!readLimboRunRecord(runId)) return false;
        localStorage.removeItem(LIMBO_RUN_STORAGE_KEY);
        return true;
    } catch (error) {
        return false;
    }
}

function readActiveLimboContextRecord() {
    if (isValidLimboSlot(activeLimboSlot)) {
        return readLimboSlotSaveObject(activeLimboSlot);
    }
    if (activeLimboRunId) return readLimboRunRecord(activeLimboRunId);
    return null;
}

function updateActiveLimboContextRecord(fields) {
    if (!fields || typeof fields !== "object") return false;
    if (isValidLimboSlot(activeLimboSlot)) {
        const saveObject = readLimboSlotSaveObject(activeLimboSlot);
        if (!saveObject) return false;
        Object.assign(saveObject, fields);
        return writeLimboSlotSaveObject(activeLimboSlot, saveObject);
    }
    if (activeLimboRunId) {
        return writeLimboRunRecordForId(activeLimboRunId, fields);
    }
    return false;
}

function getActiveLimboOwnerToken() {
    if (isValidLimboSlot(activeLimboSlot)) {
        return "slot:" + activeLimboSlot;
    }
    if (activeLimboRunId) return "run:" + activeLimboRunId;
    return "";
}

function readPendingRebirthRecordForCurrentOwner() {
    const owner = getActiveLimboOwnerToken();
    if (!owner) return null;
    try {
        const raw = localStorage.getItem(LIMBO_PENDING_REBIRTH_STORAGE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== "object" || parsed.owner !== owner) {
            return null;
        }
        return parsed;
    } catch (error) {
        return null;
    }
}

function savePendingRebirthRecord(record) {
    if (!record || !record.owner) return false;
    try {
        const hasPayload = Object.keys(LIMBO_LEGACY_PENDING_FIELDS).some(
            function (field) {
                return typeof record[field] === "string"
                    && record[field].length > 0;
            }
        );
        if (!hasPayload) {
            const raw = localStorage.getItem(
                LIMBO_PENDING_REBIRTH_STORAGE_KEY
            );
            if (raw) {
                try {
                    const stored = JSON.parse(raw);
                    if (stored && stored.owner === record.owner) {
                        localStorage.removeItem(
                            LIMBO_PENDING_REBIRTH_STORAGE_KEY
                        );
                    }
                } catch (error) {
                    localStorage.removeItem(
                        LIMBO_PENDING_REBIRTH_STORAGE_KEY
                    );
                }
            }
            return true;
        }
        localStorage.setItem(
            LIMBO_PENDING_REBIRTH_STORAGE_KEY,
            JSON.stringify(record)
        );
        return true;
    } catch (error) {
        return false;
    }
}

function getPendingRebirthValue(field) {
    const record = readPendingRebirthRecordForCurrentOwner();
    if (!record) return null;
    const value = record[field];
    return typeof value === "string" && value ? value : null;
}

function setPendingRebirthValue(field, rawValue) {
    const owner = getActiveLimboOwnerToken();
    if (!owner) return false;
    const existing = readPendingRebirthRecordForCurrentOwner() || {
        owner: owner,
    };
    if (typeof rawValue === "string" && rawValue) {
        existing[field] = rawValue;
    } else {
        delete existing[field];
    }
    return savePendingRebirthRecord(existing);
}

function consumePendingRebirthValue(field) {
    const raw = getPendingRebirthValue(field);
    if (raw == null) return null;
    setPendingRebirthValue(field, null);
    return raw;
}

function isLimboRebirthContinuationStartup() {
    return activeLimboSessionKind === "newgame"
        && activeLimboSessionNoLimbo !== true
        && runWithoutLimbo !== true;
}

function consumePendingRebirthValueForStartup(field) {
    if (!isLimboRebirthContinuationStartup()) return null;
    return consumePendingRebirthValue(field);
}

function consumePendingNextWorldSeed() {
    return consumePendingRebirthValueForStartup("nextWorldSeed");
}

function clearPendingRebirthRecordForOwner(owner) {
    if (!owner) return false;
    try {
        const raw = localStorage.getItem(LIMBO_PENDING_REBIRTH_STORAGE_KEY);
        if (!raw) return false;
        const parsed = JSON.parse(raw);
        if (!parsed || parsed.owner !== owner) return false;
        localStorage.removeItem(LIMBO_PENDING_REBIRTH_STORAGE_KEY);
        return true;
    } catch (error) {
        return false;
    }
}

function clearPendingRebirthRecord() {
    try {
        localStorage.removeItem(LIMBO_PENDING_REBIRTH_STORAGE_KEY);
        return true;
    } catch (error) {
        return false;
    }
}

(function initializeLimboBindingContext() {
    const session = readLimboSessionRecord();
    if (!session) {
        activeLimboSessionKind = "none";
        activeLimboSessionNoLimbo = false;
        activeLimboSlot = 0;
        // A fresh unslotted run gets its own transient run id; stale run
        // storage or slot Limbo can never match it.
        activeLimboRunId = createLimboRunId();
        return;
    }
    activeLimboSessionKind = session.kind;
    if (session.kind === "slot") {
        activeLimboSessionNoLimbo = false;
        activeLimboSlot = session.slot;
        activeLimboRunId = "";
        runWithoutLimbo = false;
        return;
    }
    runWithoutLimbo = session.noLimbo === true;
    activeLimboSessionNoLimbo = runWithoutLimbo;
    if (!runWithoutLimbo && isValidLimboSlot(session.limboSlot)) {
        activeLimboSlot = session.limboSlot;
        activeLimboRunId = "";
        return;
    }
    if (!runWithoutLimbo) {
        activeLimboSlot = 0;
        activeLimboRunId = session.runId || createLimboRunId();
        if (!session.runId) {
            // Persist the run id for legacy rebirth continuations so a later
            // refresh keeps reading the same unslotted run state.
            writeLimboSessionRecord({
                kind: "newgame",
                noLimbo: false,
                runId: activeLimboRunId,
            });
        }
        return;
    }
    activeLimboSlot = 0;
    activeLimboRunId = "";
})();

(function migrateLegacyPendingRebirthStorage() {
    const legacyFields = {};
    let hasLegacy = false;
    Object.keys(LIMBO_LEGACY_PENDING_FIELDS).forEach(function (field) {
        try {
            const value = localStorage.getItem(
                LIMBO_LEGACY_PENDING_FIELDS[field]
            );
            if (typeof value === "string" && value) {
                legacyFields[field] = value;
                hasLegacy = true;
            }
        } catch (error) {
            // Storage problems are ignored.
        }
    });
    if (!hasLegacy) return;

    if (isLimboRebirthContinuationStartup()) {
        const owner = getActiveLimboOwnerToken();
        if (owner) {
            const existing = readPendingRebirthRecordForCurrentOwner()
                || { owner: owner };
            Object.keys(legacyFields).forEach(function (field) {
                if (!existing[field]) existing[field] = legacyFields[field];
            });
            savePendingRebirthRecord(existing);
        }
    }
    // Legacy browser-wide pending keys are never shared between saves again.
    Object.keys(LIMBO_LEGACY_PENDING_FIELDS).forEach(function (field) {
        try {
            localStorage.removeItem(LIMBO_LEGACY_PENDING_FIELDS[field]);
        } catch (error) {
            // Storage problems are ignored.
        }
    });
})();

//creatin you character
var player = new Character(10,10,10);
player.name = "You";
player.equipinventory[0] = createItemInstance(ITEM_IDS.HANDY_STICK);
// The starting Leaf of Nature is always Common. Once the player removes it,
// the replacement leaf rolls its rarity normally (see ensurePantsEquipped).
ensurePantsEquipped(player, { rarity: ITEM_RARITIES.Common });
const LAZY_BASICS_TECHNOLOGY = new Technology(
    "Lazy basics",
    "Clicking Rest every time is so annoying! What you want? You want to automate it, right?<br>Requires: Autism level 1",
    60,
    "habitlazybasics",
    function () {
        return player.autism.lvl >= 1;
    },
    {
        int: BASE_EXP / 10,
        ins: BASE_EXP / 5,
    },
    7,
    [
        "Automatically rest when stamina is low (can be disabled in Habits).",
        "Automatically resume all previous actions after resting (daydreaming is handled separately at level 5).",
        "Automatically start searching after exploration is complete.",
        "Automatically start foraging after searching is complete.",
        "Automatically start daydreaming when there is nothing to do.",
        "Start a new action even with no free action points by cancelling active actions.",
        "Unlocks the Auto Focus mana habit, which costs 5 focus points to enable.",
    ]
);
const COZY_SCIENCE_TECHNOLOGY = new Technology(
    "Cozy science",
    "Make science routine less horrible. Lets automate it too.<br>Requires: Lazy basics researched, Intellect level 3, Autism level 5",
    360,
    "habitcozyscience",
    function () {
        return LAZY_BASICS_TECHNOLOGY.level > 0
            && player.int.lvl >= 3
            && player.autism.lvl >= 5;
    },
    null,
    3,
    [
        "Cancel the current action and start research on selection when no research is queued (can be disabled in Habits).",
        "Automatically start the cheapest available research after finishing research (can be disabled in Habits). Also unlocks Scientific plans requirements.",
        "No additional effect yet.",
    ]
);
const DIET_BASICS_TECHNOLOGY = new Technology(
    "DietBasics",
    "Turn eating into a routine instead of a panic. Unlocks automatic eating settings in Habits.<br>Requires: Lazy basics level 1, Autism level 5",
    1200,
    "habitdietbasics",
    function () {
        return LAZY_BASICS_TECHNOLOGY.level >= 1
            && player.autism.lvl >= 5;
    },
    null,
    10,
    [
        "Unlocks the automatic eating threshold in Habits.",
        "Allows choosing a priority stat; food bound to it is eaten first.",
        "Eats cooked food from the inventory before raw edible resources.",
        "During auto-eating, if no cooked food is in the inventory, automatically cooks a random dish without bonus ingredients.",
        "During auto-cooking, fills every available bonus ingredient slot with spices, sauces and other suitable extras when the habit is enabled.",
        "During auto-cooking, chooses ingredients bound to the priority stat.",
        "Before auto-cooking, crafts missing ingredient items (such as flat bread) and includes their cost when deciding whether the dish is affordable.",
        "Allows restricting auto-cooking to one cuisine category in Habits.",
        "Auto-cooking takes MaxPotential into account: it prefers dishes whose potential bonuses can still raise stats and avoids wasting bonuses on stats that are already at maximum potential.",
        "Adds the Extra auto-cook amount setting in Habits. That many dishes are added to every automatic cooking batch.",
    ]
);
const FAUNA_BULLY_TECHNOLOGY = new Technology(
    "Fauna bully",
    "Learn to pick fights with the local wildlife on your own terms. Each level makes the habit smarter and more survivable.<br>Requires: DietBasics level 1, Autism level 10 (+5 per level)",
    function (level) {
        return 20000 + 10000 * level;
    },
    "habitfaunabully",
    function (technology) {
        return DIET_BASICS_TECHNOLOGY.level >= 1
            && player.autism.lvl >= 10 + 5 * technology.level;
    },
    null,
    5,
    function (technology) {
        const levels = [
            "Unlocks the Bully local fauna habit. While enabled and at full HP, combat starts automatically if you are not resting, sleeping or travelling.",
            "The habit will not attack mobs whose level is higher than the character's level.",
            "Automatically uses Spirit Speak during combat when HP is below half and enough mana is available.",
            "Automatically uses Spirit Speak whenever current HP plus its heal is below maximum HP, keeping the character topped up.",
            "The combat window closes immediately after defeating an enemy instead of waiting for the auto-close delay.",
        ];
        return levels.map(function (description, index) {
            const level = index + 1;
            const cost = typeof technology.requiredResearch === "function"
                ? technology.requiredResearch(level - 1)
                : technology.requiredResearch;
            return "Lv" + level + ": " + description
                + "<br><b>Cost: " + cost + " research points.</b>";
        }).join("<br>");
    },
    function () {
        if (typeof updateHabitVisibility === "function") updateHabitVisibility();
        if (typeof updateHabitSettings === "function") updateHabitSettings();
    }
);

const HARVEST_THE_YUMMIES_TECHNOLOGY = new Technology(
    "Harvest the yummies",
    "Fruit and nuts are just lying around, waiting to be picked. Automate tree harvesting and make it respect your favourite stat.<br>Requires: Lazy basics Lv6, DietBasics Lv1, Gardening Lv3",
    function (level) {
        return level <= 0 ? 6000 : 10000;
    },
    "habitharvesttheyummies",
    function () {
        return LAZY_BASICS_TECHNOLOGY.level >= 6
            && DIET_BASICS_TECHNOLOGY.level >= 1
            && player.gardening.lvl >= 3;
    },
    null,
    4,
    [
        "Adds the Harvest trees habit. When enabled, automatically starts Trees Harvest if fruit or nut trees are available. Enabling costs 2 focus points; disabling refunds them. Trees Harvest is not remembered as a previous action while enabled.",
        "Allows choosing a priority stat in Habits. Trees whose harvested resource is bound to that stat are chosen first.",
        "Adds the Commune with nature habit. When enabled, automatically starts Commune with nature while the current tile has less than 50% of its maximum search units. Enabling costs 3 focus points; disabling refunds them.",
        "Allows setting the search units threshold for the Commune with nature habit in Habits (percentage of the tile maximum).",
    ],
    function () {
        if (typeof updateHabitVisibility === "function") updateHabitVisibility();
        if (typeof updateHabitSettings === "function") updateHabitSettings();
        if (typeof refreshActionButtons === "function") refreshActionButtons();
    }
);
const SCIENTIFIC_PLANS_TECHNOLOGY = new Technology(
    "Scientific plans",
    function (technology) {
        return "Plan your research ahead. Each level increases the research queue by 1.<br>Requires: Cozy science level 2, Autism level " + (3 + technology.level) + ", Science level " + (1 + technology.level);
    },
    function (level) {
        return 600 * (level + 1);
    },
    "habitscientificplans",
    function (technology) {
        return COZY_SCIENCE_TECHNOLOGY.level >= 2
            && player.autism.lvl >= 3 + technology.level
            && player.science.lvl >= 1 + technology.level;
    },
    null,
    Infinity,
    function () {
        return "Every level: research queue +1 (infinite levels).";
    }
);
const BULKY_SCIENCE_TECHNOLOGY = new Technology(
    "Bulky Science",
    function (technology) {
        return "Bulky research notes carry a finished study over into the next one.<br>Each level allows 1 extra research completion per tick when the leftover research points from that tick can finish it.<br>Requires: Scientific plans researched, Autism level " + Math.ceil(40 * Math.pow(1.2, technology.level)) + ".";
    },
    function (level) {
        return Math.ceil(500000 * Math.pow(1.2, level));
    },
    "habitbulkyscience",
    function (technology) {
        return SCIENTIFIC_PLANS_TECHNOLOGY.level >= 1
            && player.autism.lvl >= Math.ceil(40 * Math.pow(1.2, technology.level));
    },
    null,
    Infinity,
    function () {
        return "Every level: +1 extra research completion per tick (infinite levels).<br>Requires: Scientific plans researched, Autism level 40 (+20% per level).<br>Research cost increases by 20% per level.";
    }
);
const SKILL_POTENTIAL_TECHNOLOGY = new Technology(
    "My skills needs potental",
    "You feel little dumb with just 100% potential, right? Lets shiver your brains and get beyond to the infinity",
    function (level) {
        return 1000 * Math.pow(1.05, level);
    },
    "knowledgepotental",
    function () {
        return player.autism.lvl >= 10 && player.science.lvl >= 5;
    },
    null,
    Infinity,
    function () {
        return "Every level: +1% potential for all skills and stats, even above 100%.<br>Requires: Autism level 10, Science level 5.<br>Research cost increases by 5% per level.";
    },
    function () {
        increaseAllPotentials(1);
    }
);
const NOT_SO_WORTHLESS_TECHNOLOGY = new Technology(
    "NotSoWorthless",
    "Maybe you are not completely worthless after all. Sharpen your body and mind.",
    function (level) {
        return 2000 * Math.pow(1.2, level);
    },
    "knowledgenotsoworthless",
    function (technology) {
        const requiredStatLevel = 1 + technology.level;
        const requiredStats = ["str", "agi", "vit", "per", "int", "ins"];

        return player.autism.lvl >= 10
            && player.science.lvl >= requiredStatLevel
            && requiredStats.every(function (statName) {
                return player[statName].lvl >= requiredStatLevel;
            });
    },
    null,
    Infinity,
    function (technology) {
        return "Every level: +1% minimum potential for all skills and stats (cumulative).<br>Requires: Autism level 10, Science level " + (1 + technology.level) + ", str/agi/vit/per/int/ins level " + (1 + technology.level) + ".<br>Research cost increases by 20% per level.";
    },
    function () {
        increaseMinPotential(MIN_POTENTIAL_BONUS_PER_LEVEL);
    }
);
const SURVIVAL_101_TECHNOLOGY = new Technology(
    "Survival 101",
    "There are so much funky things to do in the wilderness, but first things first<br>Requires: Autism level 2 (+1 per level)",
    function (level) {
        return 800 + 400 * level;
    },
    "knowledgesurvival101",
    function (technology) {
        return player.autism.lvl >= 2 + technology.level;
    },
    null,
    9,
    [
        "Unlocks the Make fibers action.",
        "Unlocks building the Campfire.",
        "Unlocks crafting the stick kebob.",
        "Unlocks leaf shirt, leaf trousers, leaf leggings and leaf boots.",
        "Unlocks the rest of the leaf clothing set.",
        "Unlocks the Survival Pounch and Straw basket backpack.",
        "Unlocks the Stone Axe and Stone Hammer.",
        "Unlocks the Flint Spear, Flint Knife and Flint Pickaxe.",
        "Unlocks building the Tent and Leaf Bedroll.",
    ],
    function () {
        refreshUnlockedContent();
    }
);

// Loom and the linen set are gated behind a separate multi-level technology
// unlocked by maxing Survival 101. Research cost grows by 20% per level and is
// rounded up to a whole research point (levels 1-4 are 6000/7200/8640/10368).
const LINEN_WORKS_TECHNOLOGY = new Technology(
    "Linen works",
    "Turn plant fibers into linen cloth and tailor the whole linen set. Level 1 unlocks the Loom; further levels unlock linen clothing.<br>Requires: Survival 101 level 9, Autism level 4 (+2 per level)",
    function (level) {
        return Math.ceil(6000 * Math.pow(1.2, level));
    },
    "knowledgelinenworks",
    function (technology) {
        return SURVIVAL_101_TECHNOLOGY.level >= 9
            && player.autism.lvl >= 4 + 2 * technology.level;
    },
    null,
    4,
    [
        "Unlocks building the Loom and Auto loom (Auto loom also requires TinkerZZZ level 3). The Loom enables Make linen cloth on a tile.",
        "Unlocks linen shirt, linen trousers, linen leggings and linen boots.",
        "Unlocks the rest of the linen clothing set: linen pants, linen hood, linen mask, linen necklace, linen shoulderpads, linen cloak, linen belt, linen glove I, linen wristband I and linen anklet I.",
        "Unlocks the Linen Pouch and Linen Basket Backpack.",
    ],
    function () {
        refreshUnlockedContent();
    }
);

const BUILDINGS_TECHNOLOGY = new Technology(
    "Buildings",
    "endless wandering would be tiresome. why wont to settle down?",
    function (level) {
        return 100000 + 10000 * level;
    },
    "knowledgebuildings",
    function (technology) {
        return player.autism.lvl >= 10 + technology.level * 5
            && SURVIVAL_101_TECHNOLOGY.level >= 9;
    },
    null,
    4,
    [
        "Unlocks building the Stone house.",
        "Unlocks building the Log cabin.",
        "Unlocks building the Stone shed.",
        "Unlocks building the Clay House.",
    ],
    function () {
        refreshUnlockedContent();
    }
);

// Dwarf works gates the Smelter and every metalworking branch. The research
// cost multiplies by 1.5 per level and rounds up to a whole research point
// (levels 1-6 cost 50000, 75000, 112500, 168750, 253125 and 379688).
// Level 1 unlocks the Smelter and Copper; levels 2-6 unlock Tin, Bronze,
// Iron, Steel and Gold in that order. Bronze and Steel have no smelting action
// yet, so their levels unlock their existing part and clock-gear recipes.
const DWARF_WORKS_TECHNOLOGY = new Technology(
    "Dwarf works",
    "Build a proper dwarven smelter and work every metal in the known world. Level 1 unlocks the Smelter and Copper; each further level unlocks another metal.<br>Requires: Buildings level 1, Autism level 10 (+5 per level)",
    function (level) {
        return Math.ceil(50000 * Math.pow(1.5, level));
    },
    "knowledgedwarfworks",
    function (technology) {
        return BUILDINGS_TECHNOLOGY.level >= 1
            && player.autism.lvl >= 10 + 5 * technology.level;
    },
    null,
    6,
    [
        "Unlocks building the Smelter, Smelt Copper, copper metal parts, copper clock gears, Heat Units and fuel burning.",
        "Unlocks Smelt Tin, tin metal parts and tin clock gears.",
        "Unlocks existing bronze metalworking: bronze metal parts and bronze clock gears (no bronze smelting action exists yet).",
        "Unlocks Smelt Iron, iron metal parts and iron clock gears.",
        "Unlocks existing steel metalworking: steel metal parts and steel clock gears (no steel smelting action exists yet).",
        "Unlocks Smelt Gold, gold metal parts and gold clock gears.",
    ],
    function () {
        refreshUnlockedContent();
    }
);

// Ass fashion gates the 16 ass leather clothing recipes (assleather-*). It
// matches Linen works with 4 levels and costs ten times as much research
// (60000 * 1.2^level rounded up: 60000/72000/86400/103680). Level 1 unlocks
// the basic garments, level 2 the advanced garments, level 3 the accessories
// and level 4 the containers. Requires Linen works at max level and a fixed
// Autism level of 12 for every level.
const ASS_FASHION_TECHNOLOGY = new Technology(
    "Ass fashion",
    "Stitch ass leather into a full clothing set. Each level unlocks another group of ass leather pieces.<br>Requires: Linen works level 4, Autism level 12",
    function (level) {
        return Math.ceil(60000 * Math.pow(1.2, level));
    },
    "knowledgeassfashion",
    function () {
        return LINEN_WORKS_TECHNOLOGY.level >= LINEN_WORKS_TECHNOLOGY.maxLevel
            && player.autism.lvl >= 12;
    },
    null,
    4,
    [
        "Unlocks ass leather shirt, trousers, leggings and boots.",
        "Unlocks ass leather pants, hood, mask and necklace.",
        "Unlocks the rest of the ass leather clothing set: shoulderpads, cloak, belt, glove I, wristband I and anklet I.",
        "Unlocks the Ass Leather Pouch and Ass Leather Basket Backpack.",
    ],
    function () {
        refreshUnlockedContent();
    }
);

// Noble stilistic gates the 16 gilded clothing recipes (gilded-*). It uses the
// same 4 levels, research cost curve and unlock grouping as Ass fashion. It
// requires Linen works at max level, Dwarf works level 6 (Gold) and a fixed
// Autism level of 25 for every level.
const NOBLE_STILISTIC_TECHNOLOGY = new Technology(
    "Noble stilistic",
    "Tailor gilded cloth into noble clothing. Each level unlocks another group of gilded pieces.<br>Requires: Linen works level 4, Dwarf works level 6 (Gold), Autism level 25",
    function (level) {
        return Math.ceil(60000 * Math.pow(1.2, level));
    },
    "knowledgenoblestilistic",
    function () {
        return LINEN_WORKS_TECHNOLOGY.level >= LINEN_WORKS_TECHNOLOGY.maxLevel
            && DWARF_WORKS_TECHNOLOGY.level >= 6
            && player.autism.lvl >= 25;
    },
    null,
    4,
    [
        "Unlocks gilded shirt, trousers, leggings and boots.",
        "Unlocks gilded pants, hood, mask and necklace.",
        "Unlocks the rest of the gilded clothing set: shoulderpads, cloak, belt, glove I, wristband I and anklet I.",
        "Unlocks the Gilded Pouch and Gilded Basket Backpack.",
    ],
    function () {
        refreshUnlockedContent();
    }
);

// TinkerZZZ extends Dwarf works into repairing and automating mechanisms. The
// only existing "Gear" crafting content is the Make Wooden Gears action that
// carves Wooden Planks into Wooden Gears (metal clock gears already belong to
// Dwarf works), so level 1 gates that action. Level 2 gates the Water Wheel
// and Wind Wheel; level 3 gates the four automatic production buildings. The
// research cost is a constant 500,000 points for every level, while Autism
// scales by 5 per level (30, 35, 40).
const TINKERZZZ_TECHNOLOGY = new Technology(
    "TinkerZZZ",
    "Tinker with gears, wheels and self-turning workshop machinery. Level 1 unlocks Gear crafting, level 2 unlocks Water Wheel and Wind Wheel, level 3 unlocks Auto millstone, Auto loom, Auto oil press and Auto spindle.<br>Requires: Dwarf works level 5, Autism level 30 (+5 per level)",
    function () {
        return 500000;
    },
    "knowledgetinkerzzz",
    function (technology) {
        return DWARF_WORKS_TECHNOLOGY.level >= 5
            && player.autism.lvl >= 30 + 5 * technology.level;
    },
    null,
    3,
    [
        "Unlocks crafting Gear: the Make Wooden Gears action turns Wooden Planks into Wooden Gears.",
        "Unlocks building the Water Wheel and Wind Wheel.",
        "Unlocks building the automatic buildings Auto millstone, Auto loom, Auto oil press and Auto spindle.",
    ],
    function () {
        refreshUnlockedContent();
    }
);

// Quartermister smithing targets. Heat Units and bars unlock first, then every
// Copper part, then the same part order for the remaining metals.
const QUARTERMISTER_SMITHING_TARGETS = (function () {
    const targets = [];

    function addTarget(id, name, resourceId, actionId, actionLabel) {
        targets.push({
            id: id,
            name: name,
            resourceId: resourceId,
            actionId: actionId,
            actionLabel: actionLabel,
        });
    }

    function addPartTarget(metal, part) {
        addTarget(
            metal.name + part.actionName.replace(/\s+/g, ""),
            metal.name + " " + part.outputName,
            metal.ids[part.partIndex],
            "make" + metal.name.toLowerCase() + part.key,
            "Make " + metal.name + " " + part.actionName
        );
    }

    addTarget("HeatUnits", "Heat Units", RESOURCE_IDS.HEAT_UNITS,
        "makeheatunits", "Make Heat Units");

    // Bronze and Steel bars have no smelting actions yet, so their targets and
    // part targets stay unavailable until those actions are added.
    SMITHING_METALS.forEach(function (metal) {
        addTarget(
            metal.name + "Bar",
            metal.name + " Bar",
            metal.barId,
            "smelt" + metal.name.toLowerCase(),
            "Smelt " + metal.name
        );
    });

    const copper = SMITHING_METALS.filter(function (metal) {
        return metal.name === "Copper";
    })[0];
    if (copper) {
        SMITHING_PART_RECIPES.forEach(function (part) {
            addPartTarget(copper, part);
        });
    }

    SMITHING_METALS.forEach(function (metal) {
        if (metal.name === "Copper") return;
        SMITHING_PART_RECIPES.forEach(function (part) {
            addPartTarget(metal, part);
        });
    });

    addTarget("QuickLime", "Quick Lime", RESOURCE_IDS.QUICK_LIME,
        "makequicklime", "Make quick lime");
    addTarget("GildedCloth", "Gilded Cloth", RESOURCE_IDS.GILDED_CLOTH,
        "makegildedcloth", "Make gilded cloth");

    addTarget("WoodenGears", "Wooden Gears", RESOURCE_IDS.WOODEN_GEARS,
        "makewoodengears", "Make Wooden Gears");

    SMITHING_METALS.forEach(function (metal) {
        addTarget(
            metal.name + "ClockGears",
            metal.name + " Clock Gears",
            metal.clockGearId,
            "make" + metal.name.toLowerCase() + "clockgears",
            "Make " + metal.name + " Clock Gears"
        );
    });

    return targets;
})();

const QUARTERMISTER_LEVEL_DESCRIPTIONS = [
    "Unlocks Manage Resources in Habits. Sticks target uses Forage.",
    "Adds Leaves target. Uses Forage.",
    "Adds Stones target. Uses Mining.",
    "Adds Fibers target. Uses Make fibers.",
    "Adds Shafts target. Uses Make shafts.",
    "Adds Handles target. Uses Make handles.",
    "Adds Planks target. Uses Make planks.",
    "Adds Wooden beams target. Uses Make wooden beams.",
].concat(QUARTERMISTER_SMITHING_TARGETS.map(function (target) {
    return "Adds " + target.name + " target. Uses " + target.actionLabel + ".";
}));

const QUARTERMISTER_TECHNOLOGY = new Technology(
    "Quartermister",
    "Automate gathering and processing of basic resources. Each level adds a new resource target in Habits.<br>Requires: Harvest the yummies level 1, Autism level 15 (+5 per level)",
    100000,
    "habitquartermister",
    function (technology) {
        return HARVEST_THE_YUMMIES_TECHNOLOGY.level >= 1
            && player.autism.lvl >= 15 + 5 * technology.level;
    },
    null,
    8 + QUARTERMISTER_SMITHING_TARGETS.length,
    QUARTERMISTER_LEVEL_DESCRIPTIONS,
    function () {
        if (typeof updateHabitVisibility === "function") updateHabitVisibility();
        if (typeof updateHabitSettings === "function") updateHabitSettings();
        if (typeof refreshActionButtons === "function") refreshActionButtons();
    }
);

const MULTI_TILE_MACRO_TECHNOLOGY = new Technology(
    "MultiTileMacro",
    "Teach the character to work across nearby tiles instead of standing still. Unlocks the TileHabits section in Habits.<br>Requires: Quartermister level 8",
    function (level) {
        return 200000 * Math.pow(2, level);
    },
    "habitmultitilemacro",
    function () {
        return QUARTERMISTER_TECHNOLOGY.level >= 8;
    },
    null,
    4,
    [
        "Unlocks TileHabit Explore: fully explores the current tile, then travels to the nearest unfinished tile.",
        "Unlocks TileHabit FoodBringer: harvests ripe trees here, or travels to the nearest scouted tile with ripe trees.",
        "Unlocks TileHabit Deforester: cuts trees here, or travels to the nearest tile with trees. Requires Chopping power.",
        "Unlocks TileHabit RoadBuilder: builds Stone roads on the current tile, or travels to the nearest discovered tile with EmptySpace and no road.",
    ],
    function () {
        if (typeof updateHabitVisibility === "function") updateHabitVisibility();
        if (typeof updateHabitSettings === "function") updateHabitSettings();
        if (typeof refreshActionButtons === "function") refreshActionButtons();
        if (typeof updateTechnologyButtons === "function") updateTechnologyButtons();
    }
);

// Rob Robin resource targets. Every option maps to a real gathering action and
// to the tile space that can actually yield it, so the behaviour never asks for
// a resource that cannot spawn on a matching tile.
const ROB_ROBIN_SLOT_OPTIONS = [
    {
        id: "wood",
        name: "Wooden logs (trees)",
        resourceId: RESOURCE_IDS.WOODEN_LOGS,
        actionId: "cuttree",
        tree: true,
        space: ["Tree"],
        description: "Forest and other tree tiles: chop trees into Wooden logs.",
    },
    {
        id: "clay",
        name: "Clay",
        resourceId: RESOURCE_IDS.CLAY,
        actionId: "dig",
        space: ["Clay"],
        description: "Clay tiles: dig Clay.",
    },
    {
        id: "sand",
        name: "Sand",
        resourceId: RESOURCE_IDS.SAND,
        actionId: "dig",
        space: ["Sand"],
        description: "Beach, Desert, Winter Beach and Oasis tiles: dig Sand.",
    },
    {
        id: "iron_ore",
        name: "Iron Ore",
        resourceId: RESOURCE_IDS.IRON_ORE,
        actionId: "mining",
        space: ["Iron"],
        description: "Iron tiles: mine Iron Ore.",
    },
    {
        id: "copper_ore",
        name: "Copper Ore",
        resourceId: RESOURCE_IDS.COPPER_ORE,
        actionId: "mining",
        space: ["Copper"],
        description: "Copper tiles: mine Copper Ore.",
    },
    {
        id: "tin_ore",
        name: "Tin Ore",
        resourceId: RESOURCE_IDS.TIN_ORE,
        actionId: "mining",
        space: ["Tin"],
        description: "Tin tiles: mine Tin Ore.",
    },
    {
        id: "gold_ore",
        name: "Gold Ore",
        resourceId: RESOURCE_IDS.GOLD_ORE,
        actionId: "mining",
        space: ["Gold"],
        description: "Gold tiles: mine Gold Ore.",
    },
    {
        id: "marble",
        name: "Marble Slabs",
        resourceId: RESOURCE_IDS.MARBLE_SLAB,
        actionId: "mining",
        space: ["Marble"],
        description: "Marble tiles: mine Marble Slabs.",
    },
    {
        id: "obsidian",
        name: "Obsidian Chunks",
        resourceId: RESOURCE_IDS.OBSIDIAN_CHUNKS,
        actionId: "mining",
        space: ["Obsidian", "Magma"],
        description: "Obsidian and Volcano tiles: mine Obsidian Chunks.",
    },
    {
        id: "corals",
        name: "Corals",
        resourceId: RESOURCE_IDS.CORALS,
        actionId: "mining",
        space: ["Coral"],
        description: "Coral tiles: mine Corals.",
    },
    {
        id: "rocks",
        name: "Rocks",
        resourceId: RESOURCE_IDS.ROCKS,
        actionId: "mining",
        space: ["Rock"],
        description: "Rocky tiles: mine Rocks.",
    },
    {
        id: "ice",
        name: "Ice",
        resourceId: RESOURCE_IDS.ICE,
        actionId: "mining",
        space: ["Ice"],
        description: "Iceberg tiles: mine Ice.",
    },
    {
        id: "fertile_soil",
        name: "Fertile Soil",
        resourceId: RESOURCE_IDS.FERTILE_SOIL,
        actionId: "dig",
        space: ["FertileLand"],
        description: "Tiles with fertile land: dig Fertile Soil.",
    },
    {
        id: "peat",
        name: "Peat",
        resourceId: RESOURCE_IDS.PEAT,
        actionId: "dig",
        space: ["Swamp"],
        description: "Swamp tiles: dig Peat.",
    },
    {
        id: "tar",
        name: "Tar",
        resourceId: RESOURCE_IDS.TAR,
        actionId: "dig",
        space: ["Tar"],
        description: "Tar tiles: dig Tar.",
    },
];

function getRobRobinOption(optionId) {
    return ROB_ROBIN_SLOT_OPTIONS.find(function (option) {
        return option.id === optionId;
    }) || null;
}

function getRobRobinLevel() {
    if (typeof ROB_ROBIN_TECHNOLOGY === "undefined"
        || !ROB_ROBIN_TECHNOLOGY) {
        return 0;
    }
    return Math.max(0, Math.floor(Number(ROB_ROBIN_TECHNOLOGY.level) || 0));
}

// Each level adds one gather slot. MultiTileMacro gates the unlock, Autism
// level 60 (doubled per level) gates every further level, and every further
// level doubles the research cost, so the slot count keeps growing with the
// research spent.
const ROB_ROBIN_TECHNOLOGY = new Technology(
    "Rob Robin",
    "Send a robin to collect the resources you choose. Each level adds one Rob Robin slot in Habits.<br>Requires: MultiTileMacro level 3, Autism level 60 (x2 per level). Costs 2,000,000 research points at level 1, doubled for each next level.",
    function (level) {
        return 2000000 * Math.pow(2, level);
    },
    "habitrobrobin",
    function (technology) {
        return MULTI_TILE_MACRO_TECHNOLOGY.level >= 3
            && player.autism.lvl >= 60 * Math.pow(2, technology.level);
    },
    null,
    Infinity,
    function () {
        return "Unlocks 1 Rob Robin slot. Sets the target resource and amount for a slot in Habits. Requires Autism level 60 (x2 per level). Cost: 2,000,000 research points at level 1, doubled for each next level.";
    },
    function () {
        if (typeof renderHabitCategories === "function") renderHabitCategories();
        if (typeof updateHabitVisibility === "function") updateHabitVisibility();
        if (typeof updateHabitSettings === "function") updateHabitSettings();
        if (typeof updateBehaviorSummary === "function") updateBehaviorSummary();
        if (typeof refreshActionButtons === "function") refreshActionButtons();
        if (typeof updateTechnologyButtons === "function") updateTechnologyButtons();
    }
);

const SALEM_CHIZO_TECHNOLOGY = new Technology(
    "SalemChizo",
    "Automatically start construction of assigned buildings on every tile. Each level unlocks one Auto building slot.<br>Requires: MultiTileMacro level 1, Autism level 50 (x2 per level)",
    function (level) { return 1000000 * Math.pow(2, level); },
    "habitsalemchizo",
    function (technology) {
        return MULTI_TILE_MACRO_TECHNOLOGY.level >= 1
            && player.autism.lvl >= 50 * Math.pow(2, technology.level);
    },
    null,
    Infinity,
    function () { return "Unlocks 1 Auto building slot."; },
    function () {
        if (typeof renderHabitCategories === "function") renderHabitCategories();
        if (typeof updateHabitVisibility === "function") updateHabitVisibility();
        if (typeof updateHabitSettings === "function") updateHabitSettings();
        if (typeof updateBehaviorSummary === "function") updateBehaviorSummary();
        if (typeof refreshActionButtons === "function") refreshActionButtons();
        if (typeof updateTechnologyButtons === "function") updateTechnologyButtons();
    }
);

const TECHNOLOGIES = [LAZY_BASICS_TECHNOLOGY, COZY_SCIENCE_TECHNOLOGY, DIET_BASICS_TECHNOLOGY, HARVEST_THE_YUMMIES_TECHNOLOGY, FAUNA_BULLY_TECHNOLOGY, QUARTERMISTER_TECHNOLOGY, MULTI_TILE_MACRO_TECHNOLOGY, ROB_ROBIN_TECHNOLOGY, SALEM_CHIZO_TECHNOLOGY, SCIENTIFIC_PLANS_TECHNOLOGY, BULKY_SCIENCE_TECHNOLOGY, SKILL_POTENTIAL_TECHNOLOGY, NOT_SO_WORTHLESS_TECHNOLOGY, SURVIVAL_101_TECHNOLOGY, LINEN_WORKS_TECHNOLOGY, BUILDINGS_TECHNOLOGY, DWARF_WORKS_TECHNOLOGY, ASS_FASHION_TECHNOLOGY, NOBLE_STILISTIC_TECHNOLOGY, TINKERZZZ_TECHNOLOGY];

// --- unified content unlocks ------------------------------------------------
// Every gated crafting recipe, building and action declares its technology
// requirement once, here. Craft, build and action code all ask these helpers,
// so a new gate only needs one entry instead of a check in every system.
const CONTENT_UNLOCK_TECHNOLOGIES = Object.freeze({
    survival101: SURVIVAL_101_TECHNOLOGY,
    linenworks: LINEN_WORKS_TECHNOLOGY,
    buildings: BUILDINGS_TECHNOLOGY,
    dwarfworks: DWARF_WORKS_TECHNOLOGY,
    assfashion: ASS_FASHION_TECHNOLOGY,
    noblestilistic: NOBLE_STILISTIC_TECHNOLOGY,
    tinkerzzz: TINKERZZZ_TECHNOLOGY,
});

const CONTENT_UNLOCK_REQUIREMENTS = Object.freeze({
    // Survival 101: crafting
    "craft:kebob-on-stick": Object.freeze({ technology: "survival101", level: 3 }),
    "craft:leaf-shirt": Object.freeze({ technology: "survival101", level: 4 }),
    "craft:leaf-trousers": Object.freeze({ technology: "survival101", level: 4 }),
    "craft:leaf-leggings": Object.freeze({ technology: "survival101", level: 4 }),
    "craft:leaf-boots": Object.freeze({ technology: "survival101", level: 4 }),
    "craft:leaf-of-nature": Object.freeze({ technology: "survival101", level: 5 }),
    "craft:leaf-hood": Object.freeze({ technology: "survival101", level: 5 }),
    "craft:leaf-mask": Object.freeze({ technology: "survival101", level: 5 }),
    "craft:leaf-necklace": Object.freeze({ technology: "survival101", level: 5 }),
    "craft:leaf-shoulderpads": Object.freeze({ technology: "survival101", level: 5 }),
    "craft:leaf-cloak": Object.freeze({ technology: "survival101", level: 5 }),
    "craft:leaf-belt": Object.freeze({ technology: "survival101", level: 5 }),
    "craft:leaf-glove-i": Object.freeze({ technology: "survival101", level: 5 }),
    "craft:leaf-wristband-i": Object.freeze({ technology: "survival101", level: 5 }),
    "craft:leaf-anklet-i": Object.freeze({ technology: "survival101", level: 5 }),
    "craft:leaf-survival-pounch": Object.freeze({ technology: "survival101", level: 6 }),
    "craft:leaf-straw-basket-backpack": Object.freeze({ technology: "survival101", level: 6 }),
    "craft:stone-axe": Object.freeze({ technology: "survival101", level: 7 }),
    "craft:stone-hammer": Object.freeze({ technology: "survival101", level: 7 }),
    "craft:flint-spear": Object.freeze({ technology: "survival101", level: 8 }),
    "craft:flint-knife": Object.freeze({ technology: "survival101", level: 8 }),
    "craft:flint-pickaxe": Object.freeze({ technology: "survival101", level: 8 }),
    // Survival 101: buildings and actions
    "building:campfire": Object.freeze({ technology: "survival101", level: 2 }),
    "building:tent": Object.freeze({ technology: "survival101", level: 9 }),
    "building:leaf-bedroll": Object.freeze({ technology: "survival101", level: 9 }),
    "action:makefibers": Object.freeze({ technology: "survival101", level: 1 }),
    // Linen works: looms, linen production and the linen clothing set
    "building:loom": Object.freeze({ technology: "linenworks", level: 1 }),
    // Auto loom keeps its original Linen works requirement and also requires
    // TinkerZZZ level 3, like the other automatic production buildings.
    "building:auto-loom": Object.freeze({
        technology: "tinkerzzz",
        level: 3,
        also: Object.freeze([
            Object.freeze({ technology: "linenworks", level: 1 }),
        ]),
    }),
    "action:makelinencloth": Object.freeze({ technology: "linenworks", level: 1 }),
    "action:makegildedcloth": Object.freeze({ technology: "linenworks", level: 1 }),
    "craft:linen-shirt": Object.freeze({ technology: "linenworks", level: 2 }),
    "craft:linen-trousers": Object.freeze({ technology: "linenworks", level: 2 }),
    "craft:linen-leggings": Object.freeze({ technology: "linenworks", level: 2 }),
    "craft:linen-boots": Object.freeze({ technology: "linenworks", level: 2 }),
    "craft:linen-pants": Object.freeze({ technology: "linenworks", level: 3 }),
    "craft:linen-hood": Object.freeze({ technology: "linenworks", level: 3 }),
    "craft:linen-mask": Object.freeze({ technology: "linenworks", level: 3 }),
    "craft:linen-necklace": Object.freeze({ technology: "linenworks", level: 3 }),
    "craft:linen-shoulderpads": Object.freeze({ technology: "linenworks", level: 3 }),
    "craft:linen-cloak": Object.freeze({ technology: "linenworks", level: 3 }),
    "craft:linen-belt": Object.freeze({ technology: "linenworks", level: 3 }),
    "craft:linen-glove-i": Object.freeze({ technology: "linenworks", level: 3 }),
    "craft:linen-wristband-i": Object.freeze({ technology: "linenworks", level: 3 }),
    "craft:linen-anklet-i": Object.freeze({ technology: "linenworks", level: 3 }),
    "craft:linen-pouch": Object.freeze({ technology: "linenworks", level: 4 }),
    "craft:linen-basket-backpack": Object.freeze({ technology: "linenworks", level: 4 }),
    // Buildings technology: houses
    "building:stone-house": Object.freeze({ technology: "buildings", level: 1 }),
    "building:log-cabin": Object.freeze({ technology: "buildings", level: 2 }),
    "building:stone-shed": Object.freeze({ technology: "buildings", level: 3 }),
    "building:clay-house": Object.freeze({ technology: "buildings", level: 4 }),
    // Dwarf works: Smelter, heat and all metalworking actions. Metal order is
    // Copper (level 1), Tin (2), Bronze (3), Iron (4), Steel (5), Gold (6).
    // Bronze and Steel have no smelting actions yet; their existing part and
    // clock-gear actions are gated at their levels instead.
    "building:smelter": Object.freeze({ technology: "dwarfworks", level: 1 }),
    "action:makeheatunits": Object.freeze({ technology: "dwarfworks", level: 1 }),
    "action:burnbranches": Object.freeze({ technology: "dwarfworks", level: 1 }),
    "action:burnleaves": Object.freeze({ technology: "dwarfworks", level: 1 }),
    "action:burnsticks": Object.freeze({ technology: "dwarfworks", level: 1 }),
    "action:burngrass": Object.freeze({ technology: "dwarfworks", level: 1 }),
    "action:burnpeat": Object.freeze({ technology: "dwarfworks", level: 1 }),
    "action:burncoal": Object.freeze({ technology: "dwarfworks", level: 1 }),
    "action:burntar": Object.freeze({ technology: "dwarfworks", level: 1 }),
    "action:smeltcopper": Object.freeze({ technology: "dwarfworks", level: 1 }),
    "action:makecoppernails": Object.freeze({ technology: "dwarfworks", level: 1 }),
    "action:makecopperrivets": Object.freeze({ technology: "dwarfworks", level: 1 }),
    "action:makecoppertubes": Object.freeze({ technology: "dwarfworks", level: 1 }),
    "action:makecopperplates": Object.freeze({ technology: "dwarfworks", level: 1 }),
    "action:makecopperchain": Object.freeze({ technology: "dwarfworks", level: 1 }),
    "action:makecopperclockgears": Object.freeze({ technology: "dwarfworks", level: 1 }),
    "action:smelttin": Object.freeze({ technology: "dwarfworks", level: 2 }),
    "action:maketinnails": Object.freeze({ technology: "dwarfworks", level: 2 }),
    "action:maketinrivets": Object.freeze({ technology: "dwarfworks", level: 2 }),
    "action:maketintubes": Object.freeze({ technology: "dwarfworks", level: 2 }),
    "action:maketinplates": Object.freeze({ technology: "dwarfworks", level: 2 }),
    "action:maketinchain": Object.freeze({ technology: "dwarfworks", level: 2 }),
    "action:maketinclockgears": Object.freeze({ technology: "dwarfworks", level: 2 }),
    "action:makebronzenails": Object.freeze({ technology: "dwarfworks", level: 3 }),
    "action:makebronzerivets": Object.freeze({ technology: "dwarfworks", level: 3 }),
    "action:makebronzetubes": Object.freeze({ technology: "dwarfworks", level: 3 }),
    "action:makebronzeplates": Object.freeze({ technology: "dwarfworks", level: 3 }),
    "action:makebronzechain": Object.freeze({ technology: "dwarfworks", level: 3 }),
    "action:makebronzeclockgears": Object.freeze({ technology: "dwarfworks", level: 3 }),
    "action:smeltiron": Object.freeze({ technology: "dwarfworks", level: 4 }),
    "action:makeironnails": Object.freeze({ technology: "dwarfworks", level: 4 }),
    "action:makeironrivets": Object.freeze({ technology: "dwarfworks", level: 4 }),
    "action:makeirontubes": Object.freeze({ technology: "dwarfworks", level: 4 }),
    "action:makeironplates": Object.freeze({ technology: "dwarfworks", level: 4 }),
    "action:makeironchain": Object.freeze({ technology: "dwarfworks", level: 4 }),
    "action:makeironclockgears": Object.freeze({ technology: "dwarfworks", level: 4 }),
    "action:makesteelnails": Object.freeze({ technology: "dwarfworks", level: 5 }),
    "action:makesteelrivets": Object.freeze({ technology: "dwarfworks", level: 5 }),
    "action:makesteeltubes": Object.freeze({ technology: "dwarfworks", level: 5 }),
    "action:makesteelplates": Object.freeze({ technology: "dwarfworks", level: 5 }),
    "action:makesteelchain": Object.freeze({ technology: "dwarfworks", level: 5 }),
    "action:makesteelclockgears": Object.freeze({ technology: "dwarfworks", level: 5 }),
    "action:smeltgold": Object.freeze({ technology: "dwarfworks", level: 6 }),
    "action:makegoldnails": Object.freeze({ technology: "dwarfworks", level: 6 }),
    "action:makegoldrivets": Object.freeze({ technology: "dwarfworks", level: 6 }),
    "action:makegoldtubes": Object.freeze({ technology: "dwarfworks", level: 6 }),
    "action:makegoldplates": Object.freeze({ technology: "dwarfworks", level: 6 }),
    "action:makegoldchain": Object.freeze({ technology: "dwarfworks", level: 6 }),
    "action:makegoldclockgears": Object.freeze({ technology: "dwarfworks", level: 6 }),
    // Ass fashion: ass leather clothing set. Level 1 basic garments, level 2
    // advanced garments, level 3 accessories and level 4 containers.
    "craft:assleather-shirt": Object.freeze({ technology: "assfashion", level: 1 }),
    "craft:assleather-trousers": Object.freeze({ technology: "assfashion", level: 1 }),
    "craft:assleather-leggings": Object.freeze({ technology: "assfashion", level: 1 }),
    "craft:assleather-boots": Object.freeze({ technology: "assfashion", level: 1 }),
    "craft:assleather-pants": Object.freeze({ technology: "assfashion", level: 2 }),
    "craft:assleather-hood": Object.freeze({ technology: "assfashion", level: 2 }),
    "craft:assleather-mask": Object.freeze({ technology: "assfashion", level: 2 }),
    "craft:assleather-necklace": Object.freeze({ technology: "assfashion", level: 2 }),
    "craft:assleather-shoulderpads": Object.freeze({ technology: "assfashion", level: 3 }),
    "craft:assleather-cloak": Object.freeze({ technology: "assfashion", level: 3 }),
    "craft:assleather-belt": Object.freeze({ technology: "assfashion", level: 3 }),
    "craft:assleather-glove-i": Object.freeze({ technology: "assfashion", level: 3 }),
    "craft:assleather-wristband-i": Object.freeze({ technology: "assfashion", level: 3 }),
    "craft:assleather-anklet-i": Object.freeze({ technology: "assfashion", level: 3 }),
    "craft:assleather-pouch": Object.freeze({ technology: "assfashion", level: 4 }),
    "craft:assleather-basket-backpack": Object.freeze({ technology: "assfashion", level: 4 }),
    // Noble stilistic: gilded clothing set with the same level grouping.
    "craft:gilded-shirt": Object.freeze({ technology: "noblestilistic", level: 1 }),
    "craft:gilded-trousers": Object.freeze({ technology: "noblestilistic", level: 1 }),
    "craft:gilded-leggings": Object.freeze({ technology: "noblestilistic", level: 1 }),
    "craft:gilded-boots": Object.freeze({ technology: "noblestilistic", level: 1 }),
    "craft:gilded-pants": Object.freeze({ technology: "noblestilistic", level: 2 }),
    "craft:gilded-hood": Object.freeze({ technology: "noblestilistic", level: 2 }),
    "craft:gilded-mask": Object.freeze({ technology: "noblestilistic", level: 2 }),
    "craft:gilded-necklace": Object.freeze({ technology: "noblestilistic", level: 2 }),
    "craft:gilded-shoulderpads": Object.freeze({ technology: "noblestilistic", level: 3 }),
    "craft:gilded-cloak": Object.freeze({ technology: "noblestilistic", level: 3 }),
    "craft:gilded-belt": Object.freeze({ technology: "noblestilistic", level: 3 }),
    "craft:gilded-glove-i": Object.freeze({ technology: "noblestilistic", level: 3 }),
    "craft:gilded-wristband-i": Object.freeze({ technology: "noblestilistic", level: 3 }),
    "craft:gilded-anklet-i": Object.freeze({ technology: "noblestilistic", level: 3 }),
    "craft:gilded-pouch": Object.freeze({ technology: "noblestilistic", level: 4 }),
    "craft:gilded-basket-backpack": Object.freeze({ technology: "noblestilistic", level: 4 }),
    // TinkerZZZ: level 1 Gear crafting (Make Wooden Gears), level 2 wheels
    // and level 3 automatic production buildings.
    "action:makewoodengears": Object.freeze({ technology: "tinkerzzz", level: 1 }),
    "building:water-wheel": Object.freeze({ technology: "tinkerzzz", level: 2 }),
    "building:wind-wheel": Object.freeze({ technology: "tinkerzzz", level: 2 }),
    "building:auto-millstone": Object.freeze({ technology: "tinkerzzz", level: 3 }),
    "building:auto-oil-press": Object.freeze({ technology: "tinkerzzz", level: 3 }),
    "building:auto-spindle": Object.freeze({ technology: "tinkerzzz", level: 3 }),
});

function getContentUnlockRequirement(contentType, contentId) {
    if (!contentType || !contentId) return null;
    return CONTENT_UNLOCK_REQUIREMENTS[String(contentType) + ":" + String(contentId)]
        || null;
}

function getContentUnlockTechnology(technologyKey) {
    return CONTENT_UNLOCK_TECHNOLOGIES[technologyKey] || null;
}

function meetsContentUnlockRequirement(requirement) {
    if (!requirement) return true;
    const entries = [requirement].concat(
        Array.isArray(requirement.also) ? requirement.also : []
    );
    return entries.every(function (entry) {
        if (!entry) return true;
        const technology = getContentUnlockTechnology(entry.technology);
        if (!technology) return false;
        const currentLevel = Math.max(0, Number(technology.level) || 0);
        return currentLevel >= Math.max(0, Number(entry.level) || 0);
    });
}

function isContentUnlocked(contentType, contentId) {
    const requirement = getContentUnlockRequirement(contentType, contentId);
    if (!requirement) return true;
    return meetsContentUnlockRequirement(requirement);
}

// Action wrappers share this check so metalworking actions can disappear,
// stop and reject starting while their Dwarf works level is too low.
function isContentActionUnlocked(actionId) {
    if (typeof isContentUnlocked !== "function") return true;
    return isContentUnlocked("action", actionId);
}

// Called when a gating technology gains a level, so open panels immediately
// show the newly unlocked recipes, buildings and actions.
function refreshUnlockedContent() {
    if (typeof renderCraftPanels === "function") renderCraftPanels();
    if (typeof renderBuildPanels === "function") renderBuildPanels();
    if (typeof renderBuildingsPanels === "function") renderBuildingsPanels();
    if (typeof renderHousesPanels === "function") renderHousesPanels();
    if (typeof renderFurniturePanels === "function") renderFurniturePanels();
    if (typeof updateTechnologyVisibility === "function") {
        updateTechnologyVisibility();
    }
    if (typeof refreshTabVisibility === "function") {
        refreshTabVisibility();
    }
    if (typeof updateHabitVisibility === "function") {
        updateHabitVisibility();
    }
    if (typeof updateHabitSettings === "function") {
        updateHabitSettings();
    }
    if (typeof refreshActionButtons === "function") refreshActionButtons();
}

const DIET_AUTO_EAT_MIN_PERCENT = 1;
const DIET_AUTO_EAT_MAX_PERCENT = 100;
const DIET_AUTO_EAT_DEFAULT_PERCENT = 50;
var dietAutoEatThresholdPercent = DIET_AUTO_EAT_DEFAULT_PERCENT;
var dietPriorityStat = "";
var dietAutoCookCategory = "";
var dietAutoCookExtraDishes = 0;
var harvestTreePriorityStat = "";
var numberFormat = "standard";
// Action panel preference: group visible actions into collapsible tag sections.
// When disabled, every visible action is shown in one flat list instead.
var sortActionsByGroups = true;
// Action button preference: show pixel-art icons and allow the responsive
// icon-only layout. When disabled, buttons always show their text only.
var showActionIcons = true;
// Optional click-triggered tooltips. Off by default: hovering still shows
// tooltips. When enabled, a double-click shows an object's tooltip, while
// inventory items need a triple-click because double-click pins/eats them.
var clickTooltipsEnabled = false;
// Cheat-menu display toggle: reveal tabs, technologies and locked recipes,
// but never the action buttons.
var showSpoilers = false;

// Automatic saving uses real time, not game time. The interval is stored per
// save slot together with the rest of the options.
const AUTO_SAVE_DEFAULT_INTERVAL_MINUTES = 5;
const AUTO_SAVE_MIN_INTERVAL_MINUTES = 1;
const AUTO_SAVE_MAX_INTERVAL_MINUTES = 1440;
var autoSaveEnabled = true;
var autoSaveIntervalMinutes = AUTO_SAVE_DEFAULT_INTERVAL_MINUTES;
var autoSaveLastAt = Date.now();
var autoSaveArmed = false;
var activeSaveSlot = 1;

// Automatic Focus may skip at most this many in-game hours per in-game day.
// One simulated second is one in-game minute, so an hour is 60 seconds.
const FOCUS_MAX_SUMMARY_TIME_WARP_MIN_HOURS = 1;
const FOCUS_MAX_SUMMARY_TIME_WARP_MAX_HOURS = 24;
const FOCUS_MAX_SUMMARY_TIME_WARP_DEFAULT_HOURS = 24;
var focusMaxSummaryTimeWarpHours = FOCUS_MAX_SUMMARY_TIME_WARP_DEFAULT_HOURS;

function clampFocusMaxSummaryTimeWarpHours(value) {
    const hours = Math.floor(Number(value));
    if (!Number.isFinite(hours)) {
        return FOCUS_MAX_SUMMARY_TIME_WARP_DEFAULT_HOURS;
    }
    return Math.min(
        FOCUS_MAX_SUMMARY_TIME_WARP_MAX_HOURS,
        Math.max(FOCUS_MAX_SUMMARY_TIME_WARP_MIN_HOURS, hours)
    );
}

function clampAutoSaveIntervalMinutes(value) {
    const minutes = Math.floor(Number(value));
    if (!Number.isFinite(minutes)) return AUTO_SAVE_DEFAULT_INTERVAL_MINUTES;
    return Math.min(
        AUTO_SAVE_MAX_INTERVAL_MINUTES,
        Math.max(AUTO_SAVE_MIN_INTERVAL_MINUTES, minutes)
    );
}
const NUMBER_FORMAT_OPTIONS = Object.freeze([
    Object.freeze({ value: "standard", label: "Standard" }),
    Object.freeze({ value: "suffix", label: "Suffix (1.23K)" }),
    Object.freeze({ value: "scientific", label: "Scientific" }),
    Object.freeze({ value: "engineering", label: "Engineering" }),
]);
const NUMBER_SUFFIX_UNITS = Object.freeze([
    "", "K", "M", "B", "T", "Qa", "Qi", "Sx", "Sp", "Oc", "No", "Dc",
]);
const DIET_AUTO_COOK_CATEGORIES = Object.freeze([
    "soviet",
    "arabic",
    "asian",
    "italian",
    "pizza",
    "shawarma",
]);

function getNumberFormat() {
    return NUMBER_FORMAT_OPTIONS.some(function (option) {
        return option.value === numberFormat;
    }) ? numberFormat : "standard";
}

function formatSuffixNumber(value) {
    const sign = value < 0 ? "-" : "";
    const absolute = Math.abs(value);
    if (!Number.isFinite(absolute)) return String(value);
    if (absolute < 1000) {
        return sign + absolute.toFixed(2);
    }

    let tier = Math.floor(Math.log10(absolute) / 3);
    if (tier >= NUMBER_SUFFIX_UNITS.length) {
        // Past the last suffix tier the scaled mantissa would no longer be
        // readable (for example 4.39e107 became 4.39e+74Dc). Fall back to
        // scientific notation instead of showing a meaningless suffix.
        return formatScientificNumber(value);
    }
    tier = Math.max(0, tier);
    const scaled = absolute / Math.pow(1000, tier);
    return sign + scaled.toFixed(2) + NUMBER_SUFFIX_UNITS[tier];
}

function formatScientificNumber(value) {
    if (!Number.isFinite(value) || value === 0) return String(value);
    return value.toExponential(2);
}

function formatEngineeringNumber(value) {
    if (!Number.isFinite(value) || value === 0) return String(value);
    const sign = value < 0 ? "-" : "";
    const absolute = Math.abs(value);
    let exponent = Math.floor(Math.log10(absolute));
    exponent = Math.floor(exponent / 3) * 3;
    const mantissa = absolute / Math.pow(10, exponent);
    return sign + mantissa.toFixed(2)
        + "e" + (exponent >= 0 ? "+" : "") + exponent;
}

function formatGameNumber(value) {
    const numeric = Number(value);
    if (!Number.isFinite(numeric)) return String(value);
    // Small values keep their exact form in every mode.
    if (numeric >= -1000 && numeric <= 1000) return String(numeric);

    switch (getNumberFormat()) {
        case "suffix":
            return formatSuffixNumber(numeric);
        case "scientific":
            return formatScientificNumber(numeric);
        case "engineering":
            return formatEngineeringNumber(numeric);
        default:
            return String(numeric);
    }
}

function formatDisplayText(text) {
    if (getNumberFormat() === "standard") return String(text);
    return String(text).replace(/-?\d+(?:\.\d+)?/g, function (match, offset, whole) {
        const rest = whole.slice(offset + match.length);
        // Percent values are explicitly excluded from the number format.
        if (/^\s*%/.test(rest)) return match;
        const value = Number(match);
        if (!Number.isFinite(value)) return match;
        return formatGameNumber(value);
    });
}

function formatDisplayMarkup(markup) {
    if (getNumberFormat() === "standard") return markup;
    return String(markup).split(/(<[^>]*>)/).map(function (part) {
        return part.charAt(0) === "<" ? part : formatDisplayText(part);
    }).join("");
}

function formatTextNodes(root) {
    if (!root || getNumberFormat() === "standard") return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode: function (node) {
            const parent = node.parentElement;
            if (!parent) return NodeFilter.FILTER_REJECT;
            const tag = parent.tagName;
            if (tag === "SCRIPT" || tag === "STYLE") {
                return NodeFilter.FILTER_REJECT;
            }
            return /\d/.test(node.nodeValue || "")
                ? NodeFilter.FILTER_ACCEPT
                : NodeFilter.FILTER_REJECT;
        },
    });
    let node = walker.nextNode();
    while (node) {
        const raw = node.nodeValue;
        const formatted = formatDisplayText(raw);
        if (formatted !== raw) node.nodeValue = formatted;
        node = walker.nextNode();
    }
}

// --- ascension / rebirth ---------------------------------------------------
// Ascension state, death handling and the Limbo screen live in limbo.js.

function installNumberFormatHooks() {
    if (typeof HTMLElement === "undefined" || HTMLElement.prototype.numberFormatHooked) {
        return;
    }
    HTMLElement.prototype.numberFormatHooked = true;

    const innerTextDescriptor = Object.getOwnPropertyDescriptor(
        HTMLElement.prototype,
        "innerText"
    );
    if (innerTextDescriptor && innerTextDescriptor.set) {
        Object.defineProperty(HTMLElement.prototype, "innerText", {
            configurable: true,
            enumerable: innerTextDescriptor.enumerable,
            get: innerTextDescriptor.get,
            set: function (value) {
                innerTextDescriptor.set.call(this, formatDisplayText(value));
            },
        });
    }

    const textContentDescriptor = Object.getOwnPropertyDescriptor(
        Node.prototype,
        "textContent"
    );
    if (textContentDescriptor && textContentDescriptor.set) {
        Object.defineProperty(Node.prototype, "textContent", {
            configurable: true,
            enumerable: textContentDescriptor.enumerable,
            get: textContentDescriptor.get,
            set: function (value) {
                textContentDescriptor.set.call(this, formatDisplayText(value));
            },
        });
    }

    const innerHtmlDescriptor = Object.getOwnPropertyDescriptor(
        Element.prototype,
        "innerHTML"
    );
    if (innerHtmlDescriptor && innerHtmlDescriptor.set) {
        Object.defineProperty(Element.prototype, "innerHTML", {
            configurable: true,
            enumerable: innerHtmlDescriptor.enumerable,
            get: innerHtmlDescriptor.get,
            set: function (value) {
                innerHtmlDescriptor.set.call(this, value);
                formatTextNodes(this);
            },
        });
    }

    const originalSetAttribute = Element.prototype.setAttribute;
    Element.prototype.setAttribute = function (name, value) {
        if (String(name).toLowerCase() === "data-tooltip") {
            return originalSetAttribute.call(
                this,
                name,
                formatDisplayMarkup(value)
            );
        }
        return originalSetAttribute.call(this, name, value);
    };
}

function setNumberFormat(value) {
    const next = NUMBER_FORMAT_OPTIONS.some(function (option) {
        return option.value === value;
    }) ? value : "standard";
    numberFormat = next;

    const select = document.getElementById("numberformatselect");
    if (select) select.value = next;

    if (typeof refreshNumberFormatDisplay === "function") {
        refreshNumberFormatDisplay();
    }
}

installNumberFormatHooks();
const HARVEST_TREES_FOCUS_COST = 2;
const HARVEST_COMMUNE_FOCUS_COST = 3;
const HARVEST_COMMUNE_DEFAULT_THRESHOLD_PERCENT = 50;
const HARVEST_COMMUNE_MIN_THRESHOLD_PERCENT = 1;
const HARVEST_COMMUNE_MAX_THRESHOLD_PERCENT = 100;
var harvestCommuneThresholdPercent = HARVEST_COMMUNE_DEFAULT_THRESHOLD_PERCENT;

function clampDietAutoEatThreshold(value) {
    const numeric = Number(value);
    if (!Number.isFinite(numeric)) return DIET_AUTO_EAT_DEFAULT_PERCENT;
    return Math.min(
        DIET_AUTO_EAT_MAX_PERCENT,
        Math.max(DIET_AUTO_EAT_MIN_PERCENT, Math.round(numeric))
    );
}

function getDietAutoEatThresholdPercent() {
    return DIET_BASICS_TECHNOLOGY.level >= 1
        ? clampDietAutoEatThreshold(dietAutoEatThresholdPercent)
        : DIET_AUTO_EAT_DEFAULT_PERCENT;
}

function getDietPriorityStat() {
    return DIET_BASICS_TECHNOLOGY.level >= 2
        && CORE_STAT_NAMES.includes(dietPriorityStat)
        ? dietPriorityStat
        : null;
}

function getDietAutoCookCategory() {
    return DIET_BASICS_TECHNOLOGY.level >= 8
        && DIET_AUTO_COOK_CATEGORIES.includes(dietAutoCookCategory)
        ? dietAutoCookCategory
        : "";
}

function clampDietAutoCookExtraDishes(value) {
    const numeric = Math.floor(Number(value));
    if (!Number.isFinite(numeric) || numeric < 0) return 0;
    return numeric;
}

function getDietAutoCookExtraDishes() {
    return DIET_BASICS_TECHNOLOGY.level >= 10
        ? clampDietAutoCookExtraDishes(dietAutoCookExtraDishes)
        : 0;
}

function setDietAutoCookExtraDishes(value) {
    dietAutoCookExtraDishes = clampDietAutoCookExtraDishes(value);
    return dietAutoCookExtraDishes;
}

function getHarvestTreePriorityStat() {
    return HARVEST_THE_YUMMIES_TECHNOLOGY.level >= 2
        && CORE_STAT_NAMES.includes(harvestTreePriorityStat)
        ? harvestTreePriorityStat
        : null;
}

function isHarvestTreesAutomationEnabled() {
    return HARVEST_THE_YUMMIES_TECHNOLOGY.level >= 1
        && isHabitEnabled("harvestTrees");
}

function clampHarvestCommuneThreshold(value) {
    const numeric = Number(value);
    if (!Number.isFinite(numeric)) {
        return HARVEST_COMMUNE_DEFAULT_THRESHOLD_PERCENT;
    }
    return Math.min(
        HARVEST_COMMUNE_MAX_THRESHOLD_PERCENT,
        Math.max(
            HARVEST_COMMUNE_MIN_THRESHOLD_PERCENT,
            Math.round(numeric)
        )
    );
}

function getHarvestCommuneThresholdPercent() {
    return HARVEST_THE_YUMMIES_TECHNOLOGY.level >= 4
        ? clampHarvestCommuneThreshold(harvestCommuneThresholdPercent)
        : HARVEST_COMMUNE_DEFAULT_THRESHOLD_PERCENT;
}

function isHarvestCommuneAutomationEnabled() {
    return HARVEST_THE_YUMMIES_TECHNOLOGY.level >= 3
        && isHabitEnabled("harvestCommune");
}

// True while the tile still has less search units than the configured share of
// its maximum, which is when Commune with nature is worth starting.
function doesTileNeedHarvestCommune(tile) {
    if (!tile) return false;
    const maxSearchUnits = Math.max(0, Number(tile.maxSearchUnits) || 0);
    if (!(maxSearchUnits > 0)) return false;
    const currentSearchUnits = Math.max(0, Number(tile.hiddenstuff) || 0);
    return currentSearchUnits
        < maxSearchUnits * getHarvestCommuneThresholdPercent() / 100;
}

maxInventory = DEFAULT_MAX_INVENTORY;
var lastUpdate = Date.now();
var currentTile = {
    x: 0,
    y: 0,
    revealed: 0,
    investigated: 0,
    hiddenstuff: 0,
    maxSearchUnits: 0,
    land: {
        trees: 0,
        grass: 0,
        rocks: 0,
        water: 0,
    },
    resourceMultipliers: {},
    space: {
        EmptySpace: 1000,
        RoomSpace: 0,
    },
    harvestedTrees: {},
};
var startX = null;
var startY = null;

function ensureStartCoordinates(x, y) {
    const nextX = Number(x);
    const nextY = Number(y);
    if (Number.isFinite(nextX) && Number.isFinite(nextY)) {
        startX = nextX;
        startY = nextY;
        return;
    }
    if (Number.isFinite(startX) && Number.isFinite(startY)) return;
    if (typeof currentTile !== "undefined" && currentTile) {
        const tileX = Number(currentTile.x);
        const tileY = Number(currentTile.y);
        if (Number.isFinite(tileX) && Number.isFinite(tileY)) {
            startX = tileX;
            startY = tileY;
        }
    }
}

function getStartCoordinates() {
    ensureStartCoordinates();
    return {
        x: Number.isFinite(startX) ? startX : 0,
        y: Number.isFinite(startY) ? startY : 0,
    };
}

function restoreStartCoordinates(savedX, savedY) {
    const nextX = Number(savedX);
    const nextY = Number(savedY);
    if (Number.isFinite(nextX) && Number.isFinite(nextY)) {
        startX = nextX;
        startY = nextY;
        return;
    }
    if (typeof currentTile !== "undefined" && currentTile) {
        const tileX = Number(currentTile.x);
        const tileY = Number(currentTile.y);
        if (Number.isFinite(tileX) && Number.isFinite(tileY)) {
            startX = tileX;
            startY = tileY;
            return;
        }
    }
    startX = 0;
    startY = 0;
}
logLength = DEFAULT_LOG_LENGTH;
maxActions = DEFAULT_MAX_ACTIONS;
actionsCount = maxActions;
searchOpened = 0;
var focusPoints = 0;

var HABIT_CATEGORIES = [
    {
        id: "explore",
        name: "Explore",
        habits: [
            {
                id: "autoRest",
                name: "Auto rest when stamina is low",
                description: "Lazy basics: automatically start resting when stamina is low.",
                requiredLevel: 1,
            },
            {
                id: "searchAfterExplore",
                name: "start searching after explore",
                description: "Lazy basics: automatically start searching after exploration is complete.",
                requiredLevel: 3,
            },
        ],
    },
    {
        id: "science",
        name: "Science",
        habits: [
            {
                id: "daydreamIdle",
                name: "Daydream where is nothing to do",
                description: "Lazy basics: automatically start daydreaming when no timed action is active.",
                requiredLevel: 5,
            },
            {
                id: "autoFocusMana",
                name: "Auto Focus at full mana",
                description: "Lazy basics level 7: automatically use Focus when current mana plus one second of mana regeneration reaches maximum mana. Enabling costs 5 FP; disabling refunds them.",
                requiredLevel: 7,
                defaultEnabled: false,
                focusCost: 5,
            },
            {
                id: "cozyScienceAutoResearch",
                name: "Auto switch to research on selection",
                description: "Cozy science: cancel the current action and start researching when no research is queued.",
                requiredTechnology: "cozyScience",
                requiredLevel: 1,
            },
            {
                id: "cozyScienceAutoNext",
                name: "Auto start cheapest available research",
                description: "Cozy science: after finishing research, automatically start the cheapest available research.",
                requiredTechnology: "cozyScience",
                requiredLevel: 2,
            },
        ],
    },
    {
        id: "diet",
        name: "Diet",
        habits: [
            {
                id: "dietAutoEatThreshold",
                name: "Auto-eat threshold",
                description: "DietBasics: automatically eat when hunger reaches this percentage of maximum hunger. Once started, eating continues until hunger is 0 or no food is left.",
                requiredTechnology: "dietBasics",
                requiredLevel: 1,
                control: "range",
                min: DIET_AUTO_EAT_MIN_PERCENT,
                max: DIET_AUTO_EAT_MAX_PERCENT,
                step: 1,
            },
            {
                id: "dietPriorityStat",
                name: "Priority stat",
                description: "DietBasics level 2: eat food bound to this stat before all other food. Level 6: auto-cooking chooses ingredients bound to this stat.",
                requiredTechnology: "dietBasics",
                requiredLevel: 2,
                control: "select",
            },
            {
                id: "dietAutoCookExtras",
                name: "Auto-cook bonus ingredients",
                description: "DietBasics level 5: automatically add available spices, sauces and other bonus ingredients when auto-cooking.",
                requiredTechnology: "dietBasics",
                requiredLevel: 5,
                defaultEnabled: true,
            },
            {
                id: "dietAutoCookCategory",
                name: "Auto-cook category",
                description: "DietBasics level 8: restrict automatic cooking to one cuisine. Ingredient dishes and pre-crafted ingredients are not affected.",
                requiredTechnology: "dietBasics",
                requiredLevel: 8,
                control: "select",
                options: [
                    { value: "", label: "All dishes" },
                    { value: "soviet", label: "Soviet" },
                    { value: "arabic", label: "Arabic" },
                    { value: "asian", label: "Asian" },
                    { value: "italian", label: "Italian" },
                    { value: "pizza", label: "Pizza" },
                    { value: "shawarma", label: "Shawarma" },
                ],
            },
            {
                id: "dietAutoCookExtra",
                name: "Extra auto-cook amount:",
                description: "DietBasics level 10: adds this many dishes to every automatic cooking batch.",
                requiredTechnology: "dietBasics",
                requiredLevel: 10,
                control: "number",
            },
        ],
    },
    {
        id: "combat",
        name: "Combat",
        habits: [
            {
                id: "bullyLocalFauna",
                name: "Bully local fauna",
                description: "Fauna bully: automatically start combat at full HP when not resting or travelling. Higher levels avoid stronger mobs and use Spirit Speak automatically.",
                requiredTechnology: "faunaBully",
                requiredLevel: 1,
                defaultEnabled: false,
            },
        ],
    },
    {
        id: "gathering",
        name: "Gathering",
        habits: [
            {
                id: "harvestTrees",
                name: "Harvest trees",
                description: "Harvest the yummies: automatically start Trees Harvest when fruit or nut trees are available. Enabling costs 2 FP; disabling refunds them.",
                requiredTechnology: "harvestTheYummies",
                requiredLevel: 1,
                defaultEnabled: false,
                focusCost: HARVEST_TREES_FOCUS_COST,
            },
            {
                id: "harvestTreePriorityStat",
                name: "Harvest priority stat",
                description: "Harvest the yummies level 2: trees whose harvested resource is bound to this stat are chosen first.",
                requiredTechnology: "harvestTheYummies",
                requiredLevel: 2,
                control: "select",
            },
            {
                id: "harvestCommune",
                name: "Commune with nature on low search units",
                description: "Harvest the yummies level 3: automatically start Commune with nature while the current tile has less than 50% of its maximum search units. Enabling costs 3 FP; disabling refunds them.",
                requiredTechnology: "harvestTheYummies",
                requiredLevel: 3,
                defaultEnabled: false,
                focusCost: HARVEST_COMMUNE_FOCUS_COST,
            },
            {
                id: "harvestCommuneThreshold",
                name: "Commune search unit threshold",
                description: "Harvest the yummies level 4: Commune with nature starts while the current tile has less search units than this percentage of its maximum.",
                requiredTechnology: "harvestTheYummies",
                requiredLevel: 4,
                control: "range",
                min: HARVEST_COMMUNE_MIN_THRESHOLD_PERCENT,
                max: HARVEST_COMMUNE_MAX_THRESHOLD_PERCENT,
                step: 1,
            },
        ],
    },
    {
        id: "manageResources",
        name: "Manage Resources",
        habits: [
            {
                id: "manageSticks",
                name: "Sticks:",
                description: "Quartermister level 1: use Forage automatically while Sticks are at or below this value.",
                requiredTechnology: "quartermister",
                requiredLevel: 1,
                control: "number",
                focusCost: 1,
                resourceId: RESOURCE_IDS.STICKS,
                actionId: "forage",
            },
            {
                id: "manageLeaves",
                name: "Leaves:",
                description: "Quartermister level 2: use Forage automatically while Leaves are at or below this value.",
                requiredTechnology: "quartermister",
                requiredLevel: 2,
                control: "number",
                focusCost: 1,
                resourceId: RESOURCE_IDS.LEAVES,
                actionId: "forage",
            },
            {
                id: "manageStones",
                name: "Stones:",
                description: "Quartermister level 3: use Mining automatically while Stones are at or below this value.",
                requiredTechnology: "quartermister",
                requiredLevel: 3,
                control: "number",
                focusCost: 1,
                resourceId: RESOURCE_IDS.ROCKS,
                actionId: "mining",
            },
            {
                id: "manageFibers",
                name: "Fibers:",
                description: "Quartermister level 4: use Make fibers automatically while Fibers are at or below this value.",
                requiredTechnology: "quartermister",
                requiredLevel: 4,
                control: "number",
                focusCost: 1,
                resourceId: RESOURCE_IDS.FIBERS,
                actionId: "makefibers",
            },
            {
                id: "manageShafts",
                name: "Shafts:",
                description: "Quartermister level 5: use Make shafts automatically while Shafts are at or below this value.",
                requiredTechnology: "quartermister",
                requiredLevel: 5,
                control: "number",
                focusCost: 1,
                resourceId: RESOURCE_IDS.SHAFTS,
                actionId: "makeshafts",
            },
            {
                id: "manageHandles",
                name: "Handles:",
                description: "Quartermister level 6: use Make handles automatically while Handles are at or below this value.",
                requiredTechnology: "quartermister",
                requiredLevel: 6,
                control: "number",
                focusCost: 1,
                resourceId: RESOURCE_IDS.HANDLES,
                actionId: "makehandles",
            },
            {
                id: "managePlanks",
                name: "Planks:",
                description: "Quartermister level 7: use Make planks automatically while Planks are at or below this value.",
                requiredTechnology: "quartermister",
                requiredLevel: 7,
                control: "number",
                focusCost: 1,
                resourceId: RESOURCE_IDS.WOODEN_PLANK,
                actionId: "makeplanks",
            },
            {
                id: "manageWoodenBeams",
                name: "Wooden beams:",
                description: "Quartermister level 8: use Make wooden beams automatically while Wooden beams are at or below this value.",
                requiredTechnology: "quartermister",
                requiredLevel: 8,
                control: "number",
                focusCost: 1,
                resourceId: RESOURCE_IDS.WOODEN_BEAMS,
                actionId: "makewoodenbeams",
            },
            ...QUARTERMISTER_SMITHING_TARGETS.map(function (target, index) {
                const level = 9 + index;
                return {
                    id: "manage" + target.id,
                    name: target.name + ":",
                    description: "Quartermister level " + level
                        + ": use " + target.actionLabel
                        + " automatically while " + target.name
                        + " is at or below this value.",
                    requiredTechnology: "quartermister",
                    requiredLevel: level,
                    control: "number",
                    focusCost: 1,
                    resourceId: target.resourceId,
                    actionId: target.actionId,
                };
            }),
        ],
    },
    {
        id: "autoBuilding",
        name: "Auto building",
        habits: [],
    },
    {
        id: "tileHabits",
        name: "TileHabits",
        habits: [
            {
                id: "tileHabitModel",
                name: "Behavior model:",
                description: "MultiTileMacro: choose one cross-tile behavior model. Only one model can be active at a time. TileHabits work below Manage Resources and above Research.",
                requiredTechnology: "multiTileMacro",
                requiredLevel: 1,
                control: "select",
            },
        ],
    },
    {
        id: "robRobin",
        name: "Rob Robin",
        habits: [],
    },
];

var habitToggles = {};
HABIT_CATEGORIES.forEach(function (category) {
    category.habits.forEach(function (habit) {
        if (habit.control) return;
        habitToggles[habit.id] = habit.defaultEnabled !== false;
    });
});

function isHabitEnabled(habitId) {
    return habitToggles[habitId] !== false;
}

var TILE_HABIT_MODELS = [
    {
        id: "explore",
        name: "Explore",
        requiredTechnology: "multiTileMacro",
        requiredLevel: 1,
        description: "Fully explore and search the current tile, then travel to the nearest unfinished tile.",
    },
    {
        id: "foodbringer",
        name: "FoodBringer",
        requiredTechnology: "multiTileMacro",
        requiredLevel: 2,
        description: "Harvest ripe trees on the current tile, or travel to the nearest scouted tile with ripe trees.",
    },
    {
        id: "deforester",
        name: "Deforester",
        requiredTechnology: "multiTileMacro",
        requiredLevel: 3,
        description: "Cut trees on the current tile, or travel to the nearest tile with trees. Requires at least 1 Chopping power.",
    },
    {
        id: "roadbuilder",
        name: "RoadBuilder",
        requiredTechnology: "multiTileMacro",
        requiredLevel: 4,
        description: "Build Stone roads on the current tile, or travel to the nearest discovered tile with EmptySpace and no road. Builds only while resources last.",
    },
    {
        id: "robRobin",
        name: "Rob Robin",
        requiredTechnology: "robRobin",
        requiredLevel: 1,
        description: "Gather the resources configured in the Rob Robin slots up to their targets, travelling to the nearest discovered tile that can provide them. Returns to the home tile when the slots are satisfied; manual map travel while active moves the home tile.",
    },
];

var TILE_HABIT_BEHAVIOR_RANK = 4.5;
var tileHabitModel = "";

// Rob Robin remembers a home tile. It starts on the tile where the model was
// activated and follows every manual travel made while the model is active.
// Automatic Rob Robin travel never touches it.
function normalizeRobRobinHomeTile(tile) {
    if (!tile || typeof tile !== "object") return null;
    const x = Math.trunc(Number(tile.x));
    const y = Math.trunc(Number(tile.y));
    if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
    return { x: x, y: y };
}

function getRobRobinHomeTile() {
    if (typeof player === "undefined" || !player) return null;
    return normalizeRobRobinHomeTile(player.robRobinHomeTile);
}

function setRobRobinHomeTile(x, y) {
    const tile = normalizeRobRobinHomeTile({ x: x, y: y });
    if (!tile || typeof player === "undefined" || !player) return null;
    player.robRobinHomeTile = tile;
    return tile;
}

function ensureRobRobinHomeTile(tile) {
    const home = getRobRobinHomeTile();
    if (home) return home;
    const fallback = tile
        || (typeof currentTile !== "undefined" ? currentTile : null);
    if (!fallback) return null;
    return setRobRobinHomeTile(fallback.x, fallback.y);
}

function getTileHabitModel(modelId) {
    return TILE_HABIT_MODELS.find(function (model) {
        return model.id === modelId;
    }) || null;
}

function getTileHabitModelTechnology(model) {
    if (!model) return null;
    if (model.requiredTechnology === "robRobin") {
        return typeof ROB_ROBIN_TECHNOLOGY === "undefined" ? null : ROB_ROBIN_TECHNOLOGY;
    }
    return typeof MULTI_TILE_MACRO_TECHNOLOGY === "undefined"
        ? null
        : MULTI_TILE_MACRO_TECHNOLOGY;
}

function getTileHabitModelLevel(model) {
    const technology = getTileHabitModelTechnology(model);
    return technology ? Math.max(0, Number(technology.level) || 0) : 0;
}

function getMultiTileMacroLevel() {
    if (typeof MULTI_TILE_MACRO_TECHNOLOGY === "undefined"
        || !MULTI_TILE_MACRO_TECHNOLOGY) {
        return 0;
    }
    return Math.max(0, Number(MULTI_TILE_MACRO_TECHNOLOGY.level) || 0);
}

function getAvailableTileHabitModels() {
    return TILE_HABIT_MODELS.filter(function (model) {
        return getTileHabitModelLevel(model) >= model.requiredLevel;
    });
}

function isTileHabitModelId(modelId) {
    return !!getTileHabitModel(modelId);
}

function getSelectedTileHabitModel() {
    if (!tileHabitModel) return null;
    const model = getTileHabitModel(tileHabitModel);
    if (!model) return null;
    return getTileHabitModelLevel(model) >= model.requiredLevel ? model : null;
}

function setTileHabitModel(modelId, options) {
    if (!modelId) {
        tileHabitModel = "";
        return true;
    }
    const model = getTileHabitModel(modelId);
    if (!model || getTileHabitModelLevel(model) < model.requiredLevel) {
        return false;
    }
    tileHabitModel = model.id;
    // Activating Rob Robin fixes its home to the current tile. Save restore
    // skips this because the saved home (or the restored current tile) is
    // applied later, after the world position is known.
    if (model.id === "robRobin"
        && !(options && options.skipHomeInit)
        && typeof ensureRobRobinHomeTile === "function") {
        ensureRobRobinHomeTile();
    }
    return true;
}

function getAutoBuildingLevel() {
    if (typeof SALEM_CHIZO_TECHNOLOGY === "undefined" || !SALEM_CHIZO_TECHNOLOGY) {
        return 0;
    }
    return Math.max(0, Math.floor(Number(SALEM_CHIZO_TECHNOLOGY.level) || 0));
}

// One habit row per unlocked Auto building slot. The category itself has no
// static habits; it is rebuilt from the current SalemChizo level.
function getAutoBuildingHabits() {
    const habits = [];
    const level = getAutoBuildingLevel();
    for (let slotIndex = 0; slotIndex < level; slotIndex++) {
        habits.push({
            id: "autoBuildingSlot" + (slotIndex + 1),
            name: "Slot " + (slotIndex + 1) + ":",
            description: "SalemChizo: automatically start construction of the selected building on every tile where it is missing. Slot "
                + (slotIndex + 1) + " of " + level + ".",
            requiredTechnology: "salemChizo",
            requiredLevel: slotIndex + 1,
            control: "select",
            slotIndex: slotIndex,
        });
    }
    return habits;
}

function getAutoBuildingSlotSelection(slotIndex) {
    const index = Math.max(0, Math.floor(Number(slotIndex) || 0));
    if (typeof player === "undefined" || !player) return "";
    if (!Array.isArray(player.autoBuildingSlots)) return "";
    const defId = player.autoBuildingSlots[index];
    return typeof defId === "string" ? defId : "";
}

function setAutoBuildingSlotSelection(slotIndex, defId) {
    const index = Math.max(0, Math.floor(Number(slotIndex) || 0));
    if (typeof player === "undefined" || !player) return false;
    if (!Array.isArray(player.autoBuildingSlots)) player.autoBuildingSlots = [];
    player.autoBuildingSlots[index] = typeof defId === "string" ? defId : "";
    return true;
}

function getAutoBuildingSlotDefinition(slotIndex) {
    const defId = getAutoBuildingSlotSelection(slotIndex);
    if (!defId) return null;
    if (typeof getBuildingDefinition !== "function"
        || typeof isBuildingUnlocked !== "function") {
        return null;
    }
    const def = getBuildingDefinition(defId);
    if (!def || !isBuildingUnlocked(def)) return null;
    return def;
}

// One row per Rob Robin level. The UI pairs the resource select with a target
// amount, so the row still uses the select control while carrying its index.
function getRobRobinHabits() {
    const habits = [];
    const level = getRobRobinLevel();
    for (let slotIndex = 0; slotIndex < level; slotIndex++) {
        habits.push({
            id: "robRobinSlot" + (slotIndex + 1),
            name: "Slot " + (slotIndex + 1) + ":",
            description: "Rob Robin: gather the selected resource up to the target amount, travelling to the nearest discovered tile that can provide it. Slot "
                + (slotIndex + 1) + " of " + level + ".",
            requiredTechnology: "robRobin",
            requiredLevel: slotIndex + 1,
            control: "select",
            slotIndex: slotIndex,
        });
    }
    return habits;
}

function getRobRobinSlot(slotIndex) {
    const index = Math.max(0, Math.floor(Number(slotIndex) || 0));
    if (typeof player === "undefined" || !player) {
        return { optionId: "", target: 0 };
    }
    if (!Array.isArray(player.robRobinSlots)) player.robRobinSlots = [];
    let slot = player.robRobinSlots[index];
    if (!slot || typeof slot !== "object") {
        slot = { optionId: "", target: 0 };
        player.robRobinSlots[index] = slot;
    }
    if (typeof slot.optionId !== "string") slot.optionId = "";
    if (typeof slot.target !== "number" || !Number.isFinite(slot.target)) {
        slot.target = 0;
    }
    return slot;
}

function getRobRobinSlotOptionId(slotIndex) {
    const slot = getRobRobinSlot(slotIndex);
    return getRobRobinOption(slot.optionId) ? slot.optionId : "";
}

function getRobRobinSlotOption(slotIndex) {
    return getRobRobinOption(getRobRobinSlotOptionId(slotIndex));
}

function getRobRobinSlotTarget(slotIndex) {
    return Math.max(0, Math.floor(Number(getRobRobinSlot(slotIndex).target) || 0));
}

function setRobRobinSlotOption(slotIndex, optionId) {
    const index = Math.max(0, Math.floor(Number(slotIndex) || 0));
    if (typeof player === "undefined" || !player) return false;
    const slot = getRobRobinSlot(index);
    slot.optionId = getRobRobinOption(optionId) ? optionId : "";
    return true;
}

function setRobRobinSlotTarget(slotIndex, value) {
    const index = Math.max(0, Math.floor(Number(slotIndex) || 0));
    if (typeof player === "undefined" || !player) return false;
    const slot = getRobRobinSlot(index);
    slot.target = Math.max(0, Math.floor(Number(value) || 0));
    return true;
}

function getRobRobinOptionAmount(option) {
    if (!option) return 0;
    if (typeof getResourceAmount === "function") {
        return Number(getResourceAmount(option.resourceId)) || 0;
    }
    const stack = typeof resources !== "undefined"
        ? resources[option.resourceId]
        : null;
    return stack ? Number(stack.amount) || 0 : 0;
}

function getQuartermisterHabits() {
    const category = HABIT_CATEGORIES.find(function (entry) {
        return entry.id === "manageResources";
    });
    return category ? category.habits.slice() : [];
}

function getQuartermisterHabit(habitId) {
    return getQuartermisterHabits().find(function (habit) {
        return habit.id === habitId;
    }) || null;
}

function getQuartermisterTarget(habitId) {
    if (typeof player === "undefined" || !player) return 0;
    if (!player.quartermisterTargets
        || typeof player.quartermisterTargets !== "object") {
        return 0;
    }
    const value = Math.floor(Number(player.quartermisterTargets[habitId]) || 0);
    return value > 0 ? value : 0;
}

function setQuartermisterTarget(habitId, value) {
    if (typeof player === "undefined" || !player) return false;
    if (!player.quartermisterTargets
        || typeof player.quartermisterTargets !== "object") {
        player.quartermisterTargets = {};
    }
    player.quartermisterTargets[habitId] = Math.max(
        0,
        Math.floor(Number(value) || 0)
    );
    return true;
}

function getQuartermisterResourceAmount(habit) {
    if (!habit) return 0;
    if (typeof getResourceAmount === "function") {
        return Number(getResourceAmount(habit.resourceId)) || 0;
    }
    const stack = typeof resources !== "undefined"
        ? resources[habit.resourceId]
        : null;
    return stack ? Number(stack.amount) || 0 : 0;
}

function isQuartermisterActionAvailable(habit) {
    if (!habit) return false;
    const action = typeof getAction === "function"
        ? getAction(habit.actionId)
        : null;
    if (!action) return false;
    if (typeof isActionVisible === "function"
        && !isActionVisible(action)) {
        return false;
    }
    if (typeof action.isEnabled === "function"
        && !action.isEnabled()) {
        return false;
    }
    return true;
}

function updateFocusPointsDisplay() {
    const display = document.getElementById('focuspoints');
    if (display) display.innerText = 'Focus points: ' + focusPoints + ' FP';
}

var landTotals = {
    trees: 0,
    grass: 0,
    rocks: 0,
    water: 0,
};
//stonks being here
var resources = {};
Object.keys(RESOURCE_DEFS).forEach(function (resourceId) {
    resources[resourceId] = new ResourceStack(Number(resourceId));
});

// New game: every edible resource gets its permanent stat binding here.
// The roll is deterministic and depends on the seed of the generated map.
ensureFoodStatBindings(getOrCreateMapSeed());
if (typeof ensureGemstoneProperties === "function") {
    ensureGemstoneProperties(getOrCreateMapSeed());
}

function addResource(resourceId, amount, quality) {
    const stack = resources[resourceId];
    if (!stack) {
        logMessage("Unknown resource id: " + resourceId);
        return false;
    }
    // Quality is optional: anything that does not provide it adds resource of
    // default quality. The stack quality is a weighted average, so it shifts
    // proportionally to the amount already stored and the amount being added.
    const batchQuality = Number.isFinite(quality) && quality > 0
        ? quality
        : RESOURCE_DEFAULT_QUALITY;
    if (Number.isFinite(amount) && amount > 0) {
        stack.modify(amount, batchQuality);
        stack.amount += amount;
        if (typeof noteAchievementEvent === "function") {
            noteAchievementEvent("resourceGained", { resourceId: resourceId });
        }
    }
    return true;
}
