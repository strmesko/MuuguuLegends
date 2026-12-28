// Building system: data, tile-bound building instances, build UI and the
// construction action that finishes an unfinished building.
//
// Buildings are created at the current tile. Their effects only apply once the
// building is completed, so every instance carries a `completed` flag.

const BUILDING_IDS = Object.freeze({
    CAMPFIRE: "campfire",
    TENT: "tent",
    LEAF_BEDROLL: "leaf-bedroll",
    WELL: "well",
    MINE_ENTRANCE: "mine-entrance",
    STONE_ROAD: "stone-road",
    PREPARE_FOUNDATIONS: "prepare-foundations",
    DUGOUT_HOUSE: "dugout-house",
    LOG_CABIN: "log-cabin",
    STONE_SHED: "stone-shed",
    CLAY_HOUSE: "clay-house",
    STONE_HOUSE: "stone-house",
    FARM_CROP: "farm-crop",
    WORKBENCH: "workbench",
    STRAY_BED: "stray-bed",
    HAMMOCK: "hammock",
    STUMP_CHAIR: "stump-chair",
    SMELTER: "smelter",
    STONE_KILN: "stone-kiln",
    BIG_GRINDING_STONE: "big-grinding-stone",
    AUTO_MILLSTONE: "auto-millstone",
    OIL_PRESS: "oil-press",
    AUTO_OIL_PRESS: "auto-oil-press",
    LOOM: "loom",
    AUTO_LOOM: "auto-loom",
    AUTO_SPINDLE: "auto-spindle",
    LINEN_BED: "linen-bed",
    BOOKCASE: "bookcase",
    CLOCK: "clock",
    DREAM_CATCHER: "dream-catcher",
    MAPLE_EXTRACTOR: "maple-extractor",
    TARGET_DUMMY: "target-dummy",
    DRYING_RACK: "drying-rack",
    TANNING_TUB: "tanning-tub",
    WATER_WHEEL: "water-wheel",
    WIND_WHEEL: "wind-wheel",
    A_TREE_HOUSE: "a-tree-house",
});

const BUILDING_CATEGORY = Object.freeze({
    id: "camping",
    name: "Camping",
    buttonId: "buildcamping",
    placeholderId: "campingplace",
});

const BUILDINGS_CATEGORY = Object.freeze({
    id: "buildings",
    name: "Buildings",
    buttonId: "buildbuildings",
    placeholderId: "buildingsplace",
});

const HOUSES_CATEGORY = Object.freeze({
    id: "houses",
    name: "Houses",
    buttonId: "buildhouses",
    placeholderId: "housesplace",
});

const FURNITURE_CATEGORY = Object.freeze({
    id: "furniture",
    name: "Furniture",
    buttonId: "buildfurniture",
    placeholderId: "furnitureplace",
});

const BUILDING_IMPROVE_CATEGORY = Object.freeze({
    id: "improve",
    name: "Improve",
    buttonId: "buildimprove",
    placeholderId: "improveplace",
});

const BUILDING_CATEGORIES = Object.freeze([
    BUILDING_CATEGORY,
    BUILDINGS_CATEGORY,
    HOUSES_CATEGORY,
    FURNITURE_CATEGORY,
    BUILDING_IMPROVE_CATEGORY,
]);
let activeBuildCategoryId = BUILDING_CATEGORY.id;

// Buildings ask the shared technology unlock table. A building without an
// entry is always available.
function isBuildingUnlocked(def) {
    if (!def) return false;
    if (typeof isContentUnlocked !== "function") return true;
    return isContentUnlocked("building", def.id);
}

const MAPLE_METAL_SHEET_CHOICES = Object.freeze([
    RESOURCE_IDS.IRON_SHEET_PLATES,
    RESOURCE_IDS.COPPER_SHEET_PLATES,
    RESOURCE_IDS.TIN_SHEET_PLATES,
    RESOURCE_IDS.BRONZE_SHEET_PLATES,
    RESOURCE_IDS.STEEL_SHEET_PLATES,
    RESOURCE_IDS.GOLD_SHEET_PLATES,
]);

let selectedMapleMetalSheetId = MAPLE_METAL_SHEET_CHOICES[0];

function getSelectedMapleMetalSheetId() {
    if (MAPLE_METAL_SHEET_CHOICES.indexOf(selectedMapleMetalSheetId) === -1) {
        selectedMapleMetalSheetId = MAPLE_METAL_SHEET_CHOICES[0];
    }
    return selectedMapleMetalSheetId;
}

function setSelectedMapleMetalSheetId(resourceId) {
    const id = Number(resourceId);
    if (MAPLE_METAL_SHEET_CHOICES.indexOf(id) === -1) return false;

    selectedMapleMetalSheetId = id;
    if (typeof renderFurniturePanels === "function") {
        renderFurniturePanels();
    }
    return true;
}

const NAIL_CHOICES = Object.freeze([
    RESOURCE_IDS.IRON_NAILS,
    RESOURCE_IDS.COPPER_NAILS,
    RESOURCE_IDS.TIN_NAILS,
    RESOURCE_IDS.BRONZE_NAILS,
    RESOURCE_IDS.STEEL_NAILS,
    RESOURCE_IDS.GOLD_NAILS,
]);

const selectedNailIdByBuilding = Object.create(null);

const NAIL_REQUIREMENT_AMOUNTS = Object.freeze({
    [BUILDING_IDS.LOOM]: 50,
    [BUILDING_IDS.LINEN_BED]: 5,
    [BUILDING_IDS.BOOKCASE]: 6,
    [BUILDING_IDS.CLOCK]: 12,
});

function getSelectedNailId(buildingId) {
    const stored = selectedNailIdByBuilding[buildingId];
    if (NAIL_CHOICES.indexOf(stored) === -1) {
        selectedNailIdByBuilding[buildingId] = NAIL_CHOICES[0];
    }
    return selectedNailIdByBuilding[buildingId];
}

function setSelectedNailId(buildingId, resourceId) {
    const id = Number(resourceId);
    if (NAIL_CHOICES.indexOf(id) === -1) return false;

    selectedNailIdByBuilding[buildingId] = id;
    if (typeof renderFurniturePanels === "function") {
        renderFurniturePanels();
    }
    return true;
}

const DREAM_CATCHER_HERB_CHOICES = Object.freeze(
    (typeof HERB_ALCHEMY_RESOURCE_IDS !== "undefined"
        ? HERB_ALCHEMY_RESOURCE_IDS
        : []).slice()
);
let selectedDreamCatcherHerbId = DREAM_CATCHER_HERB_CHOICES[0] ?? null;

function getSelectedDreamCatcherHerbId() {
    if (DREAM_CATCHER_HERB_CHOICES.indexOf(selectedDreamCatcherHerbId) === -1) {
        selectedDreamCatcherHerbId = DREAM_CATCHER_HERB_CHOICES[0] ?? null;
    }
    return selectedDreamCatcherHerbId;
}

function setSelectedDreamCatcherHerbId(resourceId) {
    const id = Number(resourceId);
    if (DREAM_CATCHER_HERB_CHOICES.indexOf(id) === -1) return false;

    selectedDreamCatcherHerbId = id;
    if (typeof renderFurniturePanels === "function") {
        renderFurniturePanels();
    }
    return true;
}

const FARM_CROP_CHOICES = Object.freeze(
    typeof CROP_RESOURCE_IDS !== "undefined" ? CROP_RESOURCE_IDS.slice() : []
);
let selectedFarmCropId = FARM_CROP_CHOICES[0] ?? null;

function getSelectedFarmCropId() {
    if (FARM_CROP_CHOICES.indexOf(selectedFarmCropId) === -1) {
        selectedFarmCropId = FARM_CROP_CHOICES[0] ?? null;
    }
    return selectedFarmCropId;
}

function setSelectedFarmCropId(resourceId) {
    const id = Number(resourceId);
    if (FARM_CROP_CHOICES.indexOf(id) === -1) return false;

    selectedFarmCropId = id;
    if (typeof renderBuildingsPanels === "function") {
        renderBuildingsPanels();
    }
    return true;
}

function getBuildingBuildRequirements(def) {
    if (!def) return [];

    const requirements = (Array.isArray(def.resources) ? def.resources : [])
        .map(function (requirement) {
            return {
                resourceId: requirement.resourceId,
                amount: requirement.amount,
            };
        });

    if (def.id === BUILDING_IDS.MAPLE_EXTRACTOR) {
        requirements.push({
            resourceId: getSelectedMapleMetalSheetId(),
            amount: 1,
        });
    }

    const nailAmount = NAIL_REQUIREMENT_AMOUNTS[def.id];
    if (nailAmount != null) {
        requirements.push({
            resourceId: getSelectedNailId(def.id),
            amount: nailAmount,
        });
    }

    if (def.id === BUILDING_IDS.DREAM_CATCHER) {
        requirements.push({
            resourceId: getSelectedDreamCatcherHerbId(),
            amount: 1,
        });
    }

    if (def.id === BUILDING_IDS.FARM_CROP) {
        requirements.push({
            resourceId: getSelectedFarmCropId(),
            amount: 100,
        });
    }

    return requirements;
}

// Resource a finished harvest building yields. Farm crop stores the chosen
// crop on the instance; planted trees always yield their species' harvest.
function getBuildingBuildCropResourceId(def) {
    if (!def) return null;
    if (def.id === BUILDING_IDS.FARM_CROP) return getSelectedFarmCropId();
    if (def.harvestResourceId != null) return def.harvestResourceId;
    return null;
}

function isHarvestBuilding(building) {
    if (!building) return false;
    if (building.defId === BUILDING_IDS.FARM_CROP) return true;
    const def = getBuildingDefinition(building.defId);
    return !!(def && def.plantedTree);
}

function getBuildingHarvestResourceId(building) {
    if (!building) return null;
    if (building.cropResourceId != null) return building.cropResourceId;
    const def = getBuildingDefinition(building.defId);
    return def && def.harvestResourceId != null ? def.harvestResourceId : null;
}

function createMapleMetalChoiceBox() {    const box = document.createElement("div");
    box.className = "craftchoice";

    const label = document.createElement("label");
    label.className = "craftchoice-label";
    label.innerText = "Choose metal sheet:";
    label.htmlFor = "maple-metal-choice";
    box.appendChild(label);

    if (typeof createCraftIngredientSelect === "function") {
        box.appendChild(createCraftIngredientSelect({
            id: "maple-metal-choice",
            resourceIds: MAPLE_METAL_SHEET_CHOICES,
            selectedResourceId: getSelectedMapleMetalSheetId(),
            includeNone: false,
            onSelect: function (resourceId) {
                setSelectedMapleMetalSheetId(resourceId);
            },
        }));
        return box;
    }

    const select = document.createElement("select");
    select.id = "maple-metal-choice";
    select.className = "maple-metal-select";
    MAPLE_METAL_SHEET_CHOICES.forEach(function (resourceId) {
        const option = document.createElement("option");
        option.value = String(resourceId);
        option.innerText = RESOURCE_DEFS[resourceId]
            ? RESOURCE_DEFS[resourceId].name
            : String(resourceId);
        select.appendChild(option);
    });
    select.value = String(getSelectedMapleMetalSheetId());
    select.addEventListener("change", function () {
        setSelectedMapleMetalSheetId(Number(select.value));
    });
    box.appendChild(select);
    return box;
}

function createNailChoiceBox(buildingId) {
    const box = document.createElement("div");
    box.className = "craftchoice";

    const label = document.createElement("label");
    label.className = "craftchoice-label";
    label.innerText = "Choose nails:";
    label.htmlFor = "nail-choice-" + buildingId;
    box.appendChild(label);

    if (typeof createCraftIngredientSelect === "function") {
        box.appendChild(createCraftIngredientSelect({
            id: label.htmlFor,
            resourceIds: NAIL_CHOICES,
            selectedResourceId: getSelectedNailId(buildingId),
            includeNone: false,
            onSelect: function (resourceId) {
                setSelectedNailId(buildingId, resourceId);
            },
        }));
        return box;
    }

    const select = document.createElement("select");
    select.id = label.htmlFor;
    NAIL_CHOICES.forEach(function (resourceId) {
        const option = document.createElement("option");
        option.value = String(resourceId);
        option.innerText = RESOURCE_DEFS[resourceId]
            ? RESOURCE_DEFS[resourceId].name
            : String(resourceId);
        select.appendChild(option);
    });
    select.value = String(getSelectedNailId(buildingId));
    select.addEventListener("change", function () {
        setSelectedNailId(buildingId, Number(select.value));
    });
    box.appendChild(select);
    return box;
}

function createDreamCatcherHerbChoiceBox() {
    const box = document.createElement("div");
    box.className = "craftchoice";

    const label = document.createElement("label");
    label.className = "craftchoice-label";
    label.innerText = "Choose alchemy herb:";
    label.htmlFor = "dreamcatcher-herb-choice";
    box.appendChild(label);

    if (typeof createCraftIngredientSelect === "function") {
        box.appendChild(createCraftIngredientSelect({
            id: "dreamcatcher-herb-choice",
            resourceIds: DREAM_CATCHER_HERB_CHOICES,
            selectedResourceId: getSelectedDreamCatcherHerbId(),
            includeNone: false,
            onSelect: function (resourceId) {
                setSelectedDreamCatcherHerbId(resourceId);
            },
        }));
        return box;
    }

    const select = document.createElement("select");
    select.id = "dreamcatcher-herb-choice";
    DREAM_CATCHER_HERB_CHOICES.forEach(function (resourceId) {
        const option = document.createElement("option");
        option.value = String(resourceId);
        option.innerText = RESOURCE_DEFS[resourceId]
            ? RESOURCE_DEFS[resourceId].name
            : String(resourceId);
        select.appendChild(option);
    });
    select.value = String(getSelectedDreamCatcherHerbId());
    select.addEventListener("change", function () {
        setSelectedDreamCatcherHerbId(Number(select.value));
    });
    box.appendChild(select);
    return box;
}

function createFarmCropChoiceBox() {
    const box = document.createElement("div");
    box.className = "craftchoice";

    const label = document.createElement("label");
    label.className = "craftchoice-label";
    label.innerText = "Choose crop:";
    label.htmlFor = "farm-crop-choice";
    box.appendChild(label);

    if (typeof createCraftIngredientSelect === "function") {
        box.appendChild(createCraftIngredientSelect({
            id: "farm-crop-choice",
            resourceIds: FARM_CROP_CHOICES,
            selectedResourceId: getSelectedFarmCropId(),
            includeNone: false,
            onSelect: function (resourceId) {
                setSelectedFarmCropId(resourceId);
            },
        }));
        return box;
    }

    const select = document.createElement("select");
    select.id = "farm-crop-choice";
    FARM_CROP_CHOICES.forEach(function (resourceId) {
        const option = document.createElement("option");
        option.value = String(resourceId);
        option.innerText = RESOURCE_DEFS[resourceId]
            ? RESOURCE_DEFS[resourceId].name
            : String(resourceId);
        select.appendChild(option);
    });
    select.value = String(getSelectedFarmCropId());
    select.addEventListener("change", function () {
        setSelectedFarmCropId(Number(select.value));
    });
    box.appendChild(select);
    return box;
}

// Planted trees reuse the harvest building flow of Farm crop. Their
// definitions are generated from the world's harvestable tree species so a new
// species automatically becomes buildable.
const TREE_BUILDING_ID_PREFIX = "tree-";

function getTreeBuildingId(speciesName) {
    return TREE_BUILDING_ID_PREFIX + String(speciesName)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
}

function createTreeBuildingDefinitions() {
    const defs = {};

    if (typeof TREE_SPECIES === "undefined"
        || typeof TREE_HARVEST_RESOURCES === "undefined") {
        return defs;
    }

    TREE_SPECIES.forEach(function (species) {
        const harvestResourceId = TREE_HARVEST_RESOURCES[species.name];
        if (!species || !species.name || harvestResourceId == null) return;

        const id = getTreeBuildingId(species.name);
        defs[id] = Object.freeze({
            id: id,
            name: species.name,
            category: BUILDINGS_CATEGORY.id,
            description: "A planted " + species.name.toLowerCase()
                + " tended on fertile land. It bears fruit with the turning of the in-game month.",
            resources: Object.freeze([
                Object.freeze({ resourceId: harvestResourceId, amount: 100 }),
                Object.freeze({ resourceId: RESOURCE_IDS.FERTILE_SOIL, amount: 100 }),
                Object.freeze({ resourceId: RESOURCE_IDS.WOODEN_PLANK, amount: 4 }),
            ]),
            workPoints: 4000,
            spaceElementRequirements: Object.freeze([
                Object.freeze({ element: "FertileLand", amount: 1 }),
            ]),
            consumeSpaceElements: true,
            skill: "gardening",
            plantedTree: true,
            harvestResourceId: harvestResourceId,
            effects: Object.freeze([]),
            iconClass: "fa-tree",
            effectText: "Grows " + species.name + ". After one in-game month it becomes ripe and can be harvested with Harvest crops.",
        });
    });

    return defs;
}

const HOUSE_POWER_TYPES = Object.freeze({
    smelt: Object.freeze({ id: "smelt", label: "Smelt power" }),
    cooking: Object.freeze({ id: "cooking", label: "Cooking power" }),
});

