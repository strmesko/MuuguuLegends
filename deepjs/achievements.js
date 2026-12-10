// Achievements: a data-driven trophy tree that sits next to the Research
// sub-tabs. Nothing here is researched: every node watches live game state and
// completes itself once its condition becomes true. Completed ids are saved
// with the normal save data; old saves simply start with an empty list.
//
// The tree layout reuses the research-tree classes (habit-tree / habit-node /
// habit-children) so the connectors, panning and themes stay consistent.
// Achievement buttons deliberately do not use the Technology class and never
// spend or display research points.
//
// Data interpretations used below (all chosen from live game systems):
//   * "Unlock a skill" means the first experience point that creates its skill
//     bar, not merely owning the always-present Skill object.
//   * "Unlock an action" means its isVisible() condition fired at least once.
//     Production-tagged actions are excluded; movement buttons are included,
//     and MoveToXY is excluded because it has no button.
//   * "Remove equipment for Leaf of Nature" is the equipment render path that
//     calls ensurePantsEquipped after the pants slot is emptied.
//   * "House" is any completed building in the Houses category.
//   * The game has no Forge building, so the Smelter is the Forge equivalent.
//   * Clothing-set materials are Leaves, Linen Cloth, Gilded Cloth and Leather
//     (the primary resource of each set; AssLeather clothes use Leather).
//   * Old saves have no achievement block: nothing is pre-completed, then the
//     first post-load evaluation silently backfills milestones already met.

const ACHIEVEMENT_IDLE_SECONDS = 30;
const ACHIEVEMENT_EVALUATION_INTERVAL_MS = 500;
const ACHIEVEMENT_STORAGE_VERSION = 1;

const achievementState = {
    completed: Object.create(null),
    events: {
        leafRefreshes: 0,
        galaxicLeafSeen: false,
        craftedItemIds: Object.create(null),
        resourceIds: Object.create(null),
        actionIds: Object.create(null),
        skillKeys: Object.create(null),
        buildingIds: Object.create(null),
        technologyNames: Object.create(null),
    },
    idleSeconds: 0,
    definitions: null,
    categories: null,
    definitionsById: null,
    uiBuilt: false,
    firstEvaluationDone: false,
    lastEvaluationMs: 0,
    lastRenderedSignature: "",
};

const ACHIEVEMENT_CATEGORY_DEFS = Object.freeze([
    {
        id: "origins",
        name: "First Steps",
        iconClass: "fa-flag",
        description: "Clay, sand, mortar and the first roof over your head.",
    },
    {
        id: "leaf",
        name: "Leaf It to Me",
        iconClass: "fa-leaf",
        description: "The pants slot that keeps on giving.",
    },
    {
        id: "idle",
        name: "Idle Worship",
        iconClass: "fa-hourglass-half",
        description: "Doing absolutely nothing is still doing something.",
    },
    {
        id: "clothing",
        name: "Dress for Success",
        iconClass: "fa-shopping-bag",
        description: "Collect the raw material behind every clothing set.",
    },
    {
        id: "food",
        name: "Shawarma Time",
        iconClass: "fa-cutlery",
        description: "Cooking achievements, because hunger is a serious skill.",
    },
    {
        id: "skills",
        name: "Skill Issue",
        iconClass: "fa-graduation-cap",
        description: "Every skill bar has a first experience point.",
    },
    {
        id: "actions",
        name: "Action Figure",
        iconClass: "fa-hand-pointer-o",
        description: "Every non-production action unlocked at least once.",
    },
    {
        id: "technologies",
        name: "Tech Support",
        iconClass: "fa-flask",
        description: "Research milestones, without the research points.",
    },
    {
        id: "buildings",
        name: "Home Improvement",
        iconClass: "fa-home",
        description: "A selection of construction milestones.",
    },
]);

// Humorous names for every learnable skill. Missing entries fall back to a
// readable generated name, so adding a skill in classes.js still produces a
// working achievement node.
const ACHIEVEMENT_SKILL_NAMES = Object.freeze({
    exploration: "It's a Whole New World",
    forage: "Trash Panda Apprentice",
    rest: "Professional Couch Potato",
    athletics: "Run, Forest, Run",
    focus: "Look, a Squirrel!",
    meditation: "Om Sweet Om",
    wizardy: "Mana-pulative Genius",
    alchemy: "Breaking Bad Chemistry",
    masonry: "Between a Rock and a Hard Place",
    pottery: "Ghosted by the Wheel",
    regeneration: "Wolverine's Understudy",
    autism: "The Tism Is Strong",
    science: "It's Alive!",
    traveling: "These Boots Were Made for Walking",
    dreammastery: "Inception Is My Side Hustle",
    survival: "Garbage In, Gourmet Out",
    ropemaking: "Knot Today, Satan",
    tailoring: "Sew It Begins",
    fishing: "Gone Fishin' (Still No Fish)",
    carpentry: "Wood You Look at That",
    architecture: "House of Cards, but Stone",
    gardening: "Talk to the Plants",
    farming: "Crop Circles Enthusiast",
    social: "Extroverted for 5 Minutes",
    jewerly: "Shiny Rock Collector",
    digging: "Hole Lot of Effort",
    lumberjack: "I'm a Lumberjack and I'm OK",
    mining: "Mine, Mine, Mine",
    smithing: "Forged in Mild Confusion",
    clockworks: "It's About Time",
    cooking: "Kitchen Nightmare Survivor",
    milling: "Flour Power",
    tactics: "4D Chess in a 2D World",
    anatomy: "Know Your Enemy's Kidney",
    dodging: "Matrix Mode: Enabled",
    bullseye: "Right in the Kisser",
    axechopping: "Axe Me No Questions",
    swordsswingin: "Sword of a Thousand Cuts",
    knifesstabbing: "Stabbed in the Back (Ally)",
    spearsspooning: "Spear-tan of the Opera",
    brawlbaps: "Talk to the Fist",
    hammerscrushworks: "Stop! Hammer Time",
    dodgedancing: "Dodge, Duck, Dip, Dive, Dodge",
    critomancy: "Critical Thinker",
    spiritspeak: "Ghostwriter",
    callofnature: "Nature Called Collect",
    digestomancy: "Belly Whisperer",
    manaspanking: "Manasochist",
    hacking: "Hack to the Future",
});

