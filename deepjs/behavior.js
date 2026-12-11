// --- Unified automatic behavior --------------------------------------------
// One priority model owns every automatic action decision. Habit switches and
// the automatic action systems all feed this list instead of competing with
// each other:
//
//   1. Sleep
//   2. Rest
//   2.5. Auto building (SalemChizo)
//   2.75. Harvest the Yummies: Commune with nature
//   3. Harvest trees
//   4. Quartermaster resource actions
//   5. TileHabits model
//   6. Research
//   7. Saved actions (last N actions, excluding habit-managed ones)
//   8. Daydream
//
// Higher tiers may preempt lower tiers when no action slot is free. Lower
// tiers only fill free slots and never interrupt a higher tier.

const HARVEST_COMMUNE_BEHAVIOR_RANK = 2.75;

const PLAYER_BEHAVIOR_PRIORITIES = Object.freeze([
    { id: "sleep", name: "Sleep", rank: 1 },
    { id: "rest", name: "Rest", rank: 2 },
    { id: "autobuilding", name: "Auto building", rank: 2.5 },
    { id: "yummiescommune", name: "Harvest the Yummies (commune)", rank: HARVEST_COMMUNE_BEHAVIOR_RANK },
    { id: "treesharvest", name: "Harvest trees", rank: 3 },
    { id: "quartermaster", name: "Manage resources", rank: 4 },
    { id: "tilehabits", name: "Tile habits", rank: 4.5 },
    { id: "research", name: "Research", rank: 5 },
    { id: "saved", name: "Saved actions", rank: 6 },
    { id: "daydream", name: "Daydream", rank: 7 },
]);

function isBehaviorBlocked(options) {
    const allowOfflineSimulation = !!(options && options.allowOfflineSimulation);
    if (!allowOfflineSimulation
        && typeof isOfflineSimulationRunning === "function"
        && isOfflineSimulationRunning()) {
        return true;
    }
    if (typeof isCombatActive === "function" && isCombatActive()) return true;
    if (typeof isTraveling === "function" && isTraveling()) return true;
    if (typeof isNpcDialogueActive === "function"
        && isNpcDialogueActive()) return true;
    return false;
}

function getActiveTimedActionIdsForBehavior() {
    if (typeof ACTIONS === "undefined"
        || typeof actionStates === "undefined"
        || typeof Activity === "undefined") {
        return [];
    }
    return ACTIONS.filter(function (action) {
        return action
            && action.kind === ACTION_KIND.Timed
            && actionStates[action.id] === Activity.Active;
    }).map(function (action) {
        return action.id;
    });
}

function hasActiveRestorationActionForBehavior() {
    if (typeof isRestorationAction !== "function") return false;
    return getActiveTimedActionIdsForBehavior().some(function (actionId) {
        const action = typeof getAction === "function"
            ? getAction(actionId)
            : null;
        return action && isRestorationAction(action);
    });
}

function getQuartermisterHabitForAction(actionId) {
    if (typeof getQuartermisterHabits !== "function"
        || typeof QUARTERMISTER_TECHNOLOGY === "undefined") {
        return null;
    }
    return getQuartermisterHabits().find(function (habit) {
        if (!habit || habit.actionId !== actionId) return false;
        if (QUARTERMISTER_TECHNOLOGY.level < habit.requiredLevel) return false;
        return typeof getQuartermisterTarget === "function"
            && getQuartermisterTarget(habit.id) > 0;
    }) || null;
}

function isRobRobinManagedAction(actionId) {
    if (!actionId) return false;
    const model = typeof getSelectedTileHabitModel === "function"
        ? getSelectedTileHabitModel()
        : null;
    if (!model || model.id !== "robRobin") return false;
    if (typeof getRobRobinLevel !== "function" || getRobRobinLevel() < 1) {
        return false;
    }
    if (typeof getRobRobinHabits !== "function"
        || typeof getRobRobinSlotOption !== "function"
        || typeof getRobRobinSlotTarget !== "function") {
        return false;
    }
    return getRobRobinHabits().some(function (habit) {
        const option = getRobRobinSlotOption(habit.slotIndex);
        return !!option
            && option.actionId === actionId
            && getRobRobinSlotTarget(habit.slotIndex) > 0;
    });
}