const BUILDING_DEFS = Object.freeze({
    [BUILDING_IDS.CAMPFIRE]: Object.freeze({
        id: BUILDING_IDS.CAMPFIRE,
        name: "Campfire",
        category: BUILDING_CATEGORY.id,
        description: "A warm campfire for the camp. Finish the construction to make its effect available.",
        resources: Object.freeze([
            Object.freeze({ resourceId: RESOURCE_IDS.ROCKS, amount: 30 }),
            Object.freeze({ resourceId: RESOURCE_IDS.FLINT, amount: 10 }),
            Object.freeze({ resourceId: RESOURCE_IDS.BRANCHES, amount: 50 }),
            Object.freeze({ resourceId: RESOURCE_IDS.LEAVES, amount: 10 }),
        ]),
        workPoints: 200,
        improveCost: Object.freeze({
            workPoints: 20,
            resources: Object.freeze([
                Object.freeze({ resourceId: RESOURCE_IDS.ROCKS, amount: 1 }),
                Object.freeze({ resourceId: RESOURCE_IDS.FLINT, amount: 1 }),
                Object.freeze({ resourceId: RESOURCE_IDS.BRANCHES, amount: 1 }),
                Object.freeze({ resourceId: RESOURCE_IDS.LEAVES, amount: 1 }),
            ]),
        }),
        emptySpace: 1,
        skill: "survival",
        housePowers: Object.freeze([
            Object.freeze({ type: "cooking", base: 1, perQuality: 0.01 }),
        ]),
        effects: Object.freeze([]),
        iconClass: "fa-fire",
        effectText: "Hearthfire: Quality * Rarity stacks while standing on this tile. Burns 1 Stick + 1 Leaf every 50 seconds and slowly produces Ash. CookingPower: 1 + 0.01 * BuildingQuality.",
    }),
    [BUILDING_IDS.TENT]: Object.freeze({
        id: BUILDING_IDS.TENT,
        name: "Tent",
        category: BUILDING_CATEGORY.id,
        description: "A sturdy tent for a proper camp. Completing it adds 3 RoomSpace to this tile.",
        resources: Object.freeze([
            Object.freeze({ resourceId: RESOURCE_IDS.STICKS, amount: 20 }),
            Object.freeze({ resourceId: RESOURCE_IDS.BRANCHES, amount: 60 }),
            Object.freeze({ resourceId: RESOURCE_IDS.FIBERS, amount: 10 }),
            Object.freeze({ resourceId: RESOURCE_IDS.LEAVES, amount: 100 }),
        ]),
        workPoints: 2000,
        improveCost: Object.freeze({
            workPoints: 200,
            resources: Object.freeze([
                Object.freeze({ resourceId: RESOURCE_IDS.STICKS, amount: 1 }),
                Object.freeze({ resourceId: RESOURCE_IDS.BRANCHES, amount: 1 }),
                Object.freeze({ resourceId: RESOURCE_IDS.FIBERS, amount: 1 }),
                Object.freeze({ resourceId: RESOURCE_IDS.LEAVES, amount: 1 }),
            ]),
        }),
        emptySpace: 1,
        roomSpace: 0,
        roomSpaceReward: 3,
        skill: "survival",
        effects: Object.freeze([]),
        iconClass: "fa-home",
        effectText: "+3 RoomSpace on completion.",
    }),
    [BUILDING_IDS.LEAF_BEDROLL]: Object.freeze({
        id: BUILDING_IDS.LEAF_BEDROLL,
        name: "Leaf Bedroll",
        category: BUILDING_CATEGORY.id,
        description: "A soft bedroll made of leaves and fibers. Only one bedroll effect works per tile.",
        resources: Object.freeze([
            Object.freeze({ resourceId: RESOURCE_IDS.FIBERS, amount: 25 }),
            Object.freeze({ resourceId: RESOURCE_IDS.LEAVES, amount: 50 }),
        ]),
        workPoints: 1000,
        improveCost: Object.freeze({
            workPoints: 100,
            resources: Object.freeze([
                Object.freeze({ resourceId: RESOURCE_IDS.FIBERS, amount: 1 }),
                Object.freeze({ resourceId: RESOURCE_IDS.LEAVES, amount: 1 }),
            ]),
        }),
        emptySpace: 0,
        roomSpace: 1,
        roomSpaceReward: 0,
        skill: "survival",
        tags: Object.freeze(["SleepingPlace"]),
        sleepQualityDivisor: 100,
        effects: Object.freeze([]),
        iconClass: "fa-bed",
        effectText: "Sleep quality +1 + (BuildingQuality / 100). Only the best SleepingPlace bonus on a tile applies.",
    }),
    [BUILDING_IDS.WELL]: Object.freeze({
        id: BUILDING_IDS.WELL,
        name: "Well",
        category: BUILDINGS_CATEGORY.id,
        description: "A deep stone well. Once completed, it supplies water on this tile for Mortar and future water-based recipes.",
        resources: Object.freeze([
            Object.freeze({ resourceId: RESOURCE_IDS.ROCKS, amount: 500 }),
            Object.freeze({ resourceId: RESOURCE_IDS.FLINT, amount: 250 }),
            Object.freeze({ resourceId: RESOURCE_IDS.MORTAR, amount: 100 }),
            Object.freeze({ resourceId: RESOURCE_IDS.WOODEN_BEAMS, amount: 2 }),
            Object.freeze({ resourceId: RESOURCE_IDS.FIBERS, amount: 50 }),
            Object.freeze({ resourceId: RESOURCE_IDS.WOODEN_PLANK, amount: 50 }),
        ]),
        workPoints: 4000,
        emptySpace: 1,
        requiredDiggingPower: 20,
        skill: "digging",
        effects: Object.freeze([]),
        iconClass: "fa-tint",
        effectText: "Acts as a water source for Mortar and future water-based recipes.",
    }),
    [BUILDING_IDS.WATER_WHEEL]: Object.freeze({
        id: BUILDING_IDS.WATER_WHEEL,
        name: "Water Wheel",
        category: BUILDINGS_CATEGORY.id,
        description: "A great timber wheel set into a river current. It turns flowing water into steady mechanical power.",
        resources: Object.freeze([
            Object.freeze({ resourceId: RESOURCE_IDS.WOODEN_PLANK, amount: 100 }),
            Object.freeze({ resourceId: RESOURCE_IDS.WOODEN_BEAMS, amount: 100 }),
            Object.freeze({ resourceId: RESOURCE_IDS.WOODEN_GEARS, amount: 50 }),
            Object.freeze({ resourceId: RESOURCE_IDS.MORTAR, amount: 20 }),
            Object.freeze({ resourceId: RESOURCE_IDS.DIRT, amount: 100 }),
            Object.freeze({ resourceId: RESOURCE_IDS.ROCKS, amount: 500 }),
            // Tar seals the wooden axle housing against the river current.
            Object.freeze({ resourceId: RESOURCE_IDS.TAR, amount: 50 }),
        ]),
        workPoints: 250000,
        spaceElementRequirements: Object.freeze([
            Object.freeze({ element: "Water", amount: 5 }),
            Object.freeze({ element: "River", amount: 1 }),
        ]),
        skill: "architecture",
        kineticPower: Object.freeze({ base: 10, perQuality: 1 }),
        effects: Object.freeze([]),
        iconClass: "fa-circle-o-notch",
        effectText: "Adds 10 + 1 * BuildingQuality KineticPower to this tile. Requires 5 Water and a River on the tile.",
    }),
    [BUILDING_IDS.WIND_WHEEL]: Object.freeze({
        id: BUILDING_IDS.WIND_WHEEL,
        name: "Wind Wheel",
        category: BUILDINGS_CATEGORY.id,
        description: "A tall timber windmill with broad cloth sails. It harvests the wind for mechanical power.",
        resources: Object.freeze([
            Object.freeze({ resourceId: RESOURCE_IDS.WOODEN_BEAMS, amount: 100 }),
            Object.freeze({ resourceId: RESOURCE_IDS.WOODEN_GEARS, amount: 50 }),
            Object.freeze({ resourceId: RESOURCE_IDS.LINEN_CLOTH, amount: 1000 }),
            // Tar weatherproofs the sail cloth and the timber hub.
            Object.freeze({ resourceId: RESOURCE_IDS.TAR, amount: 50 }),
        ]),
        workPoints: 250000,
        roomSpace: 5,
        skill: "architecture",
        kineticPower: Object.freeze({ base: 1, perQuality: 0.1 }),
        effects: Object.freeze([]),
        iconClass: "fa-refresh",
        effectText: "Adds 1 + 0.1 * BuildingQuality KineticPower to this tile.",
    }),
    [BUILDING_IDS.STONE_ROAD]: Object.freeze({
        id: BUILDING_IDS.STONE_ROAD,
        name: "Stone road",
        category: BUILDINGS_CATEGORY.id,
        description: "A paved road of stone, clay and packed dirt. A completed road makes crossing this tile much faster.",
        resources: Object.freeze([
            Object.freeze({ resourceId: RESOURCE_IDS.ROCKS, amount: 10000 }),
            Object.freeze({ resourceId: RESOURCE_IDS.CLAY, amount: 100 }),
            Object.freeze({ resourceId: RESOURCE_IDS.DIRT, amount: 500 }),
        ]),
        workPoints: 10000,
        emptySpace: 10,
        maxPerTile: 1,
        skill: "masonry",
        effects: Object.freeze([]),
        iconClass: "fa-road",
        effectText: "Travel time across this tile is multiplied by 1 / (3 + 0.1 * BuildingQuality).",
    }),
    [BUILDING_IDS.MINE_ENTRANCE]: Object.freeze({
        id: BUILDING_IDS.MINE_ENTRANCE,
        name: "Mine entrance",
        category: BUILDINGS_CATEGORY.id,
        description: "A reinforced entrance into the rock. Completed mine entrances boost Mining on this tile.",
        resources: Object.freeze([
            Object.freeze({ resourceId: RESOURCE_IDS.ROCKS, amount: 500 }),
            Object.freeze({ resourceId: RESOURCE_IDS.WOODEN_BEAMS, amount: 100 }),
            Object.freeze({ resourceId: RESOURCE_IDS.WOODEN_PLANK, amount: 50 }),
            Object.freeze({ resourceId: RESOURCE_IDS.LEAVES, amount: 50 }),
        ]),
        workPoints: 5000,
        spaceElementRequirements: Object.freeze([
            Object.freeze({ element: "Rock", amount: 1 }),
        ]),
        skill: "survival",
        effects: Object.freeze([]),
        iconClass: "fa-mountain",
        effectText: "Multiplies Mining efficiency by the average completed Mine entrance quality while on this tile. Each extra mine multiplies the result by 1.2.",
    }),
    [BUILDING_IDS.PREPARE_FOUNDATIONS]: Object.freeze({
        id: BUILDING_IDS.PREPARE_FOUNDATIONS,
        name: "Prepare foundations",
        category: BUILDINGS_CATEGORY.id,
        description: "Prepare a solid foundation on fertile land. Construction consumes 1 FertileLand; when the work is finished, this project is removed and leaves 1 EmptySpace behind. Unfortunately, there is no way to turn fertile soil back",
        resources: Object.freeze([
            Object.freeze({ resourceId: RESOURCE_IDS.DIRT, amount: 5000 }),
            Object.freeze({ resourceId: RESOURCE_IDS.ROCKS, amount: 500 }),
        ]),
        workPoints: 20000,
        spaceElementRequirements: Object.freeze([
            Object.freeze({ element: "FertileLand", amount: 1 }),
        ]),
        consumeSpaceElements: true,
        completionEmptySpace: 1,
        removeOnCompletion: true,
        skill: "digging",
        effects: Object.freeze([]),
        iconClass: "fa-th-large",
        effectText: "On completion, the project is removed and leaves 1 EmptySpace.",
    }),
    [BUILDING_IDS.DUGOUT_HOUSE]: Object.freeze({
        id: BUILDING_IDS.DUGOUT_HOUSE,
        name: "Dugout house",
        category: HOUSES_CATEGORY.id,
        description: "A sturdy house dug into the earth. Its quality depends on your Digging power and Strength.",
        resources: Object.freeze([]),
        workPoints: 40000,
        emptySpace: 3,
        roomSpaceReward: 8,
        roomSpaceBonusFromQuality: true,
        skill: "digging",
        requiredDiggingLevel: 5,
        effects: Object.freeze([]),
        iconClass: "fa-home",
        effectText: "Provides 8 RoomSpace plus a bonus equal to sqrt(BuildingQuality).",
    }),
    [BUILDING_IDS.LOG_CABIN]: Object.freeze({
        id: BUILDING_IDS.LOG_CABIN,
        name: "Log cabin",
        category: HOUSES_CATEGORY.id,
        description: "A spacious cabin built from logs, beams and planks. A proper carpentry project.",
        resources: Object.freeze([
            Object.freeze({ resourceId: RESOURCE_IDS.WOODEN_LOGS, amount: 300 }),
            Object.freeze({ resourceId: RESOURCE_IDS.WOODEN_BEAMS, amount: 20 }),
            Object.freeze({ resourceId: RESOURCE_IDS.LEAVES, amount: 500 }),
            Object.freeze({ resourceId: RESOURCE_IDS.WOODEN_PLANK, amount: 50 }),
            Object.freeze({ resourceId: RESOURCE_IDS.SHAFTS, amount: 100 }),
        ]),
        workPoints: 30000,
        emptySpace: 5,
        roomSpaceReward: 20,
        skill: "carpentry",
        effects: Object.freeze([]),
        iconClass: "fa-home",
        effectText: "Provides 20 RoomSpace.",
    }),
    [BUILDING_IDS.STONE_SHED]: Object.freeze({
        id: BUILDING_IDS.STONE_SHED,
        name: "Stone shed",
        category: HOUSES_CATEGORY.id,
        description: "A solid shed raised from stone, mortar and timber. Its masonry creates a large amount of usable EmptySpace.",
        resources: Object.freeze([
            Object.freeze({ resourceId: RESOURCE_IDS.ROCKS, amount: 2000 }),
            Object.freeze({ resourceId: RESOURCE_IDS.FLINT, amount: 500 }),
            Object.freeze({ resourceId: RESOURCE_IDS.MORTAR, amount: 500 }),
            Object.freeze({ resourceId: RESOURCE_IDS.WOODEN_BEAMS, amount: 10 }),
            Object.freeze({ resourceId: RESOURCE_IDS.FIBERS, amount: 50 }),
            Object.freeze({ resourceId: RESOURCE_IDS.WOODEN_PLANK, amount: 50 }),
        ]),
        workPoints: 50000,
        emptySpace: 2,
        completionEmptySpace: 20,
        skill: "masonry",
        effects: Object.freeze([]),
        iconClass: "fa-cubes",
        effectText: "Provides 20 EmptySpace on completion.",
    }),
    [BUILDING_IDS.CLAY_HOUSE]: Object.freeze({
        id: BUILDING_IDS.CLAY_HOUSE,
        name: "Clay House",
        category: HOUSES_CATEGORY.id,
        description: "A comfortable house shaped from clay and bound with fibers and timber. Its thick walls create plenty of room.",
        resources: Object.freeze([
            Object.freeze({ resourceId: RESOURCE_IDS.ROCKS, amount: 500 }),
            Object.freeze({ resourceId: RESOURCE_IDS.FLINT, amount: 100 }),
            Object.freeze({ resourceId: RESOURCE_IDS.CLAY, amount: 2500 }),
            Object.freeze({ resourceId: RESOURCE_IDS.FIBERS, amount: 30 }),
            Object.freeze({ resourceId: RESOURCE_IDS.WOODEN_LOGS, amount: 10 }),
        ]),
        workPoints: 50000,
        emptySpace: 2,
        roomSpaceReward: 25,
        skill: "pottery",
        effects: Object.freeze([]),
        iconClass: "fa-home",
        effectText: "Provides 25 RoomSpace.",
    }),
    [BUILDING_IDS.STONE_HOUSE]: Object.freeze({
        id: BUILDING_IDS.STONE_HOUSE,
        name: "Stone house",
        category: HOUSES_CATEGORY.id,
        description: "A sturdy house raised from stone and mortar. A proper home for someone tired of wandering.",
        resources: Object.freeze([
            Object.freeze({ resourceId: RESOURCE_IDS.ROCKS, amount: 800 }),
            Object.freeze({ resourceId: RESOURCE_IDS.MORTAR, amount: 150 }),
            Object.freeze({ resourceId: RESOURCE_IDS.WOODEN_BEAMS, amount: 10 }),
            Object.freeze({ resourceId: RESOURCE_IDS.WOODEN_PLANK, amount: 20 }),
        ]),
        workPoints: 30000,
        emptySpace: 3,
        roomSpaceReward: 15,
        skill: "masonry",
        effects: Object.freeze([]),
        iconClass: "fa-home",
        effectText: "Provides 15 RoomSpace.",
    }),
    // Tree house: an Elven Forest dwelling grown from the living trees.
    // "Call of Nature" is a skill, not an item, so its 80-point build
    // requirement is a skill-level requirement. It also drives construction
    // speed and experience, matching the nature-magic theme. 10000 mana is
    // charged once when construction starts. The house does not consume the
    // five trees and costs no construction EmptySpace, so completion is a
    // clean +10 EmptySpace as requested.
    [BUILDING_IDS.A_TREE_HOUSE]: Object.freeze({
        id: BUILDING_IDS.A_TREE_HOUSE,
        name: "A tree house",
        category: HOUSES_CATEGORY.id,
        description: "A living home coaxed out of the forest canopy. It needs five trees on the tile, rich soil and a great deal of mana. Completing it adds 10 EmptySpace to this tile.",
        resources: Object.freeze([
            Object.freeze({ resourceId: RESOURCE_IDS.FERTILE_SOIL, amount: 2000 }),
        ]),
        workPoints: 50000,
        manaCost: 10000,
        requiredCallOfNatureLevel: 80,
        // Counted with getTileTreeCount, so generic Tree and named fruit/nut
        // species both satisfy the requirement.
        requiredTreeCount: 5,
        completionEmptySpace: 10,
        skill: "callofnature",
        effects: Object.freeze([]),
        iconClass: "fa-tree",
        effectText: "Provides 10 EmptySpace on completion. Grow more rooms adds +5 EmptySpace per level.",
    }),
    [BUILDING_IDS.FARM_CROP]: Object.freeze({
        id: BUILDING_IDS.FARM_CROP,
        name: "Farm crop",
        category: BUILDINGS_CATEGORY.id,
        description: "A tilled field for growing a chosen crop. It ripens with the turning of the in-game month.",
        resources: Object.freeze([
            Object.freeze({ resourceId: RESOURCE_IDS.FERTILE_SOIL, amount: 1000 }),
        ]),
        workPoints: 10000,
        spaceElementRequirements: Object.freeze([
            Object.freeze({ element: "FertileLand", amount: 1 }),
        ]),
        consumeSpaceElements: true,
        skill: "digging",
        effects: Object.freeze([]),
        iconClass: "fa-pagelines",
        effectText: "Grows the selected crop. After one in-game month it becomes ripe and can be harvested with Harvest crops.",
    }),
    [BUILDING_IDS.WORKBENCH]: Object.freeze({
        id: BUILDING_IDS.WORKBENCH,
        name: "WorkBench",
        category: FURNITURE_CATEGORY.id,
        description: "A solid workbench for processing raw materials. Its quality determines how much faster Production actions become.",
        resources: Object.freeze([
            Object.freeze({ resourceId: RESOURCE_IDS.WOODEN_LOGS, amount: 4 }),
            Object.freeze({ resourceId: RESOURCE_IDS.WOODEN_BEAMS, amount: 4 }),
            Object.freeze({ resourceId: RESOURCE_IDS.WOODEN_PLANK, amount: 10 }),
        ]),
        workPoints: 4000,
        roomSpace: 1,
        skill: "carpentry",
        effects: Object.freeze([]),
        iconClass: "fa-wrench",
        effectText: "Production action efficiency x(1 + 0.2 * BuildingQuality). Only the best completed WorkBench on the tile applies.",
    }),
    [BUILDING_IDS.AUTO_SPINDLE]: Object.freeze({
        id: BUILDING_IDS.AUTO_SPINDLE,
        name: "Auto spindle",
        category: FURNITURE_CATEGORY.id,
        description: "A wheel-driven spindle frame that spins plant fibers without a hand at the wheel. It is automated, so it works every in-game hour and can be switched off in Build -> Improve.",
        resources: Object.freeze([
            Object.freeze({ resourceId: RESOURCE_IDS.WOODEN_BEAMS, amount: 2 }),
            Object.freeze({ resourceId: RESOURCE_IDS.WOODEN_PLANK, amount: 20 }),
            Object.freeze({ resourceId: RESOURCE_IDS.WOODEN_GEARS, amount: 20 }),
        ]),
        workPoints: 2000,
        roomSpace: 2,
        skill: "carpentry",
        automatic: true,
        // Hourly KineticPower draw for an automatic building. Unlike wheel
        // producers this is consumption, not production.
        kineticConsumption: Object.freeze({ base: 1, perQuality: 0.01 }),
        effects: Object.freeze([]),
        iconClass: "fa-recycle",
        effectText: "Each in-game hour produces 100 * BuildingQuality Fibers, limited by available plant fibers (10 Grass, 1 Hemp, 1 Cotton or 1 Flax per 0.1 Fibers) and the global KineticPower factor. Consumes 1 + 0.01 * BuildingQuality KineticPower.",
    }),
    [BUILDING_IDS.STRAY_BED]: Object.freeze({
        id: BUILDING_IDS.STRAY_BED,
        name: "Stray bed",
        category: FURNITURE_CATEGORY.id,
        description: "A simple bed stuffed with leaves and fibers on a wooden frame. A much better place to sleep than a bedroll.",
        resources: Object.freeze([
            Object.freeze({ resourceId: RESOURCE_IDS.FIBERS, amount: 10 }),
            Object.freeze({ resourceId: RESOURCE_IDS.LEAVES, amount: 100 }),
            Object.freeze({ resourceId: RESOURCE_IDS.WOODEN_BEAMS, amount: 4 }),
            Object.freeze({ resourceId: RESOURCE_IDS.WOODEN_PLANK, amount: 10 }),
        ]),
        workPoints: 4000,
        roomSpace: 1,
        skill: "carpentry",
        tags: Object.freeze(["SleepingPlace"]),
        sleepQualityDivisor: 20,
        effects: Object.freeze([]),
        iconClass: "fa-bed",
        effectText: "Sleep quality +1 + (BuildingQuality / 20). Only the best SleepingPlace bonus on a tile applies.",
    }),
    [BUILDING_IDS.HAMMOCK]: Object.freeze({
        id: BUILDING_IDS.HAMMOCK,
        name: "Hammock",
        category: FURNITURE_CATEGORY.id,
        description: "A light hammock woven from strong fibers and lined with leaves. Comfortable, portable and easy to hang.",
        resources: Object.freeze([
            Object.freeze({ resourceId: RESOURCE_IDS.FIBERS, amount: 100 }),
            Object.freeze({ resourceId: RESOURCE_IDS.LEAVES, amount: 50 }),
        ]),
        workPoints: 4000,
        skill: "tailoring",
        tags: Object.freeze(["SleepingPlace"]),
        sleepQualityDivisor: 70,
        effects: Object.freeze([]),
        iconClass: "fa-bed",
        effectText: "Sleep quality +1 + (BuildingQuality / 70). Only the best SleepingPlace bonus on a tile applies.",
    }),
    [BUILDING_IDS.STUMP_CHAIR]: Object.freeze({
        id: BUILDING_IDS.STUMP_CHAIR,
        name: "Stump chair",
        category: FURNITURE_CATEGORY.id,
        description: "A chair carved from a tree stump with an axe. A comfortable place to sit and enjoy a meal.",
        resources: Object.freeze([]),
        workPoints: 1000,
        requiredChoppingPower: 3,
        skill: "carpentry",
        tags: Object.freeze(["SittingPlace"]),
        effects: Object.freeze([]),
        iconClass: "fa-tree",
        effectText: "Stamina regeneration +BuildingQuality% and FeastModifier +BuildingQuality%. Only the best SittingPlace bonus on a tile applies.",
    }),
    [BUILDING_IDS.SMELTER]: Object.freeze({
        id: BUILDING_IDS.SMELTER,
        name: "Smelter",
        category: FURNITURE_CATEGORY.id,
        description: "A stone furnace for melting and cooking. While you stay on its tile, it provides house powers.",
        resources: Object.freeze([
            Object.freeze({ resourceId: RESOURCE_IDS.ROCKS, amount: 300 }),
            Object.freeze({ resourceId: RESOURCE_IDS.FLINT, amount: 100 }),
            Object.freeze({ resourceId: RESOURCE_IDS.MORTAR, amount: 200 }),
        ]),
        workPoints: 20000,
        roomSpace: 3,
        skill: "masonry",
        housePowers: Object.freeze([
            Object.freeze({ type: "smelt", base: 3, perQuality: 1 }),
            Object.freeze({ type: "cooking", base: 1, perQuality: 0.5 }),
        ]),
        effects: Object.freeze([]),
        iconClass: "fa-industry",
        effectText: "Provides 3 + 1 * BuildingQuality Smelt power and 1 + 0.5 * BuildingQuality Cooking power while you are on this tile.",
    }),
    // Stone kiln: a small stone-fired oven for cooking. It uses the shared
    // "Rocks" resource, which is the game's stone (Stone road and Stone house
    // are built from it too). WorkPoints sit between the Big Grinding stone
    // (5000) and the Smelter (20000); Masonry matches the other stone
    // furniture. Its Cooking power intentionally mirrors the Smelter's
    // Smelt power (3 + 1 * BuildingQuality) so at equal quality both buildings
    // grant exactly the same bonus value.
    [BUILDING_IDS.STONE_KILN]: Object.freeze({
        id: BUILDING_IDS.STONE_KILN,
        name: "Stone kiln",
        category: FURNITURE_CATEGORY.id,
        description: "A squat stone kiln for baking and roasting. While you stay on its tile, its heat provides Cooking power.",
        resources: Object.freeze([
            Object.freeze({ resourceId: RESOURCE_IDS.ROCKS, amount: 100 }),
            Object.freeze({ resourceId: RESOURCE_IDS.MORTAR, amount: 50 }),
        ]),
        workPoints: 8000,
        emptySpace: 2,
        skill: "masonry",
        housePowers: Object.freeze([
            Object.freeze({ type: "cooking", base: 3, perQuality: 1 }),
        ]),
        effects: Object.freeze([]),
        iconClass: "fa-fire",
        effectText: "Provides 3 + 1 * BuildingQuality Cooking power while you are on this tile.",
    }),
    [BUILDING_IDS.BIG_GRINDING_STONE]: Object.freeze({
        id: BUILDING_IDS.BIG_GRINDING_STONE,
        name: "Big Grinding stone",
        category: FURNITURE_CATEGORY.id,
        description: "A massive stone wheel for grinding grain into flour. Its steady rotation turns every seed into flour.",
        resources: Object.freeze([
            Object.freeze({ resourceId: RESOURCE_IDS.ROCKS, amount: 500 }),
            Object.freeze({ resourceId: RESOURCE_IDS.WOODEN_LOGS, amount: 2 }),
            Object.freeze({ resourceId: RESOURCE_IDS.FLINT, amount: 200 }),
        ]),
        workPoints: 5000,
        roomSpace: 2,
        skill: "masonry",
        effects: Object.freeze([]),
        iconClass: "fa-circle-o-notch",
        effectText: "Enables Grind Flour on this tile. Grinds every seed resource into flour while you stay here.",
    }),
    [BUILDING_IDS.AUTO_MILLSTONE]: Object.freeze({
        id: BUILDING_IDS.AUTO_MILLSTONE,
        name: "Auto millstone",
        category: FURNITURE_CATEGORY.id,
        description: "A geared millstone that turns by itself. Once completed it grinds grain every in-game hour, using the same recipe as Grind Flour, and can be switched off in Build -> Improve.",
        resources: Object.freeze([
            Object.freeze({ resourceId: RESOURCE_IDS.ROCKS, amount: 750 }),
            Object.freeze({ resourceId: RESOURCE_IDS.WOODEN_LOGS, amount: 3 }),
            Object.freeze({ resourceId: RESOURCE_IDS.FLINT, amount: 300 }),
            // Automatic variants cost 1.5x the manual building plus a drive
            // train: 5 wooden beams and 10 wooden gears.
            Object.freeze({ resourceId: RESOURCE_IDS.WOODEN_BEAMS, amount: 5 }),
            Object.freeze({ resourceId: RESOURCE_IDS.WOODEN_GEARS, amount: 10 }),
        ]),
        workPoints: 7500,
        roomSpace: 2,
        skill: "masonry",
        automatic: true,
        kineticConsumption: Object.freeze({ base: 10, perQuality: 0 }),
        effects: Object.freeze([]),
        iconClass: "fa-cog",
        effectText: "Each in-game hour grinds every available seed into flour at the manual Grind Flour rate (1 seed -> 1 flour per batch, 360 batches per hour). Consumes 10 KineticPower.",
    }),
    [BUILDING_IDS.OIL_PRESS]: Object.freeze({        id: BUILDING_IDS.OIL_PRESS,
        name: "Oil press",
        category: FURNITURE_CATEGORY.id,
        description: "A sturdy wooden press with a heavy stone weight. It squeezes oil out of oil-bearing seeds and olives.",
        resources: Object.freeze([
            Object.freeze({ resourceId: RESOURCE_IDS.ROCKS, amount: 400 }),
            Object.freeze({ resourceId: RESOURCE_IDS.WOODEN_LOGS, amount: 4 }),
            Object.freeze({ resourceId: RESOURCE_IDS.WOODEN_BEAMS, amount: 2 }),
        ]),
        workPoints: 6000,
        roomSpace: 2,
        skill: "carpentry",
        effects: Object.freeze([]),
        iconClass: "fa-tint",
        effectText: "Enables Press Oil on this tile. Presses oil-bearing seeds and olives into oil while you stay here.",
    }),
    [BUILDING_IDS.AUTO_OIL_PRESS]: Object.freeze({
        id: BUILDING_IDS.AUTO_OIL_PRESS,
        name: "Auto oil press",
        category: FURNITURE_CATEGORY.id,
        description: "A geared oil press that works on its own. Once completed it presses oil-bearing seeds and olives every in-game hour, using the same recipe as Press Oil, and can be switched off in Build -> Improve.",
        resources: Object.freeze([
            Object.freeze({ resourceId: RESOURCE_IDS.ROCKS, amount: 600 }),
            Object.freeze({ resourceId: RESOURCE_IDS.WOODEN_LOGS, amount: 6 }),
            // 1.5x manual cost (3 beams) plus the 5-beam automatic drive train.
            Object.freeze({ resourceId: RESOURCE_IDS.WOODEN_BEAMS, amount: 8 }),
            Object.freeze({ resourceId: RESOURCE_IDS.WOODEN_GEARS, amount: 5 }),
        ]),
        workPoints: 9000,
        roomSpace: 2,
        skill: "carpentry",
        automatic: true,
        kineticConsumption: Object.freeze({ base: 5, perQuality: 0 }),
        effects: Object.freeze([]),
        iconClass: "fa-cogs",
        effectText: "Each in-game hour presses every available oil source at the manual Press Oil rate (1 source -> 1 oil per batch, 360 batches per hour). Consumes 5 KineticPower.",
    }),
    [BUILDING_IDS.LOOM]: Object.freeze({
        id: BUILDING_IDS.LOOM,
        name: "Loom",
        category: FURNITURE_CATEGORY.id,
        description: "A sturdy wooden frame strung with strong cords. It turns plant fibers into proper linen cloth.",
        resources: Object.freeze([
            Object.freeze({ resourceId: RESOURCE_IDS.SHAFTS, amount: 250 }),
            Object.freeze({ resourceId: RESOURCE_IDS.WOODEN_PLANK, amount: 100 }),
        ]),
        workPoints: 15000,
        roomSpace: 4,
        maxPerTile: 1,
        skill: "carpentry",
        effects: Object.freeze([]),
        iconClass: "fa-th",
        effectText: "Enables Make linen cloth on this tile. Only one Loom can be built per tile. Loom quality increases both the amount of fibers processed and the quality of the cloth.",
    }),
    [BUILDING_IDS.AUTO_LOOM]: Object.freeze({
        id: BUILDING_IDS.AUTO_LOOM,
        name: "Auto loom",
        category: FURNITURE_CATEGORY.id,
        description: "A geared loom driven by a shaft instead of a weaver. Once completed it weaves linen cloth every in-game hour, using the same recipe as Make linen cloth, and can be switched off in Build -> Improve.",
        resources: Object.freeze([
            Object.freeze({ resourceId: RESOURCE_IDS.SHAFTS, amount: 375 }),
            Object.freeze({ resourceId: RESOURCE_IDS.WOODEN_PLANK, amount: 150 }),
            // 1.5x manual cost plus the automatic drive train.
            Object.freeze({ resourceId: RESOURCE_IDS.WOODEN_BEAMS, amount: 10 }),
            Object.freeze({ resourceId: RESOURCE_IDS.WOODEN_GEARS, amount: 10 }),
        ]),
        workPoints: 22500,
        roomSpace: 4,
        maxPerTile: 1,
        skill: "carpentry",
        automatic: true,
        kineticConsumption: Object.freeze({ base: 5, perQuality: 0 }),
        effects: Object.freeze([]),
        iconClass: "fa-th-large",
        effectText: "Each in-game hour weaves 360 batches of 10 Fibers into linen cloth, limited by stored Fibers. Consumes 5 KineticPower. Only one Auto loom can be built per tile.",
    }),
    [BUILDING_IDS.DREAM_CATCHER]: Object.freeze({
        id: BUILDING_IDS.DREAM_CATCHER,
        name: "Dream catcher",
        category: FURNITURE_CATEGORY.id,
        description: "A woven hoop hung with feathers and a single alchemical herb. It hums softly while you sleep.",
        resources: Object.freeze([
            Object.freeze({ resourceId: RESOURCE_IDS.FIBERS, amount: 50 }),
            Object.freeze({ resourceId: RESOURCE_IDS.SHAFTS, amount: 3 }),
        ]),
        workPoints: 4000,
        roomSpace: 1,
        maxPerTile: 1,
        skill: "tailoring",
        effects: Object.freeze([]),
        iconClass: "fa-moon-o",
        effectText: "Multiplies the chance of a dream event during sleep by 1 + BuildingQuality. Only one Dream catcher can be built per tile.",
    }),
    [BUILDING_IDS.LINEN_BED]: Object.freeze({
        id: BUILDING_IDS.LINEN_BED,
        name: "Linen bed",
        category: FURNITURE_CATEGORY.id,
        description: "An advanced bed that made with linen sheets that stuffed with leaves for excta comfort",
        resources: Object.freeze([
            Object.freeze({ resourceId: RESOURCE_IDS.FIBERS, amount: 5 }),
            Object.freeze({ resourceId: RESOURCE_IDS.WOODEN_BEAMS, amount: 4 }),
            Object.freeze({ resourceId: RESOURCE_IDS.WOODEN_PLANK, amount: 10 }),
            Object.freeze({ resourceId: RESOURCE_IDS.LINEN_CLOTH, amount: 20 }),
            Object.freeze({ resourceId: RESOURCE_IDS.LEAVES, amount: 150 }),
        ]),
        workPoints: 6000,
        roomSpace: 1,
        skill: "carpentry",
        requiredCarpentryLevel: 10,
        tags: Object.freeze(["SleepingPlace"]),
        sleepQualityDivisor: 20,
        sleepQualityMultiplier: 3,
        effects: Object.freeze([]),
        iconClass: "fa-bed",
        effectText: "Sleep quality is three times the Stray bed bonus: 3 × (1 + BuildingQuality / 20). Only the best SleepingPlace bonus on a tile applies.",
    }),
    [BUILDING_IDS.BOOKCASE]: Object.freeze({
        id: BUILDING_IDS.BOOKCASE,
        name: "BookCase",
        category: FURNITURE_CATEGORY.id,
        description: "Storage your knowledge and give better access to it.",
        resources: Object.freeze([
            Object.freeze({ resourceId: RESOURCE_IDS.WOODEN_BEAMS, amount: 6 }),
            Object.freeze({ resourceId: RESOURCE_IDS.WOODEN_PLANK, amount: 20 }),
            Object.freeze({ resourceId: RESOURCE_IDS.BOOK, amount: 100 }),
        ]),
        workPoints: 8000,
        roomSpace: 2,
        skill: "carpentry",
        requiredCarpentryLevel: 15,
        effects: Object.freeze([]),
        iconClass: "fa-book",
        effectText: "Each completed BookCase on the map increases Research effectiveness by 1.2 + 0.05 × BuildingQuality. All BookCases stack.",
    }),
    // Clock: fine clockwork furniture that distils skipped moments. It is an
    // automatic building, so it shares the global hourly tick and the common
    // KineticPower pool. The output deliberately uses three decimals: one hour
    // at quality 20 produces only 0.02 Tempus.
    [BUILDING_IDS.CLOCK]: Object.freeze({
        id: BUILDING_IDS.CLOCK,
        name: "Clock",
        category: FURNITURE_CATEGORY.id,
        description: "A precision clockwork mechanism that gathers the smallest leftover moments and condenses them into Tempus.",
        resources: Object.freeze([
            Object.freeze({ resourceId: RESOURCE_IDS.WOODEN_GEARS, amount: 200 }),
            Object.freeze({ resourceId: RESOURCE_IDS.WOODEN_BEAMS, amount: 4 }),
            Object.freeze({ resourceId: RESOURCE_IDS.WOODEN_PLANK, amount: 8 }),
        ]),
        workPoints: 20000,
        roomSpace: 1,
        skill: "clockworks",
        requiredClockworksLevel: 20,
        automatic: true,
        kineticConsumption: Object.freeze({ base: 1, perQuality: 0 }),
        effects: Object.freeze([]),
        iconClass: "fa-clock-o",
        effectText: "Each in-game hour produces 0.001 × BuildingQuality Tempus while drawing 1 KineticPower. A disabled or unpowered Clock produces nothing.",
    }),
    [BUILDING_IDS.MAPLE_EXTRACTOR]: Object.freeze({
        id: BUILDING_IDS.MAPLE_EXTRACTOR,
        name: "Maple extractor",
        category: FURNITURE_CATEGORY.id,
        description: "A tapped maple tree with a metal collection sheet. Generates Maple sirup once per in-game day while you stay on this tile.",
        resources: Object.freeze([
            Object.freeze({ resourceId: RESOURCE_IDS.WOODEN_LOGS, amount: 10 }),
        ]),
        workPoints: 2000,
        spaceElementRequirements: Object.freeze([
            Object.freeze({ element: "Tree", amount: 1 }),
        ]),
        consumeSpaceElements: true,
        requiredTileTypeIds: Object.freeze([89]),
        skill: "carpentry",
        automatic: true,
        effects: Object.freeze([]),
        iconClass: "fa-tree",
        effectText: "Produces Maple sirup once per in-game day equal to BuildingQuality while this building is enabled. Multiple Maple extractors on the tile each produce their own amount. Missed days are collected when the game catches up. Only buildable on an Autumn Forest tile.",
    }),
    [BUILDING_IDS.DRYING_RACK]: Object.freeze({
        id: BUILDING_IDS.DRYING_RACK,
        name: "Drying rack",
        category: FURNITURE_CATEGORY.id,
        description: "A slatted wooden rack for stretching raw hides in the open air.",
        resources: Object.freeze([
            Object.freeze({ resourceId: RESOURCE_IDS.BRANCHES, amount: 10 }),
        ]),
        workPoints: 1500,
        roomSpace: 2,
        skill: "survival",
        automatic: true,
        effects: Object.freeze([]),
        iconClass: "fa-sun-o",
        effectText: "Each in-game hour converts 1 AssHide into 1 DryAssHide while this building is enabled. Missed hours are collected when the game catches up.",
    }),
    [BUILDING_IDS.TANNING_TUB]: Object.freeze({
        id: BUILDING_IDS.TANNING_TUB,
        name: "Tanning tub",
        category: FURNITURE_CATEGORY.id,
        description: "A watertight tub of planks bound with strong fibers, used to tan dried hides into leather.",
        resources: Object.freeze([
            Object.freeze({ resourceId: RESOURCE_IDS.WOODEN_PLANK, amount: 10 }),
            Object.freeze({ resourceId: RESOURCE_IDS.FIBERS, amount: 2 }),
        ]),
        workPoints: 2500,
        roomSpace: 1,
        requiresWater: true,
        skill: "tailoring",
        automatic: true,
        effects: Object.freeze([]),
        iconClass: "fa-tint",
        effectText: "Each in-game hour converts 3 DryAssHide, 1 Acorn and 2 Ash into 5 Leather while this building is enabled. Requires water on the tile. Missed hours are collected when the game catches up.",
    }),
    [BUILDING_IDS.TARGET_DUMMY]: Object.freeze({
        id: BUILDING_IDS.TARGET_DUMMY,
        name: "Target dummy",
        category: FURNITURE_CATEGORY.id,
        description: "A straw-stuffed training dummy mounted on a wooden frame. Its quality determines how strong the dummy fights, and it is destroyed when you defeat it.",
        resources: Object.freeze([
            Object.freeze({ resourceId: RESOURCE_IDS.WOODEN_LOGS, amount: 10 }),
            Object.freeze({ resourceId: RESOURCE_IDS.SHAFTS, amount: 5 }),
            Object.freeze({ resourceId: RESOURCE_IDS.WOODEN_PLANK, amount: 5 }),
        ]),
        workPoints: 5000,
        roomSpace: 1,
        skill: "carpentry",
        effects: Object.freeze([]),
        iconClass: "fa-bullseye",
        effectText: "Enables Train with dummy on this tile. The dummy's level is based on BuildingQuality, and the building is destroyed after you win the fight.",
    }),
    ...createTreeBuildingDefinitions(),
});

const BUILDING_SKILL_EXP_PER_WORKPOINT = 0.1;
// Improving a building awards 1/10 of the skill experience its construction
// would have awarded. Construction experience is WorkPoints * 0.1, so this
// share is applied to the definition's full construction WorkPoints.
const BUILDING_IMPROVE_EXP_SHARE = 0.1;

function getBuildingImproveSkillExp(buildingOrDef) {
    if (!buildingOrDef) return 0;
    const def = buildingOrDef.defId
        ? getBuildingDefinition(buildingOrDef.defId)
        : (buildingOrDef.id ? buildingOrDef : getBuildingDefinition(buildingOrDef));
    if (!def) return 0;

    return round2(
        (Number(def.workPoints) || 0)
        * BUILDING_SKILL_EXP_PER_WORKPOINT
        * BUILDING_IMPROVE_EXP_SHARE
    );
}

// Building rarity is derived from construction quality: every 10 quality
// points unlock the next item rarity tier, from Common to Galaxic.
const BUILDING_RARITY_ORDER = Object.freeze([
    ITEM_RARITIES.Common,
    ITEM_RARITIES.Uncommon,
    ITEM_RARITIES.SomewhatRare,
    ITEM_RARITIES.Rare,
    ITEM_RARITIES.RareRare,
    ITEM_RARITIES.Unique,
    ITEM_RARITIES.MoreUniq,
    ITEM_RARITIES.Epic,
    ITEM_RARITIES.Galaxic,
]);
const BUILDING_RARITY_QUALITY_STEP = 10;

let lastMapCoordinatesRefresh = 0;
let mapCoordinatesRefreshTimer = null;

let buildings = [];
let nextBuildingUid = 1;
let selectedBuildingId = BUILDING_IDS.CAMPFIRE;
let selectedBuildingsBuildingId = BUILDING_IDS.WELL;
let selectedHousesBuildingId = BUILDING_IDS.DUGOUT_HOUSE;
let selectedFurnitureBuildingId = BUILDING_IDS.WORKBENCH;
let selectedImprovementUid = null;
const buildingActions = Object.create(null);

function getBuildingDefinition(defId) {
    return BUILDING_DEFS[defId] || null;
}

function getBuildingTags(buildingOrDef) {
    if (!buildingOrDef) return [];
    const def = buildingOrDef.defId
        ? getBuildingDefinition(buildingOrDef.defId)
        : buildingOrDef;
    return def && Array.isArray(def.tags) ? def.tags : [];
}

function hasBuildingTag(buildingOrDef, tag) {
    const target = String(tag).toLowerCase();
    return getBuildingTags(buildingOrDef).some(function (buildingTag) {
        return String(buildingTag).toLowerCase() === target;
    });
}