// Every non-production action in ACTIONS gets an entry. The builder below
// also generates a fallback name for future actions that are not listed.
const ACHIEVEMENT_ACTION_NAMES = Object.freeze({
    focus: "Attention Span: Goldfish",
    timeshift: "Back to the Focus",
    spiritspeak: "Dial-a-Ghost",
    forcesleep: "Sleep Mode: Aggressive",
    caloriesbooster: "Calorie Counter's Nightmare",
    vitaminsrush: "Vitamin B-ing Me",
    manadigestion: "Mana-pesto",
    entercombat: "Picking Fights 101",
    trainwithdummy: "Dummy Whisperer",
    talktonpc: "Small Talk, Big Stakes",
    gift: "It's the Thought That Counts",
    explore: "Dora the Explorer",
    search: "Searching, Not Finding",
    forage: "Garbage Goblin",
    fish: "Phishing for Compliments",
    treesharvest: "Shake It Off",
    harvestcrops: "Reap What You Sow",
    improvecrops: "Crop Top Model",
    improvetrees: "Tree-mendous Effort",
    cuttree: "Timber!",
    treebender: "The Last Treebender",
    dig: "Digging to China",
    mining: "Rock Bottom",
    research: "Peer-Reviewed Procrastination",
    rest: "Horizontal Hero",
    sleep: "Counting Sheep Champion",
    daydream: "Head in the Clouds",
    communewithnature: "Talk Dirty to a Tree",
    north: "North by Northwest",
    south: "South Park Fan",
    east: "East of Eden",
    west: "Go West, Young Man",
});

const ACHIEVEMENT_TECH_NAMES = Object.freeze({
    "Lazy basics": "Lazy 101",
    "Cozy science": "Science, but Make It Cozy",
    DietBasics: "Dietary Conspiracy",
    "Fauna bully": "Bully for You",
    "Harvest the yummies": "Yummy Mummy",
    "Scientific plans": "Plan B(rains)",
    "Bulky Science": "Big Brain Energy",
    "My skills needs potental": "Potential Unleashed (Typo Included)",
    NotSoWorthless: "Actually Worth Something",
    "Survival 101": "Survive This, Pal",
    Buildings: "Build Back Better",
    Quartermister: "Quartermaster General",
    MultiTileMacro: "Macro? I Hardly Know Her",
    "Rob Robin": "Robbin' Hood",
    SalemChizo: "Salem's Lot (of Automation)",
});

const ACHIEVEMENT_BUILDING_IDS = Object.freeze([
    "campfire",
    "tent",
    "leaf-bedroll",
    "well",
    "workbench",
    "stone-road",
    "mine-entrance",
    "stone-shed",
    "log-cabin",
    "a-tree-house",
    "target-dummy",
    "bookcase",
]);

const ACHIEVEMENT_BUILDING_NAMES = Object.freeze({
    campfire: "Light My Fire",
    tent: "Intense Camping",
    "leaf-bedroll": "Bed, Bath & Beyond Leaves",
    well: "Well, Well, Well",
    workbench: "Work It, Bench",
    "stone-road": "Road to Nowhere (Paved)",
    "mine-entrance": "Mine Your Own Business",
    "stone-shed": "Shedding Expectations",
    "log-cabin": "Cabin Fever Dreams",
    "a-tree-house": "Tree-Hugger's Penthouse",
    "target-dummy": "Punching Bag Diplomacy",
    bookcase: "Shelf-Indulgent",
});

// --- shared helpers -------------------------------------------------------

function escapeAchievementText(value) {
    return String(value == null ? "" : value).replace(/[&<>"]/g, function (character) {
        switch (character) {
            case "&": return "&amp;";
            case "<": return "&lt;";
            case ">": return "&gt;";
            case "\"": return "&quot;";
            default: return character;
        }
    });
}

function getAchievementIconPath(id) {
    const slug = String(id)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
    return "images/achievements/" + slug + ".png";
}

function getAchievementResourceAmount(resourceId) {
    if (typeof resources === "undefined" || !resources) return 0;
    const stack = resources[resourceId];
    return stack ? Math.max(0, Number(stack.amount) || 0) : 0;
}

function getAchievementResourceKnown(resourceId) {
    return achievementState.events.resourceIds[String(resourceId)] === true
        || getAchievementResourceAmount(resourceId) > 0;
}

function getAchievementItemList() {
    const items = [];
    if (typeof player === "undefined" || !player) return items;

    if (player.equipment && typeof player.equipment === "object") {
        Object.keys(player.equipment).forEach(function (slotId) {
            if (player.equipment[slotId]) items.push(player.equipment[slotId]);
        });
    }
    if (Array.isArray(player.equipinventory)) {
        player.equipinventory.forEach(function (item) {
            if (item) items.push(item);
        });
    }
    return items;
}

function hasAchievementItem(itemId, rarityId) {
    return getAchievementItemList().some(function (item) {
        if (!item || Number(item.itemId) !== Number(itemId)) return false;
        if (!rarityId) return true;
        return (item.rarityId || item.rarity) === rarityId;
    });
}

function hasAchievementGalaxicLeaf() {
    return achievementState.events.galaxicLeafSeen === true
        || hasAchievementItem(
            typeof ITEM_IDS !== "undefined" ? ITEM_IDS.LEAF_OF_NATURE : -1,
            typeof ITEM_RARITIES !== "undefined" ? ITEM_RARITIES.Galaxic : "galaxic"
        );
}