// True when an action is already owned by a habit and must not be resumed as
// an ordinary saved action.
function isActionManagedByEnabledHabit(actionId) {
    if (!actionId) return false;
    if (actionId === "research") return true;
    if (actionId === "rest") {
        return typeof LAZY_BASICS_TECHNOLOGY !== "undefined"
            && LAZY_BASICS_TECHNOLOGY.level >= 1
            && typeof isHabitEnabled === "function"
            && isHabitEnabled("autoRest");
    }
    if (actionId === "treesharvest") {
        return typeof HARVEST_THE_YUMMIES_TECHNOLOGY !== "undefined"
            && HARVEST_THE_YUMMIES_TECHNOLOGY.level >= 1
            && typeof isHabitEnabled === "function"
            && isHabitEnabled("harvestTrees");
    }
    if (actionId === "daydream") {
        return typeof LAZY_BASICS_TECHNOLOGY !== "undefined"
            && LAZY_BASICS_TECHNOLOGY.level >= 5
            && typeof isHabitEnabled === "function"
            && isHabitEnabled("daydreamIdle");
    }
    if (actionId === "communewithnature") {
        return typeof isHarvestCommuneAutomationEnabled === "function"
            && isHarvestCommuneAutomationEnabled();
    }
    const tileHabit = typeof getSelectedTileHabitModel === "function"
        ? getSelectedTileHabitModel()
        : null;
    if (tileHabit) {
        if (tileHabit.id === "explore"
            && (actionId === "explore" || actionId === "search")) {
            return true;
        }
        if (tileHabit.id === "foodbringer" && actionId === "treesharvest") {
            return true;
        }
        if (tileHabit.id === "deforester" && actionId === "cuttree") {
            return true;
        }
        if (tileHabit.id === "robRobin"
            && isRobRobinManagedAction(actionId)) {
            return true;
        }
    }
    return getQuartermisterHabitForAction(actionId) !== null;
}

function getBehaviorRank(actionId) {
    if (actionId === "sleep") return 1;
    if (actionId === "rest") return 2;
    if (typeof actionId === "string" && actionId.indexOf("build:") === 0) return 2.5;
    const tileHabit = typeof getSelectedTileHabitModel === "function"
        ? getSelectedTileHabitModel()
        : null;
    if (actionId === "communewithnature"
        && typeof isHarvestCommuneAutomationEnabled === "function"
        && isHarvestCommuneAutomationEnabled()) {
        return HARVEST_COMMUNE_BEHAVIOR_RANK;
    }
    if (actionId === "treesharvest") {
        const harvestHabitManaged = typeof HARVEST_THE_YUMMIES_TECHNOLOGY !== "undefined"
            && HARVEST_THE_YUMMIES_TECHNOLOGY.level >= 1
            && typeof isHabitEnabled === "function"
            && isHabitEnabled("harvestTrees");
        if (harvestHabitManaged) return 3;
        if (tileHabit && tileHabit.id === "foodbringer") {
            return TILE_HABIT_BEHAVIOR_RANK;
        }
        return 6;
    }
    if (actionId === "explore" || actionId === "search") {
        if (tileHabit && tileHabit.id === "explore") {
            return TILE_HABIT_BEHAVIOR_RANK;
        }
    }
    if (actionId === "cuttree") {
        if (tileHabit && tileHabit.id === "deforester") {
            return TILE_HABIT_BEHAVIOR_RANK;
        }
    }
    if (isRobRobinManagedAction(actionId)) return TILE_HABIT_BEHAVIOR_RANK;
    if (getQuartermisterHabitForAction(actionId)) return 4;
    if (actionId === "research") return 5;
    if (actionId === "daydream") return 7;
    return 6;
}

function findPreemptableBehaviorAction(desiredRank) {
    let victim = null;
    getActiveTimedActionIdsForBehavior().forEach(function (actionId) {
        // Recovery always keeps running.
        if (actionId === "sleep" || actionId === "rest"
            || actionId === "hibernation") {
            return;
        }
        const rank = getBehaviorRank(actionId);
        if (rank <= desiredRank) return;
        if (!victim || rank > victim.rank) {
            victim = { id: actionId, rank: rank };
        }
    });
    return victim;
}

function ensureBehaviorSlot(desiredRank) {
    if (typeof actionsCount === "undefined") return true;
    if (actionsCount > 0) return true;

    const victim = findPreemptableBehaviorAction(desiredRank);
    if (!victim || typeof getAction !== "function"
        || typeof stopTimedAction !== "function") {
        return false;
    }
    const action = getAction(victim.id);
    if (!action) return false;
    stopTimedAction(action);
    return actionsCount > 0;
}

function tryBehaviorRest() {
    if (typeof LAZY_BASICS_TECHNOLOGY === "undefined"
        || LAZY_BASICS_TECHNOLOGY.level < 1) {
        return false;
    }
    if (typeof isHabitEnabled !== "function"
        || !isHabitEnabled("autoRest")) {
        return false;
    }
    if (typeof player === "undefined" || !player) return false;
    const threshold = typeof getAutoRestStaminaThreshold === "function"
        ? getAutoRestStaminaThreshold()
        : MIN_STAMINA_TO_FORAGE;
    if (!autoRestRequested && player.stamina > threshold) return false;
    if (player.stamina >= player.maxstamina) return false;
    if (hasActiveRestorationActionForBehavior()) return false;
    if (typeof isActionActive === "function" && isActionActive("rest")) {
        return false;
    }

    const restAction = typeof getAction === "function" ? getAction("rest") : null;
    if (!restAction) return false;
    if (typeof isActionVisible === "function" && !isActionVisible(restAction)) {
        return false;
    }
    if (!ensureBehaviorSlot(2)) return false;
    if (typeof tryActivateAutoRest === "function") {
        return tryActivateAutoRest();
    }
    return false;
}

const AUTO_BUILDING_BEHAVIOR_RANK = 2.5;