// ImproveCost is 10% of the construction WorkPoints plus 1 of every resource
// required to build the same building type. Campfire, Tent and Leaf Bedroll
// keep their explicit legacy costs; every other building uses this fallback.
function getBuildingImproveCost(buildingOrDef) {
    if (!buildingOrDef) return null;

    const def = buildingOrDef.defId
        ? getBuildingDefinition(buildingOrDef.defId)
        : (buildingOrDef.id ? buildingOrDef : getBuildingDefinition(buildingOrDef));
    if (!def) return null;

    if (buildingOrDef.improveCost) return buildingOrDef.improveCost;
    if (def.improveCost) return def.improveCost;

    const workPoints = Math.max(1, Math.round((Number(def.workPoints) || 0) * 0.1));
    const seenResources = {};
    const resources = [];

    getBuildingBuildRequirements(def).forEach(function (requirement) {
        if (!requirement || requirement.resourceId == null) return;
        const key = String(requirement.resourceId);
        if (seenResources[key]) return;
        seenResources[key] = true;
        resources.push(Object.freeze({
            resourceId: requirement.resourceId,
            amount: 1,
        }));
    });

    return Object.freeze({
        workPoints: workPoints,
        resources: Object.freeze(resources),
    });
}

// --- building upgrades ------------------------------------------------------
// The Improve screen keeps quality improvement as its default action and adds
// optional house/mine upgrades. Upgrade levels and per-building choices are
// stored on the building instance so they persist with the normal save data.
const BUILDING_UPGRADE_IDS = Object.freeze({
    IMPROVE_QUALITY: "improve-quality",
    ESTABLISH_BASEMENT: "establish-basement",
    EXPAND_BASEMENT: "expand-basement",
    ADD_FLOOR: "add-floor",
    GROW_MORE_ROOMS: "grow-more-rooms",
});

const BUILDING_UPGRADE_DEFAULT_ID = BUILDING_UPGRADE_IDS.IMPROVE_QUALITY;
const BUILDING_UPGRADE_NAMES = Object.freeze({
    [BUILDING_UPGRADE_IDS.IMPROVE_QUALITY]: "Improve quality",
    [BUILDING_UPGRADE_IDS.ESTABLISH_BASEMENT]: "Establish basement",
    [BUILDING_UPGRADE_IDS.EXPAND_BASEMENT]: "Expand basement",
    [BUILDING_UPGRADE_IDS.ADD_FLOOR]: "Add one more Floor",
    [BUILDING_UPGRADE_IDS.GROW_MORE_ROOMS]: "Grow more rooms",
});
const EXPAND_BASEMENT_BASE_DIGGING = 20;
const EXPAND_BASEMENT_COST_FACTOR = 1.2;
const ADD_FLOOR_BASE_ARCHITECTURE = 10;
const ADD_FLOOR_COST_FACTOR = 2;
// Grow more rooms is a tree-house-only upgrade. Its "100 Call of Nature"
// requirement is a skill-level requirement that grows by 20% per level.
const GROW_MORE_ROOMS_BASE_CALL_OF_NATURE = 100;
const GROW_MORE_ROOMS_REQUIREMENT_FACTOR = 1.2;
const GROW_MORE_ROOMS_EMPTY_SPACE_GAIN = 5;

function isEstablishBasementApplicable(def) {
    return !!def
        && def.category === HOUSES_CATEGORY.id
        && def.id !== BUILDING_IDS.DUGOUT_HOUSE;
}

function isExpandBasementApplicable(def) {
    return !!def
        && (def.category === HOUSES_CATEGORY.id
            || def.id === BUILDING_IDS.MINE_ENTRANCE);
}

function isAddFloorApplicable(def) {
    return !!def
        && def.category === HOUSES_CATEGORY.id
        && def.id !== BUILDING_IDS.DUGOUT_HOUSE;
}

function isGrowMoreRoomsApplicable(def) {
    return !!def && def.id === BUILDING_IDS.A_TREE_HOUSE;
}

function isBuildingUpgradeApplicableToDef(def, upgradeId) {
    if (!def) return false;
    if (upgradeId === BUILDING_UPGRADE_IDS.IMPROVE_QUALITY) return true;
    if (upgradeId === BUILDING_UPGRADE_IDS.ESTABLISH_BASEMENT) {
        return isEstablishBasementApplicable(def);
    }
    if (upgradeId === BUILDING_UPGRADE_IDS.EXPAND_BASEMENT) {
        return isExpandBasementApplicable(def);
    }
    if (upgradeId === BUILDING_UPGRADE_IDS.ADD_FLOOR) {
        return isAddFloorApplicable(def);
    }
    if (upgradeId === BUILDING_UPGRADE_IDS.GROW_MORE_ROOMS) {
        return isGrowMoreRoomsApplicable(def);
    }
    return false;
}

function getBuildingUpgradeOptions(def) {
    const optionIds = [BUILDING_UPGRADE_IDS.IMPROVE_QUALITY];
    if (isEstablishBasementApplicable(def)) {
        optionIds.push(BUILDING_UPGRADE_IDS.ESTABLISH_BASEMENT);
    }
    if (isExpandBasementApplicable(def)) {
        optionIds.push(BUILDING_UPGRADE_IDS.EXPAND_BASEMENT);
    }
    if (isAddFloorApplicable(def)) {
        optionIds.push(BUILDING_UPGRADE_IDS.ADD_FLOOR);
    }
    if (isGrowMoreRoomsApplicable(def)) {
        optionIds.push(BUILDING_UPGRADE_IDS.GROW_MORE_ROOMS);
    }
    return optionIds.map(function (upgradeId) {
        return { id: upgradeId, name: BUILDING_UPGRADE_NAMES[upgradeId] };
    });
}

function getBuildingUpgradeName(upgradeId) {
    return BUILDING_UPGRADE_NAMES[upgradeId] || BUILDING_UPGRADE_NAMES[BUILDING_UPGRADE_DEFAULT_ID];
}

function getBuildingUpgradeLevel(building, upgradeId) {
    if (!building || !building.upgradeLevels) return 0;
    const value = Number(building.upgradeLevels[upgradeId]);
    if (!Number.isFinite(value) || value <= 0) return 0;
    return Math.floor(value);
}

// Only Establish basement has a hard cap. Expand basement and Add one more
// Floor are intentionally unlimited.
function getBuildingUpgradeMaxLevel(upgradeId) {
    if (upgradeId === BUILDING_UPGRADE_IDS.ESTABLISH_BASEMENT) return 1;
    return Infinity;
}

function clampBuildingUpgradeLevel(upgradeId, level) {
    const value = Math.max(0, Math.floor(Number(level) || 0));
    const maxLevel = getBuildingUpgradeMaxLevel(upgradeId);
    return Number.isFinite(maxLevel) ? Math.min(maxLevel, value) : value;
}

function setBuildingUpgradeLevel(building, upgradeId, level) {
    if (!building || !upgradeId) return;
    if (!building.upgradeLevels) building.upgradeLevels = {};
    building.upgradeLevels[upgradeId] = clampBuildingUpgradeLevel(upgradeId, level);
}

function normalizeBuildingUpgradeLevels(raw, def) {
    const source = raw && typeof raw === "object" ? raw : {};
    const levels = {};
    [
        BUILDING_UPGRADE_IDS.ESTABLISH_BASEMENT,
        BUILDING_UPGRADE_IDS.EXPAND_BASEMENT,
        BUILDING_UPGRADE_IDS.ADD_FLOOR,
        BUILDING_UPGRADE_IDS.GROW_MORE_ROOMS,
    ].forEach(function (upgradeId) {
        levels[upgradeId] = isBuildingUpgradeApplicableToDef(def, upgradeId)
            ? clampBuildingUpgradeLevel(upgradeId, source[upgradeId])
            : 0;
    });
    return levels;
}

function normalizeSelectedBuildingUpgrade(raw, def) {
    const upgradeId = typeof raw === "string" ? raw : "";
    return isBuildingUpgradeApplicableToDef(def, upgradeId)
        ? upgradeId
        : BUILDING_UPGRADE_DEFAULT_ID;
}

function getBuildingSelectedUpgradeId(building) {
    if (!building) return BUILDING_UPGRADE_DEFAULT_ID;
    const def = getBuildingDefinition(building.defId);
    return normalizeSelectedBuildingUpgrade(building.selectedUpgrade, def);
}

function setBuildingSelectedUpgradeId(building, upgradeId) {
    if (!building) return false;
    const def = getBuildingDefinition(building.defId);
    if (!isBuildingUpgradeApplicableToDef(def, upgradeId)) return false;
    building.selectedUpgrade = upgradeId;
    return true;
}

function normalizeBuildingUpgradeMetalSheetId(raw) {
    const resourceId = Number(raw);
    return MAPLE_METAL_SHEET_CHOICES.indexOf(resourceId) !== -1
        ? resourceId
        : MAPLE_METAL_SHEET_CHOICES[0];
}

function getBuildingUpgradeMetalSheetId(building) {
    if (!building) return MAPLE_METAL_SHEET_CHOICES[0];
    return normalizeBuildingUpgradeMetalSheetId(building.selectedUpgradeMetalSheetId);
}

function setBuildingUpgradeMetalSheetId(building, resourceId) {
    if (!building) return false;
    if (MAPLE_METAL_SHEET_CHOICES.indexOf(Number(resourceId)) === -1) {
        return false;
    }
    building.selectedUpgradeMetalSheetId = normalizeBuildingUpgradeMetalSheetId(resourceId);
    return true;
}

// The base RoomSpace a house type contributes. Dugout's quality bonus is not
// part of this value. Stone shed has no RoomSpace reward, so its completion
// EmptySpace is used as the equivalent base floor area.
function getBuildingBaseFloorRoomSpace(def) {
    if (!def) return 0;
    const reward = Number(def.roomSpaceReward);
    if (Number.isFinite(reward) && reward > 0) return reward;
    const completion = Number(def.completionEmptySpace);
    if (Number.isFinite(completion) && completion > 0) return completion;
    const roomSpace = Number(def.roomSpace);
    if (Number.isFinite(roomSpace) && roomSpace > 0) return roomSpace;
    return 0;
}

function getBuildingUpgradeCost(building, upgradeId) {
    const def = building && building.defId
        ? getBuildingDefinition(building.defId)
        : getBuildingDefinition(building);
    if (!def || !isBuildingUpgradeApplicableToDef(def, upgradeId)) return null;

    if (upgradeId === BUILDING_UPGRADE_IDS.IMPROVE_QUALITY) {
        return getBuildingImproveCost(def);
    }

    const level = getBuildingUpgradeLevel(building, upgradeId);
    if (upgradeId === BUILDING_UPGRADE_IDS.ESTABLISH_BASEMENT) {
        return {
            workPoints: 0,
            resources: [
                { resourceId: RESOURCE_IDS.ROCKS, amount: 50 },
                { resourceId: RESOURCE_IDS.WOODEN_PLANK, amount: 20 },
            ],
        };
    }

    if (upgradeId === BUILDING_UPGRADE_IDS.EXPAND_BASEMENT) {
        const scale = Math.pow(EXPAND_BASEMENT_COST_FACTOR, level);
        return {
            workPoints: 0,
            resources: [
                {
                    resourceId: getBuildingUpgradeMetalSheetId(building),
                    amount: round2(10 * scale),
                },
                {
                    resourceId: RESOURCE_IDS.WOODEN_BEAMS,
                    amount: round2(50 * scale),
                },
                {
                    resourceId: RESOURCE_IDS.ROCKS,
                    amount: round2(100 * scale),
                },
                {
                    resourceId: RESOURCE_IDS.WOODEN_PLANK,
                    amount: round2(10 * scale),
                },
            ],
        };
    }

    if (upgradeId === BUILDING_UPGRADE_IDS.GROW_MORE_ROOMS) {
        // The whole cost is the scaling Call Of Nature requirement, handled by
        // getBuildingUpgradeSkillRequirement. No items or WorkPoints are spent.
        return { workPoints: 0, resources: [] };
    }

    // Add one more Floor: every construction material plus 20 beams and 10
    // metal sheets is multiplied by the building's base RoomSpace and by 2
    // for each floor already added.
    const baseRoomSpace = Math.max(1, getBuildingBaseFloorRoomSpace(def));
    const scale = baseRoomSpace * Math.pow(ADD_FLOOR_COST_FACTOR, level);
    const resources = getBuildingBuildRequirements(def).map(function (requirement) {
        return {
            resourceId: requirement.resourceId,
            amount: round2(requirement.amount * scale),
        };
    });
    resources.push({
        resourceId: RESOURCE_IDS.WOODEN_BEAMS,
        amount: round2(20 * scale),
    });
    resources.push({
        resourceId: getBuildingUpgradeMetalSheetId(building),
        amount: round2(10 * scale),
    });

    const mergedResources = [];
    const resourceIndex = {};
    resources.forEach(function (requirement) {
        if (requirement.resourceId == null || requirement.amount <= 0) return;
        const key = String(requirement.resourceId);
        if (resourceIndex[key] != null) {
            mergedResources[resourceIndex[key]].amount = round2(
                mergedResources[resourceIndex[key]].amount + requirement.amount
            );
            return;
        }
        resourceIndex[key] = mergedResources.length;
        mergedResources.push(requirement);
    });

    return { workPoints: 0, resources: mergedResources };
}

function getBuildingUpgradeRoomSpaceGain(building, upgradeId) {
    const def = building && building.defId
        ? getBuildingDefinition(building.defId)
        : getBuildingDefinition(building);
    if (!def) return 0;
    if (upgradeId === BUILDING_UPGRADE_IDS.ESTABLISH_BASEMENT) return 1;
    if (upgradeId === BUILDING_UPGRADE_IDS.EXPAND_BASEMENT) return 2;
    if (upgradeId === BUILDING_UPGRADE_IDS.ADD_FLOOR) {
        return Math.max(1, getBuildingBaseFloorRoomSpace(def));
    }
    return 0;
}

// Grow more rooms is the one upgrade that grants EmptySpace instead of
// RoomSpace, so the apply path checks this before the RoomSpace gain.
function getBuildingUpgradeEmptySpaceGain(building, upgradeId) {
    if (upgradeId !== BUILDING_UPGRADE_IDS.GROW_MORE_ROOMS) return 0;
    const def = building && building.defId
        ? getBuildingDefinition(building.defId)
        : getBuildingDefinition(building);
    if (!isGrowMoreRoomsApplicable(def)) return 0;
    return GROW_MORE_ROOMS_EMPTY_SPACE_GAIN;
}

function getBuildingUpgradeSkillRequirement(building, upgradeId) {
    const level = getBuildingUpgradeLevel(building, upgradeId);
    if (upgradeId === BUILDING_UPGRADE_IDS.EXPAND_BASEMENT) {
        return {
            skill: "digging",
            label: "Digging",
            level: round2(EXPAND_BASEMENT_BASE_DIGGING
                * Math.pow(EXPAND_BASEMENT_COST_FACTOR, level)),
        };
    }
    if (upgradeId === BUILDING_UPGRADE_IDS.ADD_FLOOR) {
        return {
            skill: "architecture",
            label: "Architecture",
            level: round2(ADD_FLOOR_BASE_ARCHITECTURE
                * Math.pow(ADD_FLOOR_COST_FACTOR, level)),
        };
    }
    if (upgradeId === BUILDING_UPGRADE_IDS.GROW_MORE_ROOMS) {
        return {
            skill: "callofnature",
            label: "Call Of Nature",
            level: round2(GROW_MORE_ROOMS_BASE_CALL_OF_NATURE
                * Math.pow(GROW_MORE_ROOMS_REQUIREMENT_FACTOR, level)),
        };
    }
    return null;
}

function isBuildingUpgradeMaxed(building, upgradeId) {
    const maxLevel = getBuildingUpgradeMaxLevel(upgradeId);
    return Number.isFinite(maxLevel)
        && getBuildingUpgradeLevel(building, upgradeId) >= maxLevel;
}

function hasBuildingUpgradePrerequisite(building, upgradeId) {
    if (upgradeId !== BUILDING_UPGRADE_IDS.EXPAND_BASEMENT) return true;
    if (!building) return false;
    if (building.defId === BUILDING_IDS.MINE_ENTRANCE
        || building.defId === BUILDING_IDS.DUGOUT_HOUSE) {
        return true;
    }
    return getBuildingUpgradeLevel(
        building,
        BUILDING_UPGRADE_IDS.ESTABLISH_BASEMENT
    ) >= 1;
}

// Single source of truth for upgrade availability. The Improve UI (enabled /
// disabled state and requirement rows) and performBuildingUpgrade both read
// this state, so the button and the apply path cannot disagree.
function getBuildingUpgradeRequirementState(building, upgradeId) {
    const def = building && building.defId
        ? getBuildingDefinition(building.defId)
        : null;
    const state = {
        ok: false,
        def: def,
        upgradeId: upgradeId,
        applicable: false,
        completed: false,
        onTile: false,
        harvest: false,
        maxLevel: getBuildingUpgradeMaxLevel(upgradeId),
        level: 0,
        maxed: false,
        prerequisiteMet: true,
        skillRequirement: null,
        skillLevel: 0,
        skillMet: true,
        cost: null,
        affordable: false,
        reasons: [],
    };

    if (!building || !def) {
        state.reasons.push("No completed building selected.");
        return state;
    }

    state.level = getBuildingUpgradeLevel(building, upgradeId);
    state.completed = building.completed === true;
    state.onTile = isBuildingOnCurrentTile(building);
    state.harvest = isHarvestBuilding(building);
    state.applicable = isBuildingUpgradeApplicableToDef(def, upgradeId);

    if (!state.completed) {
        state.reasons.push("The building is not completed.");
        return state;
    }
    if (!state.onTile) {
        state.reasons.push("The building is not on the current tile.");
        return state;
    }
    if (!state.applicable) {
        state.reasons.push("This update is not available for this building.");
        return state;
    }

    state.cost = upgradeId === BUILDING_UPGRADE_IDS.IMPROVE_QUALITY
        ? getBuildingImproveCost(def)
        : getBuildingUpgradeCost(building, upgradeId);

    // Quality improvement keeps its own rules (target quality and resources)
    // and has no upgrade level, prerequisite or skill requirement.
    if (upgradeId === BUILDING_UPGRADE_IDS.IMPROVE_QUALITY) {
        state.ok = canImproveBuilding(building);
        if (!state.ok) {
            state.reasons.push(
                "Not enough resources or quality to improve this building."
            );
        }
        return state;
    }

    if (state.harvest) {
        state.reasons.push("Harvest buildings cannot be upgraded.");
    }

    state.maxed = isBuildingUpgradeMaxed(building, upgradeId);
    if (state.maxed) {
        state.reasons.push("Maximum level reached.");
    }

    state.prerequisiteMet = hasBuildingUpgradePrerequisite(building, upgradeId);
    if (!state.prerequisiteMet) {
        state.reasons.push("Requires Establish basement first.");
    }

    state.skillRequirement = getBuildingUpgradeSkillRequirement(building, upgradeId);
    if (state.skillRequirement) {
        state.skillLevel = getEffectiveLevel(state.skillRequirement.skill);
        state.skillMet = state.skillLevel >= state.skillRequirement.level;
        if (!state.skillMet) {
            state.reasons.push(state.skillRequirement.label + " Lv "
                + round2(state.skillRequirement.level) + " required (current "
                + round2(state.skillLevel) + ").");
        }
    }

    state.affordable = !!state.cost
        && Array.isArray(state.cost.resources)
        && state.cost.resources.every(function (requirement) {
            return getBuildingResourceAmount(requirement.resourceId)
                >= requirement.amount;
        });
    if (!state.affordable) {
        state.reasons.push("Not enough resources.");
    }

    state.ok = !state.harvest
        && !state.maxed
        && state.prerequisiteMet
        && state.skillMet
        && state.affordable;
    return state;
}

function canPerformBuildingUpgrade(building, upgradeId) {
    return getBuildingUpgradeRequirementState(building, upgradeId).ok;
}

function canPerformAnyBuildingUpgrade(building) {
    if (!building) return false;
    const def = getBuildingDefinition(building.defId);
    return getBuildingUpgradeOptions(def).some(function (option) {
        return canPerformBuildingUpgrade(building, option.id);
    });
}

function addCurrentTileRoomSpace(amount) {
    const value = Math.max(0, Number(amount) || 0);
    if (!currentTile || value <= 0) return;
    if (!currentTile.space) {
        currentTile.space = { EmptySpace: 1000, RoomSpace: 0 };
    }
    currentTile.space.RoomSpace = round2(
        (Number(currentTile.space.RoomSpace) || 0) + value
    );
}

function addCurrentTileEmptySpace(amount) {
    const value = Math.max(0, Number(amount) || 0);
    if (!currentTile || value <= 0) return;
    if (!currentTile.space) {
        currentTile.space = { EmptySpace: 1000, RoomSpace: 0 };
    }
    currentTile.space.EmptySpace = round2(
        (Number(currentTile.space.EmptySpace) || 0) + value
    );
}

function getSelectedBuildingDefinition() {
    return getBuildingDefinition(selectedBuildingId);
}

function getSelectedBuildingsBuildingDefinition() {
    return getBuildingDefinition(selectedBuildingsBuildingId);
}

function getSelectedHousesBuildingDefinition() {
    return getBuildingDefinition(selectedHousesBuildingId);
}

function getSelectedFurnitureBuildingDefinition() {
    return getBuildingDefinition(selectedFurnitureBuildingId);
}

function getCharacterDiggingPower() {
    return typeof getCharacterToolPower === "function"
        ? Math.max(0, Number(getCharacterToolPower("digging")) || 0)
        : 0;
}

function getCharacterChoppingPower() {
    return typeof getCharacterToolPower === "function"
        ? Math.max(0, Number(getCharacterToolPower("chopping")) || 0)
        : 0;
}

// Mining efficiency from completed Mine entrances on the same tile. Multiple
// entrances use their average quality and gain x1.2 for every extra mine.
function getMineEntranceMiningMultiplier(tile) {
    const targetTile = tile || currentTile;
    if (!targetTile || !Array.isArray(targetTile.buildings)) return 1;

    const mines = targetTile.buildings.filter(function (building) {
        return building
            && building.defId === BUILDING_IDS.MINE_ENTRANCE
            && building.completed;
    });
    if (!mines.length) return 1;

    const totalQuality = mines.reduce(function (sum, building) {
        return sum + getBuildingQualityValue(building);
    }, 0);
    const averageQuality = totalQuality / mines.length;
    const extraMineMultiplier = Math.pow(1.2, Math.max(0, mines.length - 1));

    return Math.max(0, averageQuality * extraMineMultiplier);
}

function getBuildingResourceAmount(resourceId) {
    const stack = resources ? resources[resourceId] : null;
    return stack ? Number(stack.amount) || 0 : 0;
}

function getCurrentTileEmptySpace() {
    if (!currentTile || !currentTile.space) return 0;
    const value = Number(currentTile.space.EmptySpace);
    return Number.isFinite(value) ? Math.max(0, value) : 0;
}

function getCurrentTileSpaceElementAmount(elementName) {
    if (!currentTile || !currentTile.space) return 0;
    if (typeof getTileSpaceAmount === "function") {
        return getTileSpaceAmount(currentTile.space, elementName);
    }

    const target = String(elementName).toLowerCase();
    return Object.keys(currentTile.space).reduce(function (sum, key) {
        return String(key).toLowerCase() === target
            ? sum + Math.max(0, Number(currentTile.space[key]) || 0)
            : sum;
    }, 0);
}

function getCurrentTileTreeCount() {
    if (!currentTile) return 0;
    if (typeof getTileTreeCount === "function") {
        return Math.max(0, Number(getTileTreeCount(currentTile)) || 0);
    }
    return getCurrentTileSpaceElementAmount("Tree");
}

function consumeCurrentTileSpaceElement(elementName, amount) {
    if (!currentTile || !currentTile.space) return false;

    const required = Math.max(0, Number(amount) || 0);
    if (required <= 0) return true;

    const target = String(elementName).toLowerCase();
    const key = Object.keys(currentTile.space).find(function (spaceKey) {
        return String(spaceKey).toLowerCase() === target;
    });
    if (!key) return false;

    const available = Math.max(0, Number(currentTile.space[key]) || 0);
    if (available < required) return false;

    const remaining = round2(available - required);
    if (remaining > 0) {
        currentTile.space[key] = remaining;
    } else {
        delete currentTile.space[key];
    }
    return true;
}

function getCurrentTileRoomSpace() {
    if (!currentTile || !currentTile.space) return 0;
    const value = Number(currentTile.space.RoomSpace);
    return Number.isFinite(value) ? Math.max(0, value) : 0;
}

// Unified building quality formula for every category.
// Quality is the amount-weighted average quality of all required materials.
// Buildings that are carved from the earth or wood without material costs
// fall back to the builder's relevant tool power and Strength so they still
// have a meaningful quality value.
function getBuildingQuality(def) {
    if (!def) return RESOURCE_DEFAULT_QUALITY;

    const requirements = getBuildingBuildRequirements(def);
    let weightedQuality = 0;
    let totalAmount = 0;

    requirements.forEach(function (requirement) {
        const stack = resources ? resources[requirement.resourceId] : null;
        const rawQuality = stack ? Number(stack.quality) : RESOURCE_DEFAULT_QUALITY;
        const quality = Number.isFinite(rawQuality) && rawQuality > 0
            ? rawQuality
            : RESOURCE_DEFAULT_QUALITY;

        weightedQuality += quality * requirement.amount;
        totalAmount += requirement.amount;
    });

    if (totalAmount > 0) {
        return round2(weightedQuality / totalAmount);
    }

    const usesChopping = (Number(def.requiredChoppingPower) || 0) > 0;
    const toolPower = Math.max(
        1,
        usesChopping ? getCharacterChoppingPower() : getCharacterDiggingPower()
    );
    const strength = Math.max(1, getEffectiveLevel("str") || 0);
    return round2(Math.sqrt(toolPower * strength));
}

function getBuildingQualityValue(buildingOrValue) {
    const rawQuality = typeof buildingOrValue === "object" && buildingOrValue
        ? buildingOrValue.quality
        : buildingOrValue;
    const quality = Number(rawQuality);
    return Number.isFinite(quality) && quality > 0
        ? quality
        : RESOURCE_DEFAULT_QUALITY;
}

// --- Stone roads -----------------------------------------------------------
// A completed Stone road multiplies the time needed to enter its tile by
// 1 / (3 + 0.1 * quality). The road index is rebuilt only when buildings
// change, so the A* pathfinder can query every candidate tile cheaply.
const ROAD_TRAVEL_TIME_BASE = 3;
const ROAD_TRAVEL_TIME_QUALITY_FACTOR = 0.1;

let buildingsRevision = 0;
let roadTileIndex = null;
let roadTileIndexRevision = -1;

function markBuildingsChanged() {
    buildingsRevision += 1;
    roadTileIndex = null;
}

function rebuildRoadTileIndex() {
    const index = new Map();

    (Array.isArray(buildings) ? buildings : []).forEach(function (building) {
        if (!building
            || building.removed
            || building.defId !== BUILDING_IDS.STONE_ROAD) {
            return;
        }

        const x = Math.trunc(Number(building.x));
        const y = Math.trunc(Number(building.y));
        if (!Number.isFinite(x) || !Number.isFinite(y)) return;

        const key = x + "," + y;
        let entry = index.get(key);
        if (!entry) {
            entry = {
                x: x,
                y: y,
                quality: null,
                hasUnfinished: false,
            };
            index.set(key, entry);
        }

        if (building.completed) {
            const quality = getBuildingQualityValue(building);
            if (entry.quality === null || quality > entry.quality) {
                entry.quality = quality;
            }
        } else if ((Number(building.workPoints) || 0) > 0) {
            entry.hasUnfinished = true;
        }
    });

    roadTileIndex = index;
    roadTileIndexRevision = buildingsRevision;
    return index;
}

function getRoadTileEntry(tileX, tileY) {
    const x = Math.trunc(Number(tileX));
    const y = Math.trunc(Number(tileY));
    if (!Number.isFinite(x) || !Number.isFinite(y)) return null;

    if (!roadTileIndex || roadTileIndexRevision !== buildingsRevision) {
        rebuildRoadTileIndex();
    }
    return roadTileIndex.get(x + "," + y) || null;
}

// Best completed Stone road quality on the tile, or null when there is none.
function getRoadQualityOnTile(tileX, tileY) {
    const entry = getRoadTileEntry(tileX, tileY);
    return entry ? entry.quality : null;
}

// Any Stone road (finished or under construction) on the tile.
function hasRoadBuildingAt(tileX, tileY) {
    return !!getRoadTileEntry(tileX, tileY);
}

function hasUnfinishedRoadAt(tileX, tileY) {
    const entry = getRoadTileEntry(tileX, tileY);
    return !!(entry && entry.hasUnfinished);
}

function getUnfinishedRoadBuildingAt(tileX, tileY) {
    const x = Math.trunc(Number(tileX));
    const y = Math.trunc(Number(tileY));
    if (!Number.isFinite(x) || !Number.isFinite(y)) return null;

    for (let index = 0; index < buildings.length; index++) {
        const building = buildings[index];
        if (building
            && !building.removed
            && building.defId === BUILDING_IDS.STONE_ROAD
            && building.x === x
            && building.y === y
            && !building.completed
            && (Number(building.workPoints) || 0) > 0) {
            return building;
        }
    }
    return null;
}

function getRoadTravelTimeMultiplierForQuality(quality) {
    const value = Number(quality);
    if (!Number.isFinite(value) || value < 0) return 1;
    return 1 / (ROAD_TRAVEL_TIME_BASE + value * ROAD_TRAVEL_TIME_QUALITY_FACTOR);
}

function getRoadTravelTimeMultiplierAt(tileX, tileY) {
    const quality = getRoadQualityOnTile(tileX, tileY);
    return quality === null ? 1 : getRoadTravelTimeMultiplierForQuality(quality);
}

// Smallest multiplier any tile can currently apply. Used as the admissible
// lower bound for the A* heuristic when roads are present.
function getMinRoadTravelTimeMultiplier() {
    if (!roadTileIndex || roadTileIndexRevision !== buildingsRevision) {
        rebuildRoadTileIndex();
    }

    let minimum = 1;
    roadTileIndex.forEach(function (entry) {
        if (!entry || entry.quality === null) return;
        const multiplier = getRoadTravelTimeMultiplierForQuality(entry.quality);
        if (multiplier < minimum) minimum = multiplier;
    });
    return minimum;
}

function getCurrentGameDayIndex() {
    if (typeof gameTime === "undefined"
        || !Number.isFinite(Number(gameTime.totalMinutes))) {
        return 0;
    }
    return Math.floor(Number(gameTime.totalMinutes) / GAME_MINUTES_PER_DAY);
}

function getCurrentGameHourIndex() {
    if (typeof gameTime === "undefined"
        || !Number.isFinite(Number(gameTime.totalMinutes))) {
        return 0;
    }
    return Math.floor(Number(gameTime.totalMinutes) / GAME_MINUTES_PER_HOUR);
}

function getResourceStackAmount(resourceId) {
    const stack = resources ? resources[resourceId] : null;
    return stack ? Math.max(0, Number(stack.amount) || 0) : 0;
}

function consumeResourceAmount(resourceId, amount) {
    const stack = resources ? resources[resourceId] : null;
    const required = Math.max(0, Number(amount) || 0);
    if (!stack || required <= 0) return required <= 0;
    if (Number(stack.amount) < required) return false;
    stack.amount = round2(Math.max(0, Number(stack.amount) - required));
    return true;
}