// Crafted-set milestones use the crafted-item event log rather than the live
// inventory. A fresh character already wears a starting Leaf of Nature, and
// that freebie must not count as a crafted Leaf set piece. The event log also
// survives eating or scrapping the crafted item.
function hasAchievementCraftedSet(matchesDefinition) {
    if (typeof matchesDefinition !== "function"
        || typeof getItemDefinition !== "function") {
        return false;
    }
    return Object.keys(achievementState.events.craftedItemIds).some(function (itemId) {
        const definition = getItemDefinition(Number(itemId));
        return !!definition && matchesDefinition(definition) === true;
    });
}

const achievementBuildingCountCache = {
    at: 0,
    byDefId: Object.create(null),
    houses: 0,
};

// One pass over the building list per evaluation window serves every building
// achievement. Without this, fourteen separate filters would rescan the whole
// map every half second on large saves.
function getAchievementCompletedBuildingCounts() {
    const now = Date.now();
    if (now - achievementBuildingCountCache.at < 500) {
        return achievementBuildingCountCache;
    }
    const byDefId = Object.create(null);
    let houses = 0;
    const housesCategoryId = typeof HOUSES_CATEGORY !== "undefined"
        ? HOUSES_CATEGORY.id
        : "houses";
    const list = typeof buildings !== "undefined" && Array.isArray(buildings)
        ? buildings
        : [];
    list.forEach(function (building) {
        if (!building || building.completed !== true || !building.defId) return;
        byDefId[building.defId] = (byDefId[building.defId] || 0) + 1;
        const definition = typeof getBuildingDefinition === "function"
            ? getBuildingDefinition(building.defId)
            : null;
        if (definition && definition.category === housesCategoryId) houses += 1;
    });
    achievementBuildingCountCache.at = now;
    achievementBuildingCountCache.byDefId = byDefId;
    achievementBuildingCountCache.houses = houses;
    return achievementBuildingCountCache;
}

function getAchievementCompletedBuildings(defId, categoryId) {
    const counts = getAchievementCompletedBuildingCounts();
    if (defId) return counts.byDefId[defId] || 0;
    const housesCategoryId = typeof HOUSES_CATEGORY !== "undefined"
        ? HOUSES_CATEGORY.id
        : "houses";
    if (categoryId === housesCategoryId) return counts.houses;
    return 0;
}

function getAchievementCompletedHouseCount() {
    return getAchievementCompletedBuildings(
        null,
        typeof HOUSES_CATEGORY !== "undefined" ? HOUSES_CATEGORY.id : "houses"
    );
}

function getAchievementTechnologyByName(name) {
    if (typeof TECHNOLOGIES === "undefined") return null;
    return TECHNOLOGIES.find(function (technology) {
        return technology && technology.name === name;
    }) || null;
}

function isAchievementSkillUnlocked(skillKey) {
    if (achievementState.events.skillKeys[skillKey] === true) return true;
    if (typeof player === "undefined" || !player) return false;
    const skill = player[skillKey];
    if (!skill) return false;
    if (skillKey === "callofnature" && player.callOfNatureUnlocked === true) {
        return true;
    }
    return Number(skill.lvl) > 1 || Number(skill.exp) !== Number(BASE_EXP);
}

function isAchievementActionKnown(actionId) {
    if (achievementState.events.actionIds[actionId] === true) return true;
    if (typeof actionVisibility !== "undefined" && actionVisibility) {
        return actionVisibility[actionId] === true;
    }
    return false;
}

function isAchievementTechnologyKnown(name) {
    if (achievementState.events.technologyNames[name] === true) return true;
    const technology = getAchievementTechnologyByName(name);
    return !!technology && Number(technology.level) > 0;
}

function isAchievementComplete(id) {
    return achievementState.completed[id] === true;
}

function formatAchievementProgress(current, target) {
    const safeTarget = Math.max(1, Number(target) || 1);
    const safeCurrent = Math.max(0, Number(current) || 0);
    const rounded = Number.isInteger(safeCurrent)
        ? safeCurrent
        : Math.round(safeCurrent * 100) / 100;
    return Math.min(rounded, safeTarget) + "/" + safeTarget;
}

function getAchievementSkillDisplayName(skillKey) {
    if (typeof player !== "undefined" && player && player[skillKey]
        && player[skillKey].name) {
        return player[skillKey].name;
    }
    return skillKey;
}

// --- event hooks ----------------------------------------------------------
// These are called from the existing gameplay paths. They only record cheap
// booleans/counters; the heavy condition checks stay in the throttled
// evaluation pass.

function noteAchievementEvent(type, data) {
    if (!type) return;
    const events = achievementState.events;
    const payload = data && typeof data === "object" ? data : {};

    switch (type) {
        case "leafOfNatureRefreshed":
            events.leafRefreshes += 1;
            if (payload.rarityId === "galaxic") {
                events.galaxicLeafSeen = true;
            }
            break;
        case "resourceGained":
            if (payload.resourceId != null) {
                events.resourceIds[String(payload.resourceId)] = true;
            }
            break;
        case "skillUnlocked":
            if (payload.skillKey) {
                events.skillKeys[String(payload.skillKey)] = true;
            }
            break;
        case "actionUnlocked":
            if (payload.actionId) {
                events.actionIds[String(payload.actionId)] = true;
            }
            break;
        case "technologyResearched":
            if (payload.technologyName) {
                events.technologyNames[String(payload.technologyName)] = true;
            }
            break;
        case "buildingCompleted":
            achievementBuildingCountCache.at = 0;
            if (payload.buildingId) {
                events.buildingIds[String(payload.buildingId)] = true;
            }
            break;
        case "craftedItem":
            if (payload.itemId != null) {
                events.craftedItemIds[String(payload.itemId)] = true;
                if (payload.itemId === ITEM_IDS.LEAF_OF_NATURE
                    && payload.rarityId === ITEM_RARITIES.Galaxic) {
                    events.galaxicLeafSeen = true;
                }
            }
            break;
        default:
            break;
    }
}

