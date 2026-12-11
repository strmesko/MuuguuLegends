const BASE_EXP = 100;
const EXPERIENCE_LEVEL_STEP = 1;
const EXPERIENCE_LEVEL_MULTIPLIER = 1.1;
const CHARACTER_EXP_LEVEL_STEP = 1;
const CHARACTER_EXP_LEVEL_MULTIPLIER = 1.01;
// 100% is the baseline maximum potential scale. The actual maximum is dynamic
// and depends on the "My skills needs potental" technology. Minimum potential
// starts at 5 and grows with NotSoWorthless research.
const MAX_POTENTIAL = 100;
const MIN_POTENTIAL = 5;
const MIN_POTENTIAL_BONUS_PER_LEVEL = 1;
const STAT_POTENTIAL_DECAY = 0.90;
const SKILL_POTENTIAL_DECAY = 0.95;
let minPotentialBonusPercent = 0;
// A loaded save can replay a long offline catch-up, which may level Autism
// many times at once. Its level-up messages are hidden for that first tick.
let suppressAutismLevelLogs = false;

function getMinPotential() {
    let techLevel = 0;
    try {
        if (typeof NOT_SO_WORTHLESS_TECHNOLOGY !== "undefined"
            && NOT_SO_WORTHLESS_TECHNOLOGY) {
            techLevel = Math.max(
                0,
                Number(NOT_SO_WORTHLESS_TECHNOLOGY.level) || 0
            );
        }
    } catch (error) {
        techLevel = 0;
    }
    return MIN_POTENTIAL + techLevel;
}

function getMaxPotential() {
    let techLevel = 0;
    try {
        if (typeof SKILL_POTENTIAL_TECHNOLOGY !== "undefined"
            && SKILL_POTENTIAL_TECHNOLOGY) {
            techLevel = Math.max(
                0,
                Number(SKILL_POTENTIAL_TECHNOLOGY.level) || 0
            );
        }
    } catch (error) {
        techLevel = 0;
    }
    return Math.max(MAX_POTENTIAL + techLevel, getMinPotential());
}

function increaseMinPotential(percent) {
    const minPotential = getMinPotential();

    CORE_STAT_NAMES.forEach(function (statName) {
        const stat = player && player[statName];
        if (stat && stat.potential < minPotential) stat.potential = minPotential;
    });
    LEARNABLE_SKILL_KEYS.forEach(function (skillName) {
        const skill = player && player[skillName];
        if (skill && skill.potential < minPotential) skill.potential = minPotential;
    });
    return minPotential;
}
const STARTING_SPEED_LEVEL = 100;
const BASE_TRAVEL_TIME_SECONDS = 5 * 60;
// Traveling skill: every level shortens tile-to-tile travel by 1% of the
// current duration. The cap keeps travel from collapsing to zero at very high
// levels (which would make traveling instant).
const TRAVEL_TIME_REDUCTION_PER_LEVEL = 0.01;
const TRAVEL_MAX_TIME_REDUCTION = 0.99;
// Walking trains the character: 1 exp per second to Speed and Traveling.
const TRAVEL_EXP_PER_SECOND = 1;
// Five visible inventory slots by default. The backing array keeps room for
// bonus slots and for items from older saves, so reducing the visible capacity
// never destroys stored items.
const INVENTORY_SLOTS = 5;
const MAX_INVENTORY_STORAGE = 1000;
const MAX_POUNCH_SLOTS = 100;
const EQUIPMENT_SLOTS = MAX_INVENTORY_STORAGE; // legacy alias for saved characters
const DEFAULT_MAX_ACTIONS = 1;
const DEFAULT_LOG_LENGTH = 25;
const DEFAULT_MAX_INVENTORY = INVENTORY_SLOTS;
const TICK_INTERVAL_MS = 1000;
const MILLISECONDS_PER_SECOND = 1000;
const EXPLORATION_COMPLETE = 100;
const SEARCH_MIN_REVEAL = 1;
const FORAGE_UNLOCK_LEVEL = 5;
const DEFAULT_RESOURCE_MULTIPLIER = 1;

// Sleepyness: sleep pressure that builds up while the character is busy.
// It grows by 1 per active action every second and is capped by the limit.
const SLEEPYNESS_LIMIT = 1000;
const SLEEPYNESS_STATUS_ICON = "fa-bed";
// Sleep becomes available above (750 - DreamMastery) sleepyness.
const SLEEP_THRESHOLD_BASE = 750;
// Above this sleepyness the character may fall asleep against their will:
// chance per second is (sleepyness - 900)%.
const FORCED_SLEEP_THRESHOLD = 900;
// Vitality can shrug off sleep pressure: 1 / sqrt(vit) chance that an
// increase of sleepyness is skipped. Never above 99%.
const SLEEPYNESS_RESIST_MAX_CHANCE = 0.99;
// Every second of sleep has a 1 / (100 - luck / 10) chance to raise the
// potential of one random skill by SleepQuality percent.
const SLEEP_POTENTIAL_CHANCE_BASE = 100;
const SLEEP_POTENTIAL_LUCK_DIVISOR = 10;
// One buff and three debuffs. They all share the same icon and differ only by
// colour. Effects are plain fractions and stack additively while active:
//   actionEffectiveness - output of timed actions (explore, search, forage,
//                         research, daydream)
//   travelTime          - tile-to-tile travel duration (- is faster)
//   staminaRegen        - stamina (SP) regeneration
// Debuffs are cumulative: at 950 both Snoozy and Sleepy are active.
const SLEEPYNESS_STATUSES = Object.freeze([
    {
        id: "energetic",
        name: "Energetic",
        kind: "buff",
        threshold: 250,
        showAbove: false,
        color: "#33cc33",
        effects: { actionEffectiveness: 0.2, travelTime: -0.2, staminaRegen: 0.5 },
    },
    {
        id: "snoozy",
        name: "Snoozy",
        kind: "debuff",
        threshold: 500,
        showAbove: true,
        color: "#ffcc00",
        // The same as Sleepy, but half as strong.
        effects: { actionEffectiveness: -0.1, travelTime: 0.1, staminaRegen: -0.25 },
    },
    {
        id: "sleepy",
        name: "Sleepy",
        kind: "debuff",
        threshold: 750,
        showAbove: true,
        color: "#ff8800",
        effects: { actionEffectiveness: -0.2, travelTime: 0.2, staminaRegen: -0.5 },
    },
    {
        id: "needs-to-sleep",
        name: "Needs to sleep",
        kind: "debuff",
        threshold: 900,
        showAbove: true,
        color: "#ff2b2b",
        // No mechanical effect yet, only the icon.
        effects: {},
    },
]);

function getSleepynessStatusThreshold(status) {
    const multiplier = typeof getWonderlandSleepMultiplier === "function"
        ? getWonderlandSleepMultiplier()
        : 1;
    return (Number(status && status.threshold) || 0) * multiplier;
}

function isSleepynessStatusActive(status, sleepyness) {
    const threshold = getSleepynessStatusThreshold(status);
    return status.showAbove
        ? sleepyness > threshold
        : sleepyness < threshold;
}

function getSleepynessLimit() {
    const multiplier = typeof getWonderlandSleepMultiplier === "function"
        ? getWonderlandSleepMultiplier()
        : 1;
    return SLEEPYNESS_LIMIT * multiplier;
}

function clampSleepyness(value) {
    const numeric = Number(value);
    if (!Number.isFinite(numeric) || numeric < 0) return 0;
    return Math.min(getSleepynessLimit(), numeric);
}
const RESOURCE_CATEGORIES = Object.freeze({
    Food: "food",
    Raw: "raw",
    Material: "material",
    Intermediate: "intermediate",
});

// Canonical resource tags. Tags describe what a resource can be used for
// directly, independently of the storage category it is shown in.
const RESOURCE_TAGS = Object.freeze({
    Edible: "Edible",
    Seed: "seed",
    Gemstone: "gemstone",
    Meat: "meat",
    Fish: "fishy",
    Vegetable: "vegetable",
    Fruit: "fruity",
    Berry: "berry",
    Mushroom: "mushroom",
    Nut: "nutty",
    Grain: "grain",
    Herb: "herby",
    Spice: "spicy",
    Oil: "oil",
});

const POUNCH_SLOT_IDS = Object.freeze(Array.from(
    { length: MAX_POUNCH_SLOTS },
    function (_, index) {
        return index === 0 ? "pounch" : "pounch" + (index + 1);
    }
));

const EQUIPMENT_SLOT_GROUPS = Object.freeze([
    {
        id: "head",
        name: "Head & Neck",
        slots: [
            { id: "head", label: "Head", description: "A place for a helmet, hat or crown." },
            { id: "face", label: "Face", description: "A place for a mask or glasses." },
            { id: "neck", label: "Neck", description: "A place for a necklace or amulet." },
            { id: "ear1", label: "Ear I", description: "A place for an earring." },
            { id: "ear2", label: "Ear II", description: "A place for an earring." },
        ],
    },
    {
        id: "body",
        name: "Body",
        slots: [
            { id: "torso", label: "Torso", description: "A place for a shirt, robe or chest armor." },
            { id: "shoulders", label: "Shoulders", description: "A place for shoulder pads or a cape." },
            { id: "back", label: "Back", description: "A place for a backpack or cloak." },
            { id: "backpack", label: "Backpack", description: "A place for a backpack or basket." },
            { id: "belt", label: "Belt", description: "A place for a belt or pouch." },
        ],
    },
    {
        id: "arms",
        name: "Arms",
        slots: [
            { id: "arm1", label: "Arm I", description: "A stuff that you handle in right arm." },
            { id: "arm2", label: "Arm II", description: "so called left arm" },
            { id: "glove1", label: "Glove I", description: "A place for glove that you can equip to the right hand" },
            { id: "glove2", label: "Glove II", description: "A place for glove that you can equip to the left hand" },
            { id: "wrist1", label: "Wrist I", description: "A place for bracer that you can equip to the left hand" },
            { id: "wrist2", label: "Wrist II", description: "A place for bracer that you can equip to the right hand" },
        ],
    },
    {
        id: "legs",
        name: "Legs & Feet",
        slots: [
            { id: "pants", label: "Pants", description: "A place for pants, shorts or something that covers your shame." },
            { id: "legs", label: "Legs", description: "A place for pants or leg armor." },
            { id: "feet", label: "Feet", description: "A place for boots or shoes." },
            { id: "ankle1", label: "Ankle I", description: "A place for an ankle bracelet." },
            { id: "ankle2", label: "Ankle II", description: "A place for an ankle bracelet." },
        ],
    },
    {
        id: "rings",
        name: "Rings",
        slots: Array.from({ length: 10 }, function (_, index) {
            const number = index + 1;
            return { id: "ring" + number, label: "Ring " + number, description: "A place for a ring." };
        }),
    },
    {
        id: "pounch",
        name: "Pounch",
        slots: POUNCH_SLOT_IDS.map(function (slotId, index) {
            return {
                id: slotId,
                label: index === 0 ? "Pounch" : "Pounch " + (index + 1),
                description: "A place for a survival pounch.",
            };
        }),
    },
    {
        id: "cultery",
        name: "Cultery",
        slots: [
            { id: "ladle", label: "Ladle", description: "A place for a ladle." },
            { id: "fork", label: "Fork", description: "A place for a fork." },
            { id: "spoon", label: "Spoon", description: "A place for a spoon." },
            { id: "bowl", label: "Bowl", description: "A place for a bowl." },
            { id: "littlespoon", label: "Little Spoon", description: "A place for a little spoon." },
            { id: "mug", label: "Mug", description: "A place for a mug." },
            { id: "plate", label: "Plate", description: "A place for a plate." },
            { id: "pot", label: "Pot", description: "A place for a cooking pot." },
            { id: "pan", label: "Pan", description: "A place for a frying pan." },
        ],
    },
]);

const EQUIPMENT_SLOT_IDS = Object.freeze(
    EQUIPMENT_SLOT_GROUPS.flatMap(function (group) {
        return group.slots.map(function (slot) {
            return slot.id;
        });
    })
);

function createEmptyEquipment() {
    const equipment = {};
    EQUIPMENT_SLOT_IDS.forEach(function (slotId) {
        equipment[slotId] = null;
    });
    return equipment;
}

// A Leaf Belt grants extra inventory slots from Rare upward. Rarity tiers are
// counted from Rare: Rare +1, RareRare +2, Unique +3, MoreUniq +4, Epic +5,
// Galaxic +6.
const LEAF_BELT_SLOT_BONUS_BY_RARITY = Object.freeze({
    "rare": 1,
    "rare-rare": 2,
    "unique": 3,
    "more-uniq": 4,
    "epic": 5,
    "galaxic": 6,
});

// Set capacity bonuses scale with the same multiplier used by set stats
// (Leaf 1, Linen 3, AssLeather 6, Gilded 24):
//   Pouch:    round((3 + sqrt(Quality) + Rarity) * tier) inventory slots.
//   Belt:     round(ceil(tier / 2) * sqrt(Quality)) pounch slots.
//   Backpack: base pounch slots + (tier - 1) * sqrt(Quality) pounch slots and
//             base inventory slots + 4 * (tier - 1) * sqrt(Quality) inventory
//             slots.
// A pouch no longer opens pounch slots; it is a container of inventory slots
// instead. Its formula is the original Survival Pounch formula
// (3 + sqrt(Quality) + Rarity) multiplied by the set tier, so at Quality 1 /
// Common it gives 5 * tier slots. That keeps the old capacity chain: a pouch
// used to open `tier` pounch slots, and each Survival Pounch in them gave 5
// inventory slots. Every component that used to be flat now scales with the
// same sqrt(Quality) term, so crafting quality matters for all of them.
// The base formulas are the original Straw basket backpack values; applying
// them to every set keeps the Leaf backpack unchanged and makes each stronger
// set strictly better. Per-item caps keep the UI and save data bounded.
const SET_BONUS_POUCH_SLOTS_PER_MULTIPLIER = 1;
const SET_BONUS_INVENTORY_SLOTS_PER_MULTIPLIER = 4;
const MAX_SET_ITEM_POUCH_SLOTS = 50;
const MAX_SET_ITEM_INVENTORY_SLOTS = 200;

function getItemDefinitionForInventoryBonus(item) {
    if (!item) return null;

    if (item.definition && typeof item.definition === "object") {
        return item.definition;
    }

    if (typeof ITEM_DEFS !== "undefined" && item.itemId != null) {
        return ITEM_DEFS[item.itemId] || null;
    }

    return null;
}

function getItemSetCapacityTier(definition) {
    const value = Number(definition && definition.statMultiplier);
    return Number.isFinite(value) && value > 1 ? Math.floor(value) : 1;
}

function getBonusItemQuality(item, definition) {
    const rawQuality = Number(item.quality);
    return Number.isFinite(rawQuality) && rawQuality >= 0
        ? rawQuality
        : (Number(definition.quality) || 1);
}

function getBonusItemRarity(item, definition) {
    if (typeof item.rarityMultiplier === "number" && Number.isFinite(item.rarityMultiplier)) {
        return item.rarityMultiplier;
    }

    if (typeof getRarityMultiplier === "function") {
        const rarityId = typeof item.rarityId === "string"
            ? item.rarityId
            : (typeof item.rarity === "string" ? item.rarity : definition.rarity);
        return getRarityMultiplier(rarityId);
    }

    return 1;
}

// Deterministic quality factor for capacity components that used to be flat.
// It is the same sqrt(Quality) dependence the Survival Pounch formula uses;
// there is no rarity or variance roll here because these values are derived at
// render time and are not rolled per item instance.
function getBonusItemQualityFactor(item, definition) {
    const quality = getBonusItemQuality(item, definition);
    return Math.sqrt(Math.max(0.01, quality));
}

function getBackpackBaseInventorySlotBonus(item, definition) {
    // Original Straw basket backpack formula, now shared by every backpack:
    // 10 + sqrt(Quality) * (Rarity + 1), rounded.
    const quality = getBonusItemQuality(item, definition);
    const rarity = getBonusItemRarity(item, definition);
    return Math.max(0, Math.round(10 + Math.sqrt(quality) * (rarity + 1)));
}

function getBackpackBasePounchSlotBonus(item, definition) {
    // Original Straw basket backpack formula, now shared by every backpack:
    // 2 + sqrt(Quality) + Rarity pounch slots, rounded.
    const quality = getBonusItemQuality(item, definition);
    const rarity = getBonusItemRarity(item, definition);
    return Math.max(0, Math.round(2 + Math.sqrt(quality) + rarity));
}

function getItemInventorySlotBonus(item) {
    const definition = getItemDefinitionForInventoryBonus(item);
    if (!definition) return 0;

    const slot = definition.slot;
    const tier = getItemSetCapacityTier(definition);
    const qualityFactor = getBonusItemQualityFactor(item, definition);
    let bonus = 0;

    // Leaf Belt keeps its original rarity-based inventory bonus, now scaled by
    // the same sqrt(Quality) term as every other capacity component.
    const isLeafBelt = typeof ITEM_IDS !== "undefined"
        ? definition.id === ITEM_IDS.LEAF_BELT
        : definition.name === "Leaf Belt";
    if (slot === "belt" && isLeafBelt) {
        const rarity = typeof item.rarityId === "string"
            ? item.rarityId
            : (typeof item.rarity === "string" ? item.rarity : definition.rarity);
        bonus += Math.round(
            (LEAF_BELT_SLOT_BONUS_BY_RARITY[rarity] || 0) * qualityFactor
        );
    }

    // Every pouch grants inventory slots. The formula is the original Survival
    // Pounch one (3 + sqrt(Quality) + Rarity) multiplied by the set tier, so
    // quality and rarity both matter for every set.
    if (slot === "pounch") {
        const quality = getBonusItemQuality(item, definition);
        const rarity = getBonusItemRarity(item, definition);
        bonus += Math.max(0, Math.round(
            (3 + Math.sqrt(quality) + rarity) * tier
        ));
    }

    // Every backpack grants inventory slots. The base scales with item power
    // as before, then the set multiplier adds a tier bonus that now also
    // scales with sqrt(Quality).
    if (slot === "backpack") {
        bonus += Math.round(
            getBackpackBaseInventorySlotBonus(item, definition)
                + SET_BONUS_INVENTORY_SLOTS_PER_MULTIPLIER
                    * (tier - 1) * qualityFactor
        );
    }

    return Math.min(MAX_SET_ITEM_INVENTORY_SLOTS, Math.max(0, bonus));
}

function getItemPounchSlotBonus(item) {
    const definition = getItemDefinitionForInventoryBonus(item);
    if (!definition) return 0;

    const slot = definition.slot;
    const tier = getItemSetCapacityTier(definition);
    const qualityFactor = getBonusItemQualityFactor(item, definition);
    let bonus = 0;

    if (slot === "pounch") {
        // Pouches are inventory-slot containers now; they never open pounch
        // slots of their own.
        bonus = 0;
    } else if (slot === "belt") {
        // A belt is a belt or a pouch holder, so it opens fewer slots than a
        // dedicated backpack of the same set but never zero.
        bonus = Math.round(Math.ceil(tier / 2) * qualityFactor);
    } else if (slot === "backpack") {
        bonus = Math.round(
            getBackpackBasePounchSlotBonus(item, definition)
                + SET_BONUS_POUCH_SLOTS_PER_MULTIPLIER
                    * (tier - 1) * qualityFactor
        );
    }

    return Math.min(MAX_SET_ITEM_POUCH_SLOTS, Math.max(0, bonus));
}

function getActivePounchSlotCount(character) {
    const target = character || (typeof player !== "undefined" ? player : null);
    const backpack = target && target.equipment ? target.equipment.backpack : null;
    const belt = target && target.equipment ? target.equipment.belt : null;
    let count = 1 + getItemPounchSlotBonus(backpack) + getItemPounchSlotBonus(belt);

    if (typeof getEquippedGlobalFlatBonus === "function") {
        count += getEquippedGlobalFlatBonus("pounchSlots", target);
    }

    count = Math.min(MAX_POUNCH_SLOTS, Math.max(1, count));

    // Pouches no longer expand the pounch slot list. Older saves may still
    // have pouches equipped in slots that a previous version unlocked, so keep
    // those occupied slots visible. This never opens an empty slot by itself
    // and therefore cannot grant new capacity.
    if (target && target.equipment) {
        for (let index = 0; index < MAX_POUNCH_SLOTS; index++) {
            if (target.equipment[POUNCH_SLOT_IDS[index]]) {
                count = Math.max(count, index + 1);
            }
        }
        count = Math.min(MAX_POUNCH_SLOTS, count);
    }

    return count;
}

function getActivePounchSlotIds(character) {
    return POUNCH_SLOT_IDS.slice(0, getActivePounchSlotCount(character));
}

function getEquippedInventorySlotBonus(character) {
    const target = character || (typeof player !== "undefined" ? player : null);
    if (!target || !target.equipment) return 0;

    let bonus = getItemInventorySlotBonus(target.equipment.belt)
        + getItemInventorySlotBonus(target.equipment.backpack);

    if (typeof getEquippedGlobalFlatBonus === "function") {
        bonus += getEquippedGlobalFlatBonus("itemSlots", target);
    }

    getActivePounchSlotIds(target).forEach(function (slotId) {
        bonus += getItemInventorySlotBonus(target.equipment[slotId]);
    });

    return bonus;
}

function getAscensionInventorySlotBonus() {
    if (typeof getAscensionUpgradeLevel !== "function") return 0;
    return 3 * Math.max(0, Math.floor(
        Number(getAscensionUpgradeLevel("holyWallet")) || 0
    ));
}

function getEffectiveInventorySlots(character) {
    return Math.min(
        MAX_INVENTORY_STORAGE,
        INVENTORY_SLOTS + getEquippedInventorySlotBonus(character)
            + getAscensionInventorySlotBonus()
    );
}