function getActiveBuildBehaviorActionId() {
    return getActiveTimedActionIdsForBehavior().find(function (actionId) {
        return typeof actionId === "string"
            && actionId.indexOf("build:") === 0;
    }) || null;
}

// Auto building outranks harvesting, research and idle actions, so anything
// above it must be stopped before construction can take the action slot.
// Sleep and Rest are recovery and are never preempted here.
function stopBehaviorActionsAboveRank(desiredRank) {
    getActiveTimedActionIdsForBehavior().forEach(function (actionId) {
        if (actionId === "sleep" || actionId === "rest"
            || actionId === "hibernation") {
            return;
        }
        if (getBehaviorRank(actionId) <= desiredRank) return;
        const action = typeof getAction === "function"
            ? getAction(actionId)
            : null;
        if (action && typeof stopTimedAction === "function") {
            stopTimedAction(action);
        }
    });
}

function findAutoBuildingOnCurrentTile(defId) {
    if (typeof currentTile === "undefined" || !currentTile
        || !Array.isArray(currentTile.buildings)) {
        return null;
    }
    let unfinished = null;
    let completed = null;
    currentTile.buildings.forEach(function (building) {
        if (!building || building.removed || building.defId !== defId) return;
        const uid = Number(building.uid) || 0;
        if (building.completed) {
            if (!completed || uid > (Number(completed.uid) || 0)) {
                completed = building;
            }
            return;
        }
        if (!unfinished || uid > (Number(unfinished.uid) || 0)) {
            unfinished = building;
        }
    });
    return unfinished || completed;
}

function tryBehaviorAutoBuilding() {
    if (typeof SALEM_CHIZO_TECHNOLOGY === "undefined"
        || SALEM_CHIZO_TECHNOLOGY.level < 1) {
        return false;
    }
    if (hasActiveRestorationActionForBehavior()) return false;
    if (getActiveBuildBehaviorActionId()) return true;
    if (typeof currentTile === "undefined" || !currentTile) return false;

    const level = Math.max(0, Math.floor(Number(SALEM_CHIZO_TECHNOLOGY.level) || 0));
    for (let slotIndex = 0; slotIndex < level; slotIndex++) {
        const def = typeof getAutoBuildingSlotDefinition === "function"
            ? getAutoBuildingSlotDefinition(slotIndex)
            : null;
        if (!def) continue;

        let building = findAutoBuildingOnCurrentTile(def.id);
        if (building && building.completed) continue;

        const needsBuild = !building;
        if (needsBuild && (typeof canBuildBuilding !== "function"
            || !canBuildBuilding(def))) {
            continue;
        }

        // Building comes first: clear lower-priority work before construction
        // takes the slot, then make sure a slot is actually available.
        stopBehaviorActionsAboveRank(AUTO_BUILDING_BEHAVIOR_RANK);
        if (!ensureBehaviorSlot(AUTO_BUILDING_BEHAVIOR_RANK)) continue;

        if (needsBuild) {
            if (typeof performBuild !== "function" || !performBuild(def)) continue;
            building = findAutoBuildingOnCurrentTile(def.id);
            if (!building || building.completed) continue;
        }

        const actionId = typeof getBuildingActionId === "function"
            ? getBuildingActionId(building)
            : "build:" + building.uid;
        let action = typeof getAction === "function" ? getAction(actionId) : null;
        if (!action && typeof registerBuildingAction === "function") {
            registerBuildingAction(building);
            action = typeof getAction === "function" ? getAction(actionId) : null;
        }
        if (!action) continue;
        if (typeof isActionActive === "function" && isActionActive(action.id)) {
            return true;
        }
        if (typeof startTimedAction !== "function") continue;
        if (startTimedAction(action, { remember: false })) return true;
    }

    return false;
}

// Harvest the Yummies: Commune with nature. Runs above Harvest trees while the
// current tile still has less search units than the configured share of its
// maximum. A commune started here is stopped again once the threshold is met so
// Harvest trees can take over.
let harvestCommuneAutoStarted = false;

function tryBehaviorHarvestCommune() {
    if (typeof isActionVisible !== "function"
        || typeof isActionActive !== "function"
        || typeof getAction !== "function") {
        return false;
    }
    const enabled = typeof isHarvestCommuneAutomationEnabled === "function"
        && isHarvestCommuneAutomationEnabled();
    const action = getAction("communewithnature");
    const actionActive = !!action && isActionActive(action.id);
    // An action stopped elsewhere (out of mana, manual stop) is no longer ours.
    if (!actionActive) harvestCommuneAutoStarted = false;

    // Disabling the habit releases a commune that this behavior started.
    if (harvestCommuneAutoStarted && !enabled) {
        harvestCommuneAutoStarted = false;
        if (actionActive && typeof stopTimedAction === "function") {
            stopTimedAction(action);
        }
    }
    if (!enabled) return false;
    if (hasActiveRestorationActionForBehavior()) return false;
    if (typeof currentTile === "undefined" || !currentTile) return false;
    if (typeof doesTileNeedHarvestCommune !== "function"
        || !doesTileNeedHarvestCommune(currentTile)) {
        if (actionActive && harvestCommuneAutoStarted
            && typeof stopTimedAction === "function") {
            harvestCommuneAutoStarted = false;
            stopTimedAction(action);
        }
        return false;
    }

    if (!action) return false;
    if (actionActive) return true;
    if (!isActionVisible(action)) return false;
    if (typeof action.isComplete === "function" && action.isComplete()) {
        return false;
    }
    // Commune stops itself when it cannot pay its mana cost. Do not restart it
    // every tick with no mana left.
    if (typeof getCallOfNatureManaCostPerSecond === "function"
        && typeof player !== "undefined" && player) {
        const manaCost = Math.max(0, Number(getCallOfNatureManaCostPerSecond()) || 0);
        if (manaCost > 0 && (Number(player.mana) || 0) < manaCost) {
            return false;
        }
    }
    if (!ensureBehaviorSlot(HARVEST_COMMUNE_BEHAVIOR_RANK)) return false;
    if (typeof startTimedAction !== "function") return false;

    const started = startTimedAction(action, { remember: false });
    if (started) harvestCommuneAutoStarted = true;
    return started;
}