// --- automatic buildings ----------------------------------------------------
// Every automatic building runs from one shared in-game hour tick. The tick is
// invoked from the main loop and from time-skip simulation, but it only does
// work when the game hour index changes. All automatic buildings, on every
// tile, are advanced by the same elapsed hours and capped catch-up.
//
// KineticPower interpretation
// ---------------------------
// Wheel buildings produce KineticPower on their tile (getBuildingKineticPower).
// Automatic buildings consume power instead; the hourly amount lives in
// def.kineticConsumption:
//   Auto spindle   : 1 + 0.01 * BuildingQuality
//   Auto millstone : 10
//   Auto oil press : 5
//   Auto loom      : 5
// Power is pooled globally: production is the sum of every completed wheel on
// the map and consumption is the sum of every enabled automatic building on
// every tile. When consumption exceeds production every automatic building's
// output is multiplied by production / consumption. Disabled buildings consume
// nothing and produce nothing. The pool avoids per-tile bookkeeping and
// negative/duplicated power, and wheel production itself is unchanged.
const AUTOMATIC_BUILDING_MAX_CATCHUP_HOURS = 24 * 30;
const AUTOMATIC_BUILDING_MAX_CATCHUP_DAYS = 30;
// Manual grind and oil batches take 10 seconds, so one game hour is 360
// batches. Loom uses the same manual-equivalent batch rate.
const AUTOMATIC_BUILDING_BATCHES_PER_HOUR = 360;
// Clock output is deliberately three-decimal: 0.001 Tempus per quality point
// per hour, so a quality-20 Clock yields 0.02 Tempus in one hour.
const AUTOMATIC_CLOCK_TEMPUS_PER_QUALITY_HOUR = 0.001;
// Same input ratios as MakeFibers: 10 Grass -> 0.1 Fibers (100 Grass per
// Fiber) and 1 Hemp/Cotton/Flax -> 0.1 Fibers (10 plants per Fiber).
const AUTOMATIC_FIBER_INPUTS = Object.freeze([
    Object.freeze({ resourceId: RESOURCE_IDS.GRASS, inputPerOutput: 100 }),
    Object.freeze({ resourceId: HEMP_RESOURCE_ID, inputPerOutput: 10 }),
    Object.freeze({ resourceId: COTTON_RESOURCE_ID, inputPerOutput: 10 }),
    Object.freeze({ resourceId: FLAX_RESOURCE_ID, inputPerOutput: 10 }),
]);

let lastAutomaticBuildingTickHour = null;

function isAutomaticBuilding(buildingOrDef) {
    if (!buildingOrDef) return false;
    const def = buildingOrDef.defId
        ? getBuildingDefinition(buildingOrDef.defId)
        : buildingOrDef;
    return !!(def && def.automatic === true);
}

// Old saves and freshly built instances default to enabled. Only an explicit
// false disables a building.
function isAutomaticBuildingEnabled(building) {
    return !!building && building.autoEnabled !== false;
}

function setAutomaticBuildingEnabled(building, enabled) {
    if (!building || !isAutomaticBuilding(building)) return false;
    building.autoEnabled = enabled === true;
    markBuildingsChanged();
    if (typeof renderImprovePanels === "function") {
        renderImprovePanels();
    }
    return true;
}

function getAutomaticBuildingKineticConsumption(building) {
    if (!building || building.completed !== true) return 0;
    if (!isAutomaticBuilding(building) || !isAutomaticBuildingEnabled(building)) {
        return 0;
    }

    const def = getBuildingDefinition(building.defId);
    // Completed buildings keep running even when a later technology gate
    // would lock new construction, so old saves stay functional.
    if (!def) return 0;
    const rates = def && def.kineticConsumption;
    if (!rates) return 0;

    const base = Math.max(0, Number(rates.base) || 0);
    const perQuality = Math.max(0, Number(rates.perQuality) || 0);
    return round2(base + perQuality * getBuildingQualityValue(building));
}

function getTotalKineticPowerProduction() {
    if (!Array.isArray(buildings)) return 0;
    return round2(buildings.reduce(function (sum, building) {
        return sum + getBuildingKineticPower(building);
    }, 0));
}

function getTotalAutomaticKineticConsumption() {
    if (!Array.isArray(buildings)) return 0;
    return round2(buildings.reduce(function (sum, building) {
        return sum + getAutomaticBuildingKineticConsumption(building);
    }, 0));
}

function getAutomaticProductionPowerState() {
    const production = getTotalKineticPowerProduction();
    const consumption = getTotalAutomaticKineticConsumption();
    const factor = consumption > 0
        ? Math.max(0, Math.min(1, production / consumption))
        : 1;
    return {
        production: production,
        consumption: consumption,
        factor: factor,
    };
}

// Automatic production never uses player skills, stats, well-fed bonuses or
// action multipliers. Output quality comes from the building quality and, when
// a single input resource is processed, from that input stack's quality too.
function getAutomaticOutputQuality(building, inputResourceId) {
    const buildingQuality = getBuildingQualityValue(building);
    const stack = inputResourceId != null && resources
        ? resources[inputResourceId]
        : null;
    const inputQuality = stack && Number.isFinite(Number(stack.quality))
        ? Number(stack.quality)
        : buildingQuality;
    return round2((buildingQuality + inputQuality) / 2);
}

function runAutomaticSpindle(building, hours, factor) {
    const quality = getBuildingQualityValue(building);
    let remaining = 100 * quality * factor * hours;
    if (!(remaining > 0)) return 0;

    let produced = 0;
    AUTOMATIC_FIBER_INPUTS.forEach(function (input) {
        if (!(remaining > 0)) return;

        const outputCapacity = getResourceStackAmount(input.resourceId)
            / input.inputPerOutput;
        const output = Math.min(remaining, outputCapacity);
        if (!(output > 0)) return;

        if (!consumeResourceAmount(
            input.resourceId,
            output * input.inputPerOutput
        )) {
            return;
        }

        addResource(RESOURCE_IDS.FIBERS, round2(output), quality);
        remaining -= output;
        produced += output;
    });

    return produced;
}

function runAutomaticMillstone(building, hours, factor) {
    const batches = AUTOMATIC_BUILDING_BATCHES_PER_HOUR * factor * hours;
    if (!(batches > 0)) return 0;

    let produced = 0;
    getSeedResourceIds().forEach(function (seedId) {
        const flourId = getFlourResourceIdForSeed(seedId);
        if (flourId == null) return;

        const amount = Math.min(getResourceStackAmount(seedId), batches);
        if (!(amount > 0)) return;

        const quality = getAutomaticOutputQuality(building, seedId);
        if (!consumeResourceAmount(seedId, amount)) return;

        addResource(flourId, round2(amount), quality);
        produced += amount;
    });

    return produced;
}

function runAutomaticOilPress(building, hours, factor) {
    const batches = AUTOMATIC_BUILDING_BATCHES_PER_HOUR * factor * hours;
    if (!(batches > 0)) return 0;

    let produced = 0;
    getOilSourceResourceIds().forEach(function (sourceId) {
        const oilId = typeof getOilResourceIdForSource === "function"
            ? getOilResourceIdForSource(sourceId)
            : null;
        if (oilId == null) return;

        const amount = Math.min(getResourceStackAmount(sourceId), batches);
        if (!(amount > 0)) return;

        const quality = getAutomaticOutputQuality(building, sourceId);
        if (!consumeResourceAmount(sourceId, amount)) return;

        addResource(oilId, round2(amount), quality);
        produced += amount;
    });

    return produced;
}

function runAutomaticLoom(building, hours, factor) {
    const batches = AUTOMATIC_BUILDING_BATCHES_PER_HOUR * factor * hours;
    if (!(batches > 0)) return 0;

    const availableBatches = getResourceStackAmount(RESOURCE_IDS.FIBERS)
        / LINEN_CLOTH_FIBERS_PER_BATCH;
    const usedBatches = Math.min(batches, availableBatches);
    if (!(usedBatches > 0)) return 0;

    const quality = getAutomaticOutputQuality(building, RESOURCE_IDS.FIBERS);
    if (!consumeResourceAmount(
        RESOURCE_IDS.FIBERS,
        usedBatches * LINEN_CLOTH_FIBERS_PER_BATCH
    )) {
        return 0;
    }

    const output = usedBatches * LINEN_CLOTH_OUTPUT_PER_BATCH;
    addResource(RESOURCE_IDS.LINEN_CLOTH, round2(output), quality);
    return output;
}

function formatAutomaticTempusAmount(amount) {
    const value = Number(amount) || 0;
    return String(Math.round(value * 1000) / 1000);
}

function runAutomaticClock(building, hours, factor) {
    const quality = getBuildingQualityValue(building);
    const amount = AUTOMATIC_CLOCK_TEMPUS_PER_QUALITY_HOUR
        * quality * hours * factor;
    if (!(amount > 0)) return 0;

    // Tempus is stored as a fractional resource and displayed with three
    // decimals, so the hourly amount must not go through round2().
    addResource(RESOURCE_IDS.TEMPUS, amount, quality);
    return amount;
}

function runAutomaticDryingRack(building, hours) {
    const batches = Math.min(
        Math.floor(hours),
        Math.floor(getResourceStackAmount(RESOURCE_IDS.ASS_HIDE))
    );
    if (batches <= 0) return 0;

    const quality = getBuildingQualityValue(building);
    consumeResourceAmount(RESOURCE_IDS.ASS_HIDE, batches);
    addResource(RESOURCE_IDS.DRY_ASS_HIDE, batches, quality);
    return batches;
}

function runAutomaticTanningTub(building, hours) {
    const batches = Math.min(
        Math.floor(hours),
        Math.floor(getResourceStackAmount(RESOURCE_IDS.DRY_ASS_HIDE) / 3),
        Math.floor(getResourceStackAmount(RESOURCE_IDS.ACORNS) / 1),
        Math.floor(getResourceStackAmount(RESOURCE_IDS.ASH) / 2)
    );
    if (batches <= 0) return 0;

    const quality = getBuildingQualityValue(building);
    consumeResourceAmount(RESOURCE_IDS.DRY_ASS_HIDE, batches * 3);
    consumeResourceAmount(RESOURCE_IDS.ACORNS, batches);
    consumeResourceAmount(RESOURCE_IDS.ASH, batches * 2);
    addResource(RESOURCE_IDS.LEATHER, batches * 5, quality);
    return batches * 5;
}

function runAutomaticMapleExtractor(building, today) {
    const rawLastDay = building.lastMapleDay;
    const lastDay = Number(rawLastDay);
    if (rawLastDay == null
        || !Number.isFinite(lastDay)
        || lastDay > today) {
        building.lastMapleDay = today;
        return 0;
    }
    if (today <= lastDay) return 0;

    const days = Math.min(
        today - lastDay,
        AUTOMATIC_BUILDING_MAX_CATCHUP_DAYS
    );
    building.lastMapleDay = today;

    const quality = getBuildingQualityValue(building);
    const amount = round2(quality * days);
    if (amount <= 0) return 0;

    addResource(RESOURCE_IDS.MAPLE_SIRUP, amount, quality);
    return amount;
}

// One hourly tick for every automatic building. Elapsed hours are computed
// from the instance stamp, so skipping a long stretch is one calculation, not
// one loop iteration per hour.
function processAutomaticBuildings() {
    if (!Array.isArray(buildings) || !buildings.length) return;
    if (typeof isTraveling === "function" && isTraveling()) return;

    const nowHour = getCurrentGameHourIndex();
    if (lastAutomaticBuildingTickHour === nowHour) return;

    const today = getCurrentGameDayIndex();
    const power = getAutomaticProductionPowerState();
    const summary = {
        fibers: 0,
        flour: 0,
        oil: 0,
        cloth: 0,
        dried: 0,
        leather: 0,
        sirup: 0,
        tempus: 0,
    };

    buildings.forEach(function (building) {
        if (!building || building.completed !== true || building.removed) {
            return;
        }
        if (!isAutomaticBuilding(building)) return;
        // Existing completed buildings stay operational; build checks decide
        // whether new locked buildings can be constructed.

        // Maple extractors are automatic but tick once per game day.
        if (building.defId === BUILDING_IDS.MAPLE_EXTRACTOR) {
            if (!isAutomaticBuildingEnabled(building)) {
                building.lastMapleDay = today;
                return;
            }
            summary.sirup += runAutomaticMapleExtractor(building, today);
            return;
        }

        const rawLastHour = building.lastProcessHour;
        const lastHour = Number(rawLastHour);
        if (rawLastHour == null
            || !Number.isFinite(lastHour)
            || lastHour > nowHour) {
            building.lastProcessHour = nowHour;
            return;
        }
        if (nowHour <= lastHour) return;

        const hours = Math.min(
            nowHour - lastHour,
            AUTOMATIC_BUILDING_MAX_CATCHUP_HOURS
        );
        building.lastProcessHour = nowHour;

        if (!isAutomaticBuildingEnabled(building)) return;

        const def = getBuildingDefinition(building.defId);
        const factor = def && def.kineticConsumption ? power.factor : 1;
        if (!(hours > 0)) return;

        if (building.defId === BUILDING_IDS.AUTO_SPINDLE) {
            summary.fibers += runAutomaticSpindle(building, hours, factor);
        } else if (building.defId === BUILDING_IDS.AUTO_MILLSTONE) {
            summary.flour += runAutomaticMillstone(building, hours, factor);
        } else if (building.defId === BUILDING_IDS.AUTO_OIL_PRESS) {
            summary.oil += runAutomaticOilPress(building, hours, factor);
        } else if (building.defId === BUILDING_IDS.AUTO_LOOM) {
            summary.cloth += runAutomaticLoom(building, hours, factor);
        } else if (building.defId === BUILDING_IDS.DRYING_RACK) {
            summary.dried += runAutomaticDryingRack(building, hours);
        } else if (building.defId === BUILDING_IDS.TANNING_TUB) {
            summary.leather += runAutomaticTanningTub(building, hours);
        } else if (building.defId === BUILDING_IDS.CLOCK) {
            summary.tempus += runAutomaticClock(building, hours, factor);
        }
    });

    lastAutomaticBuildingTickHour = nowHour;

    const parts = [];
    if (summary.fibers > 0) {
        parts.push(round2(summary.fibers) + " Fibers");
    }
    if (summary.flour > 0) {
        parts.push(round2(summary.flour) + " Flour");
    }
    if (summary.oil > 0) {
        parts.push(round2(summary.oil) + " Oil");
    }
    if (summary.cloth > 0) {
        parts.push(round2(summary.cloth) + " Linen cloth");
    }
    if (summary.dried > 0) {
        parts.push(round2(summary.dried) + " DryAssHide");
    }
    if (summary.leather > 0) {
        parts.push(round2(summary.leather) + " Leather");
    }
    if (summary.sirup > 0) {
        parts.push(round2(summary.sirup) + " Maple sirup");
    }
    if (summary.tempus > 0) {
        parts.push(formatAutomaticTempusAmount(summary.tempus) + " Tempus");
    }
    if (parts.length > 0 && typeof logMessage === "function") {
        logMessage("Automatic buildings produce " + parts.join(", ") + ".");
    }
}

// Offline bulk replay copies measured per-day gains instead of simulating each
// hour. Advancing the stamps to the replayed time keeps the next normal tick
// from producing the same period a second time.
function syncAutomaticBuildingTimers() {
    if (!Array.isArray(buildings)) return;

    const hour = getCurrentGameHourIndex();
    const day = getCurrentGameDayIndex();

    buildings.forEach(function (building) {
        if (!building || building.completed !== true) return;
        if (!isAutomaticBuilding(building)) return;

        if (building.defId === BUILDING_IDS.MAPLE_EXTRACTOR) {
            building.lastMapleDay = day;
            return;
        }
        building.lastProcessHour = hour;
    });

    lastAutomaticBuildingTickHour = hour;
}

function getBuildingRoomSpaceReward(building, def) {
    const baseReward = Number(def && def.roomSpaceReward) || 0;
    if (def && def.roomSpaceBonusFromQuality) {
        return round2(baseReward + Math.sqrt(getBuildingQualityValue(building)));
    }
    return baseReward;
}

function getBuildingRarityId(buildingOrQuality) {
    const quality = Math.max(0, getBuildingQualityValue(buildingOrQuality));
    const tier = Math.min(
        BUILDING_RARITY_ORDER.length - 1,
        Math.floor(quality / BUILDING_RARITY_QUALITY_STEP)
    );
    return BUILDING_RARITY_ORDER[tier];
}

function getBuildingRarityMultiplier(buildingOrQuality) {
    return getRarityMultiplier(getBuildingRarityId(buildingOrQuality));
}

// Campfire Hearthfire stacks: Quality * Rarity. Quality is the campfire's
// construction quality (including fractions), rarity is the numeric
// multiplier of its derived rarity tier.
function getCampfireStackCount(building) {
    if (!building
        || building.defId !== BUILDING_IDS.CAMPFIRE
        || !building.completed) {
        return 0;
    }

    return Math.max(
        0,
        round2(getBuildingQualityValue(building) * getBuildingRarityMultiplier(building))
    );
}

// The best completed campfire on the tile activates. "Best" means the one
// that grants the most Hearthfire stacks.
function getBestCampfireOnTile(tile) {
    const targetTile = tile || currentTile;
    if (!targetTile || !Array.isArray(targetTile.buildings)) return null;

    let bestBuilding = null;
    let bestStacks = 0;

    targetTile.buildings.forEach(function (building) {
        if (!building
            || building.defId !== BUILDING_IDS.CAMPFIRE
            || !building.completed) {
            return;
        }

        const stacks = getCampfireStackCount(building);
        if (stacks > bestStacks) {
            bestBuilding = building;
            bestStacks = stacks;
        }
    });

    return bestBuilding ? { building: bestBuilding, stacks: bestStacks } : null;
}

// Improvement resources are consumed one by one, so their quality target is
// the plain arithmetic mean of the current stacks (not weighted by amount).
function getImprovementResourceQuality(buildingOrDef) {
    const isBuilding = !!(buildingOrDef && buildingOrDef.defId);
    const def = isBuilding
        ? getBuildingDefinition(buildingOrDef.defId)
        : (buildingOrDef && buildingOrDef.id ? buildingOrDef : getBuildingDefinition(buildingOrDef));
    const cost = getBuildingImproveCost(def);
    if (!def || !cost) {
        return RESOURCE_DEFAULT_QUALITY;
    }

    // Buildings without material costs are improved through work alone.
    // Their target is one quality point above the current value.
    if (!Array.isArray(cost.resources) || !cost.resources.length) {
        const currentQuality = isBuilding
            ? getBuildingQualityValue(buildingOrDef)
            : getBuildingQuality(def);
        return round2(currentQuality + 1);
    }

    let totalQuality = 0;
    cost.resources.forEach(function (requirement) {
        const stack = resources ? resources[requirement.resourceId] : null;
        const rawQuality = stack ? Number(stack.quality) : RESOURCE_DEFAULT_QUALITY;
        totalQuality += Number.isFinite(rawQuality) && rawQuality > 0
            ? rawQuality
            : RESOURCE_DEFAULT_QUALITY;
    });

    return totalQuality / cost.resources.length;
}

// A skilled builder can use the full 10% step. If the skill is below the
// resource quality, the step is scaled down and the result stays closer to
// the quality before the improvement.
function getImprovementSkillFactor(buildingOrDef) {
    const def = buildingOrDef && buildingOrDef.defId
        ? getBuildingDefinition(buildingOrDef.defId)
        : (buildingOrDef && buildingOrDef.id ? buildingOrDef : getBuildingDefinition(buildingOrDef));
    if (!def) return 0;

    const targetQuality = getImprovementResourceQuality(buildingOrDef);
    if (targetQuality <= 0) return 0;

    const skillLevel = Math.max(0, getEffectiveLevel(def.skill) || 0);
    return Math.max(0, Math.min(1, skillLevel / targetQuality));
}

function getImprovedBuildingQuality(building) {
    if (!building) return RESOURCE_DEFAULT_QUALITY;

    const def = getBuildingDefinition(building.defId);
    const currentQuality = getBuildingQualityValue(building);
    const targetQuality = getImprovementResourceQuality(building);
    const difference = targetQuality - currentQuality;
    if (difference <= 0) return currentQuality;

    return currentQuality + difference * 0.1 * getImprovementSkillFactor(building);
}

function getImprovementCandidates(tile) {
    const targetTile = tile || currentTile;
    if (!targetTile || !Array.isArray(targetTile.buildings)) return [];

    return targetTile.buildings.filter(function (building) {
        if (!building || !building.completed) return false;

        // Crops and planted trees are improved by their own farming actions,
        // never by the building improvement system.
        if (isHarvestBuilding(building)) return false;

        const def = getBuildingDefinition(building.defId);
        if (!def || !getBuildingImproveCost(def)) return false;

        // Houses and mine entrances stay listed even when quality is maxed so
        // their basement/floor upgrades remain reachable.
        if (getBuildingUpgradeOptions(def).length > 1) return true;

        return getImprovementResourceQuality(building) > getBuildingQualityValue(building);
    });
}

function canImproveBuilding(building) {
    if (!building || !building.completed || !isBuildingOnCurrentTile(building)) return false;
    if (isHarvestBuilding(building)) return false;

    const def = getBuildingDefinition(building.defId);
    const cost = getBuildingImproveCost(def);
    if (!def || !cost) return false;
    if (getImprovementResourceQuality(building) <= getBuildingQualityValue(building)) return false;

    return cost.resources.every(function (requirement) {
        return getBuildingResourceAmount(requirement.resourceId) >= requirement.amount;
    });
}

// Production buildings create output without a manual action: the hourly
// automatic producers (def.automatic, which consume KineticPower) and the
// wheels that generate KineticPower (def.kineticPower). Utility furniture and
// power consumers that produce nothing are not included.
function isProductionBuilding(buildingOrDef) {
    if (!buildingOrDef) return false;
    const def = buildingOrDef.defId
        ? getBuildingDefinition(buildingOrDef.defId)
        : (buildingOrDef.id ? buildingOrDef : getBuildingDefinition(buildingOrDef));
    return !!(def && (def.automatic === true || def.kineticPower));
}

function getCompletedProductionBuildings(tile) {
    const targetTile = tile || currentTile;
    if (!targetTile || !Array.isArray(targetTile.buildings)) return [];

    return targetTile.buildings
        .filter(function (building) {
            return !!building && building.completed === true && isProductionBuilding(building);
        })
        .sort(function (a, b) {
            return (Number(a.uid) || 0) - (Number(b.uid) || 0);
        });
}

function hasCompletedProductionBuilding(tile) {
    return getCompletedProductionBuildings(tile).length > 0;
}

// Candidates share the normal Build -> Improve rules: completed, non-harvest,
// with a real improvement cost and quality below the resource quality target.
function getProductionBuildingImprovementCandidates(tile) {
    return getImprovementCandidates(tile)
        .filter(isProductionBuilding)
        .sort(function (a, b) {
            return (Number(a.uid) || 0) - (Number(b.uid) || 0);
        });
}

// Returns the next production building in uid order after `afterUid`, wrapping
// at the end, that can actually pay the normal improvement cost. Unaffordable
// buildings are skipped so one empty resource stack does not block the cycle.
function getNextProductionBuildingImprovement(tile, afterUid) {
    const candidates = getProductionBuildingImprovementCandidates(tile);
    if (!candidates.length) return null;

    let startIndex = 0;
    if (afterUid != null) {
        const nextIndex = candidates.findIndex(function (building) {
            return Number(building.uid) > Number(afterUid);
        });
        if (nextIndex !== -1) startIndex = nextIndex;
    }

    for (let offset = 0; offset < candidates.length; offset++) {
        const candidate = candidates[(startIndex + offset) % candidates.length];
        if (canImproveBuilding(candidate)) return candidate;
    }
    return null;
}

function canBuildBuilding(def) {
    if (!def || !currentTile) return false;
    if (!isBuildingUnlocked(def)) return false;
    if (!isCurrentTileAllowedForBuilding(def)) return false;
    if (def.requiresWater && !hasCurrentTileBuildingWater()) return false;
    if (def.maxPerTile != null && Array.isArray(currentTile.buildings)) {
        const builtCount = currentTile.buildings.filter(function (building) {
            return !!building && building.defId === def.id && !building.removed;
        }).length;
        if (builtCount >= Math.max(0, Number(def.maxPerTile) || 0)) {
            return false;
        }
    }
    if (getCurrentTileEmptySpace() < (def.emptySpace || 0)) return false;
    if (getCurrentTileRoomSpace() < (def.roomSpace || 0)) return false;
    if (getCharacterDiggingPower() < (Number(def.requiredDiggingPower) || 0)) {
        return false;
    }
    if (getCharacterChoppingPower() < (Number(def.requiredChoppingPower) || 0)) {
        return false;
    }
    if ((Number(def.requiredCarpentryLevel) || 0) > 0
        && getEffectiveLevel("carpentry") < def.requiredCarpentryLevel) {
        return false;
    }
    if ((Number(def.requiredDiggingLevel) || 0) > 0
        && getEffectiveLevel("digging") < def.requiredDiggingLevel) {
        return false;
    }
    if ((Number(def.requiredCallOfNatureLevel) || 0) > 0
        && getEffectiveLevel("callofnature") < def.requiredCallOfNatureLevel) {
        return false;
    }
    if ((Number(def.requiredClockworksLevel) || 0) > 0
        && getEffectiveLevel("clockworks") < def.requiredClockworksLevel) {
        return false;
    }
    if ((Number(def.manaCost) || 0) > (Number(player && player.mana) || 0)) {
        return false;
    }
    if ((Number(def.requiredTreeCount) || 0) > 0
        && getCurrentTileTreeCount() < def.requiredTreeCount) {
        return false;
    }

    if (Array.isArray(def.spaceElementRequirements)
        && def.spaceElementRequirements.some(function (requirement) {
            return getCurrentTileSpaceElementAmount(requirement.element)
                < requirement.amount;
        })) {
        return false;
    }

    return getBuildingBuildRequirements(def).every(function (requirement) {
        return getBuildingResourceAmount(requirement.resourceId) >= requirement.amount;
    });
}

function getBuildingActionId(building) {
    return "build:" + building.uid;
}

function isBuildingOnCurrentTile(building) {
    return !!building
        && !!currentTile
        && building.x === currentTile.x
        && building.y === currentTile.y;
}

function isUnfinishedBuildingOnCurrentTile(building) {
    return isBuildingOnCurrentTile(building)
        && !building.completed
        && building.workPoints > 0;
}

function getCurrentTileBuildings() {
    if (!currentTile) return [];
    if (!Array.isArray(currentTile.buildings)) currentTile.buildings = [];
    return currentTile.buildings;
}

function attachBuildingsToTile(tile) {
    if (!tile) return [];
    if (!Array.isArray(tile.buildings)) tile.buildings = [];

    tile.buildings = buildings.filter(function (building) {
        return building.x === tile.x && building.y === tile.y;
    });
    return tile.buildings;
}

function attachBuildingsToCurrentTile() {
    return attachBuildingsToTile(currentTile);
}

function refreshMapCoordinates(force) {
    if (!window.mapView || typeof window.mapView.refreshCoordinates !== "function") return;

    const apply = function () {
        if (mapCoordinatesRefreshTimer) {
            clearTimeout(mapCoordinatesRefreshTimer);
            mapCoordinatesRefreshTimer = null;
        }
        lastMapCoordinatesRefresh = Date.now();
        window.mapView.refreshCoordinates();
        if (typeof window.mapView.refresh === "function") {
            window.mapView.refresh();
        }
    };

    if (force) {
        apply();
        return;
    }

    // Construction updates the progress every tick, so throttle the DOM write
    // but keep a trailing update so the final percentage is never lost.
    const elapsed = Date.now() - lastMapCoordinatesRefresh;
    if (elapsed >= 250) {
        apply();
        return;
    }

    if (!mapCoordinatesRefreshTimer) {
        mapCoordinatesRefreshTimer = setTimeout(apply, 250 - elapsed);
    }
}

function getBuildingWorkPerSecond(buildingOrDef) {
    const def = buildingOrDef && buildingOrDef.defId
        ? getBuildingDefinition(buildingOrDef.defId)
        : buildingOrDef;
    if (!def) return 0;

    const averageStat = (
        getEffectiveLevel("agi")
        + getEffectiveLevel("vit")
        + getEffectiveLevel("int")
    ) / 3;
    const skillLevel = getEffectiveLevel(def.skill);
    const weatherMultiplier = typeof getGameWeatherActionMultiplier === "function"
        ? getGameWeatherActionMultiplier("build")
        : 1;
    const coldMultiplier = typeof getCatchedColdActionMultiplier === "function"
        ? getCatchedColdActionMultiplier()
        : 1;
    const shakingMultiplier = typeof getEarthShakingActionMultiplier === "function"
        ? getEarthShakingActionMultiplier()
        : 1;
    return Math.max(0, averageStat * skillLevel * weatherMultiplier
        * coldMultiplier * shakingMultiplier);
}

function getBestCompletedBuildingQuality(defId, tile) {
    const targetTile = tile || currentTile;
    if (!targetTile || !Array.isArray(targetTile.buildings)) return null;

    let bestQuality = null;
    targetTile.buildings.forEach(function (building) {
        if (!building || building.defId !== defId || !building.completed) return;

        const rawQuality = Number(building.quality);
        const quality = Number.isFinite(rawQuality) && rawQuality > 0
            ? rawQuality
            : RESOURCE_DEFAULT_QUALITY;

        if (bestQuality === null || quality > bestQuality) {
            bestQuality = quality;
        }
    });

    return bestQuality;
}

// Completed wheels add KineticPower to their tile. The value is derived from
// the building definitions and current quality, so improving or damaging a
// wheel updates the tile without a separate stored accumulator.
const KINETIC_POWER_ELEMENT = "KineticPower";

function getBuildingKineticPower(building) {
    if (!building || building.completed !== true) return 0;

    const def = getBuildingDefinition(building.defId);
    const rates = def && def.kineticPower;
    if (!rates) return 0;

    const quality = getBuildingQualityValue(building);
    const base = Math.max(0, Number(rates.base) || 0);
    const perQuality = Math.max(0, Number(rates.perQuality) || 0);
    return round2(base + perQuality * quality);
}

// Sum every completed KineticPower provider on one tile. The global building
// list is authoritative, with the tile list kept as a fallback for early
// startup states.
function getTileKineticPower(tile) {
    if (!tile) return 0;

    const x = Math.trunc(Number(tile.x));
    const y = Math.trunc(Number(tile.y));
    let list = [];

    if (Number.isFinite(x) && Number.isFinite(y) && Array.isArray(buildings)) {
        list = buildings.filter(function (building) {
            return building && building.x === x && building.y === y;
        });
    } else if (Array.isArray(tile.buildings)) {
        list = tile.buildings;
    }

    return round2(list.reduce(function (sum, building) {
        return sum + getBuildingKineticPower(building);
    }, 0));
}

function syncTileKineticPower(tile) {
    if (!tile || !tile.space) return 0;

    const total = getTileKineticPower(tile);
    if (total > 0) {
        tile.space[KINETIC_POWER_ELEMENT] = total;
    } else if (Object.prototype.hasOwnProperty.call(tile.space, KINETIC_POWER_ELEMENT)) {
        delete tile.space[KINETIC_POWER_ELEMENT];
    }
    return total;
}