function noteAchievementActivity(actionId) {
    achievementState.idleSeconds = 0;
    if (actionId) {
        // A performed action is also proof that its button was unlocked.
        // refreshActionButtons normally records this, but instant actions can
        // fire between renders.
        achievementState.events.actionIds[String(actionId)] = true;
    }
}

// --- definitions ----------------------------------------------------------

function buildAchievementDefinitions() {
    const definitions = [];

    function add(definition) {
        definition.icon = getAchievementIconPath(definition.id);
        definitions.push(definition);
    }

    function progressForSkill(skillKey) {
        return function () {
            return isAchievementSkillUnlocked(skillKey) ? "Unlocked" : "Locked";
        };
    }

    function progressForAction(actionId) {
        return function () {
            return isAchievementActionKnown(actionId) ? "Unlocked" : "Locked";
        };
    }

    // Origins chain: clay -> sand -> mortar -> house -> forge.
    add({
        id: "origin-clay",
        category: "origins",
        name: "Clay Aiken Fan",
        conditionText: "Gain Clay for the first time (dig it from a Clay tile).",
        flavor: "The singer is Clay Aiken. The material is clay. That is the whole joke.",
        condition: function () {
            return getAchievementResourceKnown(RESOURCE_IDS.CLAY);
        },
        progress: function () {
            return formatAchievementProgress(
                getAchievementResourceAmount(RESOURCE_IDS.CLAY), 1
            );
        },
    });

    add({
        id: "origin-sand",
        category: "origins",
        name: "Sandlot Superstar",
        conditionText: "Gain Sand after earning the Clay achievement.",
        flavor: "It is coarse and rough and it gets everywhere. Now it is yours.",
        condition: function () {
            return isAchievementComplete("origin-clay")
                && getAchievementResourceKnown(RESOURCE_IDS.SAND);
        },
        progress: function () {
            return formatAchievementProgress(
                getAchievementResourceAmount(RESOURCE_IDS.SAND), 1
            );
        },
    });

    add({
        id: "origin-mortar",
        category: "origins",
        name: "Mortar Kombat",
        conditionText: "Make Mortar after earning the Sand achievement.",
        flavor: "Finish him? No, first mix 20 sand, 20 clay and some water.",
        condition: function () {
            return isAchievementComplete("origin-sand")
                && getAchievementResourceKnown(RESOURCE_IDS.MORTAR);
        },
        progress: function () {
            return formatAchievementProgress(
                getAchievementResourceAmount(RESOURCE_IDS.MORTAR), 1
            );
        },
    });

    add({
        id: "origin-house",
        category: "origins",
        name: "Home Is Where the Forge Is",
        conditionText: "Complete any House building after earning the Mortar achievement.",
        flavor: "A house is just a very ambitious pile of mortar with a roof.",
        condition: function () {
            return isAchievementComplete("origin-mortar")
                && getAchievementCompletedHouseCount() > 0;
        },
        progress: function () {
            return formatAchievementProgress(
                getAchievementCompletedHouseCount(), 1
            );
        },
    });

    add({
        id: "origin-forge",
        category: "origins",
        name: "Forge Ahead",
        conditionText: "Complete a Smelter after earning the House achievement. The game has no building called Forge, so the Smelter is used as its closest equivalent.",
        flavor: "It is a stone furnace. It is hot. It makes metal. Close enough to a forge.",
        condition: function () {
            return isAchievementComplete("origin-house")
                && getAchievementCompletedBuildings("smelter") > 0;
        },
        progress: function () {
            return formatAchievementProgress(
                getAchievementCompletedBuildings("smelter"), 1
            );
        },
    });

    // Leaf chain.
    add({
        id: "leaf-unequip",
        category: "leaf",
        name: "Leaf It to Me",
        conditionText: "Remove your pants equipment. The empty pants slot immediately receives a fresh Leaf of Nature, which is what this achievement tracks.",
        flavor: "The pants slot never stays empty. Now neither does your trophy shelf.",
        condition: function () {
            return achievementState.events.leafRefreshes > 0;
        },
        progress: function () {
            return formatAchievementProgress(
                achievementState.events.leafRefreshes, 1
            );
        },
    });

    add({
        id: "leaf-galaxic",
        category: "leaf",
        name: "Galaxic? More Like Galax-Yes",
        conditionText: "Own a Leaf of Nature of Galaxic rarity. It can come from removing equipment or from crafting.",
        flavor: "The rarity is spelled Galaxic in the item data. The pun is spelled Galactic in our hearts.",
        condition: hasAchievementGalaxicLeaf,
        progress: function () {
            return hasAchievementGalaxicLeaf() ? "1/1" : "0/1";
        },
    });

    add({
        id: "idle-30s",
        category: "idle",
        name: "Touch Grass (Eventually)",
        conditionText: "Do not perform any action for 30 real seconds. Menu browsing is fine; active actions, travel, combat and conversations reset the timer.",
        flavor: "Finally, an achievement for the way you actually play.",
        condition: function () {
            return achievementState.idleSeconds >= ACHIEVEMENT_IDLE_SECONDS;
        },
        progress: function () {
            return Math.min(
                ACHIEVEMENT_IDLE_SECONDS,
                Math.floor(achievementState.idleSeconds)
            ) + "/" + ACHIEVEMENT_IDLE_SECONDS + "s";
        },
    });

    // Clothing materials: the primary resource of each set.
    add({
        id: "material-leaves",
        category: "clothing",
        name: "Leaf Me Alone",
        conditionText: "Gain Leaves, the main material of the Leaf clothing set.",
        flavor: "The Leaf set is mostly leaves. Who would have guessed?",
        condition: function () {
            return getAchievementResourceKnown(RESOURCE_IDS.LEAVES);
        },
        progress: function () {
            return formatAchievementProgress(
                getAchievementResourceAmount(RESOURCE_IDS.LEAVES), 1
            );
        },
    });

    add({
        id: "material-linen",
        category: "clothing",
        name: "Linen Between the Lines",
        conditionText: "Gain Linen Cloth, the main material of the Linen clothing set.",
        flavor: "Read the fine print: it is still just plant fibers with ambitions.",
        condition: function () {
            return getAchievementResourceKnown(RESOURCE_IDS.LINEN_CLOTH);
        },
        progress: function () {
            return formatAchievementProgress(
                getAchievementResourceAmount(RESOURCE_IDS.LINEN_CLOTH), 1
            );
        },
    });

    add({
        id: "material-gilded",
        category: "clothing",
        name: "All That Glitters Is Cloth",
        conditionText: "Gain Gilded Cloth, the main material of the Gilded clothing set.",
        flavor: "Not all that glitters is gold. Sometimes it is linen with a superiority complex.",
        condition: function () {
            return getAchievementResourceKnown(RESOURCE_IDS.GILDED_CLOTH);
        },
        progress: function () {
            return formatAchievementProgress(
                getAchievementResourceAmount(RESOURCE_IDS.GILDED_CLOTH), 1
            );
        },
    });

    add({
        id: "material-leather",
        category: "clothing",
        name: "Hide and Seek",
        conditionText: "Gain Leather, the main material of the AssLeather clothing set.",
        flavor: "The set is called AssLeather. The material is plain Leather. We kept the joke in the name.",
        condition: function () {
            return getAchievementResourceKnown(RESOURCE_IDS.LEATHER);
        },
        progress: function () {
            return formatAchievementProgress(
                getAchievementResourceAmount(RESOURCE_IDS.LEATHER), 1
            );
        },
    });

    // Crafted clothing sets. These are recipe/content milestones, distinct
    // from the raw materials above.
    add({
        id: "craft-leaf-set",
        category: "clothing",
        name: "A Leaf on the Wind",
        conditionText: "Craft any piece of the Leaf clothing set.",
        flavor: "Watch how it soars. Then wear it, because the pants slot insists.",
        condition: function () {
            const leafId = typeof ITEM_IDS !== "undefined"
                ? ITEM_IDS.LEAF_OF_NATURE
                : -1;
            return hasAchievementCraftedSet(function (definition) {
                return definition.id === leafId
                    || (Array.isArray(definition.tags)
                        && definition.tags.indexOf("leaf set") !== -1);
            });
        },
        progress: function () {
            return "1 crafted set";
        },
    });

    add({
        id: "craft-linen-set",
        category: "clothing",
        name: "When Linen Met Sally",
        conditionText: "Craft any piece of the Linen clothing set.",
        flavor: "You will know it is linen because the tooltip says so.",
        condition: function () {
            return hasAchievementCraftedSet(function (definition) {
                return String(definition.name || "").indexOf("Linen ") === 0;
            });
        },
        progress: function () {
            return "1 crafted set";
        },
    });

    add({
        id: "craft-gilded-set",
        category: "clothing",
        name: "Gild Me Maybe",
        conditionText: "Craft any piece of the Gilded clothing set.",
        flavor: "Hey, I just met you, and this is crazy, but here is my gold thread.",
        condition: function () {
            return hasAchievementCraftedSet(function (definition) {
                return String(definition.name || "").indexOf("Gilded ") === 0;
            });
        },
        progress: function () {
            return "1 crafted set";
        },
    });

    add({
        id: "craft-assleather-set",
        category: "clothing",
        name: "Ass Leather, Ass Problems",
        conditionText: "Craft any piece of the AssLeather clothing set.",
        flavor: "More leather, more problems. At least the seams are strong.",
        condition: function () {
            return hasAchievementCraftedSet(function (definition) {
                return String(definition.name || "").indexOf("Ass Leather ") === 0;
            });
        },
        progress: function () {
            return "1 crafted set";
        },
    });

    // Cooking.
    add({
        id: "food-shawerma",
        category: "food",
        name: "Shawarma Sutra",
        conditionText: "Cook a Shawerma.",
        flavor: "A sacred text about wrapping meat. Somebody had to say it.",
        condition: function () {
            const itemId = typeof ITEM_IDS !== "undefined" ? ITEM_IDS.SHAWERMA : -1;
            return achievementState.events.craftedItemIds[String(itemId)] === true
                || hasAchievementItem(itemId);
        },
        progress: function () {
            const itemId = typeof ITEM_IDS !== "undefined" ? ITEM_IDS.SHAWERMA : -1;
            return achievementState.events.craftedItemIds[String(itemId)] === true
                || hasAchievementItem(itemId) ? "1/1" : "0/1";
        },
    });

    // Skills: every learnable skill (the list is the same one the save system
    // and skill bar system use). Autism gets its own named achievement here.
    if (typeof LEARNABLE_SKILL_KEYS !== "undefined") {
        LEARNABLE_SKILL_KEYS.forEach(function (skillKey) {
            const displayName = getAchievementSkillDisplayName(skillKey);
            add({
                id: "skill-" + skillKey,
                category: "skills",
                name: ACHIEVEMENT_SKILL_NAMES[skillKey]
                    || ("Skillful: " + displayName),
                conditionText: "Unlock the " + displayName
                    + " skill by gaining its first experience point.",
                flavor: skillKey === "autism"
                    ? "Hyperfocus has entered the chat. The Autism skill bar exists now."
                    : "",
                condition: function () {
                    return isAchievementSkillUnlocked(skillKey);
                },
                progress: progressForSkill(skillKey),
            });
        });
    }

    // Non-production actions. Production-tagged actions are intentionally
    // excluded, matching the request. Movement buttons are included because
    // they are regular actions too.
    if (typeof ACTIONS !== "undefined" && Array.isArray(ACTIONS)) {
        ACTIONS.forEach(function (action) {
            if (!action || action.hasButton === false) return;
            if (action.id === "movetoxy") return;
            const tags = Array.isArray(action.tags) ? action.tags : [];
            if (tags.indexOf("Production") !== -1) return;

            const actionId = action.id;
            const label = typeof getActionLabel === "function"
                ? getActionLabel(action)
                : actionId;
            add({
                id: "action-" + actionId,
                category: "actions",
                name: ACHIEVEMENT_ACTION_NAMES[actionId]
                    || ("Budget Hero: " + label),
                conditionText: "Unlock the \"" + label
                    + "\" action by meeting its visibility requirement.",
                condition: function () {
                    return isAchievementActionKnown(actionId);
                },
                progress: progressForAction(actionId),
            });
        });
    }

    // Technologies: mirror the research tree milestones without research
    // points. The first level is enough; infinite technologies still complete
    // once.
    if (typeof TECHNOLOGIES !== "undefined" && Array.isArray(TECHNOLOGIES)) {
        TECHNOLOGIES.forEach(function (technology) {
            if (!technology || !technology.name) return;
            const technologyName = technology.name;
            add({
                id: "tech-" + technologyName,
                category: "technologies",
                name: ACHIEVEMENT_TECH_NAMES[technologyName]
                    || ("Research Enjoyer: " + technologyName),
                conditionText: "Research " + technologyName
                    + " to at least level 1.",
                condition: function () {
                    return isAchievementTechnologyKnown(technologyName);
                },
                progress: function () {
                    if (isAchievementTechnologyKnown(technologyName)) {
                        return "Unlocked";
                    }
                    const current = getAchievementTechnologyByName(technologyName);
                    return current ? "Lv " + current.level : "Lv 0";
                },
            });
        });
    }

    // Selected building milestones.
    ACHIEVEMENT_BUILDING_IDS.forEach(function (buildingId) {
        const definition = typeof getBuildingDefinition === "function"
            ? getBuildingDefinition(buildingId)
            : null;
        if (!definition) return;
        add({
            id: "building-" + buildingId,
            category: "buildings",
            name: ACHIEVEMENT_BUILDING_NAMES[buildingId]
                || ("Hammer Time: " + definition.name),
            conditionText: "Complete a " + definition.name + ".",
            condition: function () {
                return achievementState.events.buildingIds[buildingId] === true
                    || getAchievementCompletedBuildings(buildingId) > 0;
            },
            progress: function () {
                return formatAchievementProgress(
                    getAchievementCompletedBuildings(buildingId), 1
                );
            },
        });
    });

    achievementState.definitions = definitions;
    achievementState.categories = ACHIEVEMENT_CATEGORY_DEFS.map(function (category) {
        return {
            id: category.id,
            name: category.name,
            iconClass: category.iconClass,
            description: category.description,
            achievements: definitions.filter(function (definition) {
                return definition.category === category.id;
            }),
        };
    });
    achievementState.definitionsById = Object.create(null);
    definitions.forEach(function (definition) {
        achievementState.definitionsById[definition.id] = definition;
    });
    return definitions;
}