function tryBehaviorHarvestTrees() {
    if (typeof isHarvestTreesAutomationEnabled !== "function"
        || !isHarvestTreesAutomationEnabled()) {
        return false;
    }
    if (hasActiveRestorationActionForBehavior()) return false;

    const action = typeof getAction === "function"
        ? getAction("treesharvest")
        : null;
    if (!action || (typeof isActionActive === "function"
        && isActionActive(action.id))) {
        return false;
    }
    if (typeof isActionVisible === "function" && !isActionVisible(action)) {
        return false;
    }
    if (action.isComplete && action.isComplete()) return false;
    if (!ensureBehaviorSlot(3)) return false;

    return typeof startTreeHarvestIfEnabled === "function"
        ? startTreeHarvestIfEnabled()
        : false;
}

function needsQuartermisterBehavior() {
    if (typeof QUARTERMISTER_TECHNOLOGY === "undefined"
        || QUARTERMISTER_TECHNOLOGY.level < 1) {
        return false;
    }
    if (typeof getQuartermisterHabits !== "function"
        || typeof isQuartermisterActionNeeded !== "function") {
        return false;
    }
    return getQuartermisterHabits().some(function (habit) {
        return isQuartermisterActionNeeded(habit);
    });
}

function tryBehaviorQuartermaster() {
    if (!needsQuartermisterBehavior()) return false;
    if (hasActiveRestorationActionForBehavior()) return false;

    const quartermisterActionActive = getQuartermisterHabits().some(function (habit) {
        const action = typeof getAction === "function"
            ? getAction(habit.actionId)
            : null;
        return action && typeof isActionActive === "function"
            && isActionActive(action.id);
    });
    if (!quartermisterActionActive && !ensureBehaviorSlot(4)) return false;
    if (typeof updateQuartermisterAutomation === "function") {
        updateQuartermisterAutomation(1);
    }
    return true;
}

// --- TileHabits ------------------------------------------------------------
// The selected model works across neighbouring tiles. It has a lower priority
// than Manage Resources and a higher priority than Research.

let tileHabitNextTravelAttempt = 0;

function collectTileHabitCandidates(predicate, limit) {
    if (typeof window === "undefined" || !window.mapView
        || !window.mapView.world
        || !(window.mapView.world.chunks instanceof Map)) {
        return [];
    }
    const world = window.mapView.world;
    const tile = typeof currentTile !== "undefined" ? currentTile : null;
    if (!tile) return [];

    const currentX = Math.trunc(Number(tile.x) || 0);
    const currentY = Math.trunc(Number(tile.y) || 0);
    const chunkSize = Math.max(1, Math.trunc(Number(world.chunkSize) || 16));
    const maxResults = Math.max(1, Math.trunc(Number(limit) || 12));
    const candidates = [];

    world.chunks.forEach(function (chunk, key) {
        if (!Array.isArray(chunk)) return;
        const parts = String(key).split(",");
        const chunkX = Math.trunc(Number(parts[0]));
        const chunkY = Math.trunc(Number(parts[1]));
        if (!Number.isFinite(chunkX) || !Number.isFinite(chunkY)) return;

        for (let localY = 0; localY < chunk.length; localY++) {
            const row = chunk[localY];
            if (!Array.isArray(row)) continue;
            for (let localX = 0; localX < row.length; localX++) {
                const candidate = row[localX];
                if (!candidate || candidate.discovered !== true) continue;
                const x = chunkX * chunkSize + localX;
                const y = chunkY * chunkSize + localY;
                if (x === currentX && y === currentY) continue;
                if (!predicate(candidate, x, y)) continue;
                candidates.push({
                    tile: candidate,
                    x: x,
                    y: y,
                    distance: Math.abs(x - currentX) + Math.abs(y - currentY),
                });
            }
        }
    });

    candidates.sort(function (a, b) {
        return a.distance - b.distance;
    });

    // Tiles at the same distance are equally good destinations, so shuffle
    // each distance group instead of always walking to the same one. Farther
    // groups stay behind nearer ones, but the slice below still picks a random
    // selection when the nearest group alone does not fill the result limit.
    let groupStart = 0;
    while (groupStart < candidates.length) {
        let groupEnd = groupStart + 1;
        while (groupEnd < candidates.length
            && candidates[groupEnd].distance === candidates[groupStart].distance) {
            groupEnd += 1;
        }
        for (let index = groupEnd - 1; index > groupStart; index--) {
            const swapIndex = groupStart
                + Math.floor(Math.random() * (index - groupStart + 1));
            const swap = candidates[index];
            candidates[index] = candidates[swapIndex];
            candidates[swapIndex] = swap;
        }
        groupStart = groupEnd;
    }

    return candidates.slice(0, maxResults);
}