function getBigGrindingStoneQuality(tile) {
    return getBestCompletedBuildingQuality(
        BUILDING_IDS.BIG_GRINDING_STONE,
        tile
    );
}

function hasBigGrindingStone(tile) {
    return getBigGrindingStoneQuality(tile) !== null;
}

function getOilPressQuality(tile) {
    return getBestCompletedBuildingQuality(
        BUILDING_IDS.OIL_PRESS,
        tile
    );
}

function hasOilPress(tile) {
    return getOilPressQuality(tile) !== null;
}

function getLoomQuality(tile) {
    return getBestCompletedBuildingQuality(
        BUILDING_IDS.LOOM,
        tile
    );
}

function hasLoom(tile) {
    return getLoomQuality(tile) !== null;
}

function getTargetDummyBuilding(tile) {
    const targetTile = tile || currentTile;
    if (!targetTile || !Array.isArray(targetTile.buildings)) return null;

    let bestBuilding = null;
    targetTile.buildings.forEach(function (building) {
        if (!building || building.defId !== BUILDING_IDS.TARGET_DUMMY
            || !building.completed) {
            return;
        }
        if (!bestBuilding
            || getBuildingQualityValue(building)
                > getBuildingQualityValue(bestBuilding)) {
            bestBuilding = building;
        }
    });

    return bestBuilding;
}

function getTargetDummyQuality(tile) {
    const building = getTargetDummyBuilding(tile);
    return building ? getBuildingQualityValue(building) : null;
}

function hasTargetDummy(tile) {
    return getTargetDummyBuilding(tile) !== null;
}

function getTargetDummyLevel(tile) {
    const quality = getTargetDummyQuality(tile);
    return quality === null ? 0 : Math.max(1, Math.floor(quality));
}

function getDreamCatcherQuality(tile) {
    return getBestCompletedBuildingQuality(
        BUILDING_IDS.DREAM_CATCHER,
        tile
    );
}

function getDreamCatcherSleepEventMultiplier(tile) {
    const quality = getDreamCatcherQuality(tile);
    return quality === null ? 1 : 1 + Math.max(0, Number(quality) || 0);
}

// Completed BookCases anywhere on the map stack their Research bonus.
function getBookCaseResearchMultiplier() {
    let multiplier = 1;
    if (typeof buildings === "undefined" || !Array.isArray(buildings)) {
        return multiplier;
    }

    buildings.forEach(function (building) {
        if (!building || !building.completed || building.removed
            || building.defId !== BUILDING_IDS.BOOKCASE) {
            return;
        }
        multiplier += 1.2 + 0.05 * getBuildingQualityValue(building);
    });

    return multiplier;
}

// Any completed building tagged SleepingPlace can improve sleep quality.
// Every candidate grants +1 + (BuildingQuality / its divisor); only the
// single largest bonus on the tile applies.
function getSleepQualityBuildingBonus(tile) {
    const targetTile = tile || currentTile;
    if (!targetTile || !Array.isArray(targetTile.buildings)) return 0;

    let bestBonus = 0;
    targetTile.buildings.forEach(function (building) {
        if (!building || !building.completed) return;

        const def = getBuildingDefinition(building.defId);
        if (!def || !hasBuildingTag(def, "SleepingPlace")) return;

        const divisor = Number(def.sleepQualityDivisor);
        if (!Number.isFinite(divisor) || divisor <= 0) return;

        const bonus = (1 + getBuildingQualityValue(building) / divisor)
            * Math.max(0, Number(def.sleepQualityMultiplier) || 1);
        if (bonus > bestBonus) {
            bestBonus = bonus;
        }
    });

    return bestBonus;
}

// Only the single completed SittingPlace building with the largest quality
// bonus on the tile applies. Its quality percentage is used both for stamina
// regeneration and for the FeastModifier.
function getBestSittingPlaceBuilding(tile) {
    const targetTile = tile || currentTile;
    if (!targetTile || !Array.isArray(targetTile.buildings)) return null;

    let bestBuilding = null;
    let bestQuality = -1;

    targetTile.buildings.forEach(function (building) {
        if (!building || !building.completed) return;

        const def = getBuildingDefinition(building.defId);
        if (!def || !hasBuildingTag(def, "SittingPlace")) return;

        const quality = getBuildingQualityValue(building);
        if (quality > bestQuality) {
            bestBuilding = building;
            bestQuality = quality;
        }
    });

    return bestBuilding;
}

function getSittingPlaceBonus(tile) {
    const building = getBestSittingPlaceBuilding(tile);
    return building ? getBuildingQualityValue(building) : 0;
}

function getFeastModifier(tile) {
    const sittingBonus = getSittingPlaceBonus(tile);
    const equipmentBonus = typeof getEquippedFeastModifierTotal === "function"
        ? getEquippedFeastModifierTotal()
        : 0;
    return round2(sittingBonus + equipmentBonus);
}

function getSittingPlaceStaminaRegenMultiplier(tile) {
    return 1 + getSittingPlaceBonus(tile) / 100;
}

// House powers come from completed buildings on the current tile. Every
// matching completed building contributes its base value plus its quality
// scaling. Smelter, Stone kiln and Campfire all supply Cooking power; other
// buildings may add more types later.
function getHousePowerTotal(type, tile) {
    const targetTile = tile || currentTile;
    if (!targetTile || !Array.isArray(targetTile.buildings)) return 0;

    let total = 0;

    targetTile.buildings.forEach(function (building) {
        if (!building || !building.completed) return;

        const def = getBuildingDefinition(building.defId);
        if (!def || !Array.isArray(def.housePowers)) return;

        const quality = getBuildingQualityValue(building);
        def.housePowers.forEach(function (power) {
            if (!power || power.type !== type) return;
            total += (Number(power.base) || 0)
                + (Number(power.perQuality) || 0) * quality;
        });
    });

    return round2(total);
}

function getCharacterHousePower(type, tile) {
    const buildingPower = getHousePowerTotal(type, tile);
    if (type !== "cooking") return buildingPower;

    // Cooking pots and other equipped cookware add their Cooking power on top
    // of the power supplied by completed buildings on the current tile.
    const itemPower = typeof getEquippedStatBonus === "function"
        ? getEquippedStatBonus("cookingPower")
        : 0;
    return round2(buildingPower + itemPower);
}

// Only the best completed WorkBench on the tile applies. Production action
// efficiency is multiplied by 1 + 0.2 * BuildingQuality.
function getWorkBenchProductionMultiplier(tile) {
    const bestQuality = getBestCompletedBuildingQuality(BUILDING_IDS.WORKBENCH, tile);
    if (bestQuality === null) return 1;
    return Math.max(0, 1 + 0.2 * bestQuality);
}

function removeBuildingInstance(building) {
    if (!building) return;

    const worldIndex = buildings.indexOf(building);
    if (worldIndex !== -1) buildings.splice(worldIndex, 1);

    if (currentTile && Array.isArray(currentTile.buildings)) {
        const tileIndex = currentTile.buildings.indexOf(building);
        if (tileIndex !== -1) currentTile.buildings.splice(tileIndex, 1);
    }

    building.removed = true;
    markBuildingsChanged();

    if (currentTile
        && currentTile.x === building.x
        && currentTile.y === building.y) {
        syncTileKineticPower(currentTile);
    }

    // The construction action is still running at this point, so remove it
    // after runActiveActions finishes iterating.
    setTimeout(function () {
        if (typeof pruneBuildingActions === "function") {
            pruneBuildingActions();
        }
        if (typeof refreshActionButtons === "function") {
            refreshActionButtons();
        }
    }, 0);
}

function applyBuildingCompletion(building) {
    const def = building ? getBuildingDefinition(building.defId) : null;
    if (!def) return;

    if (isHarvestBuilding(building)) {
        if (building.cropResourceId == null) {
            building.cropResourceId = getBuildingHarvestResourceId(building);
        }
        building.farmRipe = false;
    }

    // Every automatic building keeps one in-game hour stamp. A newly finished
    // building starts counting from the current hour instead of replaying the
    // hours it spent under construction.
    if (isAutomaticBuilding(building)) {
        building.autoEnabled = building.autoEnabled !== false;
        if (building.defId === BUILDING_IDS.MAPLE_EXTRACTOR) {
            if (!Number.isFinite(Number(building.lastMapleDay))) {
                building.lastMapleDay = getCurrentGameDayIndex();
            }
        } else if (!Number.isFinite(Number(building.lastProcessHour))) {
            building.lastProcessHour = getCurrentGameHourIndex();
        }
    }

    // Effects are deliberately applied only here, after workPoints reach zero.
    // Campfire has none yet, so this is currently just the completion gate.
    const roomSpaceReward = getBuildingRoomSpaceReward(building, def);
    if (roomSpaceReward > 0 && !building.roomSpaceApplied) {
        if (!currentTile.space) currentTile.space = { EmptySpace: 1000, RoomSpace: 0 };
        currentTile.space.RoomSpace = round2(
            (Number(currentTile.space.RoomSpace) || 0) + roomSpaceReward
        );
        building.roomSpaceApplied = true;
    }

    const completionEmptySpace = Math.max(
        0,
        Number(def.completionEmptySpace) || 0
    );
    if (completionEmptySpace > 0) {
        if (!currentTile.space) currentTile.space = { EmptySpace: 1000, RoomSpace: 0 };
        currentTile.space.EmptySpace = round2(
            (Number(currentTile.space.EmptySpace) || 0) + completionEmptySpace
        );
    }

    if (Array.isArray(def.effects)) {
        def.effects.forEach(function (effect) {
            if (effect && typeof effect.apply === "function") {
                effect.apply(building, currentTile);
            }
        });
    }

    syncTileKineticPower(currentTile);

    if (def.removeOnCompletion) {
        removeBuildingInstance(building);
    }

    refreshMapCoordinates(true);
}

function runBuildingProduction(building, diff) {
    if (!building || building.completed) return;
    if (!isBuildingOnCurrentTile(building)) return;

    const seconds = Number(diff) || 0;
    if (seconds <= 0) return;

    const def = getBuildingDefinition(building.defId);
    if (!def) return;

    const work = getBuildingWorkPerSecond(building) * seconds;
    if (work <= 0) return;

    building.workPoints = Math.max(0, building.workPoints - work);
    refreshMapCoordinates();

    if (player && player[def.skill] && typeof player[def.skill].addexp === "function") {
        player[def.skill].addexp(work * BUILDING_SKILL_EXP_PER_WORKPOINT);
    }

    // Infrastructure and housing projects also train Architecture. A project
    // whose own skill is Architecture already gained that exp above.
    if (player && player.architecture
        && typeof player.architecture.addexp === "function"
        && def.skill !== "architecture"
        && (def.category === BUILDINGS_CATEGORY.id
            || def.category === HOUSES_CATEGORY.id)) {
        player.architecture.addexp(work * BUILDING_SKILL_EXP_PER_WORKPOINT);
    }

    if (building.workPoints <= 0) {
        building.workPoints = 0;
        building.completed = true;
        markBuildingsChanged();
        if (typeof noteAchievementEvent === "function") {
            noteAchievementEvent("buildingCompleted", {
                buildingId: building.defId,
            });
        }
        applyBuildingCompletion(building);
        if (typeof refreshBuildingInstanceRows === "function") {
            refreshBuildingInstanceRows();
        }
        if (typeof renderBuildingsPanels === "function") {
            renderBuildingsPanels();
        }
        if (typeof renderHousesPanels === "function") {
            renderHousesPanels();
        }
        if (typeof renderFurniturePanels === "function") {
            renderFurniturePanels();
        }
        if (typeof renderImprovePanels === "function") {
            renderImprovePanels();
        }
    }
}

function ripenFarmCropsForNewMonth() {
    let changed = 0;
    buildings.forEach(function (building) {
        if (!building
            || !isHarvestBuilding(building)
            || !building.completed
            || building.farmRipe === true) {
            return;
        }
        building.farmRipe = true;
        changed += 1;
    });

    if (changed > 0) {
        if (typeof renderBuildingsPanels === "function") {
            renderBuildingsPanels();
        }
        if (typeof refreshMapCoordinates === "function") {
            refreshMapCoordinates(true);
        }
    }
    return changed;
}

function createBuildingAction(building) {
    const def = getBuildingDefinition(building.defId);

    return {
        id: getBuildingActionId(building),
        label: "build " + def.name,
        description: function () {
            return "Build " + def.name + " at " + building.x + ", " + building.y + "."
                + "<br>WorkPoints: " + round2(building.workPoints) + " / " + def.workPoints
                + "<br>Construction speed: " + round2(getBuildingWorkPerSecond(building))
                + " WorkPoints per second."
                + "<br>Only buildings on the current tile can be built.";
        },
        kind: ACTION_KIND.Timed,
        initialState: Activity.Idle,
        startMessage: "You start building " + def.name + ".",
        stopMessage: "You stop building " + def.name + ".",
        completeMessage: def.name + " is complete.",
        isVisible: function () {
            return isUnfinishedBuildingOnCurrentTile(building);
        },
        isComplete: function () {
            return building.completed || building.workPoints <= 0;
        },
        run: function (diff) {
            runBuildingProduction(building, diff);
        },
    };
}

function registerBuildingAction(building) {
    const actionId = getBuildingActionId(building);
    if (ACTIONS_BY_ID[actionId]) return false;

    const action = createBuildingAction(building);
    ACTIONS.push(action);
    ACTIONS_BY_ID[actionId] = action;
    buildingActions[actionId] = building;
    actionStates[actionId] = Activity.Idle;
    actionVisibility[actionId] = false;
    return true;
}

function removeBuildingAction(actionId, keepHistory) {
    const index = ACTIONS.findIndex(function (action) {
        return action.id === actionId;
    });
    if (index !== -1) ACTIONS.splice(index, 1);

    delete ACTIONS_BY_ID[actionId];
    delete actionStates[actionId];
    delete actionVisibility[actionId];
    delete buildingActions[actionId];

    const button = getActionButton(actionId);
    if (button) button.remove();

    if (!keepHistory && Array.isArray(previousTimedActionIds)) {
        previousTimedActionIds = previousTimedActionIds.filter(function (id) {
            return id !== actionId;
        });
    }
}

function clearBuildingActions() {
    Object.keys(buildingActions).forEach(function (actionId) {
        removeBuildingAction(actionId, true);
    });
}

function pruneBuildingActions() {
    Object.keys(buildingActions).forEach(function (actionId) {
        const building = buildingActions[actionId];
        if (actionStates[actionId] === Activity.Active) return;
        if (!building
            || building.completed
            || building.workPoints <= 0
            || !isBuildingOnCurrentTile(building)) {
            removeBuildingAction(actionId);
        }
    });
}

function refreshBuildingActions() {
    pruneBuildingActions();

    let added = false;
    getCurrentTileBuildings().forEach(function (building) {
        if (building.completed || building.workPoints <= 0) return;
        if (registerBuildingAction(building)) added = true;
    });

    if (added) refreshActionButtons();
}

function serializeBuildings() {
    return buildings.map(function (building) {
        return {
            uid: building.uid,
            defId: building.defId,
            x: building.x,
            y: building.y,
            workPoints: round2(building.workPoints),
            completed: building.completed === true,
            quality: round2(building.quality),
            roomSpaceApplied: building.roomSpaceApplied === true,
            upgradeLevels: {
                [BUILDING_UPGRADE_IDS.ESTABLISH_BASEMENT]:
                    getBuildingUpgradeLevel(building, BUILDING_UPGRADE_IDS.ESTABLISH_BASEMENT),
                [BUILDING_UPGRADE_IDS.EXPAND_BASEMENT]:
                    getBuildingUpgradeLevel(building, BUILDING_UPGRADE_IDS.EXPAND_BASEMENT),
                [BUILDING_UPGRADE_IDS.ADD_FLOOR]:
                    getBuildingUpgradeLevel(building, BUILDING_UPGRADE_IDS.ADD_FLOOR),
                [BUILDING_UPGRADE_IDS.GROW_MORE_ROOMS]:
                    getBuildingUpgradeLevel(building, BUILDING_UPGRADE_IDS.GROW_MORE_ROOMS),
            },
            selectedUpgrade: getBuildingSelectedUpgradeId(building),
            selectedUpgradeMetalSheetId: getBuildingUpgradeMetalSheetId(building),
            lastMapleDay: Number.isFinite(Number(building.lastMapleDay))
                ? Number(building.lastMapleDay)
                : null,
            lastProcessHour: Number.isFinite(Number(building.lastProcessHour))
                ? Number(building.lastProcessHour)
                : null,
            cropResourceId: Number.isFinite(Number(building.cropResourceId))
                ? Number(building.cropResourceId)
                : null,
            farmRipe: building.farmRipe === true,
            autoEnabled: building.autoEnabled !== false,
        };
    });
}

function restoreBuildings(savedBuildings) {
    clearBuildingActions();
    buildings = [];
    nextBuildingUid = 1;
    lastAutomaticBuildingTickHour = null;

    (Array.isArray(savedBuildings) ? savedBuildings : []).forEach(function (saved) {
        if (!saved) return;

        const def = getBuildingDefinition(saved.defId);
        const x = Number(saved.x);
        const y = Number(saved.y);
        if (!def || !Number.isFinite(x) || !Number.isFinite(y)) return;

        const rawUid = Number(saved.uid);
        const uid = Number.isInteger(rawUid) && rawUid > 0 ? rawUid : nextBuildingUid;
        nextBuildingUid = Math.max(nextBuildingUid, uid + 1);

        const rawWork = Number(saved.workPoints);
        const workPoints = Number.isFinite(rawWork)
            ? Math.max(0, Math.min(def.workPoints, rawWork))
            : def.workPoints;
        const completed = saved.completed === true || workPoints <= 0;
        const rawQuality = Number(saved.quality);
        const quality = Number.isFinite(rawQuality) && rawQuality > 0
            ? rawQuality
            : RESOURCE_DEFAULT_QUALITY;

        const building = {
            uid: uid,
            defId: def.id,
            x: x,
            y: y,
            workPoints: completed ? 0 : workPoints,
            completed: completed,
            quality: quality,
            roomSpaceApplied: saved.roomSpaceApplied === true || completed,
            upgradeLevels: normalizeBuildingUpgradeLevels(saved.upgradeLevels, def),
            selectedUpgrade: normalizeSelectedBuildingUpgrade(saved.selectedUpgrade, def),
            selectedUpgradeMetalSheetId: normalizeBuildingUpgradeMetalSheetId(
                saved.selectedUpgradeMetalSheetId
            ),
            lastMapleDay: Number.isFinite(Number(saved.lastMapleDay))
                ? Number(saved.lastMapleDay)
                : null,
            lastProcessHour: Number.isFinite(Number(saved.lastProcessHour))
                ? Number(saved.lastProcessHour)
                : null,
            cropResourceId: Number.isFinite(Number(saved.cropResourceId))
                ? Number(saved.cropResourceId)
                : null,
            farmRipe: saved.farmRipe === true,
            // Old saves predate automation switches and default to enabled.
            autoEnabled: saved.autoEnabled !== false,
        };

        buildings.push(building);
        if (!completed) registerBuildingAction(building);
    });

    attachBuildingsToCurrentTile();
    markBuildingsChanged();
    refreshMapCoordinates(true);
}

// --- build interface -------------------------------------------------------

function createBuildPanelTitle(text) {
    const title = document.createElement("div");
    title.className = "craftpanel-title";
    title.innerText = text;
    return title;
}

function ensureBuildPanel() {
    const place = document.getElementById(BUILDING_CATEGORY.placeholderId);
    if (!place) return false;

    if (!document.getElementById("buildinglist")) {
        place.innerHTML = "";

        const list = document.createElement("div");
        list.className = "craftlist";
        list.id = "buildinglist";

        const description = document.createElement("div");
        description.className = "craftdescription";
        description.id = "buildingdescription";

        const details = document.createElement("div");
        details.className = "craftdetails";
        details.id = "buildingdetails";

        place.appendChild(list);
        place.appendChild(description);
        place.appendChild(details);
    }

    return true;
}

function renderBuildList() {
    const list = document.getElementById("buildinglist");
    if (!list) return;

    list.innerHTML = "";

    const group = document.createElement("div");
    group.className = "habitcategory craftcategory";

    const groupTitle = document.createElement("div");
    groupTitle.className = "habitcategorytitle";
    groupTitle.innerText = BUILDING_CATEGORY.name;
    group.appendChild(groupTitle);

    const defs = Object.keys(BUILDING_DEFS).map(getBuildingDefinition).filter(function (def) {
        return def && def.category === BUILDING_CATEGORY.id && (showSpoilers === true || isBuildingUnlocked(def));
    });

    if (!defs.length) {
        const empty = document.createElement("div");
        empty.className = "craftempty";
        empty.innerText = "Nothing to build here yet.";
        group.appendChild(empty);
        list.appendChild(group);
        return;
    }

    const buildingList = document.createElement("ul");
    buildingList.className = "habitlist";

    defs.forEach(function (def) {
        const item = document.createElement("li");
        item.className = "habititem craftrecipe";
        item.id = "buildingrecipe-" + def.id;
        item.dataset.buildingId = def.id;
        item.classList.toggle("selected", def.id === selectedBuildingId);
        item.classList.toggle("unavailable", !canBuildBuilding(def));

        const switchElement = document.createElement("span");
        switchElement.className = "habitswitch";
        switchElement.setAttribute(
            "data-tooltip",
            def.name + "<br>WorkPoints: " + def.workPoints
        );

        const slider = document.createElement("span");
        slider.className = "habitslider";

        const name = document.createElement("span");
        name.className = "habitname";
        name.innerText = def.name;

        switchElement.appendChild(slider);
        switchElement.appendChild(name);
        item.appendChild(switchElement);
        item.addEventListener("click", function () {
            selectedBuildingId = def.id;
            renderBuildPanels();
        });

        buildingList.appendChild(item);
    });

    group.appendChild(buildingList);
    list.appendChild(group);
}

function createBuildResourceRow(def, requirement) {
    const resourceDefinition = RESOURCE_DEFS[requirement.resourceId];
    if (!resourceDefinition) return null;

    const have = getBuildingResourceAmount(requirement.resourceId);
    const row = document.createElement("div");
    row.className = "craftresource " + (have >= requirement.amount ? "enough" : "missing");
    row.dataset.buildResource = requirement.resourceId;
    row.setAttribute("data-tooltip", resourceDefinition.description);

    row.appendChild(createItemImage(resourceDefinition.name, "craftresourceicon"));

    const name = document.createElement("span");
    name.className = "craftresource-name";
    name.innerText = resourceDefinition.name;

    const amount = document.createElement("span");
    amount.className = "craftresource-amount";
    amount.innerText = round2(have) + " / " + requirement.amount;

    row.appendChild(name);
    row.appendChild(amount);
    return row;
}

function createBuildValueRow(label, value, dataKey) {
    const row = document.createElement("div");
    row.className = "craftresource";
    if (dataKey) row.dataset.buildRequirement = dataKey;

    const name = document.createElement("span");
    name.className = "craftresource-name";
    name.innerText = label;

    const amount = document.createElement("span");
    amount.className = "craftresource-amount";
    amount.innerText = value;

    row.appendChild(name);
    row.appendChild(amount);
    return row;
}

const BUILDING_TILE_TYPE_LABELS = Object.freeze({
    89: "Autumn Forest",
    90: "Elven Forest",
});

// Elven Forest is worldgen tile type 90. The elves only permit their own
// canopy homes there: every other HOUSE is blocked, along with the listed
// infrastructure projects that would cut into the forest floor or the wind.
const ELVEN_FOREST_TILE_TYPE_ID = 90;
const ELVEN_FOREST_FORBIDDEN_BUILDING_IDS = Object.freeze([
    BUILDING_IDS.WIND_WHEEL,
    BUILDING_IDS.WATER_WHEEL,
    BUILDING_IDS.PREPARE_FOUNDATIONS,
    BUILDING_IDS.FARM_CROP,
]);

function getBuildingRequiredTileLabel(def) {
    if (!def || !Array.isArray(def.requiredTileTypeIds)) return "";
    return def.requiredTileTypeIds.map(function (typeId) {
        return BUILDING_TILE_TYPE_LABELS[Number(typeId)]
            || ("Tile " + typeId);
    }).join(" / ");
}

function isElvenForestTile(tile) {
    const target = tile || (typeof currentTile !== "undefined" ? currentTile : null);
    return !!target && Number(target.type) === ELVEN_FOREST_TILE_TYPE_ID;
}

// Cut Tree is forbidden on Elven Forest for manual, automatic and behaviour
// starts. Engine.js and behavior.js call this shared gate at runtime.
function isCutTreeAllowedOnTile(tile) {
    return !isElvenForestTile(tile);
}

function getElvenForestBuildingRestriction(def, tile) {
    if (!isElvenForestTile(tile)) return "";
    if (!def) return "Only A tree house can be built on Elven Forest.";
    if (def.category === HOUSES_CATEGORY.id
        && def.id !== BUILDING_IDS.A_TREE_HOUSE) {
        return "Only A tree house can be built on Elven Forest.";
    }
    if (ELVEN_FOREST_FORBIDDEN_BUILDING_IDS.indexOf(def.id) !== -1) {
        return def.name + " cannot be built on Elven Forest.";
    }
    return "";
}

function isCurrentTileAllowedForBuilding(def) {
    if (!def) return true;
    if (getElvenForestBuildingRestriction(def, currentTile)) return false;
    if (!Array.isArray(def.requiredTileTypeIds)
        || !def.requiredTileTypeIds.length) {
        return true;
    }
    if (!currentTile) return false;
    return def.requiredTileTypeIds.indexOf(Number(currentTile.type)) !== -1;
}

function hasCurrentTileBuildingWater() {
    return typeof hasWaterOnCurrentTile === "function"
        ? hasWaterOnCurrentTile()
        : false;
}

function appendBuildTileRequirementRows(container, def) {
    if (!container || !def) return;

    if (Array.isArray(def.requiredTileTypeIds)
        && def.requiredTileTypeIds.length) {
        const allowed = isCurrentTileAllowedForBuilding(def);
        const label = getBuildingRequiredTileLabel(def);
        const row = createBuildValueRow(
            "Tile type",
            allowed ? label : "Requires " + label,
            "tileType"
        );
        row.classList.add(allowed ? "enough" : "missing");
        container.appendChild(row);
    }

    if (def.requiresWater) {
        const hasWater = hasCurrentTileBuildingWater();
        const row = createBuildValueRow(
            "Water",
            hasWater ? "Yes" : "No",
            "water"
        );
        row.classList.add(hasWater ? "enough" : "missing");
        container.appendChild(row);
    }
}

function refreshBuildTileRequirementRows(container, def) {
    if (!container || !def) return;

    if (Array.isArray(def.requiredTileTypeIds)
        && def.requiredTileTypeIds.length) {
        const row = container.querySelector(
            '[data-build-requirement="tileType"]'
        );
        if (row) {
            const allowed = isCurrentTileAllowedForBuilding(def);
            const label = getBuildingRequiredTileLabel(def);
            const amount = row.querySelector(".craftresource-amount");
            if (amount) {
                amount.innerText = allowed ? label : "Requires " + label;
            }
            row.classList.toggle("enough", allowed);
            row.classList.toggle("missing", !allowed);
        }
    }

    if (def.requiresWater) {
        const row = container.querySelector('[data-build-requirement="water"]');
        if (row) {
            const hasWater = hasCurrentTileBuildingWater();
            const amount = row.querySelector(".craftresource-amount");
            if (amount) amount.innerText = hasWater ? "Yes" : "No";
            row.classList.toggle("enough", hasWater);
            row.classList.toggle("missing", !hasWater);
        }
    }
}

function renderBuildResources() {
    const panel = document.getElementById("buildingdescription");
    if (!panel) return;

    panel.innerHTML = "";
    panel.appendChild(createBuildPanelTitle("Required resources"));

    const def = getSelectedBuildingDefinition();
    if (!def) {
        const empty = document.createElement("div");
        empty.className = "craftempty";
        empty.innerText = "Select a building from the list.";
        panel.appendChild(empty);
        return;
    }

    const container = document.createElement("div");
    container.className = "craftresources";

    def.resources.forEach(function (requirement) {
        const row = createBuildResourceRow(def, requirement);
        if (row) container.appendChild(row);
    });

    container.appendChild(createBuildValueRow(
        "WorkPoints",
        String(def.workPoints),
        "work"
    ));

    if ((def.emptySpace || 0) > 0) {
        const emptySpace = getCurrentTileEmptySpace();
        const spaceRow = createBuildValueRow(
            "Empty space",
            round2(emptySpace) + " / " + def.emptySpace,
            "emptySpace"
        );
        spaceRow.classList.add(emptySpace >= def.emptySpace ? "enough" : "missing");
        container.appendChild(spaceRow);
    }

    if ((def.roomSpace || 0) > 0) {
        const roomSpace = getCurrentTileRoomSpace();
        const roomRow = createBuildValueRow(
            "Room space",
            round2(roomSpace) + " / " + def.roomSpace,
            "roomSpace"
        );
        roomRow.classList.add(roomSpace >= def.roomSpace ? "enough" : "missing");
        container.appendChild(roomRow);
    }

    panel.appendChild(container);

    const skillRow = document.createElement("div");
    skillRow.className = "craftskillrow";
    skillRow.dataset.buildSkill = "1";
    skillRow.innerText = "Skill: " + def.skill.charAt(0).toUpperCase()
        + def.skill.slice(1) + " Lv " + round2(getEffectiveLevel(def.skill));
    panel.appendChild(skillRow);

    const speedRow = document.createElement("div");
    speedRow.className = "craftskillrow";
    speedRow.dataset.buildSpeed = "1";
    speedRow.innerText = "Construction speed: "
        + round2(getBuildingWorkPerSecond(def)) + " WorkPoints / second";
    panel.appendChild(speedRow);
}

function renderBuildingInstanceRows(container, def) {
    container.innerHTML = "";
    const tileBuildings = getCurrentTileBuildings();
    container.dataset.buildingCount = String(tileBuildings.length);

    if (!tileBuildings.length) {
        const empty = document.createElement("div");
        empty.className = "craftempty";
        empty.innerText = "No buildings on this tile.";
        container.appendChild(empty);
        return;
    }

    tileBuildings.forEach(function (building) {
        const row = document.createElement("div");
        row.className = "buildinginstance";
        row.dataset.buildingUid = String(building.uid);
        row.classList.toggle("completed", building.completed);

        const name = document.createElement("div");
        name.className = "buildinginstance-name";
        name.innerText = getBuildingDisplayName(building, def) + " #" + building.uid;

        const status = document.createElement("div");
        status.className = "buildinginstance-status";
        status.innerText = getBuildingInstanceStatus(building, def);

        row.appendChild(name);
        row.appendChild(status);
        container.appendChild(row);
    });
}

function getFarmCropName(building) {
    const cropId = building ? getBuildingHarvestResourceId(building) : null;
    const definition = cropId != null ? RESOURCE_DEFS[cropId] : null;
    return definition ? definition.name : "crop";
}