function getAchievementDefinitions() {
    if (!achievementState.definitions) buildAchievementDefinitions();
    return achievementState.definitions;
}

// --- evaluation -----------------------------------------------------------

function isAchievementIdleNow() {
    if (typeof player === "undefined" || !player) return false;
    if (Number(player.hp) <= 0) return false;
    if (typeof isTraveling === "function" && isTraveling()) return false;
    if (typeof isCombatActive === "function" && isCombatActive()) return false;
    if (typeof isNpcDialogueActive === "function" && isNpcDialogueActive()) {
        return false;
    }
    if (typeof ACTIONS === "undefined" || typeof actionStates === "undefined"
        || typeof Activity === "undefined") {
        return true;
    }
    return !ACTIONS.some(function (action) {
        return actionStates[action.id] === Activity.Active;
    });
}

function evaluateAchievements(options) {
    const silent = !!(options && options.silent);
    const definitions = getAchievementDefinitions();
    const unlocked = [];

    definitions.forEach(function (definition) {
        if (isAchievementComplete(definition.id)) return;
        let met = false;
        try {
            met = typeof definition.condition === "function"
                && definition.condition() === true;
        } catch (error) {
            // A broken condition must never break the main loop.
            met = false;
        }
        if (!met) return;

        achievementState.completed[definition.id] = true;
        unlocked.push(definition.name);
    });

    if (unlocked.length && !silent) {
        const label = unlocked.length === 1
            ? "Achievement unlocked: "
            : "Achievements unlocked: ";
        if (typeof logMessage === "function") {
            logMessage(label + unlocked.join(", "));
        }
    }
    return unlocked;
}