function startTileHabitTimedAction(actionId) {
    if (typeof getAction !== "function" || typeof isActionVisible !== "function"
        || typeof startTimedAction !== "function") {
        return false;
    }
    const action = getAction(actionId);
    if (!action) return false;
    if (typeof isActionActive === "function" && isActionActive(action.id)) {
        return false;
    }
    if (!isActionVisible(action)) return false;
    if (typeof action.isComplete === "function" && action.isComplete()) {
        return false;
    }
    if (!ensureBehaviorSlot(TILE_HABIT_BEHAVIOR_RANK)) return false;
    return startTimedAction(action, { remember: false });
}

function travelToNearestTileHabitCandidate(candidates) {
    if (!Array.isArray(candidates) || candidates.length === 0) return false;
    if (Date.now() < tileHabitNextTravelAttempt) return false;
    if (typeof currentTile === "undefined" || !currentTile) return false;
    if (typeof findMoveToXYPath !== "function"
        || typeof startMoveToXYTravel !== "function") {
        return false;
    }
    if (typeof areMovementActionsAvailable === "function"
        && !areMovementActionsAvailable()) {
        return false;
    }

    for (let index = 0; index < candidates.length; index++) {
        const candidate = candidates[index];
        const pathInfo = findMoveToXYPath(
            currentTile.x,
            currentTile.y,
            candidate.x,
            candidate.y
        );
        if (!pathInfo || !Array.isArray(pathInfo.path)
            || pathInfo.path.length === 0) {
            continue;
        }
        pathInfo.targetX = candidate.x;
        pathInfo.targetY = candidate.y;
        if (startMoveToXYTravel(pathInfo)) return true;
        break;
    }

    tileHabitNextTravelAttempt = Date.now() + 10000;
    return false;
}

function tryTileHabitExplore() {
    const tile = typeof currentTile !== "undefined" ? currentTile : null;
    if (!tile) return false;

    const revealed = Number(tile.revealed) || 0;
    const investigated = Number(tile.investigated) || 0;
    if (revealed < EXPLORATION_COMPLETE) {
        return startTileHabitTimedAction("explore");
    }
    if (investigated < revealed) {
        return startTileHabitTimedAction("search");
    }

    const candidates = collectTileHabitCandidates(function (candidate) {
        const candidateRevealed = Number(candidate.revealed) || 0;
        const candidateInvestigated = Number(candidate.investigated) || 0;
        return candidateRevealed < EXPLORATION_COMPLETE
            || candidateInvestigated < candidateRevealed;
    }, 12);
    return travelToNearestTileHabitCandidate(candidates);
}

function tryTileHabitFoodBringer() {
    const tile = typeof currentTile !== "undefined" ? currentTile : null;
    if (!tile || typeof hasHarvestableTrees !== "function") return false;

    if (hasHarvestableTrees(tile)) {
        return startTileHabitTimedAction("treesharvest");
    }

    const candidates = collectTileHabitCandidates(function (candidate) {
        return (Number(candidate.revealed) || 0) >= EXPLORATION_COMPLETE
            && hasHarvestableTrees(candidate);
    }, 12);
    return travelToNearestTileHabitCandidate(candidates);
}

function tryTileHabitDeforester() {
    const tile = typeof currentTile !== "undefined" ? currentTile : null;
    if (!tile || typeof hasCuttableTrees !== "function") return false;
    if (typeof getCharacterToolPower !== "function"
        || getCharacterToolPower("chopping") < 1) {
        return false;
    }
    // Elven Forest forbids Cut Tree, so do not start it or travel to a tile
    // where the action would be unavailable.
    if (typeof isCutTreeAllowedOnTile === "function"
        && !isCutTreeAllowedOnTile(tile)) {
        return false;
    }

    if (hasCuttableTrees(tile)) {
        return startTileHabitTimedAction("cuttree");
    }

    const candidates = collectTileHabitCandidates(function (candidate) {
        return hasCuttableTrees(candidate)
            && (typeof isCutTreeAllowedOnTile !== "function"
                || isCutTreeAllowedOnTile(candidate));
    }, 12);
    return travelToNearestTileHabitCandidate(candidates);
}

function getStoneRoadBuildingDefinition() {
    if (typeof BUILDING_IDS === "undefined"
        || typeof getBuildingDefinition !== "function") {
        return null;
    }
    return getBuildingDefinition(BUILDING_IDS.STONE_ROAD);
}