function getBuildingDisplayName(building, def) {
    if (building && building.completed && isHarvestBuilding(building)) {
        if (building.defId === BUILDING_IDS.FARM_CROP) {
            return (building.farmRipe ? "Ripe crop with " : "Growing crop with ")
                + getFarmCropName(building);
        }
        return (building.farmRipe ? "Ripe " : "Growing ")
            + (def ? def.name : "tree");
    }
    return def ? def.name : "Building";
}

function getBuildingInstanceStatus(building, def) {
    const quality = Number.isFinite(building.quality)
        ? building.quality
        : RESOURCE_DEFAULT_QUALITY;
    const qualityText = "Q" + round2(quality);

    if (building.completed) {
        if (isHarvestBuilding(building)) {
            return qualityText + " | "
                + (building.farmRipe ? "Ready to harvest" : "Growing");
        }
        if (building.defId === BUILDING_IDS.CAMPFIRE) {
            return "Completed | " + qualityText
                + " | " + getRarityLabel(getBuildingRarityId(building))
                + " | Hearthfire: " + round2(getCampfireStackCount(building)) + " stacks";
        }
        if (building.defId === BUILDING_IDS.CLOCK) {
            return "Completed | " + qualityText
                + " | Auto: " + (isAutomaticBuildingEnabled(building) ? "On" : "Off")
                + " | Tempus per hour: "
                + formatAutomaticTempusAmount(
                    AUTOMATIC_CLOCK_TEMPUS_PER_QUALITY_HOUR * quality
                );
        }
        return "Completed | " + qualityText;
    }

    return "WorkPoints: " + round2(building.workPoints)
        + " / " + def.workPoints + " | " + qualityText;
}

function refreshBuildingInstanceRows() {
    const container = document.getElementById("buildinginstances");
    const def = getSelectedBuildingDefinition();
    if (!container || !def) return;

    const tileBuildings = getCurrentTileBuildings();
    if (container.dataset.buildingCount !== String(tileBuildings.length)) {
        renderBuildDetails();
        return;
    }

    tileBuildings.forEach(function (building) {
        const row = container.querySelector(
            '[data-building-uid="' + building.uid + '"]'
        );
        if (!row) {
            renderBuildDetails();
            return;
        }

        const status = row.querySelector(".buildinginstance-status");
        if (status) {
            status.innerText = getBuildingInstanceStatus(building, def);
        }
        row.classList.toggle("completed", building.completed);
    });
}

function renderBuildDetails() {
    const panel = document.getElementById("buildingdetails");
    if (!panel) return;

    panel.innerHTML = "";

    const def = getSelectedBuildingDefinition();
    if (!def) {
        panel.appendChild(createBuildPanelTitle("Building"));
        const empty = document.createElement("div");
        empty.className = "craftempty";
        empty.innerText = "No building selected.";
        panel.appendChild(empty);
        return;
    }

    panel.appendChild(createBuildPanelTitle("Building"));

    const info = document.createElement("div");
    info.className = "craftdetailsitem";

    const icon = document.createElement("div");
    icon.className = "buildingicon";
    icon.innerHTML = '<i class="fa ' + (def.iconClass || "fa-fire") + '"></i>';
    info.appendChild(icon);

    const heading = document.createElement("div");
    heading.className = "buildingtitle";
    heading.innerText = def.name;
    info.appendChild(heading);

    const summaryParts = ["WorkPoints: " + def.workPoints];
    if ((def.emptySpace || 0) > 0) {
        summaryParts.push("Empty space: " + def.emptySpace);
    }
    if ((def.roomSpace || 0) > 0) {
        summaryParts.push("Room space: " + def.roomSpace);
    }
    if ((Number(def.requiredClockworksLevel) || 0) > 0) {
        summaryParts.push("Clockworks: " + def.requiredClockworksLevel);
    }
    summaryParts.push("Skill: " + def.skill);

    const work = document.createElement("div");
    work.className = "craftnote";
    work.innerText = summaryParts.join(" | ");
    info.appendChild(work);

    if (def.effectText) {
        const effect = document.createElement("div");
        effect.className = "craftnote buildingeffect";
        effect.innerText = "Effect: " + def.effectText;
        info.appendChild(effect);
    }

    const description = document.createElement("div");
    description.className = "craftitemdescription";
    description.innerText = def.description;
    info.appendChild(description);

    panel.appendChild(info);

    panel.appendChild(createBuildPanelTitle("On this tile"));

    const instances = document.createElement("div");
    instances.className = "buildinginstances";
    instances.id = "buildinginstances";
    renderBuildingInstanceRows(instances, def);
    panel.appendChild(instances);

    const button = document.createElement("button");
    button.type = "button";
    button.id = "buildbutton";
    button.className = "craftbutton";
    button.innerText = "Build";
    button.disabled = !canBuildBuilding(def);
    button.addEventListener("click", function () {
        performBuild(def);
    });
    panel.appendChild(button);
}

function renderBuildCategory(categoryId) {
    const activeId = categoryId || activeBuildCategoryId || BUILDING_CATEGORY.id;

    if (activeId === BUILDINGS_CATEGORY.id) {
        renderBuildingsPanels();
        return;
    }
    if (activeId === HOUSES_CATEGORY.id) {
        renderHousesPanels();
        return;
    }
    if (activeId === FURNITURE_CATEGORY.id) {
        renderFurniturePanels();
        return;
    }
    if (activeId === BUILDING_IMPROVE_CATEGORY.id) {
        renderImprovePanels();
        return;
    }

    if (!ensureBuildPanel()) return;

    renderBuildList();
    renderBuildResources();
    renderBuildDetails();
}

function renderBuildPanels() {
    const activeId = activeBuildCategoryId || BUILDING_CATEGORY.id;
    activeBuildCategoryId = activeId;
    renderBuildCategory(activeId);
    refreshBuildAvailability();
}

function refreshBuildAvailability() {
    if (typeof BUILDING_DEFS === "undefined") return;

    const activeId = activeBuildCategoryId || BUILDING_CATEGORY.id;

    if (activeId === BUILDINGS_CATEGORY.id) {
        if (typeof refreshBuildingsAvailability === "function") {
            refreshBuildingsAvailability();
        }
        return;
    }
    if (activeId === HOUSES_CATEGORY.id) {
        if (typeof refreshHousesAvailability === "function") {
            refreshHousesAvailability();
        }
        return;
    }
    if (activeId === FURNITURE_CATEGORY.id) {
        if (typeof refreshFurnitureAvailability === "function") {
            refreshFurnitureAvailability();
        }
        return;
    }
    if (activeId !== BUILDING_CATEGORY.id) return;

    const def = getSelectedBuildingDefinition();
    if (!def) return;

    const row = document.getElementById("buildingrecipe-" + def.id);
    if (row) row.classList.toggle("unavailable", !canBuildBuilding(def));

    const resourcesPanel = document.getElementById("buildingdescription");
    if (resourcesPanel) {
        def.resources.forEach(function (requirement) {
            const resourceRow = resourcesPanel.querySelector(
                '[data-build-resource="' + requirement.resourceId + '"]'
            );
            if (!resourceRow) return;

            const have = getBuildingResourceAmount(requirement.resourceId);
            const amount = resourceRow.querySelector(".craftresource-amount");
            if (amount) {
                amount.innerText = round2(have) + " / " + requirement.amount;
            }

            resourceRow.classList.toggle("enough", have >= requirement.amount);
            resourceRow.classList.toggle("missing", have < requirement.amount);
        });

        if ((def.emptySpace || 0) > 0) {
            const emptySpace = getCurrentTileEmptySpace();
            const spaceRow = resourcesPanel.querySelector(
                '[data-build-requirement="emptySpace"]'
            );
            if (spaceRow) {
                const amount = spaceRow.querySelector(".craftresource-amount");
                if (amount) {
                    amount.innerText = round2(emptySpace) + " / " + def.emptySpace;
                }
                spaceRow.classList.toggle("enough", emptySpace >= def.emptySpace);
                spaceRow.classList.toggle("missing", emptySpace < def.emptySpace);
            }
        }

        if ((def.roomSpace || 0) > 0) {
            const roomSpace = getCurrentTileRoomSpace();
            const roomRow = resourcesPanel.querySelector(
                '[data-build-requirement="roomSpace"]'
            );
            if (roomRow) {
                const amount = roomRow.querySelector(".craftresource-amount");
                if (amount) {
                    amount.innerText = round2(roomSpace) + " / " + def.roomSpace;
                }
                roomRow.classList.toggle("enough", roomSpace >= def.roomSpace);
                roomRow.classList.toggle("missing", roomSpace < def.roomSpace);
            }
        }

        const skillRow = resourcesPanel.querySelector("[data-build-skill]");
        if (skillRow) {
            skillRow.innerText = "Skill: " + def.skill.charAt(0).toUpperCase()
                + def.skill.slice(1) + " Lv "
                + round2(getEffectiveLevel(def.skill));
        }

        const speedRow = resourcesPanel.querySelector("[data-build-speed]");
        if (speedRow) {
            speedRow.innerText = "Construction speed: "
                + round2(getBuildingWorkPerSecond(def)) + " WorkPoints / second";
        }
    }

    const button = document.getElementById("buildbutton");
    if (button) button.disabled = !canBuildBuilding(def);

    refreshBuildingInstanceRows();
    refreshBuildingActions();
}

// --- "Buildings" category interface ---------------------------------------
// Camping has its own panel above; this panel covers the separate Buildings
// subsection (Well and future structures).

function ensureBuildingsPanel() {
    const place = document.getElementById(BUILDINGS_CATEGORY.placeholderId);
    if (!place) return false;

    if (!document.getElementById("buildingsbuildinglist")) {
        place.innerHTML = "";

        const list = document.createElement("div");
        list.className = "craftlist";
        list.id = "buildingsbuildinglist";

        const description = document.createElement("div");
        description.className = "craftdescription";
        description.id = "buildingsbuildingdescription";

        const details = document.createElement("div");
        details.className = "craftdetails";
        details.id = "buildingsbuildingdetails";

        place.appendChild(list);
        place.appendChild(description);
        place.appendChild(details);
    }

    return true;
}

function renderBuildingsList() {
    const list = document.getElementById("buildingsbuildinglist");
    if (!list) return;

    list.innerHTML = "";

    const defs = Object.keys(BUILDING_DEFS).map(getBuildingDefinition).filter(function (def) {
        return def && def.category === BUILDINGS_CATEGORY.id && (showSpoilers === true || isBuildingUnlocked(def));
    });

    if (!defs.length) {
        const emptyGroup = document.createElement("div");
        emptyGroup.className = "habitcategory craftcategory";

        const emptyTitle = document.createElement("div");
        emptyTitle.className = "habitcategorytitle";
        emptyTitle.innerText = BUILDINGS_CATEGORY.name;
        emptyGroup.appendChild(emptyTitle);

        const empty = document.createElement("div");
        empty.className = "craftempty";
        empty.innerText = "Nothing to build here yet.";
        emptyGroup.appendChild(empty);
        list.appendChild(emptyGroup);
        return;
    }

    if (!defs.some(function (def) { return def.id === selectedBuildingsBuildingId; })) {
        selectedBuildingsBuildingId = defs[0].id;
    }

    // Trees are planted harvest buildings, so they live in their own
    // subcategory inside Buildings instead of mixing with normal structures.
    const groups = [
        {
            name: BUILDINGS_CATEGORY.name,
            defs: defs.filter(function (def) { return !def.plantedTree; }),
        },
        {
            name: "Trees",
            defs: defs.filter(function (def) { return !!def.plantedTree; }),
        },
    ];

    groups.forEach(function (groupInfo) {
        if (!groupInfo.defs.length) return;

        const group = document.createElement("div");
        group.className = "habitcategory craftcategory";
        group.dataset.buildGroup = groupInfo.name;

        const groupTitle = document.createElement("div");
        groupTitle.className = "habitcategorytitle";
        groupTitle.innerText = groupInfo.name;
        group.appendChild(groupTitle);

        const buildingList = document.createElement("ul");
        buildingList.className = "habitlist";

        groupInfo.defs.forEach(function (def) {
            const item = document.createElement("li");
            item.className = "habititem craftrecipe";
            item.id = "buildingsbuildingrecipe-" + def.id;
            item.dataset.buildingId = def.id;
            item.classList.toggle("selected", def.id === selectedBuildingsBuildingId);
            item.classList.toggle("unavailable", !canBuildBuilding(def));

            const switchElement = document.createElement("span");
            switchElement.className = "habitswitch";
            switchElement.setAttribute(
                "data-tooltip",
                def.name + "<br>WorkPoints: " + def.workPoints
            );

            const slider = document.createElement("span");
            slider.className = "habitslider";

            const name = document.createElement("span");
            name.className = "habitname";
            name.innerText = def.name;

            switchElement.appendChild(slider);
            switchElement.appendChild(name);
            item.appendChild(switchElement);
            item.addEventListener("click", function () {
                selectedBuildingsBuildingId = def.id;
                renderBuildingsPanels();
            });

            buildingList.appendChild(item);
        });

        group.appendChild(buildingList);
        list.appendChild(group);
    });
}

function renderBuildingsResources() {
    const panel = document.getElementById("buildingsbuildingdescription");
    if (!panel) return;

    panel.innerHTML = "";
    panel.appendChild(createBuildPanelTitle("Required resources"));

    const def = getSelectedBuildingsBuildingDefinition();
    if (!def) {
        const empty = document.createElement("div");
        empty.className = "craftempty";
        empty.innerText = "Select a building from the list.";
        panel.appendChild(empty);
        return;
    }

    const container = document.createElement("div");
    container.className = "craftresources";

    if (def.id === BUILDING_IDS.FARM_CROP) {
        panel.appendChild(createFarmCropChoiceBox());
    }

    getBuildingBuildRequirements(def).forEach(function (requirement) {
        const row = createBuildResourceRow(def, requirement);
        if (row) container.appendChild(row);
    });

    container.appendChild(createBuildValueRow(
        "WorkPoints",
        String(def.workPoints),
        "work"
    ));

    if ((def.emptySpace || 0) > 0) {
        const emptySpace = getCurrentTileEmptySpace();
        const spaceRow = createBuildValueRow(
            "Empty space",
            round2(emptySpace) + " / " + def.emptySpace,
            "emptySpace"
        );
        spaceRow.classList.add(emptySpace >= def.emptySpace ? "enough" : "missing");
        container.appendChild(spaceRow);
    }

    if ((Number(def.requiredDiggingPower) || 0) > 0) {
        const diggingPower = getCharacterDiggingPower();
        const powerRow = createBuildValueRow(
            "Digging power",
            round2(diggingPower) + " / " + def.requiredDiggingPower,
            "diggingPower"
        );
        powerRow.classList.add(
            diggingPower >= def.requiredDiggingPower ? "enough" : "missing"
        );
        container.appendChild(powerRow);
    }

    if (Array.isArray(def.spaceElementRequirements)) {
        def.spaceElementRequirements.forEach(function (requirement) {
            const have = getCurrentTileSpaceElementAmount(requirement.element);
            const row = createBuildValueRow(
                "Space: " + requirement.element,
                round2(have) + " / " + requirement.amount,
                "space:" + requirement.element
            );
            row.classList.add(have >= requirement.amount ? "enough" : "missing");
            container.appendChild(row);
        });
    }

    panel.appendChild(container);

    const skillRow = document.createElement("div");
    skillRow.className = "craftskillrow";
    skillRow.dataset.buildSkill = "1";
    skillRow.innerText = "Skill: " + def.skill.charAt(0).toUpperCase()
        + def.skill.slice(1) + " Lv " + round2(getEffectiveLevel(def.skill));
    panel.appendChild(skillRow);

    const speedRow = document.createElement("div");
    speedRow.className = "craftskillrow";
    speedRow.dataset.buildSpeed = "1";
    speedRow.innerText = "Construction speed: "
        + round2(getBuildingWorkPerSecond(def)) + " WorkPoints / second";
    panel.appendChild(speedRow);
}

function renderBuildingsInstanceRows(container, def) {
    container.innerHTML = "";

    const tileBuildings = getCurrentTileBuildings().filter(function (building) {
        return building && building.defId === def.id;
    });
    container.dataset.buildingCount = String(tileBuildings.length);

    if (!tileBuildings.length) {
        const empty = document.createElement("div");
        empty.className = "craftempty";
        empty.innerText = "No buildings on this tile.";
        container.appendChild(empty);
        return;
    }

    tileBuildings.forEach(function (building) {
        const row = document.createElement("div");
        row.className = "buildinginstance";
        row.dataset.buildingUid = String(building.uid);
        row.classList.toggle("completed", building.completed);

        const name = document.createElement("div");
        name.className = "buildinginstance-name";
        name.innerText = getBuildingDisplayName(building, def) + " #" + building.uid;

        const status = document.createElement("div");
        status.className = "buildinginstance-status";
        status.innerText = getBuildingInstanceStatus(building, def);

        row.appendChild(name);
        row.appendChild(status);
        container.appendChild(row);
    });
}

function refreshBuildingsInstanceRows() {
    const container = document.getElementById("buildingsbuildinginstances");
    const def = getSelectedBuildingsBuildingDefinition();
    if (!container || !def) return;

    const tileBuildings = getCurrentTileBuildings().filter(function (building) {
        return building && building.defId === def.id;
    });
    if (container.dataset.buildingCount !== String(tileBuildings.length)) {
        renderBuildingsDetails();
        return;
    }

    tileBuildings.forEach(function (building) {
        const row = container.querySelector(
            '[data-building-uid="' + building.uid + '"]'
        );
        if (!row) {
            renderBuildingsDetails();
            return;
        }

        const status = row.querySelector(".buildinginstance-status");
        if (status) status.innerText = getBuildingInstanceStatus(building, def);
        row.classList.toggle("completed", building.completed);
    });
}

function renderBuildingsDetails() {
    const panel = document.getElementById("buildingsbuildingdetails");
    if (!panel) return;

    panel.innerHTML = "";

    const def = getSelectedBuildingsBuildingDefinition();
    if (!def) {
        panel.appendChild(createBuildPanelTitle("Building"));
        const empty = document.createElement("div");
        empty.className = "craftempty";
        empty.innerText = "No building selected.";
        panel.appendChild(empty);
        return;
    }

    panel.appendChild(createBuildPanelTitle("Building"));

    const info = document.createElement("div");
    info.className = "craftdetailsitem";

    const icon = document.createElement("div");
    icon.className = "buildingicon";
    icon.innerHTML = '<i class="fa ' + (def.iconClass || "fa-tint") + '"></i>';
    info.appendChild(icon);

    const heading = document.createElement("div");
    heading.className = "buildingtitle";
    heading.innerText = def.name;
    info.appendChild(heading);

    const summaryParts = ["WorkPoints: " + def.workPoints];
    if ((def.emptySpace || 0) > 0) {
        summaryParts.push("Empty space: " + def.emptySpace);
    }
    if ((Number(def.requiredDiggingPower) || 0) > 0) {
        summaryParts.push("Digging power: " + def.requiredDiggingPower);
    }
    if ((Number(def.requiredCallOfNatureLevel) || 0) > 0) {
        summaryParts.push("Call Of Nature: " + def.requiredCallOfNatureLevel);
    }
    if ((Number(def.manaCost) || 0) > 0) {
        summaryParts.push("Mana: " + def.manaCost);
    }
    if ((Number(def.requiredTreeCount) || 0) > 0) {
        summaryParts.push("Trees on tile: " + def.requiredTreeCount);
    }
    if (Array.isArray(def.spaceElementRequirements)) {
        def.spaceElementRequirements.forEach(function (requirement) {
            summaryParts.push("Space: " + requirement.element + " " + requirement.amount);
        });
    }
    if ((Number(def.requiredClockworksLevel) || 0) > 0) {
        summaryParts.push("Clockworks: " + def.requiredClockworksLevel);
    }
    summaryParts.push("Skill: " + def.skill);

    const work = document.createElement("div");
    work.className = "craftnote";
    work.innerText = summaryParts.join(" | ");
    info.appendChild(work);

    if (def.effectText) {
        const effect = document.createElement("div");
        effect.className = "craftnote buildingeffect";
        effect.innerText = "Effect: " + def.effectText;
        info.appendChild(effect);
    }

    const description = document.createElement("div");
    description.className = "craftitemdescription";
    description.innerText = def.description;
    info.appendChild(description);

    panel.appendChild(info);

    panel.appendChild(createBuildPanelTitle("On this tile"));

    const instances = document.createElement("div");
    instances.className = "buildinginstances";
    instances.id = "buildingsbuildinginstances";
    renderBuildingsInstanceRows(instances, def);
    panel.appendChild(instances);

    const button = document.createElement("button");
    button.type = "button";
    button.id = "buildingsbuildbutton";
    button.className = "craftbutton";
    button.innerText = "Build";
    button.disabled = !canBuildBuilding(def);
    button.addEventListener("click", function () {
        performBuild(def);
    });
    panel.appendChild(button);
}

function renderBuildingsPanels() {
    if (!ensureBuildingsPanel()) return;

    renderBuildingsList();
    renderBuildingsResources();
    renderBuildingsDetails();
    refreshBuildingsAvailability();
}

function refreshBuildingsAvailability() {
    if (typeof BUILDING_DEFS === "undefined") return;

    const def = getSelectedBuildingsBuildingDefinition();
    if (!def) return;

    const row = document.getElementById("buildingsbuildingrecipe-" + def.id);
    if (row) row.classList.toggle("unavailable", !canBuildBuilding(def));

    const resourcesPanel = document.getElementById("buildingsbuildingdescription");
    if (resourcesPanel) {
        def.resources.forEach(function (requirement) {
            const resourceRow = resourcesPanel.querySelector(
                '[data-build-resource="' + requirement.resourceId + '"]'
            );
            if (!resourceRow) return;

            const have = getBuildingResourceAmount(requirement.resourceId);
            const amount = resourceRow.querySelector(".craftresource-amount");
            if (amount) {
                amount.innerText = round2(have) + " / " + requirement.amount;
            }

            resourceRow.classList.toggle("enough", have >= requirement.amount);
            resourceRow.classList.toggle("missing", have < requirement.amount);
        });

        if ((def.emptySpace || 0) > 0) {
            const emptySpace = getCurrentTileEmptySpace();
            const spaceRow = resourcesPanel.querySelector(
                '[data-build-requirement="emptySpace"]'
            );
            if (spaceRow) {
                const amount = spaceRow.querySelector(".craftresource-amount");
                if (amount) {
                    amount.innerText = round2(emptySpace) + " / " + def.emptySpace;
                }
                spaceRow.classList.toggle("enough", emptySpace >= def.emptySpace);
                spaceRow.classList.toggle("missing", emptySpace < def.emptySpace);
            }
        }

        if ((Number(def.requiredDiggingPower) || 0) > 0) {
            const diggingPower = getCharacterDiggingPower();
            const powerRow = resourcesPanel.querySelector(
                '[data-build-requirement="diggingPower"]'
            );
            if (powerRow) {
                const amount = powerRow.querySelector(".craftresource-amount");
                if (amount) {
                    amount.innerText = round2(diggingPower)
                        + " / " + def.requiredDiggingPower;
                }
                powerRow.classList.toggle(
                    "enough",
                    diggingPower >= def.requiredDiggingPower
                );
                powerRow.classList.toggle(
                    "missing",
                    diggingPower < def.requiredDiggingPower
                );
            }
        }

        if (Array.isArray(def.spaceElementRequirements)) {
            def.spaceElementRequirements.forEach(function (requirement) {
                const have = getCurrentTileSpaceElementAmount(requirement.element);
                const spaceRow = resourcesPanel.querySelector(
                    '[data-build-requirement="space:' + requirement.element + '"]'
                );
                if (!spaceRow) return;
                const amount = spaceRow.querySelector(".craftresource-amount");
                if (amount) {
                    amount.innerText = round2(have) + " / " + requirement.amount;
                }
                spaceRow.classList.toggle("enough", have >= requirement.amount);
                spaceRow.classList.toggle("missing", have < requirement.amount);
            });
        }

        const skillRow = resourcesPanel.querySelector("[data-build-skill]");
        if (skillRow) {
            skillRow.innerText = "Skill: " + def.skill.charAt(0).toUpperCase()
                + def.skill.slice(1) + " Lv "
                + round2(getEffectiveLevel(def.skill));
        }

        const speedRow = resourcesPanel.querySelector("[data-build-speed]");
        if (speedRow) {
            speedRow.innerText = "Construction speed: "
                + round2(getBuildingWorkPerSecond(def)) + " WorkPoints / second";
        }
    }

    const button = document.getElementById("buildingsbuildbutton");
    if (button) button.disabled = !canBuildBuilding(def);

    refreshBuildingsInstanceRows();
}

// --- "Houses" category interface ---------------------------------------
// Camping has its own panel above; this panel covers the separate Houses
// subsection (Dugout house and future structures).

function ensureHousesPanel() {
    const place = document.getElementById(HOUSES_CATEGORY.placeholderId);
    if (!place) return false;

    if (!document.getElementById("housesbuildinglist")) {
        place.innerHTML = "";

        const list = document.createElement("div");
        list.className = "craftlist";
        list.id = "housesbuildinglist";

        const description = document.createElement("div");
        description.className = "craftdescription";
        description.id = "housesbuildingdescription";

        const details = document.createElement("div");
        details.className = "craftdetails";
        details.id = "housesbuildingdetails";

        place.appendChild(list);
        place.appendChild(description);
        place.appendChild(details);
    }

    return true;
}

function renderHousesList() {
    const list = document.getElementById("housesbuildinglist");
    if (!list) return;

    list.innerHTML = "";

    const group = document.createElement("div");
    group.className = "habitcategory craftcategory";

    const groupTitle = document.createElement("div");
    groupTitle.className = "habitcategorytitle";
    groupTitle.innerText = HOUSES_CATEGORY.name;
    group.appendChild(groupTitle);

    const defs = Object.keys(BUILDING_DEFS).map(getBuildingDefinition).filter(function (def) {
        return def && def.category === HOUSES_CATEGORY.id && (showSpoilers === true || isBuildingUnlocked(def));
    });

    if (!defs.length) {
        const empty = document.createElement("div");
        empty.className = "craftempty";
        empty.innerText = "Nothing to build here yet.";
        group.appendChild(empty);
        list.appendChild(group);
        return;
    }

    if (!defs.some(function (def) { return def.id === selectedHousesBuildingId; })) {
        selectedHousesBuildingId = defs[0].id;
    }

    const buildingList = document.createElement("ul");
    buildingList.className = "habitlist";

    defs.forEach(function (def) {
        const item = document.createElement("li");
        item.className = "habititem craftrecipe";
        item.id = "housesbuildingrecipe-" + def.id;
        item.dataset.buildingId = def.id;
        item.classList.toggle("selected", def.id === selectedHousesBuildingId);
        item.classList.toggle("unavailable", !canBuildBuilding(def));

        const switchElement = document.createElement("span");
        switchElement.className = "habitswitch";
        switchElement.setAttribute(
            "data-tooltip",
            def.name + "<br>WorkPoints: " + def.workPoints
        );

        const slider = document.createElement("span");
        slider.className = "habitslider";

        const name = document.createElement("span");
        name.className = "habitname";
        name.innerText = def.name;

        switchElement.appendChild(slider);
        switchElement.appendChild(name);
        item.appendChild(switchElement);
        item.addEventListener("click", function () {
            selectedHousesBuildingId = def.id;
            renderHousesPanels();
        });

        buildingList.appendChild(item);
    });

    group.appendChild(buildingList);
    list.appendChild(group);
}

function renderHousesResources() {
    const panel = document.getElementById("housesbuildingdescription");
    if (!panel) return;

    panel.innerHTML = "";
    panel.appendChild(createBuildPanelTitle("Required resources"));

    const def = getSelectedHousesBuildingDefinition();
    if (!def) {
        const empty = document.createElement("div");
        empty.className = "craftempty";
        empty.innerText = "Select a building from the list.";
        panel.appendChild(empty);
        return;
    }

    const container = document.createElement("div");
    container.className = "craftresources";

    if ((Number(def.requiredDiggingLevel) || 0) > 0) {
        const diggingLevel = getEffectiveLevel("digging");
        const levelRow = createBuildValueRow(
            "Digging",
            round2(diggingLevel) + " / " + def.requiredDiggingLevel,
            "digging"
        );
        levelRow.classList.add(
            diggingLevel >= def.requiredDiggingLevel ? "enough" : "missing"
        );
        container.appendChild(levelRow);
    }

    if ((Number(def.requiredCallOfNatureLevel) || 0) > 0) {
        const callOfNature = getEffectiveLevel("callofnature");
        const levelRow = createBuildValueRow(
            "Call Of Nature",
            round2(callOfNature) + " / " + def.requiredCallOfNatureLevel,
            "callOfNature"
        );
        levelRow.classList.add(
            callOfNature >= def.requiredCallOfNatureLevel ? "enough" : "missing"
        );
        container.appendChild(levelRow);
    }

    if ((Number(def.manaCost) || 0) > 0) {
        const mana = Math.max(0, Number(player && player.mana) || 0);
        const manaRow = createBuildValueRow(
            "Mana",
            round2(mana) + " / " + def.manaCost,
            "mana"
        );
        manaRow.classList.add(mana >= def.manaCost ? "enough" : "missing");
        container.appendChild(manaRow);
    }

    if ((Number(def.requiredTreeCount) || 0) > 0) {
        const trees = getCurrentTileTreeCount();
        const treeRow = createBuildValueRow(
            "Trees on tile",
            round2(trees) + " / " + def.requiredTreeCount,
            "trees"
        );
        treeRow.classList.add(
            trees >= def.requiredTreeCount ? "enough" : "missing"
        );
        container.appendChild(treeRow);
    }

    def.resources.forEach(function (requirement) {
        const row = createBuildResourceRow(def, requirement);
        if (row) container.appendChild(row);
    });

    container.appendChild(createBuildValueRow(
        "WorkPoints",
        String(def.workPoints),
        "work"
    ));

    if ((def.emptySpace || 0) > 0) {
        const emptySpace = getCurrentTileEmptySpace();
        const spaceRow = createBuildValueRow(
            "Empty space",
            round2(emptySpace) + " / " + def.emptySpace,
            "emptySpace"
        );
        spaceRow.classList.add(emptySpace >= def.emptySpace ? "enough" : "missing");
        container.appendChild(spaceRow);
    }

    if ((Number(def.requiredDiggingPower) || 0) > 0) {
        const diggingPower = getCharacterDiggingPower();
        const powerRow = createBuildValueRow(
            "Digging power",
            round2(diggingPower) + " / " + def.requiredDiggingPower,
            "diggingPower"
        );
        powerRow.classList.add(
            diggingPower >= def.requiredDiggingPower ? "enough" : "missing"
        );
        container.appendChild(powerRow);
    }

    if (Array.isArray(def.spaceElementRequirements)) {
        def.spaceElementRequirements.forEach(function (requirement) {
            const have = getCurrentTileSpaceElementAmount(requirement.element);
            const row = createBuildValueRow(
                "Space: " + requirement.element,
                round2(have) + " / " + requirement.amount,
                "space:" + requirement.element
            );
            row.classList.add(have >= requirement.amount ? "enough" : "missing");
            container.appendChild(row);
        });
    }

    panel.appendChild(container);

    const skillRow = document.createElement("div");
    skillRow.className = "craftskillrow";
    skillRow.dataset.buildSkill = "1";
    skillRow.innerText = "Skill: " + def.skill.charAt(0).toUpperCase()
        + def.skill.slice(1) + " Lv " + round2(getEffectiveLevel(def.skill));
    panel.appendChild(skillRow);

    const speedRow = document.createElement("div");
    speedRow.className = "craftskillrow";
    speedRow.dataset.buildSpeed = "1";
    speedRow.innerText = "Construction speed: "
        + round2(getBuildingWorkPerSecond(def)) + " WorkPoints / second";
    panel.appendChild(speedRow);
}