const RESOURCE_IDS = Object.freeze({
    BLUEBERRY: 1001,
    RASPBERRY: 1002,
    CORNBERRY: 1003,
    STRAWBERRY: 1004,
    HONEYSUCKLE: 1005,
    WATERMELON: 1006,
    SEABUCKTHORN: 1007,
    ROCKS: 1,
    BRANCHES: 2,
    STICKS: 3,
    LEAVES: 4,
    FLINT: 5,
    GRASS: 6,
    FIBERS: 7,
    DIRT: 8,
    CLAY: 9,
    FERTILE_SOIL: 10,
    PEAT: 11,
    TAR: 12,
    ICE: 13,
    IRON_ORE: 14,
    COPPER_ORE: 15,
    GOLD_ORE: 16,
    MARBLE_SLAB: 17,
    OBSIDIAN_CHUNKS: 18,
    CORALS: 19,
    TIN_ORE: 20,
    SAND: 21,
    SHAFTS: 22,
    HANDLES: 23,
    BUTTON_MUSHROOM: 24,
    OYSTER_MUSHROOM: 25,
    CHANTERELLE: 26,
    PORCINI: 27,
    SHIITAKE: 28,
    MOREL: 29,
    HONEY_FUNGUS: 30,
    RUSSULA: 31,
    BOLETE: 32,
    MEADOW_MUSHROOM: 33,
    BLACKBERRY: 34,
    LINGONBERRY: 35,
    CLOUDBERRY: 36,
    GOOSEBERRY: 37,
    ELDERBERRY: 38,
    CURRANT: 39,
    CRANBERRY: 40,
    MULBERRY: 41,
    BANANAS: 42,
    COCONUTS: 43,
    APPLES: 44,
    PEARS: 45,
    ORANGES: 46,
    LEMONS: 47,
    LIMES: 48,
    CHERRIES: 49,
    PLUMS: 50,
    PEACHES: 51,
    APRICOTS: 52,
    FIGS: 53,
    POMEGRANATES: 54,
    OLIVES: 55,
    MANGOES: 56,
    PAPAYAS: 57,
    AVOCADOS: 58,
    GRAPEFRUITS: 59,
    PERSIMMONS: 60,
    QUINCES: 61,
    GUAVAS: 62,
    LYCHEES: 63,
    DRAGONFRUITS: 64,
    MULBERRIES: 65,
    ROWAN_BERRIES: 66,
    BIRD_CHERRIES: 67,
    MEDLARS: 68,
    SERVICEBERRIES: 69,
    WALNUTS: 70,
    HAZELNUTS: 71,
    ALMONDS: 72,
    CHESTNUTS: 73,
    PECANS: 74,
    PISTACHIOS: 75,
    CASHEWS: 76,
    MACADAMIAS: 77,
    BRAZIL_NUTS: 78,
    HICKORY_NUTS: 79,
    BEECHNUTS: 80,
    ACORNS: 81,
    PINE_NUTS: 82,
    ASH: 83,
    WOODEN_LOGS: 84,
    WOODEN_PLANK: 85,
    WOODEN_BEAMS: 86,
    MORTAR: 87,
    LIMESTONE: 88,
    COAL: 89,
    ROCKSALT: 90,
    HEAT_UNITS: 91,
    COPPER_BAR: 92,
    IRON_BAR: 93,
    STEEL_BAR: 94,
    GOLD_BAR: 95,
    TIN_BAR: 96,
    BRONZE_BAR: 97,
    IRON_NAILS: 98,
    COPPER_NAILS: 99,
    TIN_NAILS: 100,
    BRONZE_NAILS: 101,
    STEEL_NAILS: 102,
    GOLD_NAILS: 103,
    IRON_RIVETS: 104,
    COPPER_RIVETS: 105,
    TIN_RIVETS: 106,
    BRONZE_RIVETS: 107,
    STEEL_RIVETS: 108,
    GOLD_RIVETS: 109,
    IRON_TUBES: 110,
    COPPER_TUBES: 111,
    TIN_TUBES: 112,
    BRONZE_TUBES: 113,
    STEEL_TUBES: 114,
    GOLD_TUBES: 115,
    IRON_SHEET_PLATES: 116,
    COPPER_SHEET_PLATES: 117,
    TIN_SHEET_PLATES: 118,
    BRONZE_SHEET_PLATES: 119,
    STEEL_SHEET_PLATES: 120,
    GOLD_SHEET_PLATES: 121,
    IRON_CHAIN: 122,
    COPPER_CHAIN: 123,
    TIN_CHAIN: 124,
    BRONZE_CHAIN: 125,
    STEEL_CHAIN: 126,
    GOLD_CHAIN: 127,
    MAPLE_SIRUP: 6101,
    BUG_MEAT: 6102,
    CHICKEN_MEAT: 6103,
    JELLY: 6104,
    SPIRIT_ASPIC: 6105,
    MOB_SPIRIT_DROPS: 6106,
    MOB_SPIRIT_TEARS: 6107,
    MOB_SPIRIT_PART: 6108,
    MINOR_MOB_SPIRIT: 6109,
    MEDIUM_MOB_SPIRIT: 6110,
    BIG_MOB_SPIRIT: 6111,
    GRAND_MOB_SPIRIT: 6112,
    SUGAR: 6113,
    EGG: 6115,
    LINEN_CLOTH: 6116,
    MYSTERY_MEAT: 6117,
    BEEF: 6118,
    BOAR_MEAT: 6119,
    TEMPUS: 6120,
    GILDED_CLOTH: 6121,
    QUICK_LIME: 6122,
    WOODEN_GEARS: 6123,
    IRON_CLOCK_GEARS: 6124,
    COPPER_CLOCK_GEARS: 6125,
    TIN_CLOCK_GEARS: 6126,
    BRONZE_CLOCK_GEARS: 6127,
    STEEL_CLOCK_GEARS: 6128,
    GOLD_CLOCK_GEARS: 6129,
    ASS_HIDE: 6130,
    DRY_ASS_HIDE: 6131,
    LEATHER: 6132,
    PAPER: 6133,
    SAWDUST: 6134,
    SCROLL: 6135,
    BOOK: 6136,
    TOME: 6137,
});