function canAffordStoneRoad(def) {
    if (!def
        || typeof getBuildingBuildRequirements !== "function"
        || typeof getBuildingResourceAmount !== "function") {
        return false;
    }
    return getBuildingBuildRequirements(def).every(function (requirement) {
        return getBuildingResourceAmount(requirement.resourceId) >= requirement.amount;
    });
}

// A tile needs a road when it has enough EmptySpace and no road building yet.
// An unfinished road counts as needing work so an interrupted construction is
// resumed instead of being duplicated or abandoned.
function tileNeedsStoneRoad(tile, x, y, def) {
    if (!tile || typeof hasRoadBuildingAt !== "function") return false;
    if (typeof hasUnfinishedRoadAt === "function" && hasUnfinishedRoadAt(x, y)) {
        return true;
    }
    if (hasRoadBuildingAt(x, y)) return false;
    if (!tile.space) return false;

    const emptySpace = typeof getTileSpaceAmount === "function"
        ? getTileSpaceAmount(tile.space, "EmptySpace")
        : (Number(tile.space.EmptySpace) || 0);
    return emptySpace >= Math.max(0, Number(def && def.emptySpace) || 0);
}

function startStoneRoadBuildingAction(building) {
    if (!building || building.completed) return false;
    if (typeof getAction !== "function" || typeof startTimedAction !== "function") {
        return false;
    }

    const actionId = typeof getBuildingActionId === "function"
        ? getBuildingActionId(building)
        : "build:" + building.uid;
    let action = getAction(actionId);
    if (!action && typeof registerBuildingAction === "function") {
        registerBuildingAction(building);
        action = getAction(actionId);
    }
    if (!action) return false;
    if (typeof isActionActive === "function" && isActionActive(action.id)) {
        return true;
    }
    if (typeof ensureBehaviorSlot === "function"
        && !ensureBehaviorSlot(TILE_HABIT_BEHAVIOR_RANK)) {
        return false;
    }
    return startTimedAction(action, { remember: false });
}

function tryBuildStoneRoadOnCurrentTile(def) {
    const tile = typeof currentTile !== "undefined" ? currentTile : null;
    if (!tile || !def) return false;
    if (typeof canBuildBuilding !== "function" || !canBuildBuilding(def)) {
        return false;
    }
    if (typeof performBuild !== "function" || !performBuild(def)) return false;
    if (typeof buildings === "undefined" || !Array.isArray(buildings)) {
        return false;
    }

    let building = null;
    buildings.forEach(function (candidate) {
        if (!candidate
            || candidate.defId !== def.id
            || candidate.x !== tile.x
            || candidate.y !== tile.y
            || candidate.completed) {
            return;
        }
        building = candidate;
    });
    if (!building) return false;

    // The construction action may not start if every action slot is busy;
    // the next behavior tick sees the unfinished road and retries instead of
    // travelling away and leaving it behind.
    startStoneRoadBuildingAction(building);
    return true;
}

function tryTileHabitRoadBuilder() {
    const tile = typeof currentTile !== "undefined" ? currentTile : null;
    const def = getStoneRoadBuildingDefinition();
    if (!tile || !def) return false;

    // Resume an interrupted road on this tile even if the inventory no longer
    // holds a full road's worth of materials: those were paid at start.
    if (typeof hasUnfinishedRoadAt === "function"
        && hasUnfinishedRoadAt(tile.x, tile.y)) {
        const unfinished = typeof getUnfinishedRoadBuildingAt === "function"
            ? getUnfinishedRoadBuildingAt(tile.x, tile.y)
            : null;
        return unfinished ? startStoneRoadBuildingAction(unfinished) : false;
    }

    // No resources for a road anywhere: stay put instead of wandering.
    if (!canAffordStoneRoad(def)) return false;

    if (tileNeedsStoneRoad(tile, tile.x, tile.y, def)
        && tryBuildStoneRoadOnCurrentTile(def)) {
        return true;
    }

    const candidates = collectTileHabitCandidates(function (candidate, x, y) {
        return tileNeedsStoneRoad(candidate, x, y, def);
    }, 12);
    return travelToNearestTileHabitCandidate(candidates);
}

function robRobinTileProvides(tile, option) {
    if (!tile || !option) return false;
    if (option.tree) {
        return typeof hasCuttableTrees === "function"
            && hasCuttableTrees(tile)
            && (typeof isCutTreeAllowedOnTile !== "function"
                || isCutTreeAllowedOnTile(tile));
    }
    if (!tile.space || typeof tile.space !== "object") return false;

    if (typeof getTileSpaceAmount === "function") {
        return option.space.some(function (elementName) {
            return getTileSpaceAmount(tile.space, elementName) > 0;
        });
    }

    return Object.keys(tile.space).some(function (key) {
        if (!(Number(tile.space[key]) > 0)) return false;
        const normalizedKey = String(key).toLowerCase();
        return option.space.some(function (elementName) {
            return String(elementName).toLowerCase() === normalizedKey;
        });
    });
}