function renderHousesInstanceRows(container, def) {
    container.innerHTML = "";

    const tileBuildings = getCurrentTileBuildings().filter(function (building) {
        return building && building.defId === def.id;
    });
    container.dataset.buildingCount = String(tileBuildings.length);

    if (!tileBuildings.length) {
        const empty = document.createElement("div");
        empty.className = "craftempty";
        empty.innerText = "No buildings on this tile.";
        container.appendChild(empty);
        return;
    }

    tileBuildings.forEach(function (building) {
        const row = document.createElement("div");
        row.className = "buildinginstance";
        row.dataset.buildingUid = String(building.uid);
        row.classList.toggle("completed", building.completed);

        const name = document.createElement("div");
        name.className = "buildinginstance-name";
        name.innerText = getBuildingDisplayName(building, def) + " #" + building.uid;

        const status = document.createElement("div");
        status.className = "buildinginstance-status";
        status.innerText = getBuildingInstanceStatus(building, def);

        row.appendChild(name);
        row.appendChild(status);
        container.appendChild(row);
    });
}

function refreshHousesInstanceRows() {
    const container = document.getElementById("housesbuildinginstances");
    const def = getSelectedHousesBuildingDefinition();
    if (!container || !def) return;

    const tileBuildings = getCurrentTileBuildings().filter(function (building) {
        return building && building.defId === def.id;
    });
    if (container.dataset.buildingCount !== String(tileBuildings.length)) {
        renderHousesDetails();
        return;
    }

    tileBuildings.forEach(function (building) {
        const row = container.querySelector(
            '[data-building-uid="' + building.uid + '"]'
        );
        if (!row) {
            renderHousesDetails();
            return;
        }

        const status = row.querySelector(".buildinginstance-status");
        if (status) status.innerText = getBuildingInstanceStatus(building, def);
        row.classList.toggle("completed", building.completed);
    });
}

function renderHousesDetails() {
    const panel = document.getElementById("housesbuildingdetails");
    if (!panel) return;

    panel.innerHTML = "";

    const def = getSelectedHousesBuildingDefinition();
    if (!def) {
        panel.appendChild(createBuildPanelTitle("Building"));
        const empty = document.createElement("div");
        empty.className = "craftempty";
        empty.innerText = "No building selected.";
        panel.appendChild(empty);
        return;
    }

    panel.appendChild(createBuildPanelTitle("Building"));

    const info = document.createElement("div");
    info.className = "craftdetailsitem";

    const icon = document.createElement("div");
    icon.className = "buildingicon";
    icon.innerHTML = '<i class="fa ' + (def.iconClass || "fa-house") + '"></i>';
    info.appendChild(icon);

    const heading = document.createElement("div");
    heading.className = "buildingtitle";
    heading.innerText = def.name;
    info.appendChild(heading);

    const summaryParts = ["WorkPoints: " + def.workPoints];
    if ((def.emptySpace || 0) > 0) {
        summaryParts.push("Empty space: " + def.emptySpace);
    }
    if ((Number(def.requiredDiggingPower) || 0) > 0) {
        summaryParts.push("Digging power: " + def.requiredDiggingPower);
    }
    if ((Number(def.requiredCallOfNatureLevel) || 0) > 0) {
        summaryParts.push("Call Of Nature: " + def.requiredCallOfNatureLevel);
    }
    if ((Number(def.manaCost) || 0) > 0) {
        summaryParts.push("Mana: " + def.manaCost);
    }
    if ((Number(def.requiredTreeCount) || 0) > 0) {
        summaryParts.push("Trees on tile: " + def.requiredTreeCount);
    }
    if (Array.isArray(def.spaceElementRequirements)) {
        def.spaceElementRequirements.forEach(function (requirement) {
            summaryParts.push("Space: " + requirement.element + " " + requirement.amount);
        });
    }
    if ((Number(def.requiredClockworksLevel) || 0) > 0) {
        summaryParts.push("Clockworks: " + def.requiredClockworksLevel);
    }
    summaryParts.push("Skill: " + def.skill);

    const work = document.createElement("div");
    work.className = "craftnote";
    work.innerText = summaryParts.join(" | ");
    info.appendChild(work);

    if (def.effectText) {
        const effect = document.createElement("div");
        effect.className = "craftnote buildingeffect";
        effect.innerText = "Effect: " + def.effectText;
        info.appendChild(effect);
    }

    const description = document.createElement("div");
    description.className = "craftitemdescription";
    description.innerText = def.description;
    info.appendChild(description);

    const restriction = getElvenForestBuildingRestriction(def, currentTile);
    if (restriction) {
        const restrictionRow = document.createElement("div");
        restrictionRow.className = "craftnote missing";
        restrictionRow.innerText = restriction;
        info.appendChild(restrictionRow);
    }

    panel.appendChild(info);

    panel.appendChild(createBuildPanelTitle("On this tile"));

    const instances = document.createElement("div");
    instances.className = "buildinginstances";
    instances.id = "housesbuildinginstances";
    renderHousesInstanceRows(instances, def);
    panel.appendChild(instances);

    const button = document.createElement("button");
    button.type = "button";
    button.id = "housesbuildbutton";
    button.className = "craftbutton";
    button.innerText = "Build";
    button.disabled = !canBuildBuilding(def);
    button.addEventListener("click", function () {
        performBuild(def);
    });
    panel.appendChild(button);
}

function renderHousesPanels() {
    if (!ensureHousesPanel()) return;

    renderHousesList();
    renderHousesResources();
    renderHousesDetails();
    refreshHousesAvailability();
}

function refreshHousesAvailability() {
    if (typeof BUILDING_DEFS === "undefined") return;

    const def = getSelectedHousesBuildingDefinition();
    if (!def) return;

    const row = document.getElementById("housesbuildingrecipe-" + def.id);
    if (row) row.classList.toggle("unavailable", !canBuildBuilding(def));

    const resourcesPanel = document.getElementById("housesbuildingdescription");
    if (resourcesPanel) {
        def.resources.forEach(function (requirement) {
            const resourceRow = resourcesPanel.querySelector(
                '[data-build-resource="' + requirement.resourceId + '"]'
            );
            if (!resourceRow) return;

            const have = getBuildingResourceAmount(requirement.resourceId);
            const amount = resourceRow.querySelector(".craftresource-amount");
            if (amount) {
                amount.innerText = round2(have) + " / " + requirement.amount;
            }

            resourceRow.classList.toggle("enough", have >= requirement.amount);
            resourceRow.classList.toggle("missing", have < requirement.amount);
        });

        if ((def.emptySpace || 0) > 0) {
            const emptySpace = getCurrentTileEmptySpace();
            const spaceRow = resourcesPanel.querySelector(
                '[data-build-requirement="emptySpace"]'
            );
            if (spaceRow) {
                const amount = spaceRow.querySelector(".craftresource-amount");
                if (amount) {
                    amount.innerText = round2(emptySpace) + " / " + def.emptySpace;
                }
                spaceRow.classList.toggle("enough", emptySpace >= def.emptySpace);
                spaceRow.classList.toggle("missing", emptySpace < def.emptySpace);
            }
        }

        if ((Number(def.requiredDiggingPower) || 0) > 0) {
            const diggingPower = getCharacterDiggingPower();
            const powerRow = resourcesPanel.querySelector(
                '[data-build-requirement="diggingPower"]'
            );
            if (powerRow) {
                const amount = powerRow.querySelector(".craftresource-amount");
                if (amount) {
                    amount.innerText = round2(diggingPower)
                        + " / " + def.requiredDiggingPower;
                }
                powerRow.classList.toggle(
                    "enough",
                    diggingPower >= def.requiredDiggingPower
                );
                powerRow.classList.toggle(
                    "missing",
                    diggingPower < def.requiredDiggingPower
                );
            }
        }

        if (Array.isArray(def.spaceElementRequirements)) {
            def.spaceElementRequirements.forEach(function (requirement) {
                const have = getCurrentTileSpaceElementAmount(requirement.element);
                const spaceRow = resourcesPanel.querySelector(
                    '[data-build-requirement="space:' + requirement.element + '"]'
                );
                if (!spaceRow) return;
                const amount = spaceRow.querySelector(".craftresource-amount");
                if (amount) {
                    amount.innerText = round2(have) + " / " + requirement.amount;
                }
                spaceRow.classList.toggle("enough", have >= requirement.amount);
                spaceRow.classList.toggle("missing", have < requirement.amount);
            });
        }

        if ((Number(def.requiredCallOfNatureLevel) || 0) > 0) {
            const callOfNature = getEffectiveLevel("callofnature");
            const levelRow = resourcesPanel.querySelector(
                '[data-build-requirement="callOfNature"]'
            );
            if (levelRow) {
                const amount = levelRow.querySelector(".craftresource-amount");
                if (amount) {
                    amount.innerText = round2(callOfNature)
                        + " / " + def.requiredCallOfNatureLevel;
                }
                levelRow.classList.toggle(
                    "enough", callOfNature >= def.requiredCallOfNatureLevel
                );
                levelRow.classList.toggle(
                    "missing", callOfNature < def.requiredCallOfNatureLevel
                );
            }
        }

        if ((Number(def.manaCost) || 0) > 0) {
            const mana = Math.max(0, Number(player && player.mana) || 0);
            const manaRow = resourcesPanel.querySelector(
                '[data-build-requirement="mana"]'
            );
            if (manaRow) {
                const amount = manaRow.querySelector(".craftresource-amount");
                if (amount) {
                    amount.innerText = round2(mana) + " / " + def.manaCost;
                }
                manaRow.classList.toggle("enough", mana >= def.manaCost);
                manaRow.classList.toggle("missing", mana < def.manaCost);
            }
        }

        if ((Number(def.requiredTreeCount) || 0) > 0) {
            const trees = getCurrentTileTreeCount();
            const treeRow = resourcesPanel.querySelector(
                '[data-build-requirement="trees"]'
            );
            if (treeRow) {
                const amount = treeRow.querySelector(".craftresource-amount");
                if (amount) {
                    amount.innerText = round2(trees)
                        + " / " + def.requiredTreeCount;
                }
                treeRow.classList.toggle(
                    "enough", trees >= def.requiredTreeCount
                );
                treeRow.classList.toggle(
                    "missing", trees < def.requiredTreeCount
                );
            }
        }

        const skillRow = resourcesPanel.querySelector("[data-build-skill]");
        if (skillRow) {
            skillRow.innerText = "Skill: " + def.skill.charAt(0).toUpperCase()
                + def.skill.slice(1) + " Lv "
                + round2(getEffectiveLevel(def.skill));
        }

        const speedRow = resourcesPanel.querySelector("[data-build-speed]");
        if (speedRow) {
            speedRow.innerText = "Construction speed: "
                + round2(getBuildingWorkPerSecond(def)) + " WorkPoints / second";
        }
    }

    const button = document.getElementById("housesbuildbutton");
    if (button) button.disabled = !canBuildBuilding(def);

    refreshHousesInstanceRows();
}

// --- "Furniture" category interface ---------------------------------------
// Camping has its own panel above; this panel covers the separate Furniture
// subsection (WorkBench and future furniture).

function ensureFurniturePanel() {
    const place = document.getElementById(FURNITURE_CATEGORY.placeholderId);
    if (!place) return false;

    if (!document.getElementById("furniturebuildinglist")) {
        place.innerHTML = "";

        const list = document.createElement("div");
        list.className = "craftlist";
        list.id = "furniturebuildinglist";

        const description = document.createElement("div");
        description.className = "craftdescription";
        description.id = "furniturebuildingdescription";

        const details = document.createElement("div");
        details.className = "craftdetails";
        details.id = "furniturebuildingdetails";

        place.appendChild(list);
        place.appendChild(description);
        place.appendChild(details);
    }

    return true;
}

function renderFurnitureList() {
    const list = document.getElementById("furniturebuildinglist");
    if (!list) return;

    list.innerHTML = "";

    const group = document.createElement("div");
    group.className = "habitcategory craftcategory";

    const groupTitle = document.createElement("div");
    groupTitle.className = "habitcategorytitle";
    groupTitle.innerText = FURNITURE_CATEGORY.name;
    group.appendChild(groupTitle);

    const defs = Object.keys(BUILDING_DEFS).map(getBuildingDefinition).filter(function (def) {
        return def && def.category === FURNITURE_CATEGORY.id && (showSpoilers === true || isBuildingUnlocked(def));
    });

    if (!defs.length) {
        const empty = document.createElement("div");
        empty.className = "craftempty";
        empty.innerText = "Nothing to build here yet.";
        group.appendChild(empty);
        list.appendChild(group);
        return;
    }

    if (!defs.some(function (def) { return def.id === selectedFurnitureBuildingId; })) {
        selectedFurnitureBuildingId = defs[0].id;
    }

    const buildingList = document.createElement("ul");
    buildingList.className = "habitlist";

    defs.forEach(function (def) {
        const item = document.createElement("li");
        item.className = "habititem craftrecipe";
        item.id = "furniturebuildingrecipe-" + def.id;
        item.dataset.buildingId = def.id;
        item.classList.toggle("selected", def.id === selectedFurnitureBuildingId);
        item.classList.toggle("unavailable", !canBuildBuilding(def));

        const switchElement = document.createElement("span");
        switchElement.className = "habitswitch";
        switchElement.setAttribute(
            "data-tooltip",
            def.name + "<br>WorkPoints: " + def.workPoints
        );

        const slider = document.createElement("span");
        slider.className = "habitslider";

        const name = document.createElement("span");
        name.className = "habitname";
        name.innerText = def.name;

        switchElement.appendChild(slider);
        switchElement.appendChild(name);
        item.appendChild(switchElement);
        item.addEventListener("click", function () {
            selectedFurnitureBuildingId = def.id;
            renderFurniturePanels();
        });

        buildingList.appendChild(item);
    });

    group.appendChild(buildingList);
    list.appendChild(group);
}

function renderFurnitureResources() {
    const panel = document.getElementById("furniturebuildingdescription");
    if (!panel) return;

    panel.innerHTML = "";
    panel.appendChild(createBuildPanelTitle("Required resources"));

    const def = getSelectedFurnitureBuildingDefinition();
    if (!def) {
        const empty = document.createElement("div");
        empty.className = "craftempty";
        empty.innerText = "Select a building from the list.";
        panel.appendChild(empty);
        return;
    }

    const container = document.createElement("div");
    container.className = "craftresources";

    appendBuildTileRequirementRows(container, def);

    if (def.id === BUILDING_IDS.MAPLE_EXTRACTOR) {
        panel.appendChild(createMapleMetalChoiceBox());
    }
    if (NAIL_REQUIREMENT_AMOUNTS[def.id] != null) {
        panel.appendChild(createNailChoiceBox(def.id));
    }
    if (def.id === BUILDING_IDS.DREAM_CATCHER) {
        panel.appendChild(createDreamCatcherHerbChoiceBox());
    }

    getBuildingBuildRequirements(def).forEach(function (requirement) {
        const row = createBuildResourceRow(def, requirement);
        if (row) container.appendChild(row);
    });

    container.appendChild(createBuildValueRow(
        "WorkPoints",
        String(def.workPoints),
        "work"
    ));

    if ((def.emptySpace || 0) > 0) {
        const emptySpace = getCurrentTileEmptySpace();
        const spaceRow = createBuildValueRow(
            "Empty space",
            round2(emptySpace) + " / " + def.emptySpace,
            "emptySpace"
        );
        spaceRow.classList.add(emptySpace >= def.emptySpace ? "enough" : "missing");
        container.appendChild(spaceRow);
    }

    if ((def.roomSpace || 0) > 0) {
        const roomSpace = getCurrentTileRoomSpace();
        const roomRow = createBuildValueRow(
            "Room space",
            round2(roomSpace) + " / " + def.roomSpace,
            "roomSpace"
        );
        roomRow.classList.add(roomSpace >= def.roomSpace ? "enough" : "missing");
        container.appendChild(roomRow);
    }
    if ((Number(def.requiredDiggingPower) || 0) > 0) {
        const diggingPower = getCharacterDiggingPower();
        const powerRow = createBuildValueRow(
            "Digging power",
            round2(diggingPower) + " / " + def.requiredDiggingPower,
            "diggingPower"
        );
        powerRow.classList.add(
            diggingPower >= def.requiredDiggingPower ? "enough" : "missing"
        );
        container.appendChild(powerRow);
    }
    if ((Number(def.requiredChoppingPower) || 0) > 0) {
        const choppingPower = getCharacterChoppingPower();
        const powerRow = createBuildValueRow(
            "Chopping power",
            round2(choppingPower) + " / " + def.requiredChoppingPower,
            "choppingPower"
        );
        powerRow.classList.add(
            choppingPower >= def.requiredChoppingPower ? "enough" : "missing"
        );
        container.appendChild(powerRow);
    }
    if ((Number(def.requiredCarpentryLevel) || 0) > 0) {
        const carpentry = getEffectiveLevel("carpentry");
        const levelRow = createBuildValueRow(
            "Carpentry",
            round2(carpentry) + " / " + def.requiredCarpentryLevel,
            "carpentry"
        );
        levelRow.classList.add(
            carpentry >= def.requiredCarpentryLevel ? "enough" : "missing"
        );
        container.appendChild(levelRow);
    }
    if ((Number(def.requiredClockworksLevel) || 0) > 0) {
        const clockworks = getEffectiveLevel("clockworks");
        const levelRow = createBuildValueRow(
            "Clockworks",
            round2(clockworks) + " / " + def.requiredClockworksLevel,
            "clockworks"
        );
        levelRow.classList.add(
            clockworks >= def.requiredClockworksLevel ? "enough" : "missing"
        );
        container.appendChild(levelRow);
    }

    if (Array.isArray(def.spaceElementRequirements)) {
        def.spaceElementRequirements.forEach(function (requirement) {
            const have = getCurrentTileSpaceElementAmount(requirement.element);
            const row = createBuildValueRow(
                "Space: " + requirement.element,
                round2(have) + " / " + requirement.amount,
                "space:" + requirement.element
            );
            row.classList.add(have >= requirement.amount ? "enough" : "missing");
            container.appendChild(row);
        });
    }

    panel.appendChild(container);

    const skillRow = document.createElement("div");
    skillRow.className = "craftskillrow";
    skillRow.dataset.buildSkill = "1";
    skillRow.innerText = "Skill: " + def.skill.charAt(0).toUpperCase()
        + def.skill.slice(1) + " Lv " + round2(getEffectiveLevel(def.skill));
    panel.appendChild(skillRow);

    const speedRow = document.createElement("div");
    speedRow.className = "craftskillrow";
    speedRow.dataset.buildSpeed = "1";
    speedRow.innerText = "Construction speed: "
        + round2(getBuildingWorkPerSecond(def)) + " WorkPoints / second";
    panel.appendChild(speedRow);
}

function renderFurnitureInstanceRows(container, def) {
    container.innerHTML = "";

    const tileBuildings = getCurrentTileBuildings().filter(function (building) {
        return building && building.defId === def.id;
    });
    container.dataset.buildingCount = String(tileBuildings.length);

    if (!tileBuildings.length) {
        const empty = document.createElement("div");
        empty.className = "craftempty";
        empty.innerText = "No buildings on this tile.";
        container.appendChild(empty);
        return;
    }

    tileBuildings.forEach(function (building) {
        const row = document.createElement("div");
        row.className = "buildinginstance";
        row.dataset.buildingUid = String(building.uid);
        row.classList.toggle("completed", building.completed);

        const name = document.createElement("div");
        name.className = "buildinginstance-name";
        name.innerText = getBuildingDisplayName(building, def) + " #" + building.uid;

        const status = document.createElement("div");
        status.className = "buildinginstance-status";
        status.innerText = getBuildingInstanceStatus(building, def);

        row.appendChild(name);
        row.appendChild(status);
        container.appendChild(row);
    });
}

function refreshFurnitureInstanceRows() {
    const container = document.getElementById("furniturebuildinginstances");
    const def = getSelectedFurnitureBuildingDefinition();
    if (!container || !def) return;

    const tileBuildings = getCurrentTileBuildings().filter(function (building) {
        return building && building.defId === def.id;
    });
    if (container.dataset.buildingCount !== String(tileBuildings.length)) {
        renderFurnitureDetails();
        return;
    }

    tileBuildings.forEach(function (building) {
        const row = container.querySelector(
            '[data-building-uid="' + building.uid + '"]'
        );
        if (!row) {
            renderFurnitureDetails();
            return;
        }

        const status = row.querySelector(".buildinginstance-status");
        if (status) status.innerText = getBuildingInstanceStatus(building, def);
        row.classList.toggle("completed", building.completed);
    });
}

function renderFurnitureDetails() {
    const panel = document.getElementById("furniturebuildingdetails");
    if (!panel) return;

    panel.innerHTML = "";

    const def = getSelectedFurnitureBuildingDefinition();
    if (!def) {
        panel.appendChild(createBuildPanelTitle("Building"));
        const empty = document.createElement("div");
        empty.className = "craftempty";
        empty.innerText = "No building selected.";
        panel.appendChild(empty);
        return;
    }

    panel.appendChild(createBuildPanelTitle("Building"));

    const info = document.createElement("div");
    info.className = "craftdetailsitem";

    const icon = document.createElement("div");
    icon.className = "buildingicon";
    icon.innerHTML = '<i class="fa ' + (def.iconClass || "fa-house") + '"></i>';
    info.appendChild(icon);

    const heading = document.createElement("div");
    heading.className = "buildingtitle";
    heading.innerText = def.name;
    info.appendChild(heading);

    const summaryParts = ["WorkPoints: " + def.workPoints];
    if ((def.emptySpace || 0) > 0) {
        summaryParts.push("Empty space: " + def.emptySpace);
    }
    if ((def.roomSpace || 0) > 0) {
        summaryParts.push("Room space: " + def.roomSpace);
    }
    if ((Number(def.requiredDiggingPower) || 0) > 0) {
        summaryParts.push("Digging power: " + def.requiredDiggingPower);
    }
    if ((Number(def.requiredChoppingPower) || 0) > 0) {
        summaryParts.push("Chopping power: " + def.requiredChoppingPower);
    }
    if ((Number(def.requiredCallOfNatureLevel) || 0) > 0) {
        summaryParts.push("Call Of Nature: " + def.requiredCallOfNatureLevel);
    }
    if ((Number(def.manaCost) || 0) > 0) {
        summaryParts.push("Mana: " + def.manaCost);
    }
    if ((Number(def.requiredTreeCount) || 0) > 0) {
        summaryParts.push("Trees on tile: " + def.requiredTreeCount);
    }
    if (Array.isArray(def.spaceElementRequirements)) {
        def.spaceElementRequirements.forEach(function (requirement) {
            summaryParts.push("Space: " + requirement.element + " " + requirement.amount);
        });
    }
    if ((Number(def.requiredClockworksLevel) || 0) > 0) {
        summaryParts.push("Clockworks: " + def.requiredClockworksLevel);
    }
    summaryParts.push("Skill: " + def.skill);

    const work = document.createElement("div");
    work.className = "craftnote";
    work.innerText = summaryParts.join(" | ");
    info.appendChild(work);

    if (def.effectText) {
        const effect = document.createElement("div");
        effect.className = "craftnote buildingeffect";
        effect.innerText = "Effect: " + def.effectText;
        info.appendChild(effect);
    }

    const description = document.createElement("div");
    description.className = "craftitemdescription";
    description.innerText = def.description;
    info.appendChild(description);

    panel.appendChild(info);

    panel.appendChild(createBuildPanelTitle("On this tile"));

    const instances = document.createElement("div");
    instances.className = "buildinginstances";
    instances.id = "furniturebuildinginstances";
    renderFurnitureInstanceRows(instances, def);
    panel.appendChild(instances);

    const button = document.createElement("button");
    button.type = "button";
    button.id = "furniturebuildbutton";
    button.className = "craftbutton";
    button.innerText = "Build";
    button.disabled = !canBuildBuilding(def);
    button.addEventListener("click", function () {
        performBuild(def);
    });
    panel.appendChild(button);
}

function renderFurniturePanels() {
    if (!ensureFurniturePanel()) return;

    renderFurnitureList();
    renderFurnitureResources();
    renderFurnitureDetails();
    refreshFurnitureAvailability();
}

function refreshFurnitureAvailability() {
    if (typeof BUILDING_DEFS === "undefined") return;

    const def = getSelectedFurnitureBuildingDefinition();
    if (!def) return;

    const row = document.getElementById("furniturebuildingrecipe-" + def.id);
    if (row) row.classList.toggle("unavailable", !canBuildBuilding(def));

    const resourcesPanel = document.getElementById("furniturebuildingdescription");
    if (resourcesPanel) {
        refreshBuildTileRequirementRows(resourcesPanel, def);

        getBuildingBuildRequirements(def).forEach(function (requirement) {
            const resourceRow = resourcesPanel.querySelector(
                '[data-build-resource="' + requirement.resourceId + '"]'
            );
            if (!resourceRow) return;

            const have = getBuildingResourceAmount(requirement.resourceId);
            const amount = resourceRow.querySelector(".craftresource-amount");
            if (amount) {
                amount.innerText = round2(have) + " / " + requirement.amount;
            }

            resourceRow.classList.toggle("enough", have >= requirement.amount);
            resourceRow.classList.toggle("missing", have < requirement.amount);
        });

        if ((def.emptySpace || 0) > 0) {
            const emptySpace = getCurrentTileEmptySpace();
            const spaceRow = resourcesPanel.querySelector(
                '[data-build-requirement="emptySpace"]'
            );
            if (spaceRow) {
                const amount = spaceRow.querySelector(".craftresource-amount");
                if (amount) {
                    amount.innerText = round2(emptySpace) + " / " + def.emptySpace;
                }
                spaceRow.classList.toggle("enough", emptySpace >= def.emptySpace);
                spaceRow.classList.toggle("missing", emptySpace < def.emptySpace);
            }
        }

        if ((def.roomSpace || 0) > 0) {
            const roomSpace = getCurrentTileRoomSpace();
            const roomRow = resourcesPanel.querySelector(
                '[data-build-requirement="roomSpace"]'
            );
            if (roomRow) {
                const amount = roomRow.querySelector(".craftresource-amount");
                if (amount) {
                    amount.innerText = round2(roomSpace) + " / " + def.roomSpace;
                }
                roomRow.classList.toggle("enough", roomSpace >= def.roomSpace);
                roomRow.classList.toggle("missing", roomSpace < def.roomSpace);
            }
        }
        if ((Number(def.requiredDiggingPower) || 0) > 0) {
            const diggingPower = getCharacterDiggingPower();
            const powerRow = resourcesPanel.querySelector(
                '[data-build-requirement="diggingPower"]'
            );
            if (powerRow) {
                const amount = powerRow.querySelector(".craftresource-amount");
                if (amount) {
                    amount.innerText = round2(diggingPower)
                        + " / " + def.requiredDiggingPower;
                }
                powerRow.classList.toggle(
                    "enough",
                    diggingPower >= def.requiredDiggingPower
                );
                powerRow.classList.toggle(
                    "missing",
                    diggingPower < def.requiredDiggingPower
                );
            }
        }
        if ((Number(def.requiredChoppingPower) || 0) > 0) {
            const choppingPower = getCharacterChoppingPower();
            const powerRow = resourcesPanel.querySelector(
                '[data-build-requirement="choppingPower"]'
            );
            if (powerRow) {
                const amount = powerRow.querySelector(".craftresource-amount");
                if (amount) {
                    amount.innerText = round2(choppingPower)
                        + " / " + def.requiredChoppingPower;
                }
                powerRow.classList.toggle(
                    "enough",
                    choppingPower >= def.requiredChoppingPower
                );
                powerRow.classList.toggle(
                    "missing",
                    choppingPower < def.requiredChoppingPower
                );
            }
        }

        if (Array.isArray(def.spaceElementRequirements)) {
            def.spaceElementRequirements.forEach(function (requirement) {
                const have = getCurrentTileSpaceElementAmount(requirement.element);
                const spaceRow = resourcesPanel.querySelector(
                    '[data-build-requirement="space:' + requirement.element + '"]'
                );
                if (!spaceRow) return;
                const amount = spaceRow.querySelector(".craftresource-amount");
                if (amount) {
                    amount.innerText = round2(have) + " / " + requirement.amount;
                }
                spaceRow.classList.toggle("enough", have >= requirement.amount);
                spaceRow.classList.toggle("missing", have < requirement.amount);
            });
        }

        const skillRow = resourcesPanel.querySelector("[data-build-skill]");
        if (skillRow) {
            skillRow.innerText = "Skill: " + def.skill.charAt(0).toUpperCase()
                + def.skill.slice(1) + " Lv "
                + round2(getEffectiveLevel(def.skill));
        }

        const speedRow = resourcesPanel.querySelector("[data-build-speed]");
        if (speedRow) {
            speedRow.innerText = "Construction speed: "
                + round2(getBuildingWorkPerSecond(def)) + " WorkPoints / second";
        }
    }

    const button = document.getElementById("furniturebuildbutton");
    if (button) button.disabled = !canBuildBuilding(def);

    refreshFurnitureInstanceRows();
}

// --- improve interface ------------------------------------------------------

function getSelectedImprovementBuilding() {
    if (selectedImprovementUid === null) return null;

    return getImprovementCandidates().find(function (building) {
        return building.uid === selectedImprovementUid;
    }) || null;
}

function ensureImprovePanel() {
    const place = document.getElementById(BUILDING_IMPROVE_CATEGORY.placeholderId);
    if (!place) return false;

    if (!document.getElementById("improvelist")) {
        place.innerHTML = "";

        const list = document.createElement("div");
        list.className = "craftlist";
        list.id = "improvelist";

        const description = document.createElement("div");
        description.className = "craftdescription";
        description.id = "improvedescription";

        const details = document.createElement("div");
        details.className = "craftdetails";
        details.id = "improvedetails";

        place.appendChild(list);
        place.appendChild(description);
        place.appendChild(details);
    }

    return true;
}