function getAchievementProgressText(definition) {
    try {
        const value = typeof definition.progress === "function"
            ? definition.progress()
            : "";
        return value == null ? "" : String(value);
    } catch (error) {
        return "";
    }
}

// --- interface ------------------------------------------------------------

function createAchievementCategoryNode(category) {
    const node = document.createElement("li");
    node.className = "habit-node open";
    node.dataset.achievementCategory = category.id;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "habit-skill achievement-category";
    button.dataset.achievementCategory = category.id;
    button.dataset.progress = "0/" + category.achievements.length;
    button.setAttribute("aria-expanded", "true");

    const icon = document.createElement("span");
    icon.className = "research-node-icon";
    const glyph = document.createElement("i");
    glyph.className = "fa " + (category.iconClass || "fa-trophy");
    icon.appendChild(glyph);

    const label = document.createElement("span");
    label.className = "research-node-label";
    label.textContent = category.name;

    button.appendChild(icon);
    button.appendChild(label);

    button.addEventListener("click", function (event) {
        event.preventDefault();
        const open = !node.classList.contains("open");
        node.classList.toggle("open", open);
        button.setAttribute("aria-expanded", open ? "true" : "false");
    });

    node.appendChild(button);
    category.element = button;

    const children = document.createElement("ul");
    children.className = "habit-children";
    node.appendChild(children);
    return { node: node, children: children };
}