function robRobinOptionToolAvailable(option) {
    if (!option || typeof getCharacterToolPower !== "function") return false;
    if (option.actionId === "cuttree") {
        return getCharacterToolPower("chopping") >= 1;
    }
    if (option.actionId === "dig") {
        return getCharacterToolPower("digging") >= 1;
    }
    if (option.actionId === "mining") {
        return getCharacterToolPower("mining") >= 1;
    }
    return true;
}

function stopRobRobinGatherAction(actionId) {
    if (!actionId || typeof isActionActive !== "function"
        || !isActionActive(actionId)) {
        return;
    }
    if (getBehaviorRank(actionId) !== TILE_HABIT_BEHAVIOR_RANK) return;
    const action = typeof getAction === "function" ? getAction(actionId) : null;
    if (action && typeof stopTimedAction === "function") {
        stopTimedAction(action);
    }
}

function travelToRobRobinHome(home) {
    if (!home) return false;
    const tile = typeof currentTile !== "undefined" ? currentTile : null;
    if (!tile) return false;
    if (tile.x === home.x && tile.y === home.y) return false;
    return travelToNearestTileHabitCandidate([{ x: home.x, y: home.y }]);
}

function tryTileHabitRobRobin() {
    if (typeof getRobRobinLevel !== "function"
        || getRobRobinLevel() < 1) {
        return false;
    }
    if (typeof getRobRobinHabits !== "function"
        || typeof getRobRobinSlotOption !== "function"
        || typeof getRobRobinSlotTarget !== "function"
        || typeof getRobRobinOptionAmount !== "function") {
        return false;
    }

    const tile = typeof currentTile !== "undefined" ? currentTile : null;
    if (!tile) return false;

    // First activation after an old save has no stored home yet; use the tile
    // the character is standing on instead of guessing an auto destination.
    const home = typeof ensureRobRobinHomeTile === "function"
        ? ensureRobRobinHomeTile(tile)
        : null;

    const level = getRobRobinLevel();
    for (let slotIndex = 0; slotIndex < level; slotIndex++) {
        const option = getRobRobinSlotOption(slotIndex);
        const target = getRobRobinSlotTarget(slotIndex);
        if (!option || target <= 0) continue;

        if (getRobRobinOptionAmount(option) >= target) {
            // Stop the previous gather action once this slot is satisfied, so
            // the next slot can take over without over-collecting.
            stopRobRobinGatherAction(option.actionId);
            continue;
        }

        if (!robRobinOptionToolAvailable(option)) continue;

        if (robRobinTileProvides(tile, option)) {
            if (typeof isActionActive === "function"
                && isActionActive(option.actionId)) {
                return true;
            }
            if (startTileHabitTimedAction(option.actionId)) return true;
            continue;
        }

        const candidates = collectTileHabitCandidates(function (candidate) {
            return robRobinTileProvides(candidate, option);
        }, 12);
        if (travelToNearestTileHabitCandidate(candidates)) return true;
    }

    // Every configured slot is satisfied (or cannot be worked on), so the
    // robin heads back to its home tile. Once there it stays put until a slot
    // target needs collecting again.
    return travelToRobRobinHome(home);
}

function tryBehaviorTileHabits() {
    if (hasActiveRestorationActionForBehavior()) return false;
    const model = typeof getSelectedTileHabitModel === "function"
        ? getSelectedTileHabitModel()
        : null;
    if (!model) return false;

    if (model.id === "explore") return tryTileHabitExplore();
    if (model.id === "foodbringer") return tryTileHabitFoodBringer();
    if (model.id === "deforester") return tryTileHabitDeforester();
    if (model.id === "roadbuilder") return tryTileHabitRoadBuilder();
    if (model.id === "robRobin") return tryTileHabitRobRobin();
    return false;
}

function hasBehaviorResearchTarget() {
    if (typeof activeResearchTechnology !== "undefined"
        && activeResearchTechnology) {
        return true;
    }
    if (typeof researchQueue !== "undefined"
        && Array.isArray(researchQueue)
        && researchQueue.length > 0) {
        return true;
    }
    if (typeof COZY_SCIENCE_TECHNOLOGY !== "undefined"
        && COZY_SCIENCE_TECHNOLOGY.level >= 2
        && typeof isHabitEnabled === "function"
        && isHabitEnabled("cozyScienceAutoNext")) {
        return typeof getCheapestAvailableResearch === "function"
            && getCheapestAvailableResearch() !== null;
    }
    return false;
}