function renderImproveList() {
    const list = document.getElementById("improvelist");
    if (!list) return;

    list.innerHTML = "";

    const group = document.createElement("div");
    group.className = "habitcategory craftcategory";

    const groupTitle = document.createElement("div");
    groupTitle.className = "habitcategorytitle";
    groupTitle.innerText = BUILDING_IMPROVE_CATEGORY.name;
    group.appendChild(groupTitle);

    const candidates = getImprovementCandidates();
    list.dataset.candidateCount = String(candidates.length);
    list.dataset.candidateSignature = candidates.map(function (building) {
        return building.uid;
    }).join(",");

    if (!candidates.length) {
        const empty = document.createElement("div");
        empty.className = "craftempty";
        empty.innerText = "No completed buildings can be improved right now.";
        group.appendChild(empty);
    } else {
        const buildingList = document.createElement("ul");
        buildingList.className = "habitlist";

        candidates.forEach(function (building) {
            const def = getBuildingDefinition(building.defId);
            if (!def) return;

            const item = document.createElement("li");
            item.className = "habititem craftrecipe";
            item.id = "buildingimprove-" + building.uid;
            item.dataset.buildingUid = String(building.uid);
            item.classList.toggle("selected", building.uid === selectedImprovementUid);
            item.classList.toggle("unavailable", !canPerformAnyBuildingUpgrade(building));

            const currentQuality = getBuildingQualityValue(building);
            const targetQuality = getImprovementResourceQuality(building);
            const improvedQuality = getImprovedBuildingQuality(building);

            const switchElement = document.createElement("span");
            switchElement.className = "habitswitch";
            switchElement.setAttribute(
                "data-tooltip",
                def.name + " #" + building.uid
                    + "<br>Current quality: Q" + round2(currentQuality)
                    + "<br>Target quality: Q" + round2(targetQuality)
                    + "<br>After improvement: Q" + round2(improvedQuality)
            );

            const slider = document.createElement("span");
            slider.className = "habitslider";

            const name = document.createElement("span");
            name.className = "habitname";
            name.innerText = def.name + " #" + building.uid
                + " (Q" + round2(currentQuality) + ")";

            switchElement.appendChild(slider);
            switchElement.appendChild(name);
            item.appendChild(switchElement);
            item.addEventListener("click", function () {
                selectedImprovementUid = building.uid;
                renderImprovePanels();
            });

            buildingList.appendChild(item);
        });

        group.appendChild(buildingList);
    }
    list.appendChild(group);

    renderAutomaticBuildingSwitches(list);
}

function getCompletedAutomaticBuildings() {
    if (!Array.isArray(buildings)) return [];
    return buildings.filter(function (building) {
        return !!building
            && building.completed === true
            && !building.removed
            && isAutomaticBuilding(building);
    });
}

// The Improve screen also owns the on/off switches of automatic buildings.
// Disabled buildings still exist and can be improved; they just consume no
// KineticPower and produce nothing until switched back on.
function renderAutomaticBuildingSwitches(list) {
    const group = document.createElement("div");
    group.className = "habitcategory craftcategory";

    const groupTitle = document.createElement("div");
    groupTitle.className = "habitcategorytitle";
    groupTitle.innerText = "Automatic buildings";
    group.appendChild(groupTitle);

    const automaticBuildings = getCompletedAutomaticBuildings();
    if (!automaticBuildings.length) {
        const empty = document.createElement("div");
        empty.className = "craftempty";
        empty.innerText = "No completed automatic buildings yet.";
        group.appendChild(empty);
        list.appendChild(group);
        return;
    }

    const buildingList = document.createElement("ul");
    buildingList.className = "habitlist";

    automaticBuildings.forEach(function (building) {
        const def = getBuildingDefinition(building.defId);
        if (!def) return;

        const enabled = isAutomaticBuildingEnabled(building);
        const defConsumption = Number(def.kineticConsumption
            ? def.kineticConsumption.base
                + (Number(def.kineticConsumption.perQuality) || 0)
                    * getBuildingQualityValue(building)
            : 0);
        const clockTempusPerHour = def.id === BUILDING_IDS.CLOCK
            ? AUTOMATIC_CLOCK_TEMPUS_PER_QUALITY_HOUR
                * getBuildingQualityValue(building)
            : 0;

        const item = document.createElement("li");
        item.className = "habititem craftrecipe";
        item.id = "buildingauto-" + building.uid;
        item.dataset.buildingUid = String(building.uid);

        const label = document.createElement("label");
        label.className = "habitswitch";
        label.setAttribute(
            "data-tooltip",
            def.name + " #" + building.uid
                + "<br>Tile: " + building.x + ", " + building.y
                + "<br>Production: " + (enabled ? "On" : "Off")
                + "<br>KineticPower per hour: " + round2(defConsumption)
                + (clockTempusPerHour > 0
                    ? "<br>Tempus per hour: "
                        + formatAutomaticTempusAmount(clockTempusPerHour)
                    : "")
        );

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = enabled;
        checkbox.addEventListener("change", function () {
            setAutomaticBuildingEnabled(building, checkbox.checked);
        });

        const slider = document.createElement("span");
        slider.className = "habitslider";

        const name = document.createElement("span");
        name.className = "habitname";
        name.innerText = def.name + " #" + building.uid
            + " (" + building.x + ", " + building.y + ")"
            + (enabled ? "" : " - Off");

        label.appendChild(checkbox);
        label.appendChild(slider);
        label.appendChild(name);
        item.appendChild(label);
        buildingList.appendChild(item);
    });

    group.appendChild(buildingList);
    list.appendChild(group);
}

function createImproveUpdateSelector(building, def) {
    const box = document.createElement("div");
    box.className = "craftchoice";

    const label = document.createElement("label");
    label.className = "craftchoice-label";
    label.innerText = "Select update";
    label.htmlFor = "improve-update-select";
    box.appendChild(label);

    const select = document.createElement("select");
    select.id = "improve-update-select";
    select.className = "craftchoice-select";

    getBuildingUpgradeOptions(def).forEach(function (option) {
        const element = document.createElement("option");
        element.value = option.id;
        element.innerText = option.name;
        select.appendChild(element);
    });

    select.value = getBuildingSelectedUpgradeId(building);
    select.addEventListener("change", function () {
        if (!setBuildingSelectedUpgradeId(building, select.value)) return;
        markBuildingsChanged();
        renderImprovePanels();
    });

    box.appendChild(select);
    return box;
}

function createImproveMetalChoice(building) {
    const box = document.createElement("div");
    box.className = "craftchoice";

    const label = document.createElement("label");
    label.className = "craftchoice-label";
    label.innerText = "Choose metal sheet:";
    label.htmlFor = "improve-metal-choice";
    box.appendChild(label);

    if (typeof createCraftIngredientSelect === "function") {
        box.appendChild(createCraftIngredientSelect({
            id: "improve-metal-choice",
            resourceIds: MAPLE_METAL_SHEET_CHOICES,
            selectedResourceId: getBuildingUpgradeMetalSheetId(building),
            includeNone: false,
            onSelect: function (resourceId) {
                if (!setBuildingUpgradeMetalSheetId(building, resourceId)) return;
                markBuildingsChanged();
                renderImprovePanels();
            },
        }));
        return box;
    }

    const select = document.createElement("select");
    select.id = "improve-metal-choice";
    select.className = "craftchoice-select";
    MAPLE_METAL_SHEET_CHOICES.forEach(function (resourceId) {
        const option = document.createElement("option");
        option.value = String(resourceId);
        option.innerText = RESOURCE_DEFS[resourceId]
            ? RESOURCE_DEFS[resourceId].name
            : String(resourceId);
        select.appendChild(option);
    });
    select.value = String(getBuildingUpgradeMetalSheetId(building));
    select.addEventListener("change", function () {
        if (!setBuildingUpgradeMetalSheetId(building, Number(select.value))) return;
        markBuildingsChanged();
        renderImprovePanels();
    });
    box.appendChild(select);
    return box;
}

function appendQualityImprovementCost(panel, building, def) {
    const cost = getBuildingImproveCost(def);
    if (!def || !cost) {
        const empty = document.createElement("div");
        empty.className = "craftempty";
        empty.innerText = "This building cannot be improved.";
        panel.appendChild(empty);
        return;
    }

    const container = document.createElement("div");
    container.className = "craftresources";

    cost.resources.forEach(function (requirement) {
        const row = createBuildResourceRow(def, requirement);
        if (row) container.appendChild(row);
    });

    container.appendChild(createBuildValueRow(
        "WorkPoints",
        String(cost.workPoints),
        "improveWork"
    ));

    container.appendChild(createBuildValueRow(
        "Skill experience",
        "+" + round2(getBuildingImproveSkillExp(def)),
        "improveExp"
    ));

    container.appendChild(createBuildValueRow(
        "Current quality",
        "Q" + round2(getBuildingQualityValue(building)),
        "currentQuality"
    ));

    container.appendChild(createBuildValueRow(
        "Target quality",
        "Q" + round2(getImprovementResourceQuality(building)),
        "resourceQuality"
    ));

    container.appendChild(createBuildValueRow(
        "After improvement",
        "Q" + round2(getImprovedBuildingQuality(building)),
        "resultQuality"
    ));

    panel.appendChild(container);

    const skillRow = document.createElement("div");
    skillRow.className = "craftskillrow";
    skillRow.dataset.improveSkill = "1";
    skillRow.innerText = "Skill: " + def.skill.charAt(0).toUpperCase()
        + def.skill.slice(1) + " Lv " + round2(getEffectiveLevel(def.skill))
        + " | Quality step: "
        + round2(getImprovementSkillFactor(building) * 100) + "%";
    panel.appendChild(skillRow);

    const note = document.createElement("div");
    note.className = "craftskillrow";
    note.innerText = "Quality rises by 10% of the difference to the target quality.";
    panel.appendChild(note);
}

function appendBuildingUpgradeCost(panel, building, def, upgradeId) {
    const state = getBuildingUpgradeRequirementState(building, upgradeId);
    const cost = state.cost;
    if (!cost) {
        const empty = document.createElement("div");
        empty.className = "craftempty";
        empty.innerText = "This update is not available for this building.";
        panel.appendChild(empty);
        return;
    }

    const level = state.level;
    const roomSpaceGain = getBuildingUpgradeRoomSpaceGain(building, upgradeId);
    const emptySpaceGain = getBuildingUpgradeEmptySpaceGain(building, upgradeId);

    const container = document.createElement("div");
    container.className = "craftresources";

    cost.resources.forEach(function (requirement) {
        const row = createBuildResourceRow(def, requirement);
        if (row) container.appendChild(row);
    });

    container.appendChild(createBuildValueRow(
        "Current level",
        String(level),
        "upgradeLevel"
    ));

    if (upgradeId === BUILDING_UPGRADE_IDS.ESTABLISH_BASEMENT) {
        container.appendChild(createBuildValueRow(
            "Maximum level",
            "1",
            "upgradeMaxLevel"
        ));
    }

    container.appendChild(createBuildValueRow(
        emptySpaceGain > 0 ? "EmptySpace gained" : "RoomSpace gained",
        "+" + round2(emptySpaceGain > 0 ? emptySpaceGain : roomSpaceGain),
        "upgradeRoomSpace"
    ));

    const requirement = state.skillRequirement;
    if (requirement) {
        container.appendChild(createBuildValueRow(
            "Required " + requirement.label,
            round2(requirement.level),
            "upgradeSkillRequirement"
        ));
    }

    panel.appendChild(container);

    const requirementRow = document.createElement("div");
    requirementRow.className = "craftskillrow";
    requirementRow.dataset.improveUpgradeSkill = "1";
    if (requirement) {
        requirementRow.classList.toggle("missing", !state.skillMet);
        requirementRow.innerText = requirement.label + " Lv "
            + round2(state.skillLevel) + " / " + round2(requirement.level)
            + (state.skillMet ? "" : " (requirement not met)");
        panel.appendChild(requirementRow);
    }

    if (!state.prerequisiteMet) {
        const prerequisiteRow = document.createElement("div");
        prerequisiteRow.className = "craftskillrow missing";
        prerequisiteRow.innerText = "Requires Establish basement first.";
        panel.appendChild(prerequisiteRow);
    }

    if (state.maxed) {
        const maxedRow = document.createElement("div");
        maxedRow.className = "craftskillrow missing";
        maxedRow.innerText = "Maximum level reached.";
        panel.appendChild(maxedRow);
    }

    const note = document.createElement("div");
    note.className = "craftskillrow";
    if (upgradeId === BUILDING_UPGRADE_IDS.ESTABLISH_BASEMENT) {
        note.innerText = "Can be established only once.";
    } else if (upgradeId === BUILDING_UPGRADE_IDS.EXPAND_BASEMENT) {
        note.innerText = "Each next level costs 20% more and raises the Digging requirement by 20%.";
    } else if (upgradeId === BUILDING_UPGRADE_IDS.GROW_MORE_ROOMS) {
        note.innerText = "Each next level adds 5 EmptySpace and raises the Call Of Nature requirement by 20%.";
    } else {
        note.innerText = "Each next floor doubles the cost and the Architecture requirement.";
    }
    panel.appendChild(note);
}

function renderImproveResources() {
    const panel = document.getElementById("improvedescription");
    if (!panel) return;

    panel.innerHTML = "";

    const building = getSelectedImprovementBuilding();
    if (!building) {
        panel.appendChild(createBuildPanelTitle("Select update"));
        panel.appendChild(createBuildPanelTitle("Current update and cost"));
        const empty = document.createElement("div");
        empty.className = "craftempty";
        empty.innerText = "Select a completed building from the list.";
        panel.appendChild(empty);
        return;
    }

    const def = getBuildingDefinition(building.defId);
    if (!def) {
        panel.appendChild(createBuildPanelTitle("Select update"));
        panel.appendChild(createBuildPanelTitle("Current update and cost"));
        const empty = document.createElement("div");
        empty.className = "craftempty";
        empty.innerText = "This building cannot be improved.";
        panel.appendChild(empty);
        return;
    }

    const upgradeId = getBuildingSelectedUpgradeId(building);

    panel.appendChild(createImproveUpdateSelector(building, def));
    panel.appendChild(createBuildPanelTitle("Current update and cost"));

    if (upgradeId === BUILDING_UPGRADE_IDS.IMPROVE_QUALITY) {
        appendQualityImprovementCost(panel, building, def);
        return;
    }

    if (upgradeId === BUILDING_UPGRADE_IDS.EXPAND_BASEMENT
        || upgradeId === BUILDING_UPGRADE_IDS.ADD_FLOOR) {
        panel.appendChild(createImproveMetalChoice(building));
    }

    appendBuildingUpgradeCost(panel, building, def, upgradeId);
}

function renderImproveDetails() {
    const panel = document.getElementById("improvedetails");
    if (!panel) return;

    panel.innerHTML = "";
    panel.appendChild(createBuildPanelTitle("Improve"));

    const building = getSelectedImprovementBuilding();
    if (!building) {
        const empty = document.createElement("div");
        empty.className = "craftempty";
        empty.innerText = "Nothing selected for improvement.";
        panel.appendChild(empty);
        return;
    }

    const def = getBuildingDefinition(building.defId);
    const cost = getBuildingImproveCost(def);
    if (!def || !cost) return;

    const upgradeId = getBuildingSelectedUpgradeId(building);
    const isQuality = upgradeId === BUILDING_UPGRADE_IDS.IMPROVE_QUALITY;
    const upgradeState = isQuality
        ? null
        : getBuildingUpgradeRequirementState(building, upgradeId);

    const info = document.createElement("div");
    info.className = "craftdetailsitem";

    const icon = document.createElement("div");
    icon.className = "buildingicon";
    icon.innerHTML = '<i class="fa ' + (def.iconClass || "fa-fire") + '"></i>';
    info.appendChild(icon);

    const heading = document.createElement("div");
    heading.className = "buildingtitle";
    heading.innerText = def.name + " #" + building.uid;
    info.appendChild(heading);

    if (isQuality) {
        const work = document.createElement("div");
        work.className = "craftnote";
        work.innerText = "Current quality: Q" + round2(getBuildingQualityValue(building))
            + " | Resource quality: Q" + round2(getImprovementResourceQuality(building))
            + " | After improvement: Q" + round2(getImprovedBuildingQuality(building));
        info.appendChild(work);

        const workCost = document.createElement("div");
        workCost.className = "craftnote";
        workCost.innerText = "Improvement work: " + cost.workPoints + " WorkPoints"
            + " | Skill: " + def.skill
            + " | Skill exp: +" + round2(getBuildingImproveSkillExp(def));
        info.appendChild(workCost);
    } else {
        const state = document.createElement("div");
        state.className = "craftnote";
        const upgradeEmptySpaceGain = getBuildingUpgradeEmptySpaceGain(
            building, upgradeId
        );
        state.innerText = "Level: " + upgradeState.level
            + (upgradeEmptySpaceGain > 0
                ? " | EmptySpace per level: +" + round2(upgradeEmptySpaceGain)
                : " | RoomSpace per level: +"
                    + round2(getBuildingUpgradeRoomSpaceGain(building, upgradeId)))
            + (upgradeState.maxed ? " | Maximum level reached." : "");
        info.appendChild(state);

        if (upgradeState.skillRequirement) {
            const skillState = document.createElement("div");
            skillState.className = "craftnote";
            skillState.innerText = "Required " + upgradeState.skillRequirement.label + ": "
                + round2(upgradeState.skillRequirement.level)
                + " | Current: " + round2(upgradeState.skillLevel);
            info.appendChild(skillState);
        }

        const choice = document.createElement("div");
        choice.className = "craftnote";
        choice.innerText = getBuildingUpgradeName(upgradeId);
        info.appendChild(choice);

        upgradeState.reasons.forEach(function (reason) {
            const blocked = document.createElement("div");
            blocked.className = "craftnote missing";
            blocked.innerText = reason;
            info.appendChild(blocked);
        });
    }

    if (def.effectText) {
        const effect = document.createElement("div");
        effect.className = "craftnote buildingeffect";
        effect.innerText = "Effect: " + def.effectText;
        info.appendChild(effect);
    }

    const description = document.createElement("div");
    description.className = "craftitemdescription";
    description.innerText = def.description;
    info.appendChild(description);

    panel.appendChild(info);

    const button = document.createElement("button");
    button.type = "button";
    button.id = "improvebutton";
    button.className = "craftbutton";
    button.innerText = isQuality ? "Improve" : getBuildingUpgradeName(upgradeId);
    const canApply = isQuality
        ? canPerformBuildingUpgrade(building, upgradeId)
        : upgradeState.ok;
    button.disabled = !canApply;
    if (!canApply && !isQuality && upgradeState.reasons.length) {
        button.title = upgradeState.reasons.join(" ");
    }
    button.addEventListener("click", function () {
        performSelectedBuildingUpgrade(building);
    });
    panel.appendChild(button);
}

function renderImprovePanels() {
    if (!ensureImprovePanel()) return;

    let candidates = getImprovementCandidates();
    if (!candidates.length) {
        selectedImprovementUid = null;
    } else if (!candidates.some(function (building) {
        return building.uid === selectedImprovementUid;
    })) {
        selectedImprovementUid = candidates[0].uid;
    }

    renderImproveList();
    renderImproveResources();
    renderImproveDetails();
    refreshImproveAvailability();
}

function refreshImproveAvailability() {
    const panel = document.getElementById("improvedescription");
    const list = document.getElementById("improvelist");
    if (!panel || !list) return;

    const candidates = getImprovementCandidates();
    const signature = candidates.map(function (building) {
        return building.uid;
    }).join(",");
    if (list.dataset.candidateSignature !== signature) {
        renderImprovePanels();
        return;
    }

    const building = getSelectedImprovementBuilding();
    if (!building) {
        const button = document.getElementById("improvebutton");
        if (button) button.disabled = true;
        return;
    }

    const def = getBuildingDefinition(building.defId);
    const upgradeId = getBuildingSelectedUpgradeId(building);
    const isQuality = upgradeId === BUILDING_UPGRADE_IDS.IMPROVE_QUALITY;
    const cost = isQuality
        ? getBuildingImproveCost(def)
        : getBuildingUpgradeCost(building, upgradeId);
    if (!def || !cost) return;

    cost.resources.forEach(function (requirement) {
        const row = panel.querySelector(
            '[data-build-resource="' + requirement.resourceId + '"]'
        );
        if (!row) return;

        const have = getBuildingResourceAmount(requirement.resourceId);
        const amount = row.querySelector(".craftresource-amount");
        if (amount) {
            amount.innerText = round2(have) + " / " + requirement.amount;
        }
        row.classList.toggle("enough", have >= requirement.amount);
        row.classList.toggle("missing", have < requirement.amount);
    });

    const updateValueRow = function (key, text) {
        const row = panel.querySelector('[data-build-requirement="' + key + '"]');
        if (!row) return;
        const amount = row.querySelector(".craftresource-amount");
        if (amount) amount.innerText = text;
    };

    if (isQuality) {
        updateValueRow(
            "currentQuality",
            "Q" + round2(getBuildingQualityValue(building))
        );
        updateValueRow(
            "resourceQuality",
            "Q" + round2(getImprovementResourceQuality(building))
        );
        updateValueRow(
            "resultQuality",
            "Q" + round2(getImprovedBuildingQuality(building))
        );

        const skillRow = panel.querySelector("[data-improve-skill]");
        if (skillRow) {
            skillRow.innerText = "Skill: " + def.skill.charAt(0).toUpperCase()
                + def.skill.slice(1) + " Lv " + round2(getEffectiveLevel(def.skill))
                + " | Quality step: "
                + round2(getImprovementSkillFactor(building) * 100) + "%";
        }
    } else {
        const upgradeState = getBuildingUpgradeRequirementState(building, upgradeId);
        updateValueRow("upgradeLevel", String(upgradeState.level));
        updateValueRow(
            "upgradeRoomSpace",
            "+" + round2(getBuildingUpgradeRoomSpaceGain(building, upgradeId))
        );

        const requirement = upgradeState.skillRequirement;
        if (requirement) {
            updateValueRow("upgradeSkillRequirement", round2(requirement.level));
            const requirementRow = panel.querySelector("[data-improve-upgrade-skill]");
            if (requirementRow) {
                requirementRow.classList.toggle("missing", !upgradeState.skillMet);
                requirementRow.innerText = requirement.label + " Lv "
                    + round2(upgradeState.skillLevel) + " / " + round2(requirement.level)
                    + (upgradeState.skillMet ? "" : " (requirement not met)");
            }
        }
    }

    const button = document.getElementById("improvebutton");
    if (button) button.disabled = !canPerformBuildingUpgrade(building, upgradeId);
}

function performImprovement(building) {
    if (!building) return false;

    if (!canImproveBuilding(building)) {
        logMessage("Not enough resources or quality to improve this building.");
        return false;
    }

    const def = getBuildingDefinition(building.defId);
    const cost = getBuildingImproveCost(def);
    if (!def || !cost) return false;

    const oldQuality = getBuildingQualityValue(building);
    const targetQuality = getImprovementResourceQuality(building);
    const newQuality = getImprovedBuildingQuality(building);

    cost.resources.forEach(function (requirement) {
        const stack = resources[requirement.resourceId];
        if (!stack) return;
        stack.amount = round2(Math.max(0, stack.amount - requirement.amount));
    });

    building.quality = newQuality;
    markBuildingsChanged();
    syncTileKineticPower(currentTile);

    const skillExp = getBuildingImproveSkillExp(def);
    if (skillExp > 0
        && player
        && player[def.skill]
        && typeof player[def.skill].addexp === "function") {
        player[def.skill].addexp(skillExp);
    }

    // Infrastructure and housing improvements also train Architecture, just
    // like their construction, at the same 1/10 share.
    let architectureExp = 0;
    if (skillExp > 0
        && player
        && player.architecture
        && typeof player.architecture.addexp === "function"
        && def.skill !== "architecture"
        && (def.category === BUILDINGS_CATEGORY.id
            || def.category === HOUSES_CATEGORY.id)) {
        architectureExp = skillExp;
        player.architecture.addexp(architectureExp);
    }

    if (typeof renderResources === "function") renderResources();
    renderBuildPanels();
    refreshMapCoordinates(true);
    if (typeof updateGUI === "function") updateGUI();

    let expText = "+" + round2(skillExp) + " " + def.skill + " exp";
    if (architectureExp > 0) {
        expText += " and +" + round2(architectureExp) + " architecture exp";
    }

    logMessage("Improved " + def.name + " #" + building.uid
        + ": Q" + round2(oldQuality) + " -> Q" + round2(newQuality)
        + " (resource quality Q" + round2(targetQuality) + ")."
        + " Gained " + expText + ".");
    return true;
}

function performSelectedBuildingUpgrade(building) {
    if (!building) return false;
    const upgradeId = getBuildingSelectedUpgradeId(building);
    if (upgradeId === BUILDING_UPGRADE_IDS.IMPROVE_QUALITY) {
        return performImprovement(building);
    }
    return performBuildingUpgrade(building, upgradeId);
}

function performBuildingUpgrade(building, upgradeId) {
    if (!building || !upgradeId) return false;

    // Quality improvement has its own apply path; never treat it as a level
    // upgrade here, otherwise it would consume resources without improving.
    if (upgradeId === BUILDING_UPGRADE_IDS.IMPROVE_QUALITY) return false;

    const state = getBuildingUpgradeRequirementState(building, upgradeId);
    if (!state.ok) {
        logMessage(state.reasons.length
            ? state.reasons.join(" ")
            : "Not enough resources, skill or prerequisites for this upgrade.");
        return false;
    }

    const def = state.def;
    const cost = state.cost;
    if (!def || !cost || !Array.isArray(cost.resources)) return false;

    const oldLevel = state.level;
    if (oldLevel + 1 > state.maxLevel) return false;
    const roomSpaceGain = getBuildingUpgradeRoomSpaceGain(building, upgradeId);
    const emptySpaceGain = getBuildingUpgradeEmptySpaceGain(building, upgradeId);

    cost.resources.forEach(function (requirement) {
        const stack = resources[requirement.resourceId];
        if (!stack) return;
        stack.amount = round2(Math.max(0, stack.amount - requirement.amount));
    });

    setBuildingUpgradeLevel(building, upgradeId, oldLevel + 1);
    if (emptySpaceGain > 0) {
        addCurrentTileEmptySpace(emptySpaceGain);
    } else {
        addCurrentTileRoomSpace(roomSpaceGain);
    }
    markBuildingsChanged();

    if (typeof renderResources === "function") renderResources();
    renderBuildPanels();
    refreshMapCoordinates(true);
    if (typeof updateGUI === "function") updateGUI();

    const gainedSpace = emptySpaceGain > 0
        ? round2(emptySpaceGain) + " EmptySpace"
        : round2(roomSpaceGain) + " RoomSpace";
    logMessage("Upgraded " + def.name + " #" + building.uid
        + ": " + getBuildingUpgradeName(upgradeId)
        + " level " + (oldLevel + 1)
        + " (+" + gainedSpace + ").");
    return true;
}

function setActiveBuildCategory(categoryId) {
    const activeId = categoryId || BUILDING_CATEGORY.id;
    const changed = activeBuildCategoryId !== activeId;
    activeBuildCategoryId = activeId;

    BUILDING_CATEGORIES.forEach(function (category) {
        const button = document.getElementById(category.buttonId);
        const place = document.getElementById(category.placeholderId);

        if (button) button.classList.toggle("active", category.id === activeId);
        if (place) place.style.display = category.id === activeId ? "block" : "none";
    });

    if (changed) {
        renderBuildCategory(activeId);
        refreshBuildAvailability();
    }
}

function initBuildInterface() {
    const buildPlace = document.getElementById("buildplace");
    if (!buildPlace) return;

    BUILDING_CATEGORIES.forEach(function (category) {
        if (document.getElementById(category.buttonId)) return;

        const button = document.createElement("button");
        button.type = "button";
        button.id = category.buttonId;
        button.className = "buildsub";
        button.innerText = category.name;
        button.setAttribute(
            "data-tooltip",
            category.id === BUILDING_IMPROVE_CATEGORY.id
                ? "Improve completed buildings on the current tile."
                : category.id === BUILDINGS_CATEGORY.id
                    ? "Infrastructure buildings for the camp and its recipes."
                    : category.id === HOUSES_CATEGORY.id
                        ? "Houses that provide RoomSpace."
                        : category.id === FURNITURE_CATEGORY.id
                            ? "Furniture that improves work around the camp."
                            : "Buildings you can construct in the camp."
        );
        button.addEventListener("click", function () {
            setActiveBuildCategory(category.id);
        });

        const place = document.createElement("div");
        place.id = category.placeholderId;
        place.className = "craftsubplace";

        buildPlace.appendChild(button);
        buildPlace.appendChild(place);
    });

    ensureBuildPanel();
    ensureBuildingsPanel();
    ensureHousesPanel();
    ensureFurniturePanel();
    ensureImprovePanel();
    renderBuildPanels();
    if (typeof createHousePowerSection === "function") createHousePowerSection();
    if (typeof updateCharacterPowerGUI === "function") updateCharacterPowerGUI();
    setActiveBuildCategory(BUILDING_CATEGORY.id);
}

function performBuild(def) {
    if (!def) return false;

    if (!canBuildBuilding(def)) {
        logMessage("Not enough resources or space to build " + def.name + ".");
        return false;
    }

    const quality = getBuildingQuality(def);

    getBuildingBuildRequirements(def).forEach(function (requirement) {
        const stack = resources[requirement.resourceId];
        if (!stack) return;
        stack.amount = round2(Math.max(0, stack.amount - requirement.amount));
    });

    const manaCost = Math.max(0, Number(def.manaCost) || 0);
    if (manaCost > 0) {
        if (typeof spendPlayerMana === "function") {
            spendPlayerMana(manaCost);
        } else if (player) {
            player.mana = round2(Math.max(0, (Number(player.mana) || 0) - manaCost));
        }
    }

    if ((def.emptySpace || 0) > 0) {
        currentTile.space.EmptySpace = round2(
            Math.max(0, getCurrentTileEmptySpace() - def.emptySpace)
        );
    }

    if ((def.roomSpace || 0) > 0) {
        currentTile.space.RoomSpace = round2(
            Math.max(0, getCurrentTileRoomSpace() - def.roomSpace)
        );
    }

    // Some projects turn one tile element into another on completion (for
    // example, fertile land into prepared EmptySpace). Their space cost is
    // consumed when construction starts.
    if (def.consumeSpaceElements && Array.isArray(def.spaceElementRequirements)) {
        def.spaceElementRequirements.forEach(function (requirement) {
            consumeCurrentTileSpaceElement(requirement.element, requirement.amount);
        });
    }

    const building = {
        uid: nextBuildingUid++,
        defId: def.id,
        x: currentTile.x,
        y: currentTile.y,
        workPoints: def.workPoints,
        completed: false,
        quality: quality,
        roomSpaceApplied: false,
        upgradeLevels: normalizeBuildingUpgradeLevels(null, def),
        selectedUpgrade: BUILDING_UPGRADE_DEFAULT_ID,
        selectedUpgradeMetalSheetId: MAPLE_METAL_SHEET_CHOICES[0],
        cropResourceId: getBuildingBuildCropResourceId(def),
        farmRipe: false,
        autoEnabled: true,
    };

    buildings.push(building);
    attachBuildingsToCurrentTile();
    markBuildingsChanged();
    registerBuildingAction(building);

    if (typeof renderResources === "function") renderResources();
    refreshActionButtons();
    renderBuildPanels();
    refreshMapCoordinates(true);

    logMessage("Construction of " + def.name + " started at "
        + building.x + ", " + building.y + ".");
    return true;
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initBuildInterface);
} else {
    initBuildInterface();
}