const RESOURCE_DEFS = {
    [RESOURCE_IDS.BLUEBERRY]: { name: "blueberry", weight: 4, unitType: "kg", description: "Yummy black pearls of the forest", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.RASPBERRY]: { name: "raspberry", weight: 5, unitType: "kg", description: "Crimson honeycomb of pleasure", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.CORNBERRY]: { name: "cornberry", weight: 5, unitType: "kg", description: "Because YOU NEED CORN. Imagine...", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.STRAWBERRY]: { name: "strawberry", weight: 5, unitType: "kg", description: "Tasty red Bolid of vitamins. Yum!", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.HONEYSUCKLE]: { name: "honeysuckle", weight: 5, unitType: "kg", description: "Are this taste of epilepsy?", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.SEABUCKTHORN]: { name: "seabuckthorn", weight: 5, unitType: "kg", description: "Amber abyss of sour", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.WATERMELON]: { name: "watermelon", weight: 5, unitType: "kg", description: "KFC AN WATERMELONS. Yeah, watermelon are berry too.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.BLACKBERRY]: { name: "Blackberry", weight: 5, unitType: "kg", description: "Dark clusters of sweet-tart berries guarded by thorns.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.LINGONBERRY]: { name: "Lingonberry", weight: 5, unitType: "kg", description: "Tiny tart red berries that love cool forests.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.CLOUDBERRY]: { name: "Cloudberry", weight: 5, unitType: "kg", description: "Golden amber berries from the damp north.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.GOOSEBERRY]: { name: "Gooseberry", weight: 5, unitType: "kg", description: "Green translucent berries with a sharp tang.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.ELDERBERRY]: { name: "Elderberry", weight: 5, unitType: "kg", description: "Tiny dark berries in flat clusters.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.CURRANT]: { name: "Currant", weight: 5, unitType: "kg", description: "Bright translucent berries in dangling strings.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.CRANBERRY]: { name: "Cranberry", weight: 5, unitType: "kg", description: "Sour red berries from wet, boggy ground.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.MULBERRY]: { name: "Mulberry", weight: 5, unitType: "kg", description: "Sweet dark berries that stain your fingers.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.BUTTON_MUSHROOM]: { name: "Button Mushroom", weight: 2, unitType: "kg", description: "A humble edible mushroom. Safe and filling.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.OYSTER_MUSHROOM]: { name: "Oyster Mushroom", weight: 2, unitType: "kg", description: "Soft fan-shaped mushrooms growing on wood.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.CHANTERELLE]: { name: "Chanterelle", weight: 2, unitType: "kg", description: "Golden funnel-shaped mushrooms with a peppery aroma.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.PORCINI]: { name: "Porcini", weight: 3, unitType: "kg", description: "A prized meaty mushroom with a nutty taste.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.SHIITAKE]: { name: "Shiitake", weight: 2, unitType: "kg", description: "An earthy mushroom that loves old wood.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.MOREL]: { name: "Morel", weight: 2, unitType: "kg", description: "A honeycombed spring mushroom with a rich flavour.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.HONEY_FUNGUS]: { name: "Honey Fungus", weight: 2, unitType: "kg", description: "Clustered amber mushrooms growing on trees.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.RUSSULA]: { name: "Russula", weight: 2, unitType: "kg", description: "A brittle cap with a bright, peppery bite.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.BOLETE]: { name: "Bolete", weight: 3, unitType: "kg", description: "A sturdy mushroom with a spongy underside.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.MEADOW_MUSHROOM]: { name: "Meadow Mushroom", weight: 2, unitType: "kg", description: "A common field mushroom with a mild taste.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.BANANAS]: { name: "Bananas", weight: 4, unitType: "kg", description: "Sweet yellow fruit growing in bunches on banana trees.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.COCONUTS]: { name: "Coconuts", weight: 4, unitType: "kg", description: "Hard-shelled tropical fruit with sweet water and white flesh.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.APPLES]: { name: "Apples", weight: 4, unitType: "kg", description: "Crisp fruit from apple trees. A classic survivor's snack.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.PEARS]: { name: "Pears", weight: 4, unitType: "kg", description: "Soft, sweet fruit from pear trees.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.ORANGES]: { name: "Oranges", weight: 4, unitType: "kg", description: "Bright citrus fruit from orange trees.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.LEMONS]: { name: "Lemons", weight: 4, unitType: "kg", description: "Sour yellow citrus fruit from lemon trees.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.LIMES]: { name: "Limes", weight: 4, unitType: "kg", description: "Small green citrus fruit from lime trees.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.CHERRIES]: { name: "Cherries", weight: 4, unitType: "kg", description: "Small red stone fruit from cherry trees.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.PLUMS]: { name: "Plums", weight: 4, unitType: "kg", description: "Juicy purple stone fruit from plum trees.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.PEACHES]: { name: "Peaches", weight: 4, unitType: "kg", description: "Soft fuzzy stone fruit from peach trees.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.APRICOTS]: { name: "Apricots", weight: 4, unitType: "kg", description: "Small golden stone fruit from apricot trees.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.FIGS]: { name: "Figs", weight: 4, unitType: "kg", description: "Sweet soft fruit from fig trees.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.POMEGRANATES]: { name: "Pomegranates", weight: 4, unitType: "kg", description: "Red fruit full of juicy seeds from pomegranate trees.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.OLIVES]: { name: "Olives", weight: 4, unitType: "kg", description: "Small bitter fruit from olive trees.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.MANGOES]: { name: "Mangoes", weight: 4, unitType: "kg", description: "Sweet tropical fruit from mango trees.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.PAPAYAS]: { name: "Papayas", weight: 4, unitType: "kg", description: "Soft orange tropical fruit from papaya trees.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.AVOCADOS]: { name: "Avocados", weight: 4, unitType: "kg", description: "Creamy green fruit from avocado trees.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.GRAPEFRUITS]: { name: "Grapefruits", weight: 4, unitType: "kg", description: "Large bitter citrus fruit from grapefruit trees.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.PERSIMMONS]: { name: "Persimmons", weight: 4, unitType: "kg", description: "Orange fruit from persimmon trees. Sweet when ripe.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.QUINCES]: { name: "Quinces", weight: 4, unitType: "kg", description: "Hard fragrant fruit from quince trees.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.GUAVAS]: { name: "Guavas", weight: 4, unitType: "kg", description: "Fragrant tropical fruit from guava trees.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.LYCHEES]: { name: "Lychees", weight: 4, unitType: "kg", description: "Small sweet fruit from lychee trees.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.DRAGONFRUITS]: { name: "Dragonfruits", weight: 4, unitType: "kg", description: "Bright tropical fruit from dragonfruit trees.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.MULBERRIES]: { name: "Mulberries", weight: 4, unitType: "kg", description: "Sweet dark fruit from mulberry trees.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.ROWAN_BERRIES]: { name: "Rowan Berries", weight: 4, unitType: "kg", description: "Tart red berries from rowan trees.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.BIRD_CHERRIES]: { name: "Bird Cherries", weight: 4, unitType: "kg", description: "Small dark fruit from bird cherry trees.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.MEDLARS]: { name: "Medlars", weight: 4, unitType: "kg", description: "Brown fruit from medlar trees. Best after frost.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.SERVICEBERRIES]: { name: "Serviceberries", weight: 4, unitType: "kg", description: "Small purple fruit from service trees.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.WALNUTS]: { name: "Walnuts", weight: 4, unitType: "kg", description: "Hard-shelled nuts from walnut trees.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.HAZELNUTS]: { name: "Hazelnuts", weight: 4, unitType: "kg", description: "Small round nuts from hazelnut trees.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.ALMONDS]: { name: "Almonds", weight: 4, unitType: "kg", description: "Oval nuts from almond trees.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.CHESTNUTS]: { name: "Chestnuts", weight: 4, unitType: "kg", description: "Starchy nuts from chestnut trees.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.PECANS]: { name: "Pecans", weight: 4, unitType: "kg", description: "Sweet rich nuts from pecan trees.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.PISTACHIOS]: { name: "Pistachios", weight: 4, unitType: "kg", description: "Green nuts from pistachio trees.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.CASHEWS]: { name: "Cashews", weight: 4, unitType: "kg", description: "Curved nuts from cashew trees.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.MACADAMIAS]: { name: "Macadamias", weight: 4, unitType: "kg", description: "Hard round nuts from macadamia trees.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.BRAZIL_NUTS]: { name: "Brazil Nuts", weight: 4, unitType: "kg", description: "Large oily nuts from Brazil nut trees.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.HICKORY_NUTS]: { name: "Hickory Nuts", weight: 4, unitType: "kg", description: "Hard-shelled nuts from hickory trees.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.BEECHNUTS]: { name: "Beechnuts", weight: 4, unitType: "kg", description: "Tiny triangular nuts from beech trees.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.ACORNS]: { name: "Acorns", weight: 4, unitType: "kg", description: "Bitter nuts from oak trees. Edible when prepared.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.PINE_NUTS]: { name: "Pine Nuts", weight: 4, unitType: "kg", description: "Small seeds from pine cones.", category: RESOURCE_CATEGORIES.Food },
    [RESOURCE_IDS.MAPLE_SIRUP]: { name: "Maple sirup", weight: 0.5, unitType: "kg", description: "Sweet golden sirup collected from a tapped maple tree.", category: RESOURCE_CATEGORIES.Food, Tastymeter: 8 },
    [RESOURCE_IDS.BUG_MEAT]: { name: "Bug meat", weight: 0.5, unitType: "kg", description: "A fresh chunk of bug meat. It twitches faintly.", category: RESOURCE_CATEGORIES.Food, Tastymeter: 6, meat: true },
    [RESOURCE_IDS.CHICKEN_MEAT]: { name: "Chicken Meat", weight: 0.5, unitType: "kg", description: "Fresh meat from a very angry bird. Probably safe to eat.", category: RESOURCE_CATEGORIES.Food, Tastymeter: 7, meat: true },
    [RESOURCE_IDS.JELLY]: { name: "Jelly", weight: 0.5, unitType: "kg", description: "A wobbly blue jelly. It jiggles when you look at it.", category: RESOURCE_CATEGORIES.Food, Tastymeter: 5, jelly: true },
    [RESOURCE_IDS.EGG]: { name: "Egg", weight: 0.05, unitType: "kg", description: "A fresh egg, still warm from the nest. Handle it gently.", category: RESOURCE_CATEGORIES.Food, Tastymeter: 6, egg: true },
    [RESOURCE_IDS.LINEN_CLOTH]: { name: "Linen cloth", weight: 0.2, unitType: "kg", description: "Woven flax cloth, soft and sturdy. The first real textile of a settled tailor.", category: RESOURCE_CATEGORIES.Intermediate, tailoring: true },
    [RESOURCE_IDS.GILDED_CLOTH]: { name: "Gilded cloth", weight: 0.2, unitType: "kg", description: "Linen cloth reinforced with gold thread and caustic lime. Rich, bright and surprisingly sturdy.", category: RESOURCE_CATEGORIES.Intermediate, tailoring: true },
    [RESOURCE_IDS.ASS_HIDE]: { name: "AssHide", weight: 1, unitType: "kg", description: "A raw strip of hide cut from the rear of something that had the misfortune to carry it.", category: RESOURCE_CATEGORIES.Raw },
    [RESOURCE_IDS.DRY_ASS_HIDE]: { name: "DryAssHide", weight: 0.6, unitType: "kg", description: "AssHide stretched and dried until it is stiff, light and ready for the tanning tub.", category: RESOURCE_CATEGORIES.Intermediate, tailoring: true },
    [RESOURCE_IDS.LEATHER]: { name: "Leather", weight: 0.4, unitType: "kg", description: "Tanned hide, supple and durable. The foundation of every serious leather project.", category: RESOURCE_CATEGORIES.Intermediate, tailoring: true },
    [RESOURCE_IDS.PAPER]: { name: "Paper", weight: 0.01, unitType: "kg", description: "A clean sheet pressed from soaked sawdust. The first page of every proper book.", category: RESOURCE_CATEGORIES.Intermediate, wizardy: true, books: true },
    [RESOURCE_IDS.SAWDUST]: { name: "Sawdust", weight: 0.01, unitType: "kg", description: "Fine wooden dust left behind by sawing and planing. Alchemists and papermakers both want it.", category: RESOURCE_CATEGORIES.Intermediate, alchemy: true },
    [RESOURCE_IDS.SCROLL]: { name: "Scroll", weight: 0.05, unitType: "kg", description: "Paper covered in careful notes and rolled tight. Reading it slowly turns study into instinct.", category: RESOURCE_CATEGORIES.Intermediate, wizardy: true, books: true },
    [RESOURCE_IDS.BOOK]: { name: "Book", weight: 0.4, unitType: "kg", description: "Clean paper bound in leather. A proper book is a shelf's worth of knowledge you can carry.", category: RESOURCE_CATEGORIES.Intermediate, wizardy: true, books: true },
    [RESOURCE_IDS.TOME]: { name: "Tome", weight: 1, unitType: "kg", description: "A heavy tome bound in gold-trimmed leather. Some of what it teaches refuses to be forgotten.", category: RESOURCE_CATEGORIES.Intermediate, wizardy: true, books: true },
    [RESOURCE_IDS.QUICK_LIME]: { name: "Quick lime", weight: 1, unitType: "kg", description: "A caustic white powder made by burning limestone. Useful in alchemy, but harsh on the hands and lungs.", category: RESOURCE_CATEGORIES.Intermediate, alchemy: true },
    [RESOURCE_IDS.MYSTERY_MEAT]: { name: "Mystery meat", weight: 0.4, unitType: "kg", description: "A dense cube of unidentified meat. It is still warm and faintly twitching.", category: RESOURCE_CATEGORIES.Food, Tastymeter: 3, meat: true },
    [RESOURCE_IDS.BEEF]: { name: "Beef", weight: 0.5, unitType: "kg", description: "A thick cut of beef from a very strange cow. Rich, red and reassuringly ordinary.", category: RESOURCE_CATEGORIES.Food, Tastymeter: 8, meat: true },
    [RESOURCE_IDS.BOAR_MEAT]: { name: "Boar meat", weight: 0.5, unitType: "kg", description: "Dark, gamey meat from a very square boar. Best cooked thoroughly.", category: RESOURCE_CATEGORIES.Food, Tastymeter: 7, meat: true },
    [RESOURCE_IDS.SPIRIT_ASPIC]: { name: "Spirit aspic", weight: 0.1, unitType: "kg", description: "A cold, ghostly gel that refuses to stop wobbling.", category: RESOURCE_CATEGORIES.Intermediate, alchemy: true },
    [RESOURCE_IDS.MOB_SPIRIT_DROPS]: { name: "Mob spirit drops", weight: 0.1, unitType: "kg", description: "A single drop of condensed mob spirit.", category: RESOURCE_CATEGORIES.Intermediate, wizardy: true, mobSpirit: true },
    [RESOURCE_IDS.MOB_SPIRIT_TEARS]: { name: "Mob spirit tears", weight: 0.1, unitType: "kg", description: "A frozen tear shed by a slain mob spirit.", category: RESOURCE_CATEGORIES.Intermediate, wizardy: true, mobSpirit: true },
    [RESOURCE_IDS.MOB_SPIRIT_PART]: { name: "Mob spirit part", weight: 0.1, unitType: "kg", description: "A fragment left behind by a powerful mob spirit.", category: RESOURCE_CATEGORIES.Intermediate, wizardy: true, mobSpirit: true },
    [RESOURCE_IDS.MINOR_MOB_SPIRIT]: { name: "Minor Mob spirit", weight: 0.1, unitType: "kg", description: "A faint, minor mob spirit.", category: RESOURCE_CATEGORIES.Intermediate, wizardy: true, mobSpirit: true },
    [RESOURCE_IDS.MEDIUM_MOB_SPIRIT]: { name: "Medium mob spirit", weight: 0.1, unitType: "kg", description: "A dense, medium mob spirit.", category: RESOURCE_CATEGORIES.Intermediate, wizardy: true, mobSpirit: true },
    [RESOURCE_IDS.BIG_MOB_SPIRIT]: { name: "Big mob spirit", weight: 0.1, unitType: "kg", description: "A powerful big mob spirit.", category: RESOURCE_CATEGORIES.Intermediate, wizardy: true, mobSpirit: true },
    [RESOURCE_IDS.TEMPUS]: {
        name: "Tempus",
        weight: 0,
        unitType: "",
        description: "Distilled moments of skipped time.",
        category: RESOURCE_CATEGORIES.Intermediate,
        wizardy: true,
        chrono: true,
    },
    [RESOURCE_IDS.GRAND_MOB_SPIRIT]: { name: "Grand mob spirit", weight: 0.1, unitType: "kg", description: "A grand mob spirit of immense power.", category: RESOURCE_CATEGORIES.Intermediate, wizardy: true, mobSpirit: true },
    [RESOURCE_IDS.SUGAR]: { name: "Sugar", weight: 0.1, unitType: "kg", description: "Sweet white crystals ground from sugarcane or beetroot.", category: RESOURCE_CATEGORIES.Intermediate, sweets: true },
    [RESOURCE_IDS.ROCKS]: { name: "Rocks", weight: 2, unitType: "", description: "Common rocks which can be founded everywhere. Yeah it's somewhat heavy", category: RESOURCE_CATEGORIES.Raw },
    [RESOURCE_IDS.BRANCHES]: { name: "Branches", weight: 0.5, unitType: "", description: "just light version of branch", category: RESOURCE_CATEGORIES.Raw },
    [RESOURCE_IDS.STICKS]: { name: "Sticks", weight: 2, unitType: "", description: "A big stick", category: RESOURCE_CATEGORIES.Raw },
    [RESOURCE_IDS.LEAVES]: { name: "Leaves", weight: 0.01, unitType: "kg", description: "Kinda coverable. Not edible, i say IT'S NOT EDIBLE", category: RESOURCE_CATEGORIES.Raw },
    // Flint is a full copy of Rocks, only its forage difficulty differs.
    [RESOURCE_IDS.FLINT]: { name: "Flint", weight: 2, unitType: "", description: "Common rocks which can be founded everywhere. Yeah it's somewhat heavy", category: RESOURCE_CATEGORIES.Raw },
    // Grass copies the Leaves parameters; it is foraged at difficulty 1.
    [RESOURCE_IDS.GRASS]: { name: "Grass", weight: 0.01, unitType: "kg", description: "Directly stolen from herbivores", category: RESOURCE_CATEGORIES.Raw },
    [RESOURCE_IDS.FIBERS]: { name: "Fibers", weight: 0.01, unitType: "kg", description: "You slaugher so many grass for that...", category: RESOURCE_CATEGORIES.Intermediate },
    [RESOURCE_IDS.SHAFTS]: { name: "Shafts", weight: 0.01, unitType: "kg", description: "Sticks cut into straight wooden shafts. The base for many tools.", category: RESOURCE_CATEGORIES.Intermediate },
    [RESOURCE_IDS.HANDLES]: { name: "Handles", weight: 0.01, unitType: "kg", description: "Shafts shaped into comfortable wooden handles for tools.", category: RESOURCE_CATEGORIES.Intermediate },
    [RESOURCE_IDS.ASH]: { name: "Ash", weight: 0.01, unitType: "kg", description: "Fine grey ash left behind by a burning campfire. Alchemical base.", category: RESOURCE_CATEGORIES.Intermediate },
    [RESOURCE_IDS.WOODEN_LOGS]: { name: "Wooden logs", weight: 2, unitType: "kg", description: "Freshly cut logs. The raw wood behind every proper timber project.", category: RESOURCE_CATEGORIES.Raw },
    [RESOURCE_IDS.WOODEN_PLANK]: { name: "Wooden Plank", weight: 0.5, unitType: "kg", description: "A smooth plank planed from a wooden log. The base for advanced carpentry.", category: RESOURCE_CATEGORIES.Intermediate },
    [RESOURCE_IDS.WOODEN_BEAMS]: { name: "Wooden Beams", weight: 2, unitType: "kg", description: "Heavy squared timber beams. Essential for sturdy frames and construction.", category: RESOURCE_CATEGORIES.Intermediate },
    [RESOURCE_IDS.WOODEN_GEARS]: { name: "Wooden gears", weight: 0.3, unitType: "kg", description: "Toothed wooden wheels carved from a single plank. They turn a steady pull into rotation for simple mechanisms.", category: RESOURCE_CATEGORIES.Intermediate },
    [RESOURCE_IDS.MORTAR]: { name: "Mortar", weight: 2, unitType: "kg", description: "A thick grey binding paste made from sand, clay and water. Essential for masonry.", category: RESOURCE_CATEGORIES.Intermediate },
    [RESOURCE_IDS.LIMESTONE]: { name: "Limestone", weight: 2, unitType: "", description: "Pale sedimentary stone. A useful source of lime for masonry and alchemy.", category: RESOURCE_CATEGORIES.Raw },
    [RESOURCE_IDS.COAL]: { name: "Coal", weight: 2, unitType: "", description: "Dark combustible stone. Burns hot and long.", category: RESOURCE_CATEGORIES.Raw },
    [RESOURCE_IDS.ROCKSALT]: { name: "Rocksalt", weight: 2, unitType: "", description: "Coarse crystalline salt mined from ancient deposits.", category: RESOURCE_CATEGORIES.Raw },
    [RESOURCE_IDS.HEAT_UNITS]: { name: "Heat Units", weight: 0.01, unitType: "", description: "Stored furnace heat, measured in abstract units. Needed for smelting ore.", category: RESOURCE_CATEGORIES.Intermediate },
    [RESOURCE_IDS.COPPER_BAR]: { name: "Copper Bar", weight: 2, unitType: "kg", description: "A refined copper bar, ready for smithing.", category: RESOURCE_CATEGORIES.Intermediate },
    [RESOURCE_IDS.IRON_BAR]: { name: "Iron Bar", weight: 2, unitType: "kg", description: "A refined iron bar, ready for smithing.", category: RESOURCE_CATEGORIES.Intermediate },
    [RESOURCE_IDS.STEEL_BAR]: { name: "Steel Bar", weight: 2, unitType: "kg", description: "A hard bar of refined steel.", category: RESOURCE_CATEGORIES.Intermediate },
    [RESOURCE_IDS.GOLD_BAR]: { name: "Gold Bar", weight: 2, unitType: "kg", description: "A gleaming bar of refined gold.", category: RESOURCE_CATEGORIES.Intermediate },
    [RESOURCE_IDS.TIN_BAR]: { name: "Tin Bar", weight: 2, unitType: "kg", description: "A soft bar of refined tin.", category: RESOURCE_CATEGORIES.Intermediate },
    [RESOURCE_IDS.BRONZE_BAR]: { name: "Bronze Bar", weight: 2, unitType: "kg", description: "A bar of bronze, an alloy of copper and tin.", category: RESOURCE_CATEGORIES.Intermediate },
    // Digging resources are full copies of Rocks; only their names differ.
    [RESOURCE_IDS.DIRT]: { name: "Dirt", weight: 2, unitType: "", description: "Common rocks which can be founded everywhere. Yeah it's somewhat heavy", category: RESOURCE_CATEGORIES.Raw },
    [RESOURCE_IDS.CLAY]: { name: "Clay", weight: 2, unitType: "", description: "Common rocks which can be founded everywhere. Yeah it's somewhat heavy", category: RESOURCE_CATEGORIES.Raw },
    [RESOURCE_IDS.FERTILE_SOIL]: { name: "Fertile Soil", weight: 2, unitType: "", description: "Common rocks which can be founded everywhere. Yeah it's somewhat heavy", category: RESOURCE_CATEGORIES.Raw },
    [RESOURCE_IDS.PEAT]: { name: "Peat", weight: 2, unitType: "", description: "Common rocks which can be founded everywhere. Yeah it's somewhat heavy", category: RESOURCE_CATEGORIES.Raw },
    [RESOURCE_IDS.TAR]: { name: "Tar", weight: 2, unitType: "", description: "Common rocks which can be founded everywhere. Yeah it's somewhat heavy", category: RESOURCE_CATEGORIES.Raw },
    // Mining resources are tied to the matching SPACE_ELEMENT_NAMES.
    [RESOURCE_IDS.ICE]: { name: "Ice", weight: 2, unitType: "", description: "Frozen water. Cold, clear and slippery.", category: RESOURCE_CATEGORIES.Raw },
    [RESOURCE_IDS.IRON_ORE]: { name: "Iron Ore", weight: 2, unitType: "", description: "Rock laced with iron veins.", category: RESOURCE_CATEGORIES.Raw },
    [RESOURCE_IDS.COPPER_ORE]: { name: "Copper Ore", weight: 2, unitType: "", description: "Rock laced with copper veins.", category: RESOURCE_CATEGORIES.Raw },
    [RESOURCE_IDS.GOLD_ORE]: { name: "Gold Ore", weight: 2, unitType: "", description: "Rock sparkling with gold veins.", category: RESOURCE_CATEGORIES.Raw },
    [RESOURCE_IDS.MARBLE_SLAB]: { name: "Marble Slab", weight: 2, unitType: "", description: "A smooth slab of pale marble.", category: RESOURCE_CATEGORIES.Raw },
    [RESOURCE_IDS.OBSIDIAN_CHUNKS]: { name: "Obsidian Chunks", weight: 2, unitType: "", description: "Sharp black shards of volcanic glass.", category: RESOURCE_CATEGORIES.Raw },
    [RESOURCE_IDS.CORALS]: { name: "Corals", weight: 2, unitType: "", description: "Colorful fragments of coral.", category: RESOURCE_CATEGORIES.Raw },
    [RESOURCE_IDS.TIN_ORE]: { name: "Tin Ore", weight: 2, unitType: "", description: "Rock laced with tin veins.", category: RESOURCE_CATEGORIES.Raw },
    [RESOURCE_IDS.SAND]: { name: "Sand", weight: 2, unitType: "", description: "Loose grains of sand. Warm, dry and everywhere.", category: RESOURCE_CATEGORIES.Raw },
};

// Smithing components come in six metals. The sprites and resource folder are
// shared by the whole family, while the display names include the metal.
const SMITHING_METALS = Object.freeze([
    Object.freeze({
        name: "Iron",
        barId: RESOURCE_IDS.IRON_BAR,
        clockGearId: RESOURCE_IDS.IRON_CLOCK_GEARS,
        ids: Object.freeze([
            RESOURCE_IDS.IRON_NAILS,
            RESOURCE_IDS.IRON_RIVETS,
            RESOURCE_IDS.IRON_TUBES,
            RESOURCE_IDS.IRON_SHEET_PLATES,
            RESOURCE_IDS.IRON_CHAIN,
        ]),
    }),
    Object.freeze({
        name: "Copper",
        barId: RESOURCE_IDS.COPPER_BAR,
        clockGearId: RESOURCE_IDS.COPPER_CLOCK_GEARS,
        ids: Object.freeze([
            RESOURCE_IDS.COPPER_NAILS,
            RESOURCE_IDS.COPPER_RIVETS,
            RESOURCE_IDS.COPPER_TUBES,
            RESOURCE_IDS.COPPER_SHEET_PLATES,
            RESOURCE_IDS.COPPER_CHAIN,
        ]),
    }),
    Object.freeze({
        name: "Tin",
        barId: RESOURCE_IDS.TIN_BAR,
        clockGearId: RESOURCE_IDS.TIN_CLOCK_GEARS,
        ids: Object.freeze([
            RESOURCE_IDS.TIN_NAILS,
            RESOURCE_IDS.TIN_RIVETS,
            RESOURCE_IDS.TIN_TUBES,
            RESOURCE_IDS.TIN_SHEET_PLATES,
            RESOURCE_IDS.TIN_CHAIN,
        ]),
    }),
    Object.freeze({
        name: "Bronze",
        barId: RESOURCE_IDS.BRONZE_BAR,
        clockGearId: RESOURCE_IDS.BRONZE_CLOCK_GEARS,
        ids: Object.freeze([
            RESOURCE_IDS.BRONZE_NAILS,
            RESOURCE_IDS.BRONZE_RIVETS,
            RESOURCE_IDS.BRONZE_TUBES,
            RESOURCE_IDS.BRONZE_SHEET_PLATES,
            RESOURCE_IDS.BRONZE_CHAIN,
        ]),
    }),
    Object.freeze({
        name: "Steel",
        barId: RESOURCE_IDS.STEEL_BAR,
        clockGearId: RESOURCE_IDS.STEEL_CLOCK_GEARS,
        ids: Object.freeze([
            RESOURCE_IDS.STEEL_NAILS,
            RESOURCE_IDS.STEEL_RIVETS,
            RESOURCE_IDS.STEEL_TUBES,
            RESOURCE_IDS.STEEL_SHEET_PLATES,
            RESOURCE_IDS.STEEL_CHAIN,
        ]),
    }),
    Object.freeze({
        name: "Gold",
        barId: RESOURCE_IDS.GOLD_BAR,
        clockGearId: RESOURCE_IDS.GOLD_CLOCK_GEARS,
        ids: Object.freeze([
            RESOURCE_IDS.GOLD_NAILS,
            RESOURCE_IDS.GOLD_RIVETS,
            RESOURCE_IDS.GOLD_TUBES,
            RESOURCE_IDS.GOLD_SHEET_PLATES,
            RESOURCE_IDS.GOLD_CHAIN,
        ]),
    }),
]);

const SMITHING_PARTS = Object.freeze([
    Object.freeze({ name: "Nails", weight: 0.1, unitType: "kg", suffix: "for fastening wood, plates and fittings." }),
    Object.freeze({ name: "Rivets", weight: 0.1, unitType: "kg", suffix: "for joining metal plates and frames." }),
    Object.freeze({ name: "Tubes", weight: 0.5, unitType: "kg", suffix: "for pipes, frames and mechanisms." }),
    Object.freeze({ name: "Sheet Plates", weight: 1, unitType: "kg", suffix: "for panels, armor and machine parts." }),
    Object.freeze({ name: "Chain", weight: 0.5, unitType: "kg", suffix: "for pulling, lifting and securing heavy loads." }),
]);

// Per-metal part recipes. `partIndex` matches SMITHING_PARTS / metal.ids order.
// All parts use the same Smithing production formula as bar smelting; only the
// metal and Heat Unit costs and the output batch differ.
const SMITHING_PART_RECIPES = Object.freeze([
    Object.freeze({
        key: "nails",
        actionName: "Nails",
        outputName: "Nails",
        outputSingular: "Nail",
        partIndex: 0,
        metalPerBatch: 1,
        heatPerBatch: 2,
        outputPerBatch: 10,
    }),
    Object.freeze({
        key: "rivets",
        actionName: "Rivets",
        outputName: "Rivets",
        outputSingular: "Rivet",
        partIndex: 1,
        metalPerBatch: 1,
        heatPerBatch: 2,
        outputPerBatch: 3,
    }),
    Object.freeze({
        key: "tubes",
        actionName: "Tubes",
        outputName: "Tubes",
        outputSingular: "Tube",
        partIndex: 2,
        metalPerBatch: 2,
        heatPerBatch: 4,
        outputPerBatch: 1,
    }),
    Object.freeze({
        key: "plates",
        actionName: "Plates",
        outputName: "Sheet Plates",
        outputSingular: "Sheet Plate",
        partIndex: 3,
        metalPerBatch: 4,
        heatPerBatch: 8,
        outputPerBatch: 1,
    }),
    Object.freeze({
        key: "chain",
        actionName: "Chain",
        outputName: "Chain",
        outputSingular: "Chain",
        partIndex: 4,
        metalPerBatch: 3,
        heatPerBatch: 3,
        outputPerBatch: 1,
    }),
]);

const SMITHING_RESOURCE_IDS = [
    RESOURCE_IDS.HEAT_UNITS,
    RESOURCE_IDS.COPPER_BAR,
    RESOURCE_IDS.IRON_BAR,
    RESOURCE_IDS.STEEL_BAR,
    RESOURCE_IDS.GOLD_BAR,
    RESOURCE_IDS.TIN_BAR,
    RESOURCE_IDS.BRONZE_BAR,
];

SMITHING_METALS.forEach(function (metal) {
    SMITHING_PARTS.forEach(function (part, index) {
        const resourceId = metal.ids[index];
        RESOURCE_DEFS[resourceId] = Object.freeze({
            name: metal.name + " " + part.name,
            weight: part.weight,
            unitType: part.unitType,
            description: metal.name + " " + part.name.toLowerCase() + " " + part.suffix,
            category: RESOURCE_CATEGORIES.Intermediate,
        });
        SMITHING_RESOURCE_IDS.push(resourceId);
    });
});

Object.freeze(SMITHING_RESOURCE_IDS);

// Clock gears are made from every smithing metal and shown in the Chrono
// resource branch. They are not smithing parts themselves, so they are kept out
// of SMITHING_RESOURCE_IDS and use their own `chrono` icon folder.
SMITHING_METALS.forEach(function (metal) {
    RESOURCE_DEFS[metal.clockGearId] = Object.freeze({
        name: metal.name + " Clock Gears",
        weight: 0.3,
        unitType: "kg",
        description: "Precision " + metal.name.toLowerCase()
            + " gears cut and meshed for clocks and other fine mechanisms.",
        category: RESOURCE_CATEGORIES.Intermediate,
        chrono: true,
    });
});

// --- herbs -----------------------------------------------------------------
// Every herb is a normal resource that can be gathered with Forage. Whether a
// herb can be found is decided by the current tile's biome id and temperature;
// `biomes` lists the tile types and `tempMin`/`tempMax` the tile temperature
// range (world temperature, roughly -2..2).
const HERB_USE = Object.freeze({
    Edible: "edible",
    Medical: "medical",
    Spice: "spice",
    Alchemical: "alchemical",
    Magical: "magical",
});

const HERB_USE_META = Object.freeze({
    [HERB_USE.Edible]: {
        label: "Edible",
        category: RESOURCE_CATEGORIES.Food,
        description: "A wild edible herb. Chewing it fills the belly and lifts the spirits.",
        tastymeter: 6,
    },
    [HERB_USE.Medical]: {
        label: "Medical",
        category: RESOURCE_CATEGORIES.Raw,
        description: "A medicinal herb. Herbalists prize it for its healing properties.",
        tastymeter: 2,
    },
    [HERB_USE.Spice]: {
        label: "Spice",
        category: RESOURCE_CATEGORIES.Raw,
        description: "An aromatic spice herb. Makes bland survival food taste like a meal.",
        tastymeter: 8,
    },
    [HERB_USE.Alchemical]: {
        label: "Alchemical",
        category: RESOURCE_CATEGORIES.Intermediate,
        description: "An alchemical herb. Reagents like this are the backbone of every proper concoction.",
        tastymeter: 1,
    },
    [HERB_USE.Magical]: {
        label: "Magical",
        category: RESOURCE_CATEGORIES.Intermediate,
        description: "A magical herb humming with faint power. Alchemists would pay dearly for it.",
        tastymeter: 1,
    },
});

const HERB_DEFS = [];

function registerHerb(id, name, use, biomes, tempMin, tempMax, difficulty, amount, weight) {
    const meta = HERB_USE_META[use];
    const definition = {
        id: id,
        name: name,
        use: use,
        useLabel: meta.label,
        biomes: Object.freeze((biomes || []).slice()),
        tempMin: tempMin,
        tempMax: tempMax,
        difficulty: difficulty,
        amount: amount,
        weight: weight || 1,
        description: meta.description,
        tastymeter: meta.tastymeter,
    };

    RESOURCE_DEFS[id] = {
        name: name,
        weight: 0.01,
        unitType: "kg",
        description: meta.description,
        category: meta.category,
        herb: true,
        herbUse: use,
        herbBiomes: definition.biomes,
        herbTempMin: tempMin,
        herbTempMax: tempMax,
        Tastymeter: meta.tastymeter,
    };
    HERB_DEFS.push(Object.freeze(definition));
}

// Edible herbs
registerHerb(3001, "Sassafras", HERB_USE.Edible, [4, 5, 11, 89, 91], 0.0, 0.7, 8, 0.02);
registerHerb(3002, "Oregano", HERB_USE.Edible, [4, 7, 11, 91], 0.0, 0.7, 8, 0.02);
registerHerb(3003, "Wild Basil", HERB_USE.Edible, [4, 11, 19, 91], 0.3, 1.2, 10, 0.02);
registerHerb(3004, "Thyme", HERB_USE.Edible, [7, 10, 11, 91], 0.2, 1.2, 10, 0.02);
registerHerb(3005, "Sage", HERB_USE.Edible, [7, 10, 11, 91], 0.2, 1.0, 10, 0.02);
registerHerb(3006, "Rosemary", HERB_USE.Edible, [7, 10, 19], 0.4, 1.4, 12, 0.02);
registerHerb(3007, "Mint", HERB_USE.Edible, [4, 5, 14, 20, 91], -0.2, 0.9, 8, 0.02);
registerHerb(3008, "Lemon Balm", HERB_USE.Edible, [4, 5, 91], 0.0, 0.7, 10, 0.02);
registerHerb(3009, "Chamomile", HERB_USE.Edible, [4, 11, 13, 91], -0.5, 0.8, 7, 0.02);
registerHerb(3010, "Dandelion", HERB_USE.Edible, [4, 5, 11, 13, 91], -0.9, 0.9, 6, 0.02);
registerHerb(3011, "Sorrel", HERB_USE.Edible, [5, 6, 12, 89], -0.9, 0.5, 9, 0.02);
registerHerb(3012, "Wild Garlic", HERB_USE.Edible, [5, 6, 89, 90], -0.5, 0.5, 12, 0.02);
registerHerb(3013, "Ramps", HERB_USE.Edible, [5, 6, 89, 90], -0.5, 0.5, 14, 0.02);
registerHerb(3014, "Watercress", HERB_USE.Edible, [14, 20, 86], -0.5, 1.0, 10, 0.02);
registerHerb(3015, "Chickweed", HERB_USE.Edible, [4, 5, 13, 91], -1.0, 0.7, 6, 0.02);
registerHerb(3016, "Wood Sorrel", HERB_USE.Edible, [5, 6, 89], -0.5, 0.7, 8, 0.02);
registerHerb(3017, "Purslane", HERB_USE.Edible, [10, 11, 19], 0.5, 1.5, 9, 0.02);
registerHerb(3018, "Fennel", HERB_USE.Edible, [4, 7, 11, 91], 0.1, 0.9, 10, 0.02);
registerHerb(3019, "Caraway", HERB_USE.Edible, [4, 11, 91], -0.2, 0.7, 9, 0.02);
registerHerb(3020, "Lovage", HERB_USE.Edible, [5, 7, 91], -0.5, 0.6, 11, 0.02);
registerHerb(3021, "Sweet Cicely", HERB_USE.Edible, [5, 6, 89], -0.7, 0.5, 12, 0.02);
registerHerb(3022, "Borage", HERB_USE.Edible, [3, 4, 91], 0.0, 0.8, 9, 0.02);
registerHerb(3023, "Marjoram", HERB_USE.Edible, [7, 10, 11], 0.3, 1.2, 11, 0.02);
registerHerb(3024, "Tarragon", HERB_USE.Edible, [7, 11, 91], 0.1, 1.0, 11, 0.02);

// Medical herbs
registerHerb(3025, "Plantain", HERB_USE.Medical, [4, 5, 7, 11, 91], -0.7, 1.0, 5, 0.02);
registerHerb(3026, "Belladonna", HERB_USE.Medical, [5, 6, 89, 90], -0.3, 0.6, 20, 0.02);
registerHerb(3027, "Yarrow", HERB_USE.Medical, [4, 7, 11, 13, 91], -0.9, 0.9, 8, 0.02);
registerHerb(3028, "St. John's Wort", HERB_USE.Medical, [4, 5, 7, 11, 91], -0.4, 0.9, 10, 0.02);
registerHerb(3029, "Echinacea", HERB_USE.Medical, [4, 11, 91], 0.0, 0.8, 12, 0.02);
registerHerb(3030, "Goldenseal", HERB_USE.Medical, [5, 6, 89], -0.5, 0.5, 18, 0.02);
registerHerb(3031, "Comfrey", HERB_USE.Medical, [4, 5, 7, 14], -0.5, 0.9, 10, 0.02);
registerHerb(3032, "Calendula", HERB_USE.Medical, [3, 4, 11, 91], 0.0, 0.9, 9, 0.02);
registerHerb(3033, "Valerian", HERB_USE.Medical, [5, 14, 20], -0.6, 0.6, 14, 0.02);
registerHerb(3034, "Feverfew", HERB_USE.Medical, [4, 5, 7, 91], -0.4, 0.8, 10, 0.02);
registerHerb(3035, "Nettle", HERB_USE.Medical, [4, 5, 11, 13, 91], -0.9, 0.9, 6, 0.02);
registerHerb(3036, "Burdock", HERB_USE.Medical, [4, 5, 11, 91], -0.7, 0.8, 8, 0.02);
registerHerb(3037, "Mullein", HERB_USE.Medical, [4, 7, 10, 11], -0.5, 1.1, 9, 0.02);
registerHerb(3038, "Coltsfoot", HERB_USE.Medical, [4, 11, 13, 18], -1.0, 0.6, 8, 0.02);
registerHerb(3039, "Marshmallow", HERB_USE.Medical, [4, 14, 20], -0.5, 0.9, 12, 0.02);
registerHerb(3040, "Witch Hazel", HERB_USE.Medical, [5, 6, 89, 90], -0.6, 0.5, 17, 0.02);
registerHerb(3041, "Boneset", HERB_USE.Medical, [5, 14, 20], -0.5, 0.7, 13, 0.02);
registerHerb(3042, "Hyssop", HERB_USE.Medical, [7, 10, 11], 0.2, 1.1, 11, 0.02);
registerHerb(3043, "Rue", HERB_USE.Medical, [7, 10, 19], 0.4, 1.3, 14, 0.02);
registerHerb(3044, "Wormwood", HERB_USE.Medical, [7, 10, 11, 13], 0.0, 1.2, 12, 0.02);
registerHerb(3045, "Tansy", HERB_USE.Medical, [4, 7, 11, 91], -0.3, 0.9, 10, 0.02);

// Spice herbs
registerHerb(3046, "Dill", HERB_USE.Spice, [4, 5, 91], -0.3, 0.7, 7, 0.02);
registerHerb(3047, "Coriander", HERB_USE.Spice, [3, 4, 11, 91], 0.2, 1.1, 8, 0.02);
registerHerb(3048, "Cumin", HERB_USE.Spice, [10, 11, 19], 0.5, 1.4, 9, 0.02);
registerHerb(3049, "Chili Pepper", HERB_USE.Spice, [10, 15, 19], 0.6, 1.6, 12, 0.02);
registerHerb(3050, "Saffron", HERB_USE.Spice, [10, 19], 0.7, 1.5, 24, 0.01);
registerHerb(3051, "Turmeric", HERB_USE.Spice, [15, 19], 0.8, 1.6, 18, 0.02);
registerHerb(3052, "Ginger", HERB_USE.Spice, [15, 19], 0.8, 1.6, 16, 0.02);
registerHerb(3053, "Cardamom", HERB_USE.Spice, [15], 0.8, 1.6, 20, 0.02);
registerHerb(3054, "Anise", HERB_USE.Spice, [4, 11, 19], 0.2, 1.1, 10, 0.02);
registerHerb(3055, "Mustard", HERB_USE.Spice, [4, 11, 91], 0.0, 0.9, 7, 0.02);
registerHerb(3056, "Horseradish", HERB_USE.Spice, [4, 5, 91], -0.6, 0.7, 12, 0.02);
registerHerb(3057, "Juniper", HERB_USE.Spice, [7, 8, 12, 13], -1.2, 0.2, 14, 0.02);
registerHerb(3058, "Bay Laurel", HERB_USE.Spice, [7, 19], 0.4, 1.3, 16, 0.02);
registerHerb(3059, "Paprika", HERB_USE.Spice, [10, 15, 19], 0.6, 1.5, 12, 0.02);

// Alchemical herbs
registerHerb(3060, "Nightshade", HERB_USE.Alchemical, [5, 6, 89, 90], -0.4, 0.7, 20, 0.02);
registerHerb(3061, "Henbane", HERB_USE.Alchemical, [4, 7, 10, 11], 0.1, 1.0, 18, 0.02);
registerHerb(3062, "Wolfsbane", HERB_USE.Alchemical, [7, 8, 12, 13], -1.2, 0.1, 22, 0.02);
registerHerb(3063, "Foxglove", HERB_USE.Alchemical, [5, 6, 89, 90], -0.5, 0.6, 18, 0.02);
registerHerb(3064, "Hemlock", HERB_USE.Alchemical, [5, 6, 14, 89], -0.4, 0.7, 20, 0.02);
registerHerb(3065, "Mugwort", HERB_USE.Alchemical, [4, 5, 7, 11, 91], -0.6, 0.9, 12, 0.02);
registerHerb(3066, "Poppy", HERB_USE.Alchemical, [4, 7, 11, 91], 0.0, 1.0, 14, 0.02);
registerHerb(3067, "Datura", HERB_USE.Alchemical, [10, 15, 19], 0.6, 1.5, 22, 0.02);
registerHerb(3068, "Bloodroot", HERB_USE.Alchemical, [5, 6, 89, 90], -0.5, 0.5, 20, 0.02);
registerHerb(3069, "Bittercress", HERB_USE.Alchemical, [5, 14, 20], -0.4, 0.7, 12, 0.02);
registerHerb(3070, "Copperleaf", HERB_USE.Alchemical, [7, 96, 98], -0.2, 1.0, 16, 0.02);
registerHerb(3071, "Ironweed", HERB_USE.Alchemical, [7, 8, 98], -0.8, 0.8, 16, 0.02);
registerHerb(3072, "Saltmoss", HERB_USE.Alchemical, [3, 18, 92], -0.5, 1.2, 12, 0.02);
registerHerb(3073, "Tarbloom", HERB_USE.Alchemical, [14, 97], 0.2, 1.0, 18, 0.02);
registerHerb(3074, "Ashen Herb", HERB_USE.Alchemical, [7, 87, 93], 0.0, 1.4, 18, 0.02);

// Magical herbs
registerHerb(3075, "Mandrake", HERB_USE.Magical, [6, 86, 89, 90], -0.5, 0.9, 30, 0.01);
registerHerb(3076, "Moonflower", HERB_USE.Magical, [6, 86, 90], -0.6, 0.8, 26, 0.01);
registerHerb(3077, "Starflower", HERB_USE.Magical, [9, 86, 90], -1.0, 0.6, 28, 0.01);
registerHerb(3078, "Mana Thistle", HERB_USE.Magical, [86, 90], -0.5, 1.0, 24, 0.01);
registerHerb(3079, "Whispergrass", HERB_USE.Magical, [6, 86, 90], -0.7, 0.7, 22, 0.01);
registerHerb(3080, "Silverleaf", HERB_USE.Magical, [9, 86, 90], -1.0, 0.6, 28, 0.01);
registerHerb(3081, "Dreamroot", HERB_USE.Magical, [6, 86, 90], -0.6, 0.8, 26, 0.01);
registerHerb(3082, "Ghostbloom", HERB_USE.Magical, [6, 86, 93], -0.8, 0.8, 26, 0.01);
registerHerb(3083, "Sunspire", HERB_USE.Magical, [15, 19, 86], 0.5, 1.6, 24, 0.01);
registerHerb(3084, "Voidbloom", HERB_USE.Magical, [86, 87, 93], 0.2, 1.6, 30, 0.01);
registerHerb(3085, "Elven Reed", HERB_USE.Magical, [20, 86, 90], -0.3, 0.9, 20, 0.01);
registerHerb(3086, "Phoenix Fern", HERB_USE.Magical, [15, 86, 87], 0.3, 1.6, 28, 0.01);

const HERB_RESOURCE_IDS = Object.freeze(HERB_DEFS.map(function (herb) {
    return herb.id;
}));

const HERB_EDIBLE_RESOURCE_IDS = Object.freeze(HERB_DEFS
    .filter(function (herb) { return herb.use === HERB_USE.Edible; })
    .map(function (herb) { return herb.id; }));
const HERB_SPICE_RESOURCE_IDS = Object.freeze(HERB_DEFS
    .filter(function (herb) { return herb.use === HERB_USE.Spice; })
    .map(function (herb) { return herb.id; }));
const HERB_ALCHEMY_RESOURCE_IDS = Object.freeze(HERB_DEFS
    .filter(function (herb) {
        return herb.use === HERB_USE.Alchemical || herb.use === HERB_USE.Magical;
    })
    .map(function (herb) { return herb.id; }));

function getHerbDefinition(resourceId) {
    const id = Number(resourceId);
    return HERB_DEFS.find(function (herb) { return herb.id === id; }) || null;
}

function isHerbResource(resourceId) {
    return getHerbDefinition(resourceId) !== null;
}

const HERB_BIOME_NAMES = Object.freeze({
    3: "Beach",
    4: "Plains",
    5: "Forest",
    6: "Dark Forest",
    7: "Hills",
    8: "Mountains",
    9: "Snowy Mountains",
    10: "Desert",
    11: "Savanna",
    12: "Taiga",
    13: "Tundra",
    14: "Swamp",
    15: "Jungle",
    16: "Mountain Peaks",
    18: "Winter Beach",
    19: "Oasis",
    20: "Lake",
    86: "Mana Pool",
    87: "Volcano",
    89: "Autumn Forest",
    90: "Elven Forest",
    91: "Meadows",
    92: "Corals",
    93: "Obsidian",
    96: "Copper",
    97: "Tar",
    98: "Iron",
    99: "Clay",
});

function getHerbBiomeNames(herb) {
    if (!herb) return [];
    return (herb.biomes || []).map(function (biomeId) {
        return HERB_BIOME_NAMES[biomeId] || ("Biome " + biomeId);
    });
}

// --- vegetables and crops --------------------------------------------------
// Both are ordinary edible Food resources, but the resource panel keeps them
// under Nature instead of raw food. Their definitions copy Leaves: light,
// measured in kilograms and gathered as small batches. Forage uses the same
// biome/temperature/humidity climate rules as herbs.
const PLANT_CLIMATES = Object.freeze({
    Temperate: {
        biomes: [4, 5, 7, 11, 89, 91],
        tempMin: -0.6, tempMax: 1.0,
        humidityMin: -2.0, humidityMax: 2.0,
    },
    Cool: {
        biomes: [5, 6, 12, 13, 89],
        tempMin: -1.2, tempMax: 0.4,
        humidityMin: -2.0, humidityMax: 2.0,
    },
    Garden: {
        biomes: [4, 5, 7, 11, 91],
        tempMin: 0.0, tempMax: 1.1,
        humidityMin: -1.0, humidityMax: 1.5,
    },
    Warm: {
        biomes: [10, 11, 15, 19],
        tempMin: 0.4, tempMax: 1.6,
        humidityMin: -2.0, humidityMax: 2.0,
    },
    Tropical: {
        biomes: [15, 19],
        tempMin: 0.7, tempMax: 1.6,
        humidityMin: 0.2, humidityMax: 2.0,
    },
    Mediterranean: {
        biomes: [3, 7, 19],
        tempMin: 0.3, tempMax: 1.4,
        humidityMin: -1.5, humidityMax: 0.8,
    },
    Wetland: {
        biomes: [14, 20, 86],
        tempMin: -0.3, tempMax: 1.2,
        humidityMin: 0.1, humidityMax: 2.0,
    },
    Arid: {
        biomes: [10, 19],
        tempMin: 0.6, tempMax: 1.6,
        humidityMin: -2.0, humidityMax: 0.2,
    },
    Highland: {
        biomes: [7, 8, 9, 12],
        tempMin: -1.0, tempMax: 0.6,
        humidityMin: -2.0, humidityMax: 2.0,
    },
    Coastal: {
        biomes: [3, 18, 92],
        tempMin: -0.5, tempMax: 1.2,
        humidityMin: -2.0, humidityMax: 2.0,
    },
});

const PLANT_DEFS = [];
const VEGETABLE_RESOURCE_IDS = [];
const CROP_RESOURCE_IDS = [];

function registerFoodPlant(id, plant, kind, resourceIds, description, tastymeter) {
    const climate = plant.climate;
    const humidityMin = Number.isFinite(climate.humidityMin)
        ? climate.humidityMin
        : -2.0;
    const humidityMax = Number.isFinite(climate.humidityMax)
        ? climate.humidityMax
        : 2.0;

    const definition = {
        id: id,
        name: plant.name,
        kind: kind,
        biomes: Object.freeze((climate.biomes || []).slice()),
        tempMin: climate.tempMin,
        tempMax: climate.tempMax,
        humidityMin: humidityMin,
        humidityMax: humidityMax,
        difficulty: plant.difficulty,
        amount: plant.amount,
        weight: plant.weight || 1,
    };

    RESOURCE_DEFS[id] = {
        name: plant.name,
        weight: 0.01,
        unitType: "kg",
        description: description,
        category: RESOURCE_CATEGORIES.Food,
        tags: kind === "crop" ? [RESOURCE_TAGS.Seed] : [],
        plantKind: kind,
        plantBiomes: definition.biomes,
        plantTempMin: definition.tempMin,
        plantTempMax: definition.tempMax,
        plantHumidityMin: definition.humidityMin,
        plantHumidityMax: definition.humidityMax,
        Tastymeter: tastymeter,
    };
    PLANT_DEFS.push(Object.freeze(definition));
    resourceIds.push(id);
}

const VEGETABLE_DEFS = [
    { name: "Carrot", climate: PLANT_CLIMATES.Temperate, difficulty: 4, amount: 0.03 },
    { name: "Potato", climate: PLANT_CLIMATES.Temperate, difficulty: 4, amount: 0.05 },
    { name: "Tomato", climate: PLANT_CLIMATES.Garden, difficulty: 5, amount: 0.04 },
    { name: "Cucumber", climate: PLANT_CLIMATES.Garden, difficulty: 5, amount: 0.04 },
    { name: "Pumpkin", climate: PLANT_CLIMATES.Temperate, difficulty: 6, amount: 0.06 },
    { name: "Zucchini", climate: PLANT_CLIMATES.Garden, difficulty: 5, amount: 0.05 },
    { name: "Butternut Squash", climate: PLANT_CLIMATES.Garden, difficulty: 6, amount: 0.06 },
    { name: "Cabbage", climate: PLANT_CLIMATES.Cool, difficulty: 5, amount: 0.06 },
    { name: "Cauliflower", climate: PLANT_CLIMATES.Cool, difficulty: 6, amount: 0.05 },
    { name: "Broccoli", climate: PLANT_CLIMATES.Cool, difficulty: 6, amount: 0.05 },
    { name: "Brussels Sprouts", climate: PLANT_CLIMATES.Cool, difficulty: 7, amount: 0.04 },
    { name: "Kale", climate: PLANT_CLIMATES.Cool, difficulty: 5, amount: 0.04 },
    { name: "Spinach", climate: PLANT_CLIMATES.Cool, difficulty: 4, amount: 0.03 },
    { name: "Lettuce", climate: PLANT_CLIMATES.Temperate, difficulty: 4, amount: 0.03 },
    { name: "Radish", climate: PLANT_CLIMATES.Temperate, difficulty: 4, amount: 0.02 },
    { name: "Turnip", climate: PLANT_CLIMATES.Cool, difficulty: 5, amount: 0.04 },
    { name: "Beetroot", climate: PLANT_CLIMATES.Temperate, difficulty: 5, amount: 0.04 },
    { name: "Onion", climate: PLANT_CLIMATES.Temperate, difficulty: 5, amount: 0.04 },
    { name: "Garlic", climate: PLANT_CLIMATES.Temperate, difficulty: 6, amount: 0.03 },
    { name: "Leek", climate: PLANT_CLIMATES.Cool, difficulty: 5, amount: 0.04 },
    { name: "Celery", climate: PLANT_CLIMATES.Wetland, difficulty: 6, amount: 0.03 },
    { name: "Parsnip", climate: PLANT_CLIMATES.Cool, difficulty: 5, amount: 0.04 },
    { name: "Eggplant", climate: PLANT_CLIMATES.Warm, difficulty: 6, amount: 0.05 },
    { name: "Bell Pepper", climate: PLANT_CLIMATES.Warm, difficulty: 6, amount: 0.04 },
    { name: "Green Peas", climate: PLANT_CLIMATES.Temperate, difficulty: 5, amount: 0.03 },
    { name: "Green Beans", climate: PLANT_CLIMATES.Garden, difficulty: 5, amount: 0.03 },
    { name: "Asparagus", climate: PLANT_CLIMATES.Temperate, difficulty: 7, amount: 0.03 },
    { name: "Artichoke", climate: PLANT_CLIMATES.Mediterranean, difficulty: 8, amount: 0.04 },
    { name: "Sweet Potato", climate: PLANT_CLIMATES.Warm, difficulty: 6, amount: 0.06 },
    { name: "Yam", climate: PLANT_CLIMATES.Tropical, difficulty: 7, amount: 0.07 },
    { name: "Okra", climate: PLANT_CLIMATES.Warm, difficulty: 6, amount: 0.04 },
    { name: "Rhubarb", climate: PLANT_CLIMATES.Cool, difficulty: 5, amount: 0.05 },
    { name: "Arugula", climate: PLANT_CLIMATES.Temperate, difficulty: 4, amount: 0.02 },
    { name: "Bok Choy", climate: PLANT_CLIMATES.Cool, difficulty: 5, amount: 0.04 },
    { name: "Water Chestnut", climate: PLANT_CLIMATES.Wetland, difficulty: 7, amount: 0.05 },
    { name: "Lotus Root", climate: PLANT_CLIMATES.Wetland, difficulty: 8, amount: 0.06 },
    { name: "Bamboo Shoot", climate: PLANT_CLIMATES.Tropical, difficulty: 8, amount: 0.05 },
    { name: "Daikon", climate: PLANT_CLIMATES.Cool, difficulty: 5, amount: 0.05 },
    { name: "Jicama", climate: PLANT_CLIMATES.Tropical, difficulty: 7, amount: 0.06 },
    { name: "Kohlrabi", climate: PLANT_CLIMATES.Cool, difficulty: 5, amount: 0.05 },
    { name: "Rutabaga", climate: PLANT_CLIMATES.Cool, difficulty: 5, amount: 0.06 },
    { name: "Celeriac", climate: PLANT_CLIMATES.Temperate, difficulty: 6, amount: 0.05 },
    { name: "Endive", climate: PLANT_CLIMATES.Temperate, difficulty: 4, amount: 0.03 },
    { name: "Escarole", climate: PLANT_CLIMATES.Temperate, difficulty: 4, amount: 0.03 },
    { name: "Radicchio", climate: PLANT_CLIMATES.Mediterranean, difficulty: 5, amount: 0.04 },
    { name: "Swiss Chard", climate: PLANT_CLIMATES.Temperate, difficulty: 5, amount: 0.04 },
    { name: "Collard Greens", climate: PLANT_CLIMATES.Cool, difficulty: 4, amount: 0.04 },
    { name: "Mustard Greens", climate: PLANT_CLIMATES.Temperate, difficulty: 4, amount: 0.03 },
    { name: "Water Spinach", climate: PLANT_CLIMATES.Wetland, difficulty: 5, amount: 0.04 },
    { name: "Bitter Gourd", climate: PLANT_CLIMATES.Tropical, difficulty: 7, amount: 0.04 },
    { name: "Bottle Gourd", climate: PLANT_CLIMATES.Tropical, difficulty: 7, amount: 0.06 },
    { name: "Chayote", climate: PLANT_CLIMATES.Tropical, difficulty: 7, amount: 0.05 },
    { name: "Cassava", climate: PLANT_CLIMATES.Tropical, difficulty: 8, amount: 0.08 },
    { name: "Taro", climate: PLANT_CLIMATES.Wetland, difficulty: 8, amount: 0.07 },
    { name: "Jerusalem Artichoke", climate: PLANT_CLIMATES.Temperate, difficulty: 6, amount: 0.05 },
    { name: "Salsify", climate: PLANT_CLIMATES.Cool, difficulty: 6, amount: 0.04 },
    { name: "Scorzonera", climate: PLANT_CLIMATES.Cool, difficulty: 6, amount: 0.04 },
    { name: "Oca", climate: PLANT_CLIMATES.Highland, difficulty: 7, amount: 0.04 },
    { name: "Ulluco", climate: PLANT_CLIMATES.Highland, difficulty: 7, amount: 0.04 },
    { name: "Mashua", climate: PLANT_CLIMATES.Highland, difficulty: 7, amount: 0.04 },
    { name: "Parsley Root", climate: PLANT_CLIMATES.Temperate, difficulty: 5, amount: 0.03 },
    { name: "Skirret", climate: PLANT_CLIMATES.Wetland, difficulty: 6, amount: 0.03 },
    { name: "Fiddlehead Fern", climate: PLANT_CLIMATES.Cool, difficulty: 6, amount: 0.03 },
    { name: "Sea Kale", climate: PLANT_CLIMATES.Coastal, difficulty: 6, amount: 0.04 },
    { name: "Samphire", climate: PLANT_CLIMATES.Coastal, difficulty: 5, amount: 0.03 },
    { name: "Warrigal Greens", climate: PLANT_CLIMATES.Coastal, difficulty: 5, amount: 0.03 },
    { name: "New Zealand Spinach", climate: PLANT_CLIMATES.Coastal, difficulty: 5, amount: 0.03 },
    { name: "Orache", climate: PLANT_CLIMATES.Temperate, difficulty: 4, amount: 0.03 },
    { name: "Good King Henry", climate: PLANT_CLIMATES.Temperate, difficulty: 5, amount: 0.03 },
    { name: "Strawberry Spinach", climate: PLANT_CLIMATES.Temperate, difficulty: 5, amount: 0.03 },
    { name: "Malabar Spinach", climate: PLANT_CLIMATES.Tropical, difficulty: 6, amount: 0.04 },
    { name: "Chicory", climate: PLANT_CLIMATES.Temperate, difficulty: 5, amount: 0.03 },
];

const CROP_DEFS = [
    { name: "Wheat", climate: PLANT_CLIMATES.Temperate, difficulty: 4, amount: 0.05 },
    { name: "Barley", climate: PLANT_CLIMATES.Temperate, difficulty: 4, amount: 0.05 },
    { name: "Oats", climate: PLANT_CLIMATES.Cool, difficulty: 4, amount: 0.05 },
    { name: "Rye", climate: PLANT_CLIMATES.Cool, difficulty: 5, amount: 0.05 },
    { name: "Rice", climate: PLANT_CLIMATES.Wetland, difficulty: 6, amount: 0.06 },
    { name: "Millet", climate: PLANT_CLIMATES.Arid, difficulty: 5, amount: 0.04 },
    { name: "Sorghum", climate: PLANT_CLIMATES.Arid, difficulty: 6, amount: 0.05 },
    { name: "Buckwheat", climate: PLANT_CLIMATES.Highland, difficulty: 5, amount: 0.04 },
    { name: "Quinoa", climate: PLANT_CLIMATES.Highland, difficulty: 6, amount: 0.04 },
    { name: "Maize", climate: PLANT_CLIMATES.Warm, difficulty: 5, amount: 0.08 },
    { name: "Spelt", climate: PLANT_CLIMATES.Temperate, difficulty: 6, amount: 0.05 },
    { name: "Emmer", climate: PLANT_CLIMATES.Temperate, difficulty: 7, amount: 0.05 },
    { name: "Einkorn", climate: PLANT_CLIMATES.Highland, difficulty: 7, amount: 0.04 },
    { name: "Triticale", climate: PLANT_CLIMATES.Temperate, difficulty: 6, amount: 0.05 },
    { name: "Teff", climate: PLANT_CLIMATES.Arid, difficulty: 6, amount: 0.03 },
    { name: "Amaranth", climate: PLANT_CLIMATES.Warm, difficulty: 6, amount: 0.03 },
    { name: "Rapeseed", climate: PLANT_CLIMATES.Temperate, difficulty: 5, amount: 0.03 },
    { name: "Flax", climate: PLANT_CLIMATES.Temperate, difficulty: 5, amount: 0.03 },
    { name: "Sunflower", climate: PLANT_CLIMATES.Garden, difficulty: 5, amount: 0.05 },
    { name: "Safflower", climate: PLANT_CLIMATES.Arid, difficulty: 6, amount: 0.04 },
    { name: "Sesame", climate: PLANT_CLIMATES.Arid, difficulty: 6, amount: 0.03 },
    { name: "Hemp", climate: PLANT_CLIMATES.Temperate, difficulty: 6, amount: 0.04 },
    { name: "Chia", climate: PLANT_CLIMATES.Warm, difficulty: 6, amount: 0.02 },
    { name: "Cotton", climate: PLANT_CLIMATES.Warm, difficulty: 6, amount: 0.04 },
    { name: "Sugarcane", climate: PLANT_CLIMATES.Tropical, difficulty: 7, amount: 0.10 },
    { name: "Alfalfa", climate: PLANT_CLIMATES.Temperate, difficulty: 4, amount: 0.03 },
    { name: "Clover", climate: PLANT_CLIMATES.Temperate, difficulty: 4, amount: 0.03 },
    { name: "Lupin", climate: PLANT_CLIMATES.Mediterranean, difficulty: 5, amount: 0.04 },
    { name: "Fonio", climate: PLANT_CLIMATES.Arid, difficulty: 6, amount: 0.03 },
    { name: "Finger Millet", climate: PLANT_CLIMATES.Arid, difficulty: 5, amount: 0.03 },
    { name: "Pearl Millet", climate: PLANT_CLIMATES.Arid, difficulty: 5, amount: 0.04 },
    { name: "Proso Millet", climate: PLANT_CLIMATES.Temperate, difficulty: 5, amount: 0.03 },
    { name: "Soybean", climate: PLANT_CLIMATES.Garden, difficulty: 5, amount: 0.05 },
    { name: "Chickpea", climate: PLANT_CLIMATES.Mediterranean, difficulty: 5, amount: 0.05 },
    { name: "Lentil", climate: PLANT_CLIMATES.Mediterranean, difficulty: 4, amount: 0.04 },
];

VEGETABLE_DEFS.forEach(function (plant, index) {
    registerFoodPlant(
        4001 + index,
        plant,
        "vegetable",
        VEGETABLE_RESOURCE_IDS,
        "A fresh garden vegetable. Edible raw, but much better cooked.",
        5
    );
});

CROP_DEFS.forEach(function (plant, index) {
    registerFoodPlant(
        4101 + index,
        plant,
        "crop",
        CROP_RESOURCE_IDS,
        "A cultivated grain crop. Hardy, filling and easy to store.",
        4
    );
});

// Named lookups for plants that have their own production recipes. The ids are
// generated above, so these must be resolved after the registration loops.
function getPlantResourceId(name) {
    const plant = PLANT_DEFS.find(function (entry) {
        return entry.name === name;
    });
    return plant ? plant.id : null;
}

const SUGARCANE_RESOURCE_ID = getPlantResourceId("Sugarcane");
const BEETROOT_RESOURCE_ID = getPlantResourceId("Beetroot");
const HEMP_RESOURCE_ID = getPlantResourceId("Hemp");
const COTTON_RESOURCE_ID = getPlantResourceId("Cotton");
const FLAX_RESOURCE_ID = getPlantResourceId("Flax");

// Flour is generated for every seed crop. It is Food so it remains edible and
// receives the usual food stat binding, but the resource panel groups it under
// Intermediate -> Cooking -> Flour.
const FLOUR_RESOURCE_ID_BASE = 6001;
const FLOUR_RESOURCE_IDS = [];
const FLOUR_RESOURCE_IDS_BY_SEED = {};

CROP_DEFS.forEach(function (plant, index) {
    const seedResourceId = 4101 + index;
    const flourResourceId = FLOUR_RESOURCE_ID_BASE + index;

    RESOURCE_DEFS[flourResourceId] = {
        name: plant.name + " flour",
        weight: 0.01,
        unitType: "kg",
        description: "Stone-ground " + plant.name.toLowerCase() + " flour. Edible and useful for cooking.",
        category: RESOURCE_CATEGORIES.Food,
        flour: true,
        seedResourceId: seedResourceId,
        Tastymeter: 3,
    };

    FLOUR_RESOURCE_IDS.push(flourResourceId);
    FLOUR_RESOURCE_IDS_BY_SEED[seedResourceId] = flourResourceId;
});

Object.freeze(FLOUR_RESOURCE_IDS);
Object.freeze(FLOUR_RESOURCE_IDS_BY_SEED);

// Oils are pressed from oil-bearing crops and olives. Every oil carries its
// own fixed potential bonus, which sauces inherit through the crafting
// ingredient pipeline instead of a random food stat binding.
const OIL_RESOURCE_ID_BASE = 6201;
const OIL_RESOURCE_IDS = [];
const OIL_RESOURCE_IDS_BY_SOURCE = {};
const OIL_SOURCE_RESOURCE_IDS = [];

const OIL_SOURCE_DEFINITIONS = [
    { plant: "Rapeseed", name: "Rapeseed oil", bonus: { vit: 2 }, flavour: "earthy and peppery" },
    { plant: "Flax", name: "Flax oil", bonus: { int: 2 }, flavour: "nutty and delicate" },
    { plant: "Sunflower", name: "Sunflower oil", bonus: { sou: 2 }, flavour: "light and sunny" },
    { plant: "Safflower", name: "Safflower oil", bonus: { agi: 2 }, flavour: "clean and mild" },
    { plant: "Sesame", name: "Sesame oil", bonus: { per: 2 }, flavour: "deeply toasted" },
    { plant: "Hemp", name: "Hemp oil", bonus: { str: 2 }, flavour: "green and robust" },
    { plant: "Chia", name: "Chia oil", bonus: { ins: 2 }, flavour: "soft and herbal" },
    { plant: "Maize", name: "Maize oil", bonus: { luck: 2 }, flavour: "sweet and golden" },
    { sourceId: RESOURCE_IDS.OLIVES, name: "Olive oil", bonus: { sou: 1, vit: 1 }, flavour: "fruity and rich" },
];

OIL_SOURCE_DEFINITIONS.forEach(function (entry, index) {
    const sourceId = entry.sourceId != null
        ? entry.sourceId
        : getPlantResourceId(entry.plant);
    if (sourceId == null) return;

    const oilId = OIL_RESOURCE_ID_BASE + index;
    RESOURCE_DEFS[oilId] = {
        name: entry.name,
        weight: 0.25,
        unitType: "kg",
        description: "Cold-pressed " + entry.name.toLowerCase()
            + ". " + entry.flavour.charAt(0).toUpperCase()
            + entry.flavour.slice(1) + ".",
        category: RESOURCE_CATEGORIES.Intermediate,
        oil: true,
        potentialBonuses: Object.freeze(entry.bonus),
    };

    OIL_RESOURCE_IDS.push(oilId);
    OIL_SOURCE_RESOURCE_IDS.push(sourceId);
    OIL_RESOURCE_IDS_BY_SOURCE[sourceId] = oilId;
});

Object.freeze(OIL_RESOURCE_IDS);
Object.freeze(OIL_RESOURCE_IDS_BY_SOURCE);
Object.freeze(OIL_SOURCE_RESOURCE_IDS);

function getOilResourceIdForSource(sourceId) {
    return OIL_RESOURCE_IDS_BY_SOURCE[Number(sourceId)] || null;
}

// Spices are ground and blended in the kitchen from herbs, seeds, salt and
// other existing resources. Every spice carries a small fixed potential bonus
// so it can enrich a dish when a recipe uses it as an ingredient.
const SPICE_RESOURCE_ID_BASE = 6301;
const SPICE_RESOURCE_IDS = [];
const SPICE_RESOURCE_IDS_BY_KEY = {};

const SPICE_DEFINITIONS = [
    { key: "ground-oregano", name: "Ground Oregano", bonus: { sou: 1 }, flavour: "warm and herbal" },
    { key: "dried-basil", name: "Dried Basil", bonus: { sou: 1 }, flavour: "sweet and aromatic" },
    { key: "thyme-powder", name: "Thyme Powder", bonus: { vit: 1 }, flavour: "earthy and clean" },
    { key: "sage-powder", name: "Sage Powder", bonus: { ins: 1 }, flavour: "deep and resinous" },
    { key: "rosemary-powder", name: "Rosemary Powder", bonus: { per: 1 }, flavour: "piney and sharp" },
    { key: "mint-flakes", name: "Mint Flakes", bonus: { sou: 1 }, flavour: "cool and fresh" },
    { key: "dill-weed", name: "Dill Weed", bonus: { sou: 1 }, flavour: "green and grassy" },
    { key: "ground-cumin", name: "Ground Cumin", bonus: { vit: 1 }, flavour: "nutty and warm" },
    { key: "ground-coriander", name: "Ground Coriander", bonus: { per: 1 }, flavour: "citrusy and soft" },
    { key: "ground-turmeric", name: "Ground Turmeric", bonus: { vit: 1 }, flavour: "bitter and golden" },
    { key: "ground-ginger", name: "Ground Ginger", bonus: { agi: 1 }, flavour: "hot and bright" },
    { key: "ground-cardamom", name: "Ground Cardamom", bonus: { int: 1 }, flavour: "floral and intense" },
    { key: "ground-anise", name: "Ground Anise", bonus: { luck: 1 }, flavour: "sweet and liquorice-like" },
    { key: "ground-mustard", name: "Ground Mustard", bonus: { str: 1 }, flavour: "sharp and pungent" },
    { key: "horseradish-powder", name: "Horseradish Powder", bonus: { str: 1 }, flavour: "fierce and clean" },
    { key: "juniper-powder", name: "Juniper Powder", bonus: { ins: 1 }, flavour: "resinous and wild" },
    { key: "bay-leaf-powder", name: "Bay Leaf Powder", bonus: { per: 1 }, flavour: "herbal and mellow" },
    { key: "crushed-saffron", name: "Crushed Saffron", bonus: { luck: 1 }, flavour: "precious and floral" },
    { key: "chili-flakes", name: "Chili Flakes", bonus: { str: 1 }, flavour: "hot and fruity" },
    { key: "chili-powder", name: "Chili Powder", bonus: { str: 1 }, flavour: "smoky and hot" },
    { key: "smoked-paprika", name: "Smoked Paprika", bonus: { sou: 1 }, flavour: "sweet and smoky" },
    { key: "garlic-powder", name: "Garlic Powder", bonus: { str: 1 }, flavour: "pungent and savoury" },
    { key: "onion-powder", name: "Onion Powder", bonus: { vit: 1 }, flavour: "sweet and savoury" },
    { key: "celery-salt", name: "Celery Salt", bonus: { vit: 1 }, flavour: "savoury and green" },
    { key: "garlic-salt", name: "Garlic Salt", bonus: { str: 1 }, flavour: "sharp and salty" },
    { key: "onion-salt", name: "Onion Salt", bonus: { vit: 1 }, flavour: "mellow and savoury" },
    { key: "herb-salt", name: "Herb Salt", bonus: { sou: 1 }, flavour: "green and bright" },
    { key: "chili-salt", name: "Chili Salt", bonus: { str: 1 }, flavour: "hot and salty" },
    { key: "smoked-salt", name: "Smoked Salt", bonus: { ins: 1 }, flavour: "deep and ashen" },
    { key: "saffron-salt", name: "Saffron Salt", bonus: { luck: 1 }, flavour: "golden and luxurious" },
    { key: "khmeli-suneli", name: "Khmeli Suneli", bonus: { sou: 1, vit: 1 }, flavour: "Caucasian and complex" },
    { key: "adjika", name: "Adjika", bonus: { str: 1, agi: 1 }, flavour: "hot and garlicky" },
    { key: "garam-masala", name: "Garam Masala", bonus: { int: 1, per: 1 }, flavour: "warm and aromatic" },
    { key: "curry-powder", name: "Curry Powder", bonus: { vit: 1, sou: 1 }, flavour: "golden and layered" },
    { key: "ras-el-hanout", name: "Ras el Hanout", bonus: { int: 1, luck: 1 }, flavour: "exotic and complex" },
    { key: "five-spice", name: "Five Spice", bonus: { luck: 1, ins: 1 }, flavour: "sweet and numbing" },
    { key: "herbes-de-provence", name: "Herbes de Provence", bonus: { sou: 1, per: 1 }, flavour: "sunny and herbal" },
    { key: "italian-seasoning", name: "Italian Seasoning", bonus: { sou: 1, vit: 1 }, flavour: "green and Mediterranean" },
    { key: "zaatar", name: "Za'atar", bonus: { per: 1, sou: 1 }, flavour: "nutty and tart" },
    { key: "baharat", name: "Baharat", bonus: { int: 1, vit: 1 }, flavour: "warm and rounded" },
    { key: "taco-seasoning", name: "Taco Seasoning", bonus: { str: 1, agi: 1 }, flavour: "smoky and spicy" },
    { key: "bbq-rub", name: "BBQ Rub", bonus: { str: 1, sou: 1 }, flavour: "sweet and smoky" },
    { key: "pickling-spice", name: "Pickling Spice", bonus: { per: 1, vit: 1 }, flavour: "sharp and aromatic" },
    { key: "mulling-spice", name: "Mulling Spice", bonus: { sou: 1, luck: 1 }, flavour: "sweet and warming" },
    { key: "chai-spice", name: "Chai Spice", bonus: { int: 1, sou: 1 }, flavour: "creamy and spiced" },
    { key: "pumpkin-spice", name: "Pumpkin Spice", bonus: { sou: 1, luck: 1 }, flavour: "sweet and autumnal" },
    { key: "lemon-herb-seasoning", name: "Lemon Herb Seasoning", bonus: { per: 1, sou: 1 }, flavour: "bright and citrusy" },
    { key: "mushroom-powder", name: "Mushroom Powder", bonus: { vit: 1, ins: 1 }, flavour: "deep and earthy" },
    { key: "tomato-powder", name: "Tomato Powder", bonus: { sou: 1, vit: 1 }, flavour: "sweet and concentrated" },
    { key: "beet-powder", name: "Beet Powder", bonus: { vit: 1, str: 1 }, flavour: "earthy and sweet" },
    { key: "shichimi-togarashi", name: "Shichimi Togarashi", bonus: { str: 1, per: 1 }, flavour: "hot, citrusy and nutty" },
    { key: "nanami-togarashi", name: "Nanami Togarashi", bonus: { str: 1, ins: 1 }, flavour: "fragrant and sharply hot" },
    { key: "wasabi-powder", name: "Wasabi Powder", bonus: { agi: 1, str: 1 }, flavour: "fierce and green" },
    { key: "furikake", name: "Furikake", bonus: { per: 1, vit: 1 }, flavour: "savoury and seaside-like" },
    { key: "gochugaru", name: "Gochugaru", bonus: { str: 1, vit: 1 }, flavour: "sweet, smoky and hot" },
    { key: "sumac", name: "Sumac", bonus: { per: 1, vit: 1 }, flavour: "tart and fruity" },
    { key: "dukkah", name: "Dukkah", bonus: { per: 1, ins: 1 }, flavour: "nutty and aromatic" },
    { key: "harissa-spice", name: "Harissa Spice", bonus: { str: 1, sou: 1 }, flavour: "hot and smoky" },
];

SPICE_DEFINITIONS.forEach(function (entry, index) {
    const spiceId = SPICE_RESOURCE_ID_BASE + index;
    RESOURCE_DEFS[spiceId] = {
        name: entry.name,
        weight: 0.05,
        unitType: "kg",
        description: "A kitchen-made spice, " + entry.flavour + ".",
        category: RESOURCE_CATEGORIES.Intermediate,
        spice: true,
        potentialBonuses: Object.freeze(entry.bonus),
    };

    SPICE_RESOURCE_IDS.push(spiceId);
    SPICE_RESOURCE_IDS_BY_KEY[entry.key] = spiceId;
});

Object.freeze(SPICE_RESOURCE_IDS);
Object.freeze(SPICE_RESOURCE_IDS_BY_KEY);

function getSpiceResourceId(key) {
    return SPICE_RESOURCE_IDS_BY_KEY[String(key)] || null;
}

// Fish and underwater life are generated from deepjs/fishdefs.js. They are
// edible Food resources but remain grouped separately under raw food -> Fish.
const FISH_RESOURCE_ID_BASE = 7001;
const FISH_RESOURCE_IDS = [];
const FISH_RESOURCE_IDS_BY_NAME = {};

if (typeof FISH_DEFINITIONS !== "undefined") {
    FISH_DEFINITIONS.forEach(function (entry, index) {
        const fishId = FISH_RESOURCE_ID_BASE + index;
        RESOURCE_DEFS[fishId] = {
            name: entry.name,
            weight: 1,
            unitType: "kg",
            description: entry.description,
            category: RESOURCE_CATEGORIES.Food,
            fish: true,
            fishCategory: entry.category,
            fishBiome: entry.biome,
            fishTempMin: entry.tempMin,
            fishTempMax: entry.tempMax,
            fishWeight: entry.fishWeight,
            fishSize: entry.size,
            fishDifficulty: entry.difficulty,
            Tastymeter: entry.tastymeter,
        };
        FISH_RESOURCE_IDS.push(fishId);
        FISH_RESOURCE_IDS_BY_NAME[entry.name] = fishId;
    });
}

Object.freeze(FISH_RESOURCE_IDS);
Object.freeze(FISH_RESOURCE_IDS_BY_NAME);

// Gemstones are raw, inedible resources shown under Raw resources -> Gemstones.
// Every variety has its own rarity and item grade. The actual ItemDefs-style
// affixes are rolled at game start from the map seed, so the same world always
// produces the same dormant bonuses.
const GEMSTONE_RESOURCE_ID_BASE = 8001;
const GEMSTONE_RESOURCE_IDS = [];
const GEMSTONE_RESOURCE_IDS_BY_NAME = {};
const GEMSTONE_DEFINITIONS = [
    { name: "Amethyst", rarity: "uncommon", quality: 2, color: "violet quartz" },
    { name: "Aquamarine", rarity: "uncommon", quality: 2, color: "sea-blue beryl" },
    { name: "Citrine", rarity: "uncommon", quality: 1, color: "golden quartz" },
    { name: "Diamond", rarity: "rare", quality: 8, color: "clear carbon crystal" },
    { name: "Emerald", rarity: "rare", quality: 7, color: "deep green beryl" },
    { name: "Garnet", rarity: "uncommon", quality: 3, color: "blood-red silicate" },
    { name: "Opal", rarity: "somewhat-rare", quality: 4, color: "iridescent silica" },
    { name: "Pearl", rarity: "uncommon", quality: 2, color: "lustrous organic gem" },
    { name: "Peridot", rarity: "uncommon", quality: 2, color: "olive-green olivine" },
    { name: "Ruby", rarity: "rare", quality: 8, color: "crimson corundum" },
    { name: "Sapphire", rarity: "rare", quality: 8, color: "deep blue corundum" },
    { name: "Topaz", rarity: "uncommon", quality: 3, color: "golden topaz" },
    { name: "Tourmaline", rarity: "somewhat-rare", quality: 4, color: "multicoloured tourmaline" },
    { name: "Turquoise", rarity: "uncommon", quality: 2, color: "sky-blue phosphate" },
    { name: "Zircon", rarity: "uncommon", quality: 2, color: "fiery zircon" },
    { name: "Onyx", rarity: "uncommon", quality: 1, color: "black chalcedony" },
    { name: "Jasper", rarity: "uncommon", quality: 1, color: "earthy quartz" },
    { name: "Agate", rarity: "uncommon", quality: 1, color: "banded chalcedony" },
    { name: "Carnelian", rarity: "uncommon", quality: 2, color: "orange chalcedony" },
    { name: "Chalcedony", rarity: "uncommon", quality: 1, color: "waxy silica" },
    { name: "Chrysoprase", rarity: "somewhat-rare", quality: 3, color: "apple-green chalcedony" },
    { name: "Bloodstone", rarity: "uncommon", quality: 2, color: "green quartz with red flecks" },
    { name: "Moonstone", rarity: "somewhat-rare", quality: 3, color: "pale feldspar" },
    { name: "Sunstone", rarity: "somewhat-rare", quality: 3, color: "sparkling feldspar" },
    { name: "Labradorite", rarity: "somewhat-rare", quality: 3, color: "labradorescent feldspar" },
    { name: "Amazonite", rarity: "uncommon", quality: 2, color: "blue-green feldspar" },
    { name: "Apatite", rarity: "uncommon", quality: 2, color: "sea-green phosphate" },
    { name: "Fluorite", rarity: "uncommon", quality: 2, color: "rainbow fluorite" },
    { name: "Kunzite", rarity: "rare", quality: 5, color: "pink spodumene" },
    { name: "Morganite", rarity: "rare", quality: 5, color: "pink beryl" },
    { name: "Tanzanite", rarity: "rare", quality: 6, color: "violet zoisite" },
    { name: "Spinel", rarity: "rare", quality: 5, color: "scarlet spinel" },
    { name: "Iolite", rarity: "somewhat-rare", quality: 3, color: "violet cordierite" },
    { name: "Danburite", rarity: "somewhat-rare", quality: 3, color: "clear borosilicate" },
    { name: "Demantoid", rarity: "rare", quality: 6, color: "green andradite garnet" },
    { name: "Tsavorite", rarity: "rare", quality: 6, color: "green grossular garnet" },
    { name: "Alexandrite", rarity: "rare-rare", quality: 8, color: "colour-changing chrysoberyl" },
    { name: "Rhodonite", rarity: "uncommon", quality: 2, color: "pink manganese silicate" },
    { name: "Rhodochrosite", rarity: "uncommon", quality: 2, color: "rose manganese carbonate" },
    { name: "Sodalite", rarity: "uncommon", quality: 1, color: "blue sodalite" },
    { name: "Lapis Lazuli", rarity: "somewhat-rare", quality: 4, color: "deep blue lazurite" },
    { name: "Malachite", rarity: "uncommon", quality: 2, color: "banded green copper carbonate" },
    { name: "Azurite", rarity: "uncommon", quality: 2, color: "azure copper carbonate" },
    { name: "Diopside", rarity: "uncommon", quality: 2, color: "green pyroxene" },
    { name: "Chrome Diopside", rarity: "somewhat-rare", quality: 4, color: "bright green diopside" },
    { name: "Prehnite", rarity: "uncommon", quality: 2, color: "pale green silicate" },
    { name: "Scapolite", rarity: "somewhat-rare", quality: 3, color: "waxy scapolite" },
    { name: "Sphalerite", rarity: "somewhat-rare", quality: 3, color: "fiery zinc sulfide" },
    { name: "Cassiterite", rarity: "rare", quality: 5, color: "dark tin oxide" },
    { name: "Pyrite", rarity: "uncommon", quality: 1, color: "metallic iron sulfide" },
    { name: "Hematite", rarity: "uncommon", quality: 1, color: "metallic iron oxide" },
    { name: "Magnetite", rarity: "uncommon", quality: 1, color: "magnetic iron oxide" },
    { name: "Amber", rarity: "uncommon", quality: 2, color: "golden fossil resin" },
    { name: "Jet", rarity: "uncommon", quality: 1, color: "black fossil wood" },
    { name: "Beryl", rarity: "somewhat-rare", quality: 4, color: "pale beryl" },
    { name: "Heliodor", rarity: "rare", quality: 5, color: "golden beryl" },
    { name: "Goshenite", rarity: "somewhat-rare", quality: 3, color: "clear beryl" },
    { name: "Hiddenite", rarity: "rare", quality: 5, color: "green spodumene" },
    { name: "Euclase", rarity: "rare", quality: 5, color: "blue beryl-like silicate" },
    { name: "Benitoite", rarity: "rare-rare", quality: 8, color: "blue barium titanium silicate" },
    { name: "Painite", rarity: "unique", quality: 10, color: "rare borate" },
    { name: "Grandidierite", rarity: "rare-rare", quality: 7, color: "blue-green silicate" },
    { name: "Taaffeite", rarity: "rare-rare", quality: 8, color: "mauve beryllium oxide" },
    { name: "Musgravite", rarity: "unique", quality: 10, color: "gray-green oxide" },
    { name: "Serendibite", rarity: "unique", quality: 10, color: "blue-green silicate" },
    { name: "Poudretteite", rarity: "unique", quality: 10, color: "pink borosilicate" },
    { name: "Jeremejevite", rarity: "unique", quality: 10, color: "blue borate" },
    { name: "Paraiba Tourmaline", rarity: "unique", quality: 10, color: "neon blue tourmaline" },
];

GEMSTONE_DEFINITIONS.forEach(function (entry, index) {
    const gemstoneId = GEMSTONE_RESOURCE_ID_BASE + index;
    entry.resourceId = gemstoneId;
    entry.description = "Raw " + entry.name.toLowerCase()
        + ", a " + entry.color + " gemstone. Its item bonuses are dormant.";

    RESOURCE_DEFS[gemstoneId] = {
        name: entry.name,
        weight: 0.01,
        unitType: "kg",
        description: entry.description,
        category: RESOURCE_CATEGORIES.Raw,
        tags: [RESOURCE_TAGS.Gemstone],
        gemstone: true,
        gemRarity: entry.rarity,
        gemQuality: entry.quality,
        gemColor: entry.color,
    };

    GEMSTONE_RESOURCE_IDS.push(gemstoneId);
    GEMSTONE_RESOURCE_IDS_BY_NAME[entry.name] = gemstoneId;
});

Object.freeze(GEMSTONE_RESOURCE_IDS);
Object.freeze(GEMSTONE_RESOURCE_IDS_BY_NAME);

function getGemstoneResourceIdByName(name) {
    return GEMSTONE_RESOURCE_IDS_BY_NAME[String(name)] || null;
}



Object.freeze(VEGETABLE_RESOURCE_IDS);
Object.freeze(CROP_RESOURCE_IDS);

function isVegetableResource(resourceId) {
    return VEGETABLE_RESOURCE_IDS.indexOf(Number(resourceId)) !== -1;
}

function isCropResource(resourceId) {
    return CROP_RESOURCE_IDS.indexOf(Number(resourceId)) !== -1;
}

function isFlourResource(resourceId) {
    return FLOUR_RESOURCE_IDS.indexOf(Number(resourceId)) !== -1;
}

function getFlourResourceIdForSeed(seedResourceId) {
    return FLOUR_RESOURCE_IDS_BY_SEED[Number(seedResourceId)] || null;
}

function getPlantDefinition(resourceId) {
    const id = Number(resourceId);
    return PLANT_DEFS.find(function (plant) { return plant.id === id; }) || null;
}

function getPlantBiomeNames(plant) {
    if (!plant) return [];
    return (plant.biomes || []).map(function (biomeId) {
        return HERB_BIOME_NAMES[biomeId] || ("Biome " + biomeId);
    });
}

// Edible mushrooms are stored as Food, but shown under raw resources/mushrooms.
const MUSHROOM_RESOURCE_IDS = Object.freeze([
    RESOURCE_IDS.BUTTON_MUSHROOM,
    RESOURCE_IDS.OYSTER_MUSHROOM,
    RESOURCE_IDS.CHANTERELLE,
    RESOURCE_IDS.PORCINI,
    RESOURCE_IDS.SHIITAKE,
    RESOURCE_IDS.MOREL,
    RESOURCE_IDS.HONEY_FUNGUS,
    RESOURCE_IDS.RUSSULA,
    RESOURCE_IDS.BOLETE,
    RESOURCE_IDS.MEADOW_MUSHROOM,
]);

// Mushrooms that are edible only after cooking. They remain Food and still
// restore hunger when used in a recipe, but they are not tagged "Edible" and
// are therefore never chosen by automatic raw eating.
const RAW_INEDIBLE_MUSHROOM_IDS = Object.freeze([
    RESOURCE_IDS.CHANTERELLE,
    RESOURCE_IDS.SHIITAKE,
    RESOURCE_IDS.MOREL,
    RESOURCE_IDS.HONEY_FUNGUS,
    RESOURCE_IDS.BOLETE,
]);

// Fruits and nuts are gathered from the matching named tree species.
const FRUIT_RESOURCE_IDS = Object.freeze([
    RESOURCE_IDS.BANANAS,
    RESOURCE_IDS.COCONUTS,
    RESOURCE_IDS.APPLES,
    RESOURCE_IDS.PEARS,
    RESOURCE_IDS.ORANGES,
    RESOURCE_IDS.LEMONS,
    RESOURCE_IDS.LIMES,
    RESOURCE_IDS.CHERRIES,
    RESOURCE_IDS.PLUMS,
    RESOURCE_IDS.PEACHES,
    RESOURCE_IDS.APRICOTS,
    RESOURCE_IDS.FIGS,
    RESOURCE_IDS.POMEGRANATES,
    RESOURCE_IDS.OLIVES,
    RESOURCE_IDS.MANGOES,
    RESOURCE_IDS.PAPAYAS,
    RESOURCE_IDS.AVOCADOS,
    RESOURCE_IDS.GRAPEFRUITS,
    RESOURCE_IDS.PERSIMMONS,
    RESOURCE_IDS.QUINCES,
    RESOURCE_IDS.GUAVAS,
    RESOURCE_IDS.LYCHEES,
    RESOURCE_IDS.DRAGONFRUITS,
    RESOURCE_IDS.MULBERRIES,
    RESOURCE_IDS.ROWAN_BERRIES,
    RESOURCE_IDS.BIRD_CHERRIES,
    RESOURCE_IDS.MEDLARS,
    RESOURCE_IDS.SERVICEBERRIES,
]);

const NUT_RESOURCE_IDS = Object.freeze([
    RESOURCE_IDS.WALNUTS,
    RESOURCE_IDS.HAZELNUTS,
    RESOURCE_IDS.ALMONDS,
    RESOURCE_IDS.CHESTNUTS,
    RESOURCE_IDS.PECANS,
    RESOURCE_IDS.PISTACHIOS,
    RESOURCE_IDS.CASHEWS,
    RESOURCE_IDS.MACADAMIAS,
    RESOURCE_IDS.BRAZIL_NUTS,
    RESOURCE_IDS.HICKORY_NUTS,
    RESOURCE_IDS.BEECHNUTS,
    RESOURCE_IDS.ACORNS,
    RESOURCE_IDS.PINE_NUTS,
]);

// Berries are used both for cooking tags and for NPC food preferences.
const BERRY_RESOURCE_IDS = Object.freeze([
    RESOURCE_IDS.BLUEBERRY,
    RESOURCE_IDS.RASPBERRY,
    RESOURCE_IDS.CORNBERRY,
    RESOURCE_IDS.STRAWBERRY,
    RESOURCE_IDS.HONEYSUCKLE,
    RESOURCE_IDS.SEABUCKTHORN,
    RESOURCE_IDS.WATERMELON,
    RESOURCE_IDS.BLACKBERRY,
    RESOURCE_IDS.LINGONBERRY,
    RESOURCE_IDS.CLOUDBERRY,
    RESOURCE_IDS.GOOSEBERRY,
    RESOURCE_IDS.ELDERBERRY,
    RESOURCE_IDS.CURRANT,
    RESOURCE_IDS.CRANBERRY,
    RESOURCE_IDS.MULBERRY,
    RESOURCE_IDS.MULBERRIES,
    RESOURCE_IDS.ROWAN_BERRIES,
    RESOURCE_IDS.SERVICEBERRIES,
]);

// Every Food resource is edible, but not every one can be eaten raw. While
// definitions are being enriched (before the freeze), tags are assembled here.
function getResourceTags(resourceId) {
    const definition = RESOURCE_DEFS[resourceId];
    return definition && Array.isArray(definition.tags) ? definition.tags : [];
}

function hasResourceTag(resourceId, tag) {
    const wanted = String(tag || "").toLowerCase();
    if (!wanted) return false;
    return getResourceTags(resourceId).some(function (entry) {
        return String(entry).toLowerCase() === wanted;
    });
}

function addResourceTag(resourceId, tag) {
    const definition = RESOURCE_DEFS[resourceId];
    if (!definition || !tag) return false;
    if (!Array.isArray(definition.tags)) definition.tags = [];
    if (hasResourceTag(resourceId, tag)) return false;
    definition.tags.push(tag);
    return true;
}

function removeResourceTag(resourceId, tag) {
    const definition = RESOURCE_DEFS[resourceId];
    if (!definition || !Array.isArray(definition.tags)) return false;
    const wanted = String(tag || "").toLowerCase();
    const filtered = definition.tags.filter(function (entry) {
        return String(entry).toLowerCase() !== wanted;
    });
    if (filtered.length === definition.tags.length) return false;
    definition.tags = filtered;
    return true;
}

// RestoresHunger means the resource is food. Tastymeter is descriptive only.
const FOOD_TASTYMETER_DEFAULTS = Object.freeze({
    berries: 7,
    mushrooms: 4,
    nuts: 6,
    fruits: 8,
});

function getFoodTastymeter(resourceId) {
    if (MUSHROOM_RESOURCE_IDS.indexOf(resourceId) !== -1) {
        return FOOD_TASTYMETER_DEFAULTS.mushrooms;
    }
    if (FRUIT_RESOURCE_IDS.indexOf(resourceId) !== -1) {
        return FOOD_TASTYMETER_DEFAULTS.fruits;
    }
    if (NUT_RESOURCE_IDS.indexOf(resourceId) !== -1) {
        return FOOD_TASTYMETER_DEFAULTS.nuts;
    }
    return FOOD_TASTYMETER_DEFAULTS.berries;
}

// 1. Every resource gets a tags array so callers never need to special-case it.
// 2. Every current Food resource is edible in some form and gets the tag.
// 3. Raw-edible herbs are explicitly tagged as well, even if their storage
//    category changes in the future.
// 4. Mushrooms that require cooking lose the raw "Edible" tag.
Object.keys(RESOURCE_DEFS).forEach(function (resourceId) {
    const definition = RESOURCE_DEFS[resourceId];
    if (!definition) return;
    if (!Array.isArray(definition.tags)) definition.tags = [];
});

Object.keys(RESOURCE_DEFS).forEach(function (resourceId) {
    const definition = RESOURCE_DEFS[resourceId];
    if (!definition || definition.category !== RESOURCE_CATEGORIES.Food) return;

    definition.RestoresHunger = true;
    addResourceTag(resourceId, RESOURCE_TAGS.Edible);
    if (!Number.isFinite(Number(definition.Tastymeter))) {
        definition.Tastymeter = getFoodTastymeter(Number(resourceId));
    }
});

HERB_EDIBLE_RESOURCE_IDS.forEach(function (resourceId) {
    addResourceTag(resourceId, RESOURCE_TAGS.Edible);
});

RAW_INEDIBLE_MUSHROOM_IDS.forEach(function (resourceId) {
    removeResourceTag(resourceId, RESOURCE_TAGS.Edible);
});

// Food resources also expose their cooking nature as tags. Recipes inherit
// these tags, so a dish made with beef is tagged as a meat dish even when the
// recipe itself only lists the ingredient.
Object.keys(RESOURCE_DEFS).forEach(function (resourceId) {
    const definition = RESOURCE_DEFS[resourceId];
    if (!definition || definition.category !== RESOURCE_CATEGORIES.Food) return;

    const id = Number(resourceId);
    if (definition.meat === true) addResourceTag(id, RESOURCE_TAGS.Meat);
    if (definition.fish === true) addResourceTag(id, RESOURCE_TAGS.Fish);
    if (definition.plantKind === "vegetable") {
        addResourceTag(id, RESOURCE_TAGS.Vegetable);
    }
    if (definition.plantKind === "crop" || definition.flour === true) {
        addResourceTag(id, RESOURCE_TAGS.Grain);
    }
    if (MUSHROOM_RESOURCE_IDS.indexOf(id) !== -1) {
        addResourceTag(id, RESOURCE_TAGS.Mushroom);
    }
    if (FRUIT_RESOURCE_IDS.indexOf(id) !== -1) {
        addResourceTag(id, RESOURCE_TAGS.Fruit);
    }
    if (NUT_RESOURCE_IDS.indexOf(id) !== -1) {
        addResourceTag(id, RESOURCE_TAGS.Nut);
    }
    if (BERRY_RESOURCE_IDS.indexOf(id) !== -1) {
        addResourceTag(id, RESOURCE_TAGS.Berry);
        addResourceTag(id, RESOURCE_TAGS.Fruit);
    }
    if (HERB_RESOURCE_IDS.indexOf(id) !== -1) {
        addResourceTag(id, RESOURCE_TAGS.Herb);
    }
    if (SPICE_RESOURCE_IDS.indexOf(id) !== -1) {
        addResourceTag(id, RESOURCE_TAGS.Spice);
    }
    if (OIL_RESOURCE_IDS.indexOf(id) !== -1) {
        addResourceTag(id, RESOURCE_TAGS.Oil);
    }
});

// Spices, oils and herbs are often stored outside the Food category, but they
// are still cooking ingredients and must pass their tags to dishes.
SPICE_RESOURCE_IDS.forEach(function (resourceId) {
    addResourceTag(resourceId, RESOURCE_TAGS.Spice);
});
OIL_RESOURCE_IDS.forEach(function (resourceId) {
    addResourceTag(resourceId, RESOURCE_TAGS.Oil);
});
HERB_RESOURCE_IDS.forEach(function (resourceId) {
    addResourceTag(resourceId, RESOURCE_TAGS.Herb);
});

Object.keys(RESOURCE_DEFS).forEach(function (resourceId) {
    const definition = RESOURCE_DEFS[resourceId];
    if (definition && Array.isArray(definition.tags)) {
        Object.freeze(definition.tags);
    }
});
Object.freeze(RESOURCE_DEFS);

const SPACE_ELEMENT_NAMES = Object.freeze([
    "EmptySpace",
    "River",
    "SaltWater",
    "Water",
    "Sand",
    "Grass",
    "Tree",
    "Bushes",
    "FertileLand",
    "Rock",
    "Moss",
    "Snow",
    "Swamp",
    "Ice",
    "Clay",
    "Iron",
    "Copper",
    "Gold",
    "Marble",
    "Obsidian",
    "Coral",
    "Tar",
    "ManaPool",
    "Tin",
    "Lava",
    "Magma",
    "KineticPower",
]);
const SPACE_ELEMENT_NAME_BY_LOWER = new Map(SPACE_ELEMENT_NAMES.map((name) => [name.toLowerCase(), name]));

// Fruit and nut tree species replace part of the generic "Tree" space during
// world generation. Each species only appears inside its own temperature and
// humidity range, so bananas stay tropical while pears grow in colder places.
const TREE_SPECIES = Object.freeze([
    // Fruit trees
    { name: "Banana Tree", kind: "fruit", tempMin: 1.0, tempMax: 2.0, humidityMin: 0.5, humidityMax: 2.0 },
    { name: "Coconut Palm", kind: "fruit", tempMin: 0.9, tempMax: 2.0, humidityMin: 0.4, humidityMax: 2.0 },
    { name: "Apple Tree", kind: "fruit", tempMin: -0.6, tempMax: 0.7, humidityMin: -1.0, humidityMax: 1.0 },
    { name: "Pear Tree", kind: "fruit", tempMin: -0.8, tempMax: 0.5, humidityMin: -1.0, humidityMax: 1.0 },
    { name: "Orange Tree", kind: "fruit", tempMin: 0.7, tempMax: 2.0, humidityMin: 0.0, humidityMax: 1.5 },
    { name: "Lemon Tree", kind: "fruit", tempMin: 0.8, tempMax: 2.0, humidityMin: 0.0, humidityMax: 1.5 },
    { name: "Lime Tree", kind: "fruit", tempMin: 0.8, tempMax: 2.0, humidityMin: 0.2, humidityMax: 1.6 },
    { name: "Cherry Tree", kind: "fruit", tempMin: -0.6, tempMax: 0.5, humidityMin: -0.6, humidityMax: 1.0 },
    { name: "Plum Tree", kind: "fruit", tempMin: -0.5, tempMax: 0.6, humidityMin: -0.6, humidityMax: 1.2 },
    { name: "Peach Tree", kind: "fruit", tempMin: 0.4, tempMax: 1.4, humidityMin: -0.3, humidityMax: 1.0 },
    { name: "Apricot Tree", kind: "fruit", tempMin: 0.3, tempMax: 1.4, humidityMin: -0.6, humidityMax: 0.8 },
    { name: "Fig Tree", kind: "fruit", tempMin: 0.6, tempMax: 1.7, humidityMin: -0.3, humidityMax: 1.2 },
    { name: "Pomegranate Tree", kind: "fruit", tempMin: 0.7, tempMax: 1.8, humidityMin: -0.8, humidityMax: 0.8 },
    { name: "Olive Tree", kind: "fruit", tempMin: 0.6, tempMax: 1.6, humidityMin: -1.0, humidityMax: 0.5 },
    { name: "Mango Tree", kind: "fruit", tempMin: 1.0, tempMax: 2.0, humidityMin: 0.3, humidityMax: 1.5 },
    { name: "Papaya Tree", kind: "fruit", tempMin: 1.0, tempMax: 2.0, humidityMin: 0.4, humidityMax: 1.8 },
    { name: "Avocado Tree", kind: "fruit", tempMin: 0.8, tempMax: 1.8, humidityMin: 0.2, humidityMax: 1.5 },
    { name: "Grapefruit Tree", kind: "fruit", tempMin: 0.7, tempMax: 1.8, humidityMin: 0.0, humidityMax: 1.2 },
    { name: "Persimmon Tree", kind: "fruit", tempMin: 0.2, tempMax: 1.2, humidityMin: -0.3, humidityMax: 1.0 },
    { name: "Quince Tree", kind: "fruit", tempMin: -0.2, tempMax: 0.9, humidityMin: -0.6, humidityMax: 1.0 },
    { name: "Guava Tree", kind: "fruit", tempMin: 0.8, tempMax: 2.0, humidityMin: 0.2, humidityMax: 1.6 },
    { name: "Lychee Tree", kind: "fruit", tempMin: 0.9, tempMax: 2.0, humidityMin: 0.4, humidityMax: 1.6 },
    { name: "Dragonfruit Tree", kind: "fruit", tempMin: 1.1, tempMax: 2.0, humidityMin: -0.5, humidityMax: 0.8 },
    { name: "Mulberry Tree", kind: "fruit", tempMin: -0.2, tempMax: 1.0, humidityMin: -0.4, humidityMax: 1.0 },
    { name: "Rowan Tree", kind: "fruit", tempMin: -1.0, tempMax: 0.6, humidityMin: -1.0, humidityMax: 1.0 },
    { name: "Bird Cherry Tree", kind: "fruit", tempMin: -1.0, tempMax: 0.4, humidityMin: -0.8, humidityMax: 1.2 },
    { name: "Medlar Tree", kind: "fruit", tempMin: -0.4, tempMax: 0.7, humidityMin: -0.8, humidityMax: 1.0 },
    { name: "Service Tree", kind: "fruit", tempMin: -0.6, tempMax: 0.8, humidityMin: -0.8, humidityMax: 1.0 },
    // Nut trees
    { name: "Walnut Tree", kind: "nut", tempMin: -0.6, tempMax: 0.8, humidityMin: -1.0, humidityMax: 1.0 },
    { name: "Hazelnut Tree", kind: "nut", tempMin: -0.8, tempMax: 0.6, humidityMin: -1.0, humidityMax: 1.0 },
    { name: "Almond Tree", kind: "nut", tempMin: 0.3, tempMax: 1.4, humidityMin: -1.0, humidityMax: 0.6 },
    { name: "Chestnut Tree", kind: "nut", tempMin: -0.5, tempMax: 0.8, humidityMin: -0.5, humidityMax: 1.2 },
    { name: "Pecan Tree", kind: "nut", tempMin: 0.2, tempMax: 1.3, humidityMin: -0.5, humidityMax: 1.0 },
    { name: "Pistachio Tree", kind: "nut", tempMin: 0.6, tempMax: 1.6, humidityMin: -1.0, humidityMax: 0.3 },
    { name: "Cashew Tree", kind: "nut", tempMin: 0.9, tempMax: 2.0, humidityMin: 0.0, humidityMax: 1.2 },
    { name: "Macadamia Tree", kind: "nut", tempMin: 0.8, tempMax: 1.8, humidityMin: 0.2, humidityMax: 1.5 },
    { name: "Brazil Nut Tree", kind: "nut", tempMin: 1.0, tempMax: 2.0, humidityMin: 0.6, humidityMax: 2.0 },
    { name: "Hickory Tree", kind: "nut", tempMin: -0.6, tempMax: 0.6, humidityMin: -0.8, humidityMax: 1.0 },
    { name: "Beech Tree", kind: "nut", tempMin: -0.7, tempMax: 0.6, humidityMin: -0.8, humidityMax: 1.1 },
    { name: "Oak Tree", kind: "nut", tempMin: -0.8, tempMax: 0.8, humidityMin: -1.0, humidityMax: 1.2 },
    { name: "Pine Tree", kind: "nut", tempMin: -1.0, tempMax: 0.7, humidityMin: -1.0, humidityMax: 1.2 },
]);

const TREE_SPECIES_BY_LOWER = new Map(
    TREE_SPECIES.map((species) => [species.name.toLowerCase(), species])
);
// Resource obtained by the Trees Harvest action from each named tree.
const TREE_HARVEST_RESOURCES = Object.freeze({
    "Banana Tree": RESOURCE_IDS.BANANAS,
    "Coconut Palm": RESOURCE_IDS.COCONUTS,
    "Apple Tree": RESOURCE_IDS.APPLES,
    "Pear Tree": RESOURCE_IDS.PEARS,
    "Orange Tree": RESOURCE_IDS.ORANGES,
    "Lemon Tree": RESOURCE_IDS.LEMONS,
    "Lime Tree": RESOURCE_IDS.LIMES,
    "Cherry Tree": RESOURCE_IDS.CHERRIES,
    "Plum Tree": RESOURCE_IDS.PLUMS,
    "Peach Tree": RESOURCE_IDS.PEACHES,
    "Apricot Tree": RESOURCE_IDS.APRICOTS,
    "Fig Tree": RESOURCE_IDS.FIGS,
    "Pomegranate Tree": RESOURCE_IDS.POMEGRANATES,
    "Olive Tree": RESOURCE_IDS.OLIVES,
    "Mango Tree": RESOURCE_IDS.MANGOES,
    "Papaya Tree": RESOURCE_IDS.PAPAYAS,
    "Avocado Tree": RESOURCE_IDS.AVOCADOS,
    "Grapefruit Tree": RESOURCE_IDS.GRAPEFRUITS,
    "Persimmon Tree": RESOURCE_IDS.PERSIMMONS,
    "Quince Tree": RESOURCE_IDS.QUINCES,
    "Guava Tree": RESOURCE_IDS.GUAVAS,
    "Lychee Tree": RESOURCE_IDS.LYCHEES,
    "Dragonfruit Tree": RESOURCE_IDS.DRAGONFRUITS,
    "Mulberry Tree": RESOURCE_IDS.MULBERRIES,
    "Rowan Tree": RESOURCE_IDS.ROWAN_BERRIES,
    "Bird Cherry Tree": RESOURCE_IDS.BIRD_CHERRIES,
    "Medlar Tree": RESOURCE_IDS.MEDLARS,
    "Service Tree": RESOURCE_IDS.SERVICEBERRIES,
    "Walnut Tree": RESOURCE_IDS.WALNUTS,
    "Hazelnut Tree": RESOURCE_IDS.HAZELNUTS,
    "Almond Tree": RESOURCE_IDS.ALMONDS,
    "Chestnut Tree": RESOURCE_IDS.CHESTNUTS,
    "Pecan Tree": RESOURCE_IDS.PECANS,
    "Pistachio Tree": RESOURCE_IDS.PISTACHIOS,
    "Cashew Tree": RESOURCE_IDS.CASHEWS,
    "Macadamia Tree": RESOURCE_IDS.MACADAMIAS,
    "Brazil Nut Tree": RESOURCE_IDS.BRAZIL_NUTS,
    "Hickory Tree": RESOURCE_IDS.HICKORY_NUTS,
    "Beech Tree": RESOURCE_IDS.BEECHNUTS,
    "Oak Tree": RESOURCE_IDS.ACORNS,
    "Pine Tree": RESOURCE_IDS.PINE_NUTS,
});
// Chosen by the world generator to decide whether a generic Tree becomes a
// named fruit or nut tree.
const TREE_SPECIES_REPLACEMENT_CHANCE = 0.4;

function isTreeSpaceElement(name) {
    const lower = String(name).toLowerCase();
    return lower === "tree" || TREE_SPECIES_BY_LOWER.has(lower);
}

function getEligibleTreeSpecies(temperature, humidity) {
    const temp = Number(temperature);
    const humid = Number(humidity);
    if (!Number.isFinite(temp) || !Number.isFinite(humid)) return [];

    return TREE_SPECIES.filter(function (species) {
        return temp >= species.tempMin && temp <= species.tempMax
            && humid >= species.humidityMin && humid <= species.humidityMax;
    });
}

function normalizeSpaceElementName(name) {
    const elementName = String(name);
    return SPACE_ELEMENT_NAME_BY_LOWER.get(elementName.toLowerCase()) || elementName;
}

function getResourceMultiplier(tile, resourceId) {
    if (!tile || !tile.resourceMultipliers) return DEFAULT_RESOURCE_MULTIPLIER;

    const multiplier = tile.resourceMultipliers[resourceId];
    return typeof multiplier === "number" ? multiplier : DEFAULT_RESOURCE_MULTIPLIER;
}

const PERCENT = 100;
const CORE_STAT_COUNT = 10;
const CORE_STAT_NAMES = ["str", "agi", "vit", "per", "int", "ins", "sou", "cha", "luck", "speed"];
const LEARNABLE_SKILL_KEYS = ["exploration", "forage", "rest", "athletics", "focus", "meditation", "wizardy", "alchemy", "masonry", "pottery", "regeneration", "autism", "science", "traveling", "dreammastery", "survival", "ropemaking", "tailoring", "bookscraft", "fishing", "carpentry", "architecture", "gardening", "farming", "social", "jewerly", "digging", "lumberjack", "mining", "smithing", "clockworks", "cooking", "milling", "tactics", "anatomy", "dodging", "bullseye", "axechopping", "swordsswingin", "knifesstabbing", "spearsspooning", "brawlbaps", "hammerscrushworks", "dodgedancing", "critomancy", "spiritspeak", "digestomancy", "manaspanking", "hacking", "callofnature"];

// Stats & Skills categories. Every learnable skill belongs to exactly one
// category, and the order inside a category follows LEARNED_SKILLS (engine.js)
// so the panel keeps its original ordering. This is data only: the panel in
// elements.js builds it lazily, so adding a skill here is enough to show it in
// the right section (an unknown key falls back to an "Other" section).
//
//   Combat    - fighting, weapons, criticals and armour breaking
//   Knowledge - mind, learning and research
//   Labor     - gathering raw materials, building and heavy crafting
//   Magic     - mana, spirits, sleep and arcane crafts
//   Survival  - staying alive, moving and feeding yourself
//   Crafting  - fine goods, clothes, food processing
//   Social    - dealing with other people
const SKILL_CATEGORIES = Object.freeze([
    {
        id: "combat",
        name: "Combat",
        skills: [
            "tactics", "anatomy", "dodging", "bullseye",
            "axechopping", "swordsswingin", "knifesstabbing",
            "spearsspooning", "brawlbaps", "hammerscrushworks",
            "dodgedancing", "critomancy", "hacking",
        ],
    },
    {
        id: "knowledge",
        name: "Knowledge",
        skills: ["focus", "autism", "science"],
    },
    {
        id: "labor",
        name: "Labor",
        skills: [
            "masonry", "pottery", "carpentry", "architecture",
            "digging", "lumberjack", "mining", "smithing", "clockworks",
        ],
    },
    {
        id: "magic",
        name: "Magic",
        skills: [
            "meditation", "wizardy", "alchemy", "dreammastery",
            "spiritspeak", "callofnature", "manaspanking",
        ],
    },
    {
        id: "survival",
        name: "Survival",
        skills: [
            "exploration", "forage", "rest", "regeneration", "athletics",
            "traveling", "survival", "fishing", "farming", "gardening",
            "digestomancy",
        ],
    },
    {
        id: "crafting",
        name: "Crafting",
        skills: [
            "ropemaking", "tailoring", "bookscraft", "jewerly", "cooking",
            "milling",
        ],
    },
    {
        id: "social",
        name: "Social",
        skills: ["social"],
    },
]);

// Every edible resource is bound to one core stat for the whole playthrough.
// The binding is rolled once when a new game starts and is stored in saves.
// Herbs use the same binding even when they are not edible (medical, spice,
// alchemical and magical herbs), so their future use can restore potential.
var foodStatBindings = {};

// The map seed is generated before the map itself so that new-game rolls can
// use it while the scripts are still loading. MapView consumes the same value.
function getOrCreateMapSeed() {
    if (typeof window === "undefined") return 0;
    if (window.mapView && typeof window.mapView.getSeed === "function") {
        return window.mapView.getSeed();
    }
    // Rebirth queues a fresh seed before reloading so a new life cannot reuse
    // the previous world. A run started without Limbo ignores (and keeps) the
    // queued seed, because rebirth state is permanent meta-progression.
    try {
        const limboDisabled = typeof isLimboDisabledForRun === "function"
            && isLimboDisabledForRun();
        const queued = !limboDisabled && typeof localStorage !== "undefined"
            ? localStorage.getItem("muuguu_next_seed")
            : null;
        if (queued != null) {
            const queuedSeed = Number(queued);
            localStorage.removeItem("muuguu_next_seed");
            if (Number.isFinite(queuedSeed)) {
                window.pendingMapSeed = Math.floor(queuedSeed);
                return window.pendingMapSeed;
            }
        }
    } catch (error) {
        // Fall back to a random pending seed.
    }
    if (typeof window.pendingMapSeed !== "number"
        || !Number.isFinite(window.pendingMapSeed)) {
        window.pendingMapSeed = Math.floor(Math.random() * 1000000);
    }
    return window.pendingMapSeed;
}

// Stable hash: the same map seed always produces the same stat for a resource,
// independently of resource iteration order or future resource additions.
function hashFoodStatBindingSeed(seed, resourceId) {
    let hash = 2166136261;
    const text = String(seed) + "|" + String(resourceId);
    for (let i = 0; i < text.length; i++) {
        hash ^= text.charCodeAt(i);
        hash = Math.imul(hash, 16777619);
    }
    hash ^= hash >>> 13;
    hash = Math.imul(hash, 0x5bd1e995);
    hash ^= hash >>> 15;
    return hash >>> 0;
}

function rollFoodStatBinding(resourceId, seed) {
    const index = hashFoodStatBindingSeed(seed, resourceId) % CORE_STAT_NAMES.length;
    return CORE_STAT_NAMES[index];
}

function canHaveFoodStatBinding(resourceId) {
    const definition = RESOURCE_DEFS[resourceId];
    if (!definition) return false;
    if (definition.RestoresHunger) return true;
    return typeof isHerbResource === "function" && isHerbResource(resourceId);
}

function getFoodStatBinding(resourceId) {
    const statKey = foodStatBindings[String(resourceId)];
    return CORE_STAT_NAMES.includes(statKey) ? statKey : null;
}

function getFoodStatBindingName(resourceId) {
    const statKey = getFoodStatBinding(resourceId);
    const stat = statKey && typeof player !== "undefined" && player
        ? player[statKey]
        : null;
    return stat && stat.name ? stat.name : statKey;
}

// Fills in bindings for every edible resource and every herb that does not
// have a valid one. Existing bindings are preserved, so loading a save never
// rerolls them. When a seed is supplied, every new roll is deterministic.
function ensureFoodStatBindings(seed) {
    const bindingSeed = seed == null ? getOrCreateMapSeed() : seed;
    Object.keys(RESOURCE_DEFS).forEach(function (resourceId) {
        if (!canHaveFoodStatBinding(resourceId)) return;
        if (getFoodStatBinding(resourceId)) return;

        foodStatBindings[resourceId] = rollFoodStatBinding(resourceId, bindingSeed);
    });
    return foodStatBindings;
}

function setFoodStatBindings(savedBindings, seed) {
    foodStatBindings = {};
    if (savedBindings && typeof savedBindings === "object") {
        Object.keys(savedBindings).forEach(function (resourceId) {
            const definition = RESOURCE_DEFS[resourceId];
            const statKey = savedBindings[resourceId];
            if (definition && canHaveFoodStatBinding(resourceId)
                && CORE_STAT_NAMES.includes(statKey)) {
                foodStatBindings[resourceId] = statKey;
            }
        });
    }
    return ensureFoodStatBindings(seed);
}

// Effective level of a stat/skill: base level plus item property bonuses.
// Base levels are still used for experience, saving and the UI.
function getEffectiveLevel(key) {
    const entry = typeof player !== "undefined" && player ? player[key] : null;
    if (!entry) return 0;

    const base = Number(entry.lvl) || 0;
    const equipmentBonus = typeof getEquippedStatBonus === "function"
        ? getEquippedStatBonus(key)
        : 0;
    let effective = base + equipmentBonus;
    if (typeof getEquippedPropertyLevelBonus === "function") {
        effective = base * (1 + getEquippedPropertyLevelBonus(key)) + equipmentBonus;
    }

    // Catched a cold slows the character: -20% effective Speed.
    if (key === "speed"
        && typeof getCatchedColdSpeedMultiplier === "function") {
        effective *= getCatchedColdSpeedMultiplier();
    }

    if (typeof getDramaStatMultiplier === "function") {
        effective *= getDramaStatMultiplier(key);
    }

    return effective;
}

function getLearnedSkillCount() {
    if (typeof player === "undefined" || !player) return 0;

    let count = 0;
    LEARNABLE_SKILL_KEYS.forEach(function (key) {
        const entry = player[key];
        if (!entry) return;
        // Starting skills are level 1 and must not add a bonus. Every
        // level above that adds 1% to the speed of all actions.
        count += Math.max(0, Number(entry.lvl) - 1);
    });
    return count;
}

function getActionSkillSpeedMultiplier() {
    return 1 + getLearnedSkillCount() / PERCENT;
}

function getGlobalActionSpeedMultiplier() {
    const speed = Math.max(1, Number(getEffectiveLevel("speed")) || 1);
    return (speed / STARTING_SPEED_LEVEL)
        * getActionSkillSpeedMultiplier();
}

// Sight radius in whole tiles. Never fractional.
function getSightRange() {
    const perception = Math.max(0, Number(getEffectiveLevel("per")) || 0);
    const exploration = Math.max(0, Number(getEffectiveLevel("exploration")) || 0);
    return Math.max(0, Math.floor(Math.sqrt(perception * exploration) / 10));
}

// Multiplier for standalone item properties such as Max HP or travel speed.
function getGlobalPropertyMultiplier(key) {
    return typeof getEquippedGlobalPropertyMultiplier === "function"
        ? getEquippedGlobalPropertyMultiplier(key)
        : 1;
}
const ACTION_ACTIVE_COLOR = "#fcf088";
const ACTION_TOGGLE_ACTIVE_COLOR = "#d9b3ff";
// Action colours by tag: ordinary green, harvesting orange, restoration blue,
// magic very light purple, resource-processing a muted green, movement a
// light salad green and social actions yellow. The matching action-category
// header palette lives in strazics.css (`.actioncategory`).
const ACTION_IDLE_COLOR = "#caf37d";
const ACTION_HARVEST_IDLE_COLOR = "#ffc27a";
const ACTION_RESTORATION_IDLE_COLOR = "#b9e2ff";
const ACTION_MAGIC_IDLE_COLOR = "#f0dcff";
const ACTION_PRODUCTION_IDLE_COLOR = "#b7e3a1";
const ACTION_MOVEMENT_IDLE_COLOR = "#d9f7c0";
const ACTION_COMBAT_IDLE_COLOR = "#e8b4b4";
const ACTION_SOCIAL_IDLE_COLOR = "#ffe066";
const ACTION_SOCIAL_ACTIVE_COLOR = "#ffc93c";
const ACTION_DARK_ACTIVE_COLOR = "#5a522a";
const ACTION_DARK_TOGGLE_ACTIVE_COLOR = "#4a3a5a";
const ACTION_DARK_IDLE_COLOR = "#2f4a2f";
const ACTION_DARK_HARVEST_IDLE_COLOR = "#5a3a1f";
const ACTION_DARK_RESTORATION_IDLE_COLOR = "#1f3a5a";
const ACTION_DARK_MAGIC_IDLE_COLOR = "#3a2a4a";
const ACTION_DARK_PRODUCTION_IDLE_COLOR = "#234a4a";
const ACTION_DARK_PRODUCTION_ACTIVE_COLOR = "#2f5a5a";
const ACTION_DARK_MOVEMENT_IDLE_COLOR = "#2f4a2f";
const ACTION_DARK_COMBAT_IDLE_COLOR = "#4a2a2a";
const ACTION_DARK_SOCIAL_IDLE_COLOR = "#4a3d16";
const ACTION_DARK_SOCIAL_ACTIVE_COLOR = "#5c4a18";

function isDarkInterfaceTheme() {
    return typeof document !== "undefined"
        && document.body
        && document.body.classList.contains("theme-dark");
}
const MIN_STAMINA_TO_FORAGE = 0.1;
const EXPLORATION_PROGRESS_RATE = 0.01;
const SEARCH_UNITS_RATE = 1;
const SEARCH_INVESTIGATION_RATE = 0.0001;
const FORAGE_STAMINA_COST = 0.1;
// Forage yields were reduced by 100x; tree harvest, digging and mining use
// their own amounts and are not affected by this divisor.
const FORAGE_AMOUNT_DIVISOR = 100;
// Safety caps for background tabs / long pauses: forage simulates at most
// one minute and a limited number of batches per tick.
const FORAGE_MAX_DIFF_SECONDS = 60;
const FORAGE_MAX_BATCHES_PER_TICK = 1500;
// Resources are generated in separate ticks: one second of forage power every
// FORAGE_RESOURCE_TICK_SECONDS seconds. Experience is multiplied so its
// per-second rate stays exactly the same.
const FORAGE_RESOURCE_TICK_SECONDS = 10;
const FORAGE_RESOURCE_TICK_EXP_MULTIPLIER = 10;
const FORAGE_MAX_RESOURCE_TICKS_PER_LOOP =
    FORAGE_MAX_DIFF_SECONDS / FORAGE_RESOURCE_TICK_SECONDS;
// Forage experience is tied to the hiddenstuff actually processed, not to
// raw elapsed time. At power 10 this matches the old 1 exp/s (forage) and
// 0.5 exp/s (perception).
const FORAGE_EXP_PER_UNIT = 0.1;
const FORAGE_PERCEPTION_EXP_PER_UNIT = 0.05;
// "Make fibers" action: 10 grass -> 0.1 fibers per effectiveness unit.
// Hemp, cotton and flax are optional side recipes: 1 plant -> 0.1 fibers each.
const FIBER_GRASS_PER_BATCH = 10;
const FIBER_OUTPUT_PER_BATCH = 0.1;
const FIBER_PLANT_PER_BATCH = 1;
const FIBER_PLANT_OUTPUT_PER_BATCH = 0.1;
const FIBER_STAMINA_PER_BATCH = 3;
const FIBER_SURVIVAL_EXP = 5;
const FIBER_ROPEMAKING_EXP = 3;
const FIBER_TAILORING_EXP = 2;
// "Make linen cloth" action: 10 fibers -> 1 linen cloth per effectiveness unit.
const LINEN_CLOTH_FIBERS_PER_BATCH = 10;
const LINEN_CLOTH_OUTPUT_PER_BATCH = 1;
const LINEN_CLOTH_STAMINA_PER_BATCH = 3;
const LINEN_CLOTH_TAILORING_EXP = 5;
const LINEN_CLOTH_AGI_EXP = 0.5;
// "Make quick lime": 3 limestone -> 1 quick lime per effectiveness unit.
// The caustic process costs as much health as stamina.
const QUICK_LIME_LIMESTONE_PER_BATCH = 3;
const QUICK_LIME_OUTPUT_PER_BATCH = 1;
const QUICK_LIME_STAMINA_PER_BATCH = 3;
const QUICK_LIME_HEALTH_PER_BATCH = 3;
const QUICK_LIME_ALCHEMY_EXP = 5;
const QUICK_LIME_AGI_EXP = 0.5;
// "Make gilded cloth": 100 linen cloth, 1 quick lime, 10 golden rivets and
// 20 golden chains -> 20 gilded cloth per effectiveness unit.
const GILDED_CLOTH_LINEN_PER_BATCH = 100;
const GILDED_CLOTH_QUICK_LIME_PER_BATCH = 1;
const GILDED_CLOTH_GOLD_RIVETS_PER_BATCH = 10;
const GILDED_CLOTH_GOLD_CHAIN_PER_BATCH = 20;
const GILDED_CLOTH_OUTPUT_PER_BATCH = 20;
const GILDED_CLOTH_STAMINA_PER_BATCH = 3;
const GILDED_CLOTH_TAILORING_EXP = 5;
const GILDED_CLOTH_AGI_EXP = 0.5;
// "Make shafts" action: 1 stick -> 1 shaft per effectiveness unit.
const SHAFT_STICKS_PER_BATCH = 1;
const SHAFT_OUTPUT_PER_BATCH = 1;
const SHAFT_STAMINA_PER_BATCH = 3;
const SHAFT_CARPENTRY_EXP = 5;
// Woodworking trains agility a little.
const SHAFT_AGI_EXP = 0.5;
// Each point of Cutting power speeds up shaft processing by 10%.
const SHAFT_CUTTING_POWER_SPEED = 0.1;
// "Make handle" action: 0.4 shafts -> 1 handle per effectiveness unit.
const HANDLE_SHAFTS_PER_BATCH = 0.4;
const HANDLE_OUTPUT_PER_BATCH = 1;
const HANDLE_STAMINA_PER_BATCH = 3;
const HANDLE_CARPENTRY_EXP = 5;
const HANDLE_AGI_EXP = 0.5;
const HANDLE_CUTTING_POWER_SPEED = 0.1;
// "Make planks" action: each effectiveness unit consumes 0.01 logs and turns
// them into 0.1 Wooden Plank. Chopping power speeds the work up.
const PLANK_LOGS_PER_BATCH = 0.01;
const PLANK_OUTPUT_PER_BATCH = 0.1;
const PLANK_STAMINA_PER_BATCH = 15;
const PLANK_CARPENTRY_EXP = 5;
const PLANK_AGI_EXP = 0.5;
const PLANK_CHOPPING_POWER_SPEED = 0.1;
// "Make wooden beams" action: each effectiveness unit consumes 0.1 Wooden logs
// and turns them into 0.01 Wooden Beams. Chopping power speeds the work up.
const BEAM_LOGS_PER_BATCH = 0.1;
const BEAM_OUTPUT_PER_BATCH = 0.01;
const BEAM_STAMINA_PER_BATCH = 30;
const BEAM_CARPENTRY_EXP = 5;
const BEAM_AGI_EXP = 0.5;
const BEAM_CHOPPING_POWER_SPEED = 0.1;
// "Make wooden gears" action: each effectiveness unit turns 1 Wooden Plank
// into 1 Wooden Gear. Everything else works exactly like Make wooden beams.
const GEAR_PLANKS_PER_BATCH = 1;
const GEAR_OUTPUT_PER_BATCH = 1;
const GEAR_STAMINA_PER_BATCH = 30;
const GEAR_CARPENTRY_EXP = 5;
const GEAR_AGI_EXP = 0.5;
const GEAR_CHOPPING_POWER_SPEED = 0.1;
// Every batch of a woodworking recipe leaves Sawdust behind: 10% of the wood
// resource consumed by that batch (fractional amounts are allowed).
const SAWDUST_BYPRODUCT_RATE = 0.1;
// Sawdust is much finer than a plank, so it keeps six decimals instead of the
// recipe's own output precision. This preserves the exact 10% ratio even when
// a batch consumes 0.01 logs.
const SAWDUST_BYPRODUCT_PRECISION = 6;
// "Process paper": 100 Sawdust plus water and a Campfire become 1 Paper per
// effectiveness unit. Intellect and BooksCraft drive the work.
const PAPER_SAWDUST_PER_BATCH = 100;
const PAPER_OUTPUT_PER_BATCH = 1;
const PAPER_STAMINA_PER_BATCH = 3;
const PAPER_BOOKSCRAFT_EXP = 5;
const PAPER_INT_EXP = 0.5;
// Scrolls, books and tomes are bound with mana as well as materials. Each
// batch converts a fixed pile of inputs into one finished item, so the
// conversion is kept exact (no equipment yield bonuses). BooksCraft and
// Intellect drive the work. Tome batches are rare and expensive on purpose.
const SCROLL_PAPER_PER_BATCH = 10;
const SCROLL_MANA_PER_BATCH = 100;
const SCROLL_OUTPUT_PER_BATCH = 1;
const SCROLL_STAMINA_PER_BATCH = 2;
const SCROLL_BOOKSCRAFT_EXP = 10;
const SCROLL_INT_EXP = 1;
const BOOK_LEATHER_PER_BATCH = 1;
const BOOK_SCROLLS_PER_BATCH = 100;
const BOOK_MANA_PER_BATCH = 10000;
const BOOK_OUTPUT_PER_BATCH = 1;
const BOOK_STAMINA_PER_BATCH = 5;
const BOOK_BOOKSCRAFT_EXP = 100;
const BOOK_INT_EXP = 10;
const TOME_BOOKS_PER_BATCH = 3;
const TOME_GOLD_CHAIN_PER_BATCH = 1;
const TOME_MANA_PER_BATCH = 1000000;
const TOME_OUTPUT_PER_BATCH = 1;
const TOME_STAMINA_PER_BATCH = 20;
const TOME_BOOKSCRAFT_EXP = 1000;
const TOME_INT_EXP = 100;
// Stored books quietly teach their owner: each in-game hour every Scroll is
// worth 0.001 BooksCraft XP, every Book 0.01 and every Tome 0.1. The passive
// XP is granted to BooksCraft because the new crafting actions train it.
const SCROLL_KNOWLEDGE_XP_PER_HOUR = 0.001;
const BOOK_KNOWLEDGE_XP_PER_HOUR = 0.01;
const TOME_KNOWLEDGE_XP_PER_HOUR = 0.1;
// "Make Heat Units from Sawdust": 10 Sawdust become 1 Heat Unit per batch.
// This is a timed Production action with no WorkPower or Smelt multiplier, so
// the 10:1 ratio is always exact.
const SAWDUST_HEAT_INPUT_PER_BATCH = 10;
const SAWDUST_HEAT_OUTPUT_PER_BATCH = 1;
const SAWDUST_HEAT_STAMINA_PER_BATCH = 1;
// "Make Mortar" action: each effectiveness unit consumes 20 Sand and 20 Clay
// and produces 1 Mortar. Agility and Alchemy drive the work.
const MORTAR_SAND_PER_BATCH = 20;
const MORTAR_CLAY_PER_BATCH = 20;
const MORTAR_OUTPUT_PER_BATCH = 1;
const MORTAR_STAMINA_PER_BATCH = 1;
const MORTAR_ALCHEMY_EXP = 5;
const MORTAR_AGI_EXP = 0.5;
// "Make sugar" actions: 0.5 sugarcane or beetroot becomes 0.1 sugar per
// effectiveness unit. Cooking and Vitality drive the work.
const SUGAR_INPUT_PER_BATCH = 0.5;
const SUGAR_OUTPUT_PER_BATCH = 0.1;
const SUGAR_STAMINA_PER_BATCH = 0.5;
const SUGAR_COOKING_EXP = 5;
const SUGAR_VIT_EXP = 0.5;
// "Smelt ore" actions: each effectiveness unit consumes 10 ore and 100 Heat
// Units and produces 1 metal bar. Vitality, Smithing and Smelt power drive it.
const SMELT_ORE_PER_BATCH = 10;
const SMELT_HEAT_PER_BATCH = 100;
const SMELT_OUTPUT_PER_BATCH = 1;
const SMELT_STAMINA_PER_BATCH = 15;
const SMELT_SMITHING_EXP = 5;
const SMELT_VIT_EXP = 0.5;
const SMELT_POWER_SPEED = 0.1;
const SMELT_COPPER_POWER = 1;
const SMELT_TIN_POWER = 1;
const SMELT_IRON_POWER = 2;
const SMELT_GOLD_POWER = 3;
// "Make clock gears" actions: each effectiveness unit consumes 1 metal bar,
// 1 sheet plate and 2 nails and produces 3 clock gears. Agility and the
// Clockworks skill drive the work. Stamina and experience mirror the smithing
// part actions (15 SP, 5 skill exp, 0.5 Agility exp per batch).
const CLOCK_GEAR_BARS_PER_BATCH = 1;
const CLOCK_GEAR_PLATES_PER_BATCH = 1;
const CLOCK_GEAR_NAILS_PER_BATCH = 2;
const CLOCK_GEAR_OUTPUT_PER_BATCH = 3;
const CLOCK_GEAR_STAMINA_PER_BATCH = SMELT_STAMINA_PER_BATCH;
const CLOCK_GEAR_CLOCKWORKS_EXP = 5;
const CLOCK_GEAR_AGI_EXP = 0.5;
// "Trees Harvest" action: one selected fruit/nut tree is harvested for a
// minute, then gains the Harvested property until the next in-game month.
const TREE_HARVEST_DURATION_SECONDS = 60;
const TREE_HARVEST_AMOUNT_DIVISOR = 100;
const TREE_HARVEST_GARDENING_EXP_PER_SECOND = 0.5;
const TREE_HARVEST_FORAGE_EXP_PER_SECOND = 0.25;
// "Cut Tree" action: one tree is felled exactly every two minutes. The action
// power (Strength, Lumberjack and Chopping power) decides how many Wooden logs
// the felled tree yields.
const CUT_TREE_SECONDS_PER_TREE = 120;
const CUT_TREE_LOGS_PER_POWER = 1;
// Every felled tree also gives Branches, Sticks and Leaves equal to half of
// the action power.
const CUT_TREE_BYPRODUCTS_PER_POWER = 0.5;
// Stamina per second is proportional to the action power: stronger chops cost
// more stamina.
const CUT_TREE_STAMINA_PER_POWER_PER_SECOND = 0.01;
const CUT_TREE_STR_EXP_PER_SECOND = 0.5;
const CUT_TREE_LUMBERJACK_EXP_PER_SECOND = 1;
const ACTION_STAMINA_PER_SECOND = 0.01;
const DAYDREAM_UNLOCK_SECONDS = 30;
const DAYDREAM_EXP_CHANCE = 0.01;
const Activity = Object.freeze({
    Idle: 0,
    Active: 1,
    Done: 2,
});
const TechnologyStatus = Object.freeze({
    NotResearched: "Не исследовано",
    Researching: "исследуется",
    Completed: "Исследование выполнено",
});

let nextStatId = 0;
class Character {
    constructor(maxhp, maxmana, maxstamina)
    {
        this.name = "NameMe";
        this.maxhp = maxhp;
        this.maxmana = maxmana;
        this.maxstamina = maxstamina;
        this.hp = maxhp;
        this.mana = maxmana;
        this.stamina = maxstamina;
        this.hunger = 0;
        this.maxHunger = 1000;
        this.hasExperiencedHunger = false;
        this.hasDayDreamed = false;
        this.hasFullyScoutedTile = false;
        this.autoEatActive = false;
        this.exp = 0;
        this.lvl = 1;
        this.maxexp = BASE_EXP;
        this.attack = 1;
        this.exploration = new Skill("exploration", "This wonderfull world are just wait ot being explored. you this skill are helps with it.");
        this.forage = new Skill("forage", "Gather the garbage things like a vacuum sucker");
        this.rest = new Skill("rest", "The art of sloth. Poor way to regain stamina");
        this.athletics = new Skill("Athletics", "The art of pushing through exhaustion. Each level increases SP regeneration by 1%. Gains experience from restored stamina.");
        this.focus = new Skill("Focus", "The art of concentrating the mind and bending time around a running task.");
        this.meditation = new Skill("Meditation", "The art of quieting the mind and restoring mana through stillness.");
        this.tactics = new Skill("Tactics", "The art of reading a fight and turning position into advantage.");
        this.anatomy = new Skill("Anatomy", "Knowledge of bodies, weak points and how to hit them properly.");
        this.dodging = new Skill("Dodging", "The art of not being where the blow lands.");
        this.bullseye = new Skill("BullsEye", "The art of hitting the one spot that matters.");
        this.axechopping = new Skill("Axe chopping", "The art of splitting wood and skulls with a heavy blade. Each level adds 1% damage and 1 hit while an axe or pickaxe is held.");
        this.swordsswingin = new Skill("Swords swingin", "The art of sweeping a long blade through a fight. Each level adds 1% damage and 1 hit while a sword is held.");
        this.knifesstabbing = new Skill("Knifes stabbing", "The art of quick, precise stabs. Each level adds 1% damage and 1 hit while a knife is held.");
        this.spearsspooning = new Skill("Spears spooning", "The art of keeping trouble at the end of a long stick. Each level adds 1% damage and 1 hit while a spear or stick is held.");
        this.brawlbaps = new Skill("Brawl Baps", "The art of bare-knuckle violence. Each level adds 1% damage and 1 hit while both hands are empty.");
        this.hammerscrushworks = new Skill("Hammers crushworks", "The art of turning heavy things into flat things. Each level adds 1% damage and 1 hit while a hammer or shovel is held.");
        this.dodgedancing = new Skill("Dodge dancing", "The art of dancing out of the way. Every dodge grants experience based on the attacker's base hit, and each level adds 2 flee.");
        this.critomancy = new Skill("Critomancy", "The art of finding the one perfect opening. Each level adds 1% critical damage and reshapes critical chance.");
        this.spiritspeak = new Skill("Spirit speak", "The art of asking the spirits for help. Heals sqrt(Soul + Spirit speak) HP in combat at triple the mana cost.");
        this.callofnature = new Skill("Call Of Nature", "The art of listening to the living world. Unlocked by speaking with spirits 50 times, it slowly shapes the land around you.");
        this.digestomancy = new Skill("Digestomancy", "The art of getting more out of every meal. Divides hunger gain by (1 + level * 0.05) / (level * 0.05) and gains 1 exp per hunger point actually added.");
        this.wizardy = new Skill("Wizardy", "The art of channeling spent mana into arcane understanding.");
        this.manaspanking = new Skill("ManaSpanking", "The art of surviving mana debt. Reduces negative mana damage by (level * 0.06) / (1 + level * 0.06).");
        this.hacking = new Skill("Hacking", "The art of breaking through defences. Every point of damage grants 5 Hacking experience, and armour-ignoring damage grants extra experience. Minimum armour-ignoring damage per hit: Hacking level^1.1.");
        this.alchemy = new Skill("Alchemy", "The art of mixing minerals, ash and water into useful compounds.");
        this.masonry = new Skill("Masonry", "The art of raising durable stone structures from rocks, mortar and timber.");
        this.pottery = new Skill("Pottery", "The art of shaping clay into sturdy walls, vessels and other fired goods.");
        this.regeneration = new Skill("Regeneration", "WHOA YOUR SEVERED LIMB ARE GROWS BACK AGAIN!");
        this.autism = new Skill("Autism", "The ability to hyperfocus on absolutely random things.");
        this.science = new Skill("Science", "The art of turning curiosity into progress.");
        this.traveling = new Skill("Traveling", "The art of getting somewhere on foot. Each level reduces travel time between tiles by 1%, and every second of travel trains Speed.");
        this.dreammastery = new Skill("DreamMastery", "The art of sleeping with purpose. Each level lowers the sleepyness needed for Sleep and deepens your rest.");
        this.survival = new Skill("Survival", "The art of turning garbage into something slightly less garbage. Required for crafting, and every craft trains it.");
        this.ropemaking = new Skill("Ropemaking", "Twisting plant fibers into ropes, strings and other useful knots.");
        this.fishing = new Skill("Fishing", "The art of convincing water to give up its secrets.");
        this.tailoring = new Skill("Tailoring", "The art of turning fibers into cloth and other soft things.");
        this.bookscraft = new Skill("BooksCraft", "The art of pressing sawdust into paper and binding it into scrolls, books and tomes. Stored scrolls, books and tomes quietly teach BooksCraft every hour.");
        this.carpentry = new Skill("Carpentry", "The art of turning sticks into straight shafts and useful wooden parts.");
        this.architecture = new Skill("Architecture", "The art of planning and raising durable buildings.");
        this.gardening = new Skill("Gardening", "The art of tending fruit and nut trees and gathering their harvest.");
        this.farming = new Skill("Farming", "The art of turning tilled soil into a reliable harvest.");
        this.social = new Skill("Social", "The art of talking to others and winning their trust.");
        this.jewerly = new Skill("Jewelry", "The art of cutting, shaping and polishing gemstones.");
        this.digging = new Skill("Digging", "The art of moving earth, stone and foundations.");
        this.mining = new Skill("Mining", "The art of breaking stone and extracting ore from the earth.");
        this.smithing = new Skill("Smithing", "The art of smelting ore and working refined metal into bars.");
        this.clockworks = new Skill("Clockworks", "The art of cutting, fitting and meshing fine metal gears for clocks and precision mechanisms.");
        this.cooking = new Skill("Cooking", "The art of turning raw ingredients into proper meals.");
    this.milling = new Skill("Milling", "The art of grinding grain into flour with a stone.");
        this.lumberjack = new Skill("Lumberjack", "The art of felling trees and turning them into useful timber.");
        this.str = new Stat("Strengh", "Be stronk, smash hard");
        this.agi = new Stat("Agility", "I AM SICK **CK A LIKE A QUICK **CK");
        this.vit = new Stat("Vitality", "Be unstoppable working horse");
        this.per = new Stat("Perception", "You smell it? Is it's stinks or tasty? How it's looks? Are you notice something?<br> Yeah, perception is helps to answer that questions");
        this.int = new Stat("Intellect", "Some situations need a logical solution. But using it <br>in wrong situations can blow your mind, or skull.");
        this.ins = new Stat("Insight", "Inner guide which helps you to solve solutions where intellect cant. <br>You dont know how it's works. Your inner guide");
        this.sou = new Stat("Soul", "Are you lack of soul? HOW DARE YOU!");
        this.cha = new Stat("Charisma", "Literally the best skill in the unsettled world.");
        this.luck = new Stat("Luck", "You dont know how it works... probably.");
        this.speed = new Stat("Speed", "GOTTA GO FAST");
        this.speed.lvl = STARTING_SPEED_LEVEL;
        this.speed.exp = getExperienceRequiredForLevel(this.speed.lvl);
        this.equipinventory = new Array(EQUIPMENT_SLOTS);
        this.equipment = createEmptyEquipment();
        this.sleepyness = 0;
        this.lastGreetGameHour = null;
        this.quartermisterTargets = {};
        this.autoBuildingSlots = [];
        this.lastTalkGameHour = null;
        this.talkActionsUsed = 0;
        this.spiritSpeakUses = 0;
        this.callOfNatureUnlocked = false;
    }
}
// Level-up messages are collected while experience is being applied so that a
// single large gain (several levels at once, a stat and a skill level together,
// or a whole offline catch-up) produces one message instead of one per level.
var levelUpLogBatch = null;
var levelUpLogDepth = 0;
var levelUpLogOwner = null;

function addNpcSkillExperience(npc, skill, amount) {
    if (!npc || !skill || typeof skill.addexp !== "function") return;
    let gain = amount;
    // Friends power multiplies only NPC progression, never the player's.
    if (Number.isFinite(gain) && gain > 0
        && typeof getFriendsPowerMultiplier === "function") {
        gain *= getFriendsPowerMultiplier();
    }
    levelUpLogOwner = npc;
    try {
        skill.addexp(gain);
    } finally {
        levelUpLogOwner = null;
    }
}

function beginLevelUpLogBatch() {
    levelUpLogDepth += 1;
    if (!levelUpLogBatch) {
        levelUpLogBatch = { character: null, entries: [] };
    }
}

function endLevelUpLogBatch() {
    levelUpLogDepth = Math.max(0, levelUpLogDepth - 1);
    if (levelUpLogDepth === 0) flushLevelUpLogBatch();
}

function recordCharacterLevelUp(fromLevel, toLevel) {
    if (!levelUpLogBatch) {
        logMessage("Your character are now level " + toLevel);
        return;
    }
    if (!levelUpLogBatch.character) {
        levelUpLogBatch.character = { from: fromLevel, to: toLevel };
    } else {
        levelUpLogBatch.character.to = toLevel;
    }
}

function recordEntryLevelUp(name, fromLevel, toLevel) {
    const label = String(name);
    const owner = levelUpLogOwner;
    if (!levelUpLogBatch) {
        if (owner) {
            logMessage(
                (owner.name || "NPC") + " ("
                + (Number(owner.x) || 0) + ","
                + (Number(owner.y) || 0) + "): "
                + label + " is now level " + toLevel
            );
        } else {
            logMessage("Your " + label + " are now level " + toLevel);
        }
        return;
    }

    const existing = levelUpLogBatch.entries.filter(function (entry) {
        return entry.name === label && entry.owner === owner;
    })[0];
    if (existing) {
        existing.to = toLevel;
    } else {
        levelUpLogBatch.entries.push({
            name: label,
            from: fromLevel,
            to: toLevel,
            owner: owner,
        });
    }
}

function flushLevelUpLogBatch() {
    const batch = levelUpLogBatch;
    levelUpLogBatch = null;
    if (!batch) return;

    const entries = batch.entries || [];
    const ownerEntry = entries.filter(function (entry) {
        return !!entry.owner;
    })[0];

    if (ownerEntry) {
        const owner = ownerEntry.owner;
        const prefix = (owner.name || "NPC") + " ("
            + (Number(owner.x) || 0) + ","
            + (Number(owner.y) || 0) + "): ";
        const ownerEntries = entries.filter(function (entry) {
            return entry.owner === owner;
        });
        const otherEntries = entries.filter(function (entry) {
            return entry.owner !== owner;
        });

        if (batch.character) {
            logMessage("Your character are now level " + batch.character.to);
        }

        const logEntries = function (list, textPrefix) {
            if (!list.length) return;
            const parts = list.map(function (entry) {
                return entry.name + " " + entry.from + " -> " + entry.to;
            });
            if (list.length === 1 && list[0].to - list[0].from <= 1) {
                logMessage(textPrefix + list[0].name
                    + " is now level " + list[0].to);
            } else {
                logMessage(textPrefix + "Level up: " + parts.join(", "));
            }
        };

        logEntries(ownerEntries, prefix);
        logEntries(otherEntries, "");
        return;
    }

    const parts = [];
    let levelCount = 0;
    if (batch.character) {
        levelCount += Math.max(1, batch.character.to - batch.character.from);
        parts.push("Character " + batch.character.from
            + " -> " + batch.character.to);
    }
    entries.forEach(function (entry) {
        levelCount += Math.max(1, entry.to - entry.from);
        parts.push(entry.name + " " + entry.from + " -> " + entry.to);
    });

    if (!parts.length) return;
    if (levelCount <= 1 && parts.length <= 1) {
        if (batch.character) {
            logMessage("Your character are now level " + batch.character.to);
        } else {
            logMessage("Your " + entries[0].name
                + " are now level " + entries[0].to);
        }
        return;
    }
    logMessage("Level up: " + parts.join(", "));
}

function addPlayerExp(amount) {
    if (!player || amount <= 0) return;

    beginLevelUpLogBatch();
    try {
        amount *= getGlobalPropertyMultiplier("characterExp");

        player.maxexp = player.maxexp || getCharacterExperienceRequiredForLevel(player.lvl || 1);
        player.exp += amount;

        while (player.exp >= player.maxexp) {
            const previousLevel = player.lvl;
            player.exp -= player.maxexp;
            player.lvl += 1;
            player.maxexp = getCharacterExperienceRequiredForLevel(player.lvl);
            recordCharacterLevelUp(previousLevel, player.lvl);
        }
    } finally {
        endLevelUpLogBatch();
    }

    if (typeof calculateStats === "function") calculateStats();
}
// Potential is capped by research-defined minimum and maximum values.
// Returns the amount actually added.
function increasePotential(entry, amount) {
    if (!entry || !Number.isFinite(amount) || amount <= 0) return 0;

    const minPotential = getMinPotential();
    const maxPotential = getMaxPotential();
    const current = Number.isFinite(entry.potential)
        ? entry.potential
        : minPotential;
    const next = Math.max(
        minPotential,
        Math.min(maxPotential, current + amount)
    );
    entry.potential = next;
    return next - current;
}
function increaseAllPotentials(percent) {
    const amount = getMaxPotential() * percent / PERCENT;

    CORE_STAT_NAMES.forEach(function (statName) {
        if (player && player[statName]) increasePotential(player[statName], amount);
    });
    LEARNABLE_SKILL_KEYS.forEach(function (skillName) {
        if (player && player[skillName]) increasePotential(player[skillName], amount);
    });
}

class Technology {
    constructor(name, description, requiredResearch, buttonId, requirements, rewards, maxLevel, levelDescriptions, onComplete)
    {
        this.name = name;
        this.description = description;
        this.requiredResearch = requiredResearch;
        this.buttonId = buttonId;
        this.requirements = requirements;
        this.rewards = rewards || null;
        this.maxLevel = maxLevel || 1;
        this.levelDescriptions = levelDescriptions || null;
        this.onComplete = onComplete || null;
        this.level = 0;
        this.researchPoints = this.getRequiredResearch();
        this.status = TechnologyStatus.NotResearched;
    }
    getLevelsDescription() {
        if (!this.levelDescriptions) return "";

        if (typeof this.levelDescriptions === "function") {
            return this.levelDescriptions(this);
        }

        return this.levelDescriptions.map(function (description, index) {
            return "Lv" + (index + 1) + ": " + description;
        }).join("<br>");
    }
    getRequiredResearch() {
        return typeof this.requiredResearch === "function"
            ? this.requiredResearch(this.level)
            : this.requiredResearch;
    }
    getDescription() {
        return typeof this.description === "function"
            ? this.description(this)
            : this.description;
    }
    get researchProgress() {
        const required = this.getRequiredResearch();
        return required > 0 ? 1 - this.researchPoints / required : 1;
    }
    meetsRequirements() {
        return !this.requirements || this.requirements(this);
    }
    addResearch(amount) {
        if (this.status === TechnologyStatus.Completed || amount <= 0) return 0;

        const before = this.researchPoints;
        this.researchPoints = Math.max(0, this.researchPoints - amount);
        const spent = before - this.researchPoints;

        if (this.researchPoints > 0 && this.status !== TechnologyStatus.Researching) {
            this.status = TechnologyStatus.Researching;
        }

        return spent;
    }
    grantRewards(player) {
        if (!this.rewards) return;

        const rewards = this.rewards;
        Object.keys(rewards).forEach(function (statKey) {
            if (player[statKey]) player[statKey].addexp(rewards[statKey]);
        });
    }
    completeResearchLevel(player) {
        if (this.status === TechnologyStatus.Completed) return;

        this.level += 1;
        this.grantRewards(player);
        if (typeof this.onComplete === "function") this.onComplete(player, this);
        if (typeof noteAchievementEvent === "function") {
            noteAchievementEvent("technologyResearched", {
                technologyName: this.name,
                level: this.level,
            });
        }

        if (this.level >= this.maxLevel) {
            this.status = TechnologyStatus.Completed;
        } else {
            this.researchPoints = this.getRequiredResearch();
            this.status = TechnologyStatus.NotResearched;
        }
    }
    applyResearchProgress(amount, player) {
        if (this.status === TechnologyStatus.Completed) return false;

        const spent = this.addResearch(amount);
        if (spent > 0 && player.science) player.science.addexp(spent);

        if (this.researchPoints <= 0) {
            this.completeResearchLevel(player);
            return true;
        }

        return false;
    }
}
class Equipment {
    constructor (slot, attack, def, rarity, quality)
    {
        this.slot = slot;
        this.attack = attack;
        this.def = def;
        this.rarity = rarity;
        this.quality = quality;
    }
}

function getStatPropertyKey(stat) {
    if (typeof player === "undefined" || !player) return null;

    for (let index = 0; index < CORE_STAT_NAMES.length; index++) {
        const key = CORE_STAT_NAMES[index];
        if (player[key] === stat) return key;
    }

    return null;
}

// Stats and skills gain another 1.1 multiplier to the required experience at
// every level: 1-1, 2-2, 3-3 and so on.
function getExperienceRequiredForLevel(level) {
    const value = Number(level);
    const current = Number.isFinite(value) && value > 0 ? value : 1;
    const tiers = Math.floor(current / EXPERIENCE_LEVEL_STEP);
    return current * BASE_EXP
        * Math.pow(EXPERIENCE_LEVEL_MULTIPLIER, tiers);
}

// Character levels use their own requirement curve: every level applies
// another 1.01 multiplier to the experience needed for the next level.
function getCharacterExperienceRequiredForLevel(level) {
    const value = Number(level);
    const current = Number.isFinite(value) && value > 0 ? value : 1;
    const tiers = Math.floor(current / CHARACTER_EXP_LEVEL_STEP);
    return current * BASE_EXP
        * Math.pow(CHARACTER_EXP_LEVEL_MULTIPLIER, tiers);
}

function clampAllPotentials() {
    const minPotential = getMinPotential();
    const maxPotential = getMaxPotential();
    const clampEntry = function (entry) {
        if (!entry) return;
        const value = Number(entry.potential);
        entry.potential = Math.max(
            minPotential,
            Math.min(maxPotential, Number.isFinite(value) ? value : minPotential)
        );
    };
    CORE_STAT_NAMES.forEach(function (statName) {
        clampEntry(player && player[statName]);
    });
    LEARNABLE_SKILL_KEYS.forEach(function (skillName) {
        clampEntry(player && player[skillName]);
    });
}

function getExperiencePotentialRate(entry) {
    const potential = Number(entry && entry.potential);
    return Number.isFinite(potential) && potential > 0
        ? potential / getMaxPotential()
        : 0;
}

function getExperienceLevelCost(entry, potentialRate) {
    const rate = Number(potentialRate);
    return rate > 0 ? entry.exp / rate : 0;
}

function levelUpExperienceEntry(entry, options, key) {
    const opts = options || {};
    const previousLevel = entry.lvl;
    entry.lvl += 1;
    entry.exp = getExperienceRequiredForLevel(entry.lvl);

    const decay = Number(opts.potentialDecay);
    entry.potential = Math.min(
        getMaxPotential(),
        Math.max(
            getMinPotential(),
            entry.potential * (Number.isFinite(decay) && decay > 0 ? decay : 1)
        )
    );

    const shouldLog = typeof opts.shouldLogLevelUp !== "function"
        || opts.shouldLogLevelUp(entry, key);
    if (shouldLog) {
        recordEntryLevelUp(entry.name, previousLevel, entry.lvl);
    }

    addPlayerExp(entry.lvl);
    if (typeof opts.onLevelUp === "function") {
        opts.onLevelUp(entry, key);
    }
    return entry.lvl;
}

// Single experience pipeline for Stats and Skills. Callers only supply the
// equipment property type, potential decay and optional hooks.
function addExperienceToEntry(entry, amount, options) {
    if (!entry || !Number.isFinite(amount) || amount <= 0) return 0;

    // One batch per top level call: every level gained inside it is reported
    // with a single message.
    beginLevelUpLogBatch();
    try {
        return applyExperienceToEntry(entry, amount, options);
    } finally {
        endLevelUpLogBatch();
    }
}

function applyExperienceToEntry(entry, amount, options) {
    const opts = options || {};
    const key = typeof opts.getPropertyKey === "function"
        ? opts.getPropertyKey(entry)
        : null;

    // Permanent rebirth growth bonus applies to both stats and skills.
    if (typeof getAscensionMultiplier === "function") {
        amount *= getAscensionMultiplier(opts.propertyType);
    }

    if (key && typeof getEquippedPropertyMultiplier === "function") {
        amount *= getEquippedPropertyMultiplier(opts.propertyType, key);
    }

    let levelsGained = 0;
    while (amount > 0) {
        if (typeof opts.beforeExp === "function") {
            opts.beforeExp(entry, key);
        }

        const potentialRate = getExperiencePotentialRate(entry);
        if (potentialRate > 0 && amount * potentialRate > entry.exp) {
            amount -= getExperienceLevelCost(entry, potentialRate);
            levelUpExperienceEntry(entry, opts, key);
            levelsGained += 1;
            continue;
        }

        entry.exp -= amount * potentialRate;
        amount = 0;
        if (typeof opts.onExpApplied === "function") {
            opts.onExpApplied(entry, key);
        }
    }

    return levelsGained;
}

const STAT_EXPERIENCE_OPTIONS = Object.freeze({
    propertyType: "stat",
    getPropertyKey: getStatPropertyKey,
    potentialDecay: STAT_POTENTIAL_DECAY,
    onLevelUp: function (entry) {
        if (typeof player !== "undefined" && player && player.int === entry) {
            if (typeof focusPoints === "number") focusPoints += 1;
            if (typeof updateFocusPointsDisplay === "function") {
                updateFocusPointsDisplay();
            }
        }
    },
    onExpApplied: function () {
        if (typeof calculateStats === "function") calculateStats();
    },
});

const SKILL_EXPERIENCE_OPTIONS = Object.freeze({
    propertyType: "skill",
    getPropertyKey: function (entry) {
        // Multi-word skill names map to their property key ("Axe chopping"
        // becomes "axechopping"), matching LEARNABLE_SKILL_KEYS and saves.
        return String(entry.name || "").toLowerCase().replace(/\s+/g, "");
    },
    potentialDecay: SKILL_POTENTIAL_DECAY,
    beforeExp: function (entry, key) {
        if (entry.lvl == 1
            && entry.exp == BASE_EXP
            && entry.potential
            && LEARNABLE_SKILL_KEYS.includes(key)) {
            createSkillBar(key);
            if (typeof noteAchievementEvent === "function") {
                noteAchievementEvent("skillUnlocked", { skillKey: key });
            }
        }
    },
    shouldLogLevelUp: function (entry, key) {
        return !(key === "autism" && suppressAutismLevelLogs);
    },
});

class Stat {
    constructor (name, description)
    {
        this.description = description;
        this.name = name;
        this.exp = BASE_EXP;
        this.lvl = 1;
        this.potential = getMaxPotential();
        this.id = nextStatId;
        nextStatId++;
    }
    addexp(amount){
        return addExperienceToEntry(this, amount, STAT_EXPERIENCE_OPTIONS);
    }
    clone(cloned){
        this.name = cloned.name;
        this.exp = cloned.exp;
        this.lvl = cloned.lvl;
        this.potential = cloned.potential;
        this.description = cloned.description;
    }
}
class Skill {
    constructor (name, description)
    {
        this.name = name;
        this.exp = BASE_EXP;
        this.lvl = 1;
        this.potential = getMaxPotential();
        this.description = description
    }
    addexp(amount){
        return addExperienceToEntry(this, amount, SKILL_EXPERIENCE_OPTIONS);
    }
    clone(cloned){
        this.name = cloned.name;
        this.exp = cloned.exp;
        this.lvl = cloned.lvl;
        this.potential = cloned.potential;
        this.description = cloned.description;
    }
}
const RESOURCE_DEFAULT_QUALITY = 1;

class ResourceStack{
    constructor(resourceId)
    {
        if (!RESOURCE_DEFS[resourceId]) {
            throw new Error("Unknown resource id: " + resourceId);
        }

        this.id = resourceId;
        // Resource quality works like item quality: a plain number, 1 by default.
        // Gathered batches are blended into it by weight in modify().
        this.quality = RESOURCE_DEFAULT_QUALITY;
        this.amount = 0;
    }
    get definition(){
        return RESOURCE_DEFS[this.id];
    }
    get name(){
        return this.definition.name;
    }
    get weight(){
        return this.definition.weight;
    }
    get unitType(){
        return this.definition.unitType;
    }
    get description(){
        return this.definition.description;
    }
    get category(){
        return this.definition.category;
    }
    get RestoresHunger(){
        return this.definition.RestoresHunger === true;
    }
    get Tastymeter(){
        return this.definition.Tastymeter;
    }
    // Weighted average: every added batch shifts the stack quality exactly by
    // its share of the total amount.
    //   Q = (Q_old * amount_old + Q_new * amount_new) / (amount_old + amount_new)
    // Amount is incremented by the caller (addResource) after this call.
    modify(volume, quality){
        const added = Number(volume);
        if (!Number.isFinite(added) || added <= 0) {
            if (added === 0) logMessage("ZERO IN VOLUME! U BROEK IT! U BROKE THE STONKS!");
            return this.quality;
        }

        const currentAmount = Number.isFinite(this.amount) ? this.amount : 0;
        const currentQuality = Number.isFinite(this.quality)
            ? this.quality
            : RESOURCE_DEFAULT_QUALITY;
        const batchQuality = Number.isFinite(quality) && quality > 0
            ? quality
            : RESOURCE_DEFAULT_QUALITY;
        const total = currentAmount + added;

        this.quality = (currentQuality * currentAmount + batchQuality * added) / total;
        return this.quality;
    }
}