function tryBehaviorResearch() {
    if (typeof getAction !== "function" || typeof isActionActive !== "function") {
        return false;
    }
    if (typeof researchAutoStartBlocked !== "undefined"
        && researchAutoStartBlocked) {
        return false;
    }
    if (isActionActive("research")) return false;
    if (hasActiveRestorationActionForBehavior()) return false;
    if (!hasBehaviorResearchTarget()) return false;

    const researchAction = getAction("research");
    if (!researchAction
        || (typeof isActionVisible === "function"
            && !isActionVisible(researchAction))) {
        return false;
    }
    if (!ensureBehaviorSlot(5)) return false;

    let technology = typeof activeResearchTechnology !== "undefined"
        ? activeResearchTechnology
        : null;
    if (!technology && typeof researchQueue !== "undefined"
        && Array.isArray(researchQueue) && researchQueue.length > 0
        && typeof getNextQueuedResearch === "function") {
        technology = getNextQueuedResearch();
    }
    if (!technology
        && typeof COZY_SCIENCE_TECHNOLOGY !== "undefined"
        && COZY_SCIENCE_TECHNOLOGY.level >= 2
        && typeof isHabitEnabled === "function"
        && isHabitEnabled("cozyScienceAutoNext")
        && typeof getCheapestAvailableResearch === "function") {
        technology = getCheapestAvailableResearch();
    }
    if (!technology || !technology.meetsRequirements()) return false;

    if (typeof beginResearch === "function") {
        beginResearch(technology);
    }
    if (typeof refreshActionButtons === "function") refreshActionButtons();
    return startTimedAction(researchAction, { remember: false });
}

function tryBehaviorSavedActions() {
    if (hasActiveRestorationActionForBehavior()) return false;
    if (typeof resumePreviousTimedActions === "function") {
        resumePreviousTimedActions();
    }
    return true;
}

function tryBehaviorDayDream() {
    if (typeof startDayDreamIfIdle !== "function") return false;
    if (hasActiveRestorationActionForBehavior()) return false;
    return startDayDreamIfIdle();
}

function runTileHabitOfflineBehavior() {
    if (typeof isOfflineSimulationRunning !== "function"
        || !isOfflineSimulationRunning()) {
        return false;
    }
    if (typeof isCombatActive === "function" && isCombatActive()) return false;
    if (typeof isTraveling === "function" && isTraveling()) return false;
    if (typeof isNpcDialogueActive === "function"
        && isNpcDialogueActive()) return false;
    if (typeof isActionActive === "function" && isActionActive("sleep")) {
        return false;
    }
    if (hasActiveRestorationActionForBehavior()) return false;
    return tryBehaviorTileHabits();
}

function runPlayerBehavior(reason, options) {
    if (isBehaviorBlocked(options)) return false;
    if (typeof isActionActive === "function" && isActionActive("sleep")) {
        return false;
    }

    // Auto rest is sticky: nothing except Sleep may replace it, and it runs
    // until the Rest action completes at full stamina.
    if (typeof autoRestActive !== "undefined" && autoRestActive) {
        if (typeof isActionActive === "function" && isActionActive("rest")) {
            updateBehaviorSummary();
            return true;
        }
        autoRestActive = false;
    }

    // Sleep is owned by the forced-sleep roll in tryFallAsleep. If sleep is
    // due right now, do not start anything below it.
    if (typeof getForcedSleepChance === "function"
        && getForcedSleepChance() >= 1
        && typeof isActionActive === "function"
        && !isActionActive("sleep")) {
        return false;
    }

    tryBehaviorRest();
    // Recovery is exclusive: lower tiers wait until rest or sleep ends.
    if ((typeof autoRestActive !== "undefined" && autoRestActive)
        || hasActiveRestorationActionForBehavior()) {
        updateBehaviorSummary();
        return true;
    }

    // Build first: when a SalemChizo slot has something to construct on this
    // tile, construction runs before harvesting, research and idle behavior.
    if (tryBehaviorAutoBuilding()) {
        updateBehaviorSummary();
        return true;
    }

    tryBehaviorHarvestCommune();
    tryBehaviorHarvestTrees();
    tryBehaviorQuartermaster();
    tryBehaviorTileHabits();
    tryBehaviorResearch();
    tryBehaviorSavedActions();
    tryBehaviorDayDream();

    updateBehaviorSummary();
    return true;
}

let behaviorSummaryCache = "";

function updateBehaviorSummary() {
    const container = document.getElementById("habitbehavior");
    if (!container) return;

    const priorityList = document.getElementById("habitbehaviorpriority");
    const savedList = document.getElementById("habitbehaviorsaved");
    if (!priorityList || !savedList) return;

    const max = typeof getMaxActionSlots === "function"
        ? getMaxActionSlots()
        : 1;
    const saved = typeof previousTimedActionIds !== "undefined"
        && Array.isArray(previousTimedActionIds)
        ? previousTimedActionIds.map(function (actionId) {
            const action = typeof getAction === "function"
                ? getAction(actionId)
                : null;
            return action && action.label ? action.label : actionId;
        })
        : [];
    const priorityText = PLAYER_BEHAVIOR_PRIORITIES
        .map(function (entry) {
            if (entry.id !== "tilehabits") return entry.name;
            const model = typeof getSelectedTileHabitModel === "function"
                ? getSelectedTileHabitModel()
                : null;
            return model
                ? "TileHabits (" + model.name + ")"
                : entry.name;
        })
        .join(" → ");
    const savedText = "Saved actions: " + saved.length + " / " + max
        + (saved.length ? " (" + saved.join(", ") + ")" : "");
    const cacheKey = priorityText + "|" + savedText;
    if (cacheKey === behaviorSummaryCache
        && priorityList.textContent
        && savedList.textContent) {
        return;
    }
    behaviorSummaryCache = cacheKey;

    priorityList.textContent = priorityText;
    savedList.textContent = savedText;
}