function createAchievementNode(definition) {
    const node = document.createElement("li");
    node.className = "habit-node open";
    node.dataset.achievementId = definition.id;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "habit-skill achievement-node achievement-undiscovered";
    button.dataset.achievementId = definition.id;
    button.dataset.progress = "0/1";

    const icon = document.createElement("span");
    icon.className = "research-node-icon";
    const image = document.createElement("img");
    image.className = "research-node-image";
    image.src = definition.icon;
    image.alt = "";
    image.width = 32;
    image.height = 32;
    image.addEventListener("error", function () {
        if (icon.querySelector("i")) return;
        image.remove();
        const glyph = document.createElement("i");
        glyph.className = "fa fa-trophy";
        icon.appendChild(glyph);
    });
    icon.appendChild(image);

    const label = document.createElement("span");
    label.className = "research-node-label";
    label.textContent = definition.name;

    button.appendChild(icon);
    button.appendChild(label);
    node.appendChild(button);
    definition.element = button;

    const children = document.createElement("ul");
    children.className = "habit-children";
    node.appendChild(children);
    return { node: node, children: children };
}

function createAchievementRootNode() {
    const node = document.createElement("li");
    node.className = "habit-node open";
    node.id = "achievementrootnode";

    const button = document.createElement("button");
    button.type = "button";
    button.className = "habit-skill achievement-category achievement-root";
    button.dataset.progress = "0/0";
    button.setAttribute("aria-expanded", "true");

    const icon = document.createElement("span");
    icon.className = "research-node-icon";
    icon.innerHTML = '<i class="fa fa-trophy"></i>';

    const label = document.createElement("span");
    label.className = "research-node-label";
    label.textContent = "Trophy Cabinet";

    button.appendChild(icon);
    button.appendChild(label);
    button.addEventListener("click", function (event) {
        event.preventDefault();
        const open = !node.classList.contains("open");
        node.classList.toggle("open", open);
        button.setAttribute("aria-expanded", open ? "true" : "false");
    });

    node.appendChild(button);

    const children = document.createElement("ul");
    children.className = "habit-children";
    node.appendChild(children);
    return { node: node, button: button, children: children };
}

function ensureAchievementsUI() {
    if (achievementState.uiBuilt) return;
    const researchPlace = document.getElementById("researchplace");
    if (!researchPlace) return;

    const tab = document.createElement("button");
    tab.type = "button";
    tab.className = "researchsub";
    tab.id = "researchachievements";
    tab.innerHTML = '<i class="fa fa-trophy"></i> Achievements';
    tab.setAttribute("data-tooltip",
        "Automatic milestones that complete themselves when their conditions are met.");
    tab.addEventListener("click", function (event) {
        if (typeof researchSubTab === "function") {
            researchSubTab(event, "achievementplace");
        }
        refreshAchievementsUI();
        if (typeof scheduleTabScrollRefresh === "function") {
            scheduleTabScrollRefresh();
        }
    });

    const panel = document.createElement("div");
    panel.className = "researchsubplace";
    panel.id = "achievementplace";

    const tree = document.createElement("ul");
    tree.className = "tree habit-tree achievement-tree";
    tree.id = "achievementtree";
    panel.appendChild(tree);

    researchPlace.appendChild(tab);
    researchPlace.appendChild(panel);

    getAchievementDefinitions();
    const root = createAchievementRootNode();
    tree.appendChild(root.node);
    achievementState.categories.forEach(function (category) {
        const categoryNode = createAchievementCategoryNode(category);
        root.children.appendChild(categoryNode.node);

        let parentList = categoryNode.children;
        category.achievements.forEach(function (definition) {
            const achievementNode = createAchievementNode(definition);
            parentList.appendChild(achievementNode.node);
            parentList = achievementNode.children;
        });
    });

    if (typeof setupResearchPanning === "function") {
        setupResearchPanning(tree);
    }
    achievementState.uiBuilt = true;
    refreshAchievementsUI();
    if (typeof scheduleTabScrollRefresh === "function") {
        scheduleTabScrollRefresh();
    }
}

function getAchievementTooltipHtml(definition) {
    const done = isAchievementComplete(definition.id);
    const progress = getAchievementProgressText(definition);
    return "<b>" + escapeAchievementText(definition.name) + "</b>"
        + (definition.flavor
            ? "<br><i>" + escapeAchievementText(definition.flavor) + "</i>"
            : "")
        + "<br><b>Condition:</b> " + escapeAchievementText(definition.conditionText)
        + "<br><b>Status:</b> "
        + (done ? "Completed." : "In progress (" + escapeAchievementText(progress) + ").");
}

// Shared by the Stats & Skills rows and the action buttons below: both append
// exactly one line naming the matching achievement and repeating its own
// condition text, so the two tooltips can never drift apart. Core stats,
// production actions and runtime-generated actions have no node, so the
// lookup simply returns an empty string for them.
function getAchievementTooltipHintHtml(kind, key) {
    if (!kind || key === undefined || key === null || key === "") return "";
    getAchievementDefinitions();
    const byId = achievementState.definitionsById;
    const definition = byId ? byId[kind + "-" + String(key)] : null;
    if (!definition) return "";
    return '<br><span class="achievement-tooltip-hint">Achievement: <b>'
        + escapeAchievementText(definition.name) + "</b> - "
        + escapeAchievementText(definition.conditionText) + "</span>";
}

function getAchievementCategoryTooltipHtml(category, completedCount) {
    return "<b>" + escapeAchievementText(category.name) + "</b>"
        + "<br>" + escapeAchievementText(category.description)
        + "<br><b>Progress:</b> " + completedCount + "/"
        + category.achievements.length;
}

function refreshAchievementsUI() {
    ensureAchievementsUI();
    if (!achievementState.uiBuilt) return;

    const categories = achievementState.categories || [];
    const definitions = achievementState.definitions || [];
    let totalCompleted = 0;

    definitions.forEach(function (definition) {
        const button = definition.element;
        if (!button) return;
        const done = isAchievementComplete(definition.id);
        if (done) totalCompleted += 1;
        button.classList.toggle("achievement-completed", done);
        button.classList.toggle("achievement-undiscovered", !done);
        button.dataset.progress = done
            ? "DONE"
            : getAchievementProgressText(definition);
        button.setAttribute("data-tooltip", getAchievementTooltipHtml(definition));
    });

    categories.forEach(function (category) {
        let completed = 0;
        category.achievements.forEach(function (definition) {
            if (isAchievementComplete(definition.id)) completed += 1;
        });
        if (category.element) {
            category.element.dataset.progress = completed + "/"
                + category.achievements.length;
            category.element.setAttribute(
                "data-tooltip",
                getAchievementCategoryTooltipHtml(category, completed)
            );
        }
    });

    const rootButton = document.querySelector(
        "#achievementrootnode > .achievement-root"
    );
    if (rootButton) {
        rootButton.dataset.progress = totalCompleted + "/" + definitions.length;
        rootButton.setAttribute(
            "data-tooltip",
            "<b>Trophy Cabinet</b><br>Automatic achievements. "
                + totalCompleted + "/" + definitions.length + " completed."
        );
    }
}

// Called from mainLoop with the elapsed real milliseconds. The idle timer is
// updated every call; the full condition sweep is throttled.
function updateAchievements(elapsedMilliseconds) {
    const elapsed = Math.max(0, Number(elapsedMilliseconds) || 0);
    if (isAchievementIdleNow()) {
        achievementState.idleSeconds += elapsed / 1000;
    } else {
        achievementState.idleSeconds = 0;
    }

    const now = Date.now();
    if (now - achievementState.lastEvaluationMs
        < ACHIEVEMENT_EVALUATION_INTERVAL_MS) {
        return;
    }
    achievementState.lastEvaluationMs = now;

    const silent = achievementState.firstEvaluationDone !== true;
    const unlocked = evaluateAchievements({ silent: silent });
    achievementState.firstEvaluationDone = true;

    const tab = document.getElementById("achievementplace");
    const tabActive = !!tab && tab.style.display !== "none";
    if (unlocked.length || tabActive) {
        refreshAchievementsUI();
    }
}

// --- save integration -----------------------------------------------------

function collectAchievementSaveData() {
    const events = achievementState.events;
    return {
        version: ACHIEVEMENT_STORAGE_VERSION,
        completed: Object.keys(achievementState.completed).filter(function (id) {
            return achievementState.completed[id] === true;
        }),
        events: {
            leafRefreshes: Math.max(0, Math.floor(events.leafRefreshes) || 0),
            galaxicLeafSeen: events.galaxicLeafSeen === true,
            craftedItemIds: Object.keys(events.craftedItemIds),
            resourceIds: Object.keys(events.resourceIds),
            actionIds: Object.keys(events.actionIds),
            skillKeys: Object.keys(events.skillKeys),
            buildingIds: Object.keys(events.buildingIds),
            technologyNames: Object.keys(events.technologyNames),
        },
    };
}

function restoreAchievementSaveData(saved) {
    achievementState.completed = Object.create(null);
    achievementState.events = {
        leafRefreshes: 0,
        galaxicLeafSeen: false,
        craftedItemIds: Object.create(null),
        resourceIds: Object.create(null),
        actionIds: Object.create(null),
        skillKeys: Object.create(null),
        buildingIds: Object.create(null),
        technologyNames: Object.create(null),
    };
    achievementState.idleSeconds = 0;

    if (!saved || typeof saved !== "object") return;

    (Array.isArray(saved.completed) ? saved.completed : []).forEach(function (id) {
        if (typeof id === "string" && id) {
            achievementState.completed[id] = true;
        }
    });

    const events = saved.events && typeof saved.events === "object"
        ? saved.events
        : {};

    function restoreIdList(source, target) {
        (Array.isArray(source) ? source : []).forEach(function (id) {
            if (id != null && id !== "") target[String(id)] = true;
        });
    }

    achievementState.events.leafRefreshes = Math.max(
        0,
        Math.floor(Number(events.leafRefreshes) || 0)
    );
    achievementState.events.galaxicLeafSeen = events.galaxicLeafSeen === true;
    restoreIdList(events.craftedItemIds, achievementState.events.craftedItemIds);
    restoreIdList(events.resourceIds, achievementState.events.resourceIds);
    restoreIdList(events.actionIds, achievementState.events.actionIds);
    restoreIdList(events.skillKeys, achievementState.events.skillKeys);
    restoreIdList(events.buildingIds, achievementState.events.buildingIds);
    restoreIdList(events.technologyNames, achievementState.events.technologyNames);
}

function syncAchievementsAfterLoad() {
    ensureAchievementsUI();
    achievementState.idleSeconds = 0;
    evaluateAchievements({ silent: true });
    achievementState.firstEvaluationDone = true;
    refreshAchievementsUI();
}

// Build the tab, panel and tree as soon as this script is parsed. All data
// sources it needs are loaded earlier in index.html.
ensureAchievementsUI();
