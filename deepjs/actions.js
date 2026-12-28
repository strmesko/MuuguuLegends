const ACTION_KIND = Object.freeze({
    Timed: "timed",
    Instant: "instant",
    Toggle: "toggle",
});

// --- Focus ---------------------------------------------------------------
// Focus is an instant action that can be used only while at least one
// regular (non-restoration) timed action is running. It fast-forwards the
// whole simulation by its power in seconds and spends mana equal to
// power ^ 1.1.
function hasActiveNonRestAction() {
    return ACTIONS.some(function (action) {
        return action.kind === ACTION_KIND.Timed
            && isActionActive(action.id)
            && !isRestorationAction(action);
    });
}

// Digestion pause: Focus and auto-focus are unavailable for a few seconds
// after any food is eaten. Game time is used so time skips cannot bypass it.
const FOCUS_FOOD_COOLDOWN_SECONDS = 3;
let focusFoodCooldownUntil = 0;

function getFocusCooldownClockSeconds() {
    if (typeof gameTime !== "undefined"
        && gameTime
        && Number.isFinite(Number(gameTime.totalMinutes))) {
        const minutesPerSecond = typeof GAME_MINUTES_PER_REAL_SECOND !== "undefined"
            ? Number(GAME_MINUTES_PER_REAL_SECOND)
            : 1;
        return Number(gameTime.totalMinutes) / (minutesPerSecond > 0 ? minutesPerSecond : 1);
    }
    return (typeof performance !== "undefined" ? performance.now() : Date.now()) / 1000;
}

function startFocusFoodCooldown() {
    focusFoodCooldownUntil = getFocusCooldownClockSeconds() + FOCUS_FOOD_COOLDOWN_SECONDS;
}

function getFocusFoodCooldownRemaining() {
    const remaining = focusFoodCooldownUntil - getFocusCooldownClockSeconds();
    return remaining > 0 ? remaining : 0;
}

function isFocusFoodCooldownActive() {
    return getFocusFoodCooldownRemaining() > 0;
}

// Same pattern as other actions: a stat and the matching skill under a square
// root, then the shared action-effectiveness multiplier.
function getFocusPower() {
    const intellect = Math.max(0, getEffectiveLevel("int") || 0);
    const focus = Math.max(0, getEffectiveLevel("focus") || 0);
    return Math.sqrt(intellect * focus) * getActionEffectivenessMultiplier("focus");
}

function getFocusManaCost(power) {
    const value = Math.max(0, Number(power) || 0);
    return Math.pow(value, 1.1);
}

// Equipment modifiers. Focus timeskip is a positive bonus; focus cost is
// stored as a positive reduction (displayed with a minus sign), the same
// convention as reduceHungerUse.
function getFocusTimeskipMultiplier() {
    return Math.max(0, getGlobalPropertyMultiplier("focusTimeskip"));
}

function getFocusCostMultiplier() {
    if (typeof getEquippedChantCostMultiplier === "function") {
        // Focus cost uses the item power of equipped focusCost affixes:
        // cost / (1 + x), x = itemPower * 0.03.
        return getEquippedChantCostMultiplier(["focusCost"]);
    }

    const reduction = Math.max(
        0,
        Number(getGlobalPropertyMultiplier("focusCost")) - 1
    );
    return Math.max(0, 1 - reduction);
}

// Seconds actually skipped, including the timeskip equipment modifier.
function getFocusSkipSeconds() {
    return Math.max(0, getFocusPower()) / 10
        * getFocusTimeskipMultiplier();
}

// Mana spent for the resulting skip, including the cost modifier.
function getFocusSkipManaCost() {
    return getFocusManaCost(getFocusSkipSeconds())
        * getFocusCostMultiplier();
}

// Automatic Focus is capped per in-game day. One simulated second equals one
// in-game minute, so a game hour is GAME_MINUTES_PER_HOUR seconds.
let timeShiftRunning = false;
let autoFocusTimeWarpSkippedSeconds = 0;
let autoFocusTimeWarpDay = null;

// Ambient chatter checks this while Time Shift advances the clock in chunks:
// the normal main loop keeps ticking between chunks, and skipped moments must
// stay out of the log.
function isTimeShiftRunning() {
    return timeShiftRunning === true;
}

function getAutoFocusTimeWarpLimitSeconds() {
    const hours = typeof clampFocusMaxSummaryTimeWarpHours === "function"
        ? clampFocusMaxSummaryTimeWarpHours(focusMaxSummaryTimeWarpHours)
        : FOCUS_MAX_SUMMARY_TIME_WARP_DEFAULT_HOURS;
    return hours * GAME_MINUTES_PER_HOUR;
}

function getAutoFocusTimeWarpDay() {
    if (typeof gameTime === "undefined" || !gameTime
        || typeof GAME_MINUTES_PER_DAY !== "number") {
        return 0;
    }
    return Math.floor(
        (Number(gameTime.totalMinutes) || 0) / GAME_MINUTES_PER_DAY
    );
}

function getAutoFocusTimeWarpRemainingSeconds() {
    const day = getAutoFocusTimeWarpDay();
    if (autoFocusTimeWarpDay !== day) {
        autoFocusTimeWarpDay = day;
        autoFocusTimeWarpSkippedSeconds = 0;
    }
    return Math.max(
        0,
        getAutoFocusTimeWarpLimitSeconds() - autoFocusTimeWarpSkippedSeconds
    );
}

// 0.001 Tempus per skipped in-game hour.
function addTempusForSkippedSeconds(seconds) {
    const skipped = Math.max(0, Number(seconds) || 0);
    if (skipped <= 0 || typeof addResource !== "function") return 0;

    const amount = skipped / (GAME_MINUTES_PER_HOUR * 1000);
    if (!(amount > 0)) return 0;
    addResource(RESOURCE_IDS.TEMPUS, amount);
    return amount;
}

function getTempusAmount() {
    const stack = typeof resources !== "undefined"
        ? resources[RESOURCE_IDS.TEMPUS]
        : null;
    return stack ? Math.max(0, Number(stack.amount) || 0) : 0;
}

function getTimeShiftSkipSeconds() {
    return getFocusSkipSeconds() * 10;
}

function canPerformTimeShift() {
    return !timeShiftRunning
        && getFocusSkipSeconds() >= 24 * GAME_MINUTES_PER_HOUR
        && getTempusAmount() >= 1
        && !isFocusFoodCooldownActive()
        && isFocusAvailable();
}

function isFocusAvailable() {
    return hasActiveNonRestAction();
}

function performFocus() {
    if (isFocusFoodCooldownActive()) {
        logMessage("You are still digesting. Focus is unavailable for "
            + round2(getFocusFoodCooldownRemaining()) + " more seconds.");
        return false;
    }
    if (timeShiftRunning) return false;
    if (!isFocusAvailable()) {
        logMessage("Focus requires an active action other than Rest.");
        return false;
    }

    const power = getFocusSkipSeconds();
    const manaCost = getFocusSkipManaCost();
    const manaBefore = Number(player.mana) || 0;
    const spend = typeof spendPlayerMana === "function"
        ? spendPlayerMana(manaCost, { deferDamage: true })
        : {
            before: manaBefore,
            after: round2(Math.max(0, manaBefore - manaCost)),
            spent: round2(Math.max(0, Math.min(manaBefore, manaCost))),
            damage: 0,
        };
    player.mana = spend.after;
    const manaSpent = spend.spent;
    // Every point of mana actually spent while focusing becomes Wizardy exp.
    if (manaSpent > 0 && player.wizardy) player.wizardy.addexp(manaSpent);
    // The Focus action trains its matching skill as well. At least one point
    // is awarded so the Focus skill bar appears on first use.
    if (power > 0 && player.focus) {
        if (typeof createSkillBar === "function") createSkillBar("focus");
        player.focus.addexp(Math.max(1, round2(power)));
    }
    logMessage(
        "You focus and skip " + round2(power)
        + " seconds. Mana spent: " + round2(manaCost) + "."
    );

    if (typeof simulateTimePassage === "function") {
        // Focus must not profit from mana regeneration during the skipped
        // time: the mana spent is the only mana change caused by the action.
        simulateTimePassage(power, { skipManaRegen: true });
    }
    // The overspend hit lands after the skipped time. Applying it before the
    // skip lets hp regeneration heal the whole hit on the same tick.
    if (spend.damage > 0
        && typeof inflictManaOverspendDamage === "function") {
        inflictManaOverspendDamage(spend.damage);
        if (typeof checkPlayerDeath === "function") {
            checkPlayerDeath("Your body gave out.");
        }
    }
    return true;
}

function performFocusBatch(uses) {
    const requestedCount = Math.floor(Number(uses) || 0);
    if (requestedCount <= 0 || !isFocusAvailable()) return false;
    if (isFocusFoodCooldownActive()) return false;
    if (timeShiftRunning) return false;

    const power = getFocusSkipSeconds();
    const remainingWarp = getAutoFocusTimeWarpRemainingSeconds();
    const maxByWarp = power > 0
        ? Math.floor(remainingWarp / power)
        : requestedCount;
    const count = Math.min(requestedCount, maxByWarp);
    if (count <= 0) return false;

    const manaCost = getFocusSkipManaCost();
    const totalCost = round2(manaCost * count);
    const totalTime = round2(power * count);
    const manaBefore = Number(player.mana) || 0;
    const spend = typeof spendPlayerMana === "function"
        ? spendPlayerMana(totalCost, { deferDamage: true })
        : {
            before: manaBefore,
            after: round2(Math.max(0, manaBefore - totalCost)),
            spent: round2(Math.max(0, Math.min(manaBefore, totalCost))),
            damage: 0,
        };
    player.mana = spend.after;

    if (spend.spent > 0 && player.wizardy) {
        player.wizardy.addexp(spend.spent);
    }
    if (power > 0 && player.focus) {
        if (typeof createSkillBar === "function") createSkillBar("focus");
        player.focus.addexp(Math.max(1, round2(power)) * count);
    }

    logMessage("You focus " + count + " times and skip "
        + totalTime + " seconds. Mana spent: "
        + round2(spend.spent) + ".");
    if (typeof hasActiveGatheringActionForAutoFocus === "function"
        && hasActiveGatheringActionForAutoFocus()) {
        pendingFocusSkipTime += totalTime;
        // Damage has to wait for the deferred skip as well, otherwise the
        // skipped regeneration would heal it away before the next action tick.
        // Each hit already covers the whole current debt, so keep the largest
        // one instead of summing repeated spends.
        pendingFocusOverspendDamage = Math.max(
            pendingFocusOverspendDamage,
            spend.damage
        );
    } else {
        if (typeof simulateTimePassage === "function") {
            simulateTimePassage(totalTime, { skipManaRegen: true });
        }
        if (spend.damage > 0
            && typeof inflictManaOverspendDamage === "function") {
            inflictManaOverspendDamage(spend.damage);
            if (typeof checkPlayerDeath === "function") {
                checkPlayerDeath("Your body gave out.");
            }
        }
    }
    autoFocusTimeWarpSkippedSeconds += totalTime;
    addTempusForSkippedSeconds(totalTime);
    return true;
}

// Time shift performs one Focus without the automatic daily cap and skips ten
// times as much time. It is simulated in chunks with the same overlay used by
// offline catch-up so the page stays responsive.
function performTimeShift() {
    if (!canPerformTimeShift()) {
        logMessage("Time shift requires 24 hours of Focus skip and 1 Tempus.");
        return false;
    }

    const tempusStack = resources[RESOURCE_IDS.TEMPUS];
    const tempusBefore = getTempusAmount();
    if (!tempusStack || tempusBefore < 1) return false;
    tempusStack.amount = round2(Math.max(0, tempusBefore - 1));

    const focusSkip = getFocusSkipSeconds();
    const total = round2(getTimeShiftSkipSeconds());
    const manaCost = getFocusSkipManaCost();
    const manaBefore = Number(player.mana) || 0;
    const spend = typeof spendPlayerMana === "function"
        ? spendPlayerMana(manaCost, { deferDamage: true })
        : {
            before: manaBefore,
            after: round2(Math.max(0, manaBefore - manaCost)),
            spent: round2(Math.max(0, Math.min(manaBefore, manaCost))),
            damage: 0,
        };
    player.mana = spend.after;

    if (spend.spent > 0 && player.wizardy) player.wizardy.addexp(spend.spent);
    if (player.focus) {
        if (typeof createSkillBar === "function") createSkillBar("focus");
        player.focus.addexp(
            Math.max(1, round2(focusSkip)) * 10
        );
    }

    logMessage("You shift through time. Mana spent: "
        + round2(manaCost) + ". Tempus spent: 1.");
    timeShiftRunning = true;

    const overlay = typeof createOfflineOverlay === "function"
        ? createOfflineOverlay()
        : null;
    if (overlay) {
        const title = overlay.querySelector(".offlinesim-title");
        const subtitle = overlay.querySelector(".offlinesim-subtitle");
        if (title) title.innerText = "Time shift";
        if (subtitle) subtitle.innerText = "Slipping through skipped moments";
        if (typeof updateOfflineOverlay === "function") {
            updateOfflineOverlay(overlay, 0, total);
        }
    }

    const chunkSeconds = Math.max(1, Math.min(
        300,
        typeof getOfflineChunkSeconds === "function"
            ? getOfflineChunkSeconds(total)
            : 60
    ));
    let simulated = 0;

    const finish = function () {
        if (overlay && overlay.parentNode) overlay.remove();
        timeShiftRunning = false;

        if (spend.damage > 0
            && typeof inflictManaOverspendDamage === "function") {
            inflictManaOverspendDamage(spend.damage);
            if (typeof checkPlayerDeath === "function") {
                checkPlayerDeath("Your body gave out.");
            }
        }

        addTempusForSkippedSeconds(total);
        logMessage("Time shift skipped " + round2(total) + " seconds.");
        if (typeof updateGUI === "function") updateGUI();
        if (typeof refreshActionButtons === "function") {
            refreshActionButtons(true);
        }
        if (typeof renderResources === "function") renderResources();
        if (typeof renderInventorySlots === "function") renderInventorySlots();
    };

    const step = function () {
        const batchStarted = Date.now();
        while (simulated < total && Date.now() - batchStarted < 12) {
            const seconds = Math.min(chunkSeconds, total - simulated);
            if (typeof simulateTimePassage === "function") {
                simulateTimePassage(seconds, {
                    skipManaRegen: true,
                    skipGUI: true,
                });
            }
            simulated += seconds;
        }

        if (typeof updateOfflineOverlay === "function" && overlay) {
            updateOfflineOverlay(overlay, Math.min(simulated, total), total);
        }
        if (simulated < total) {
            setTimeout(step, 0);
        } else {
            finish();
        }
    };

    setTimeout(step, 0);
    return true;
}

let autoFocusManaRunning = false;
let pendingFocusSkipTime = 0;
let pendingFocusOverspendDamage = 0;
let flushingFocusSkip = false;
// Upper bound for deferred Focus skip time. Keeps the single flush after a
// gathering action short even if the action runs for a long time.
const AUTO_FOCUS_MAX_PENDING_SKIP_SECONDS = 60;

// Gathering actions whose auto-focus skip time is deferred.
function hasActiveGatheringActionForAutoFocus() {
    if (typeof ACTIONS === "undefined"
        || typeof actionStates === "undefined"
        || typeof Activity === "undefined") {
        return false;
    }

    const gatheringActionIds = [
        "forage",
        "mining",
        "dig",
        "treesharvest",
        "harvestcrops",
        "cuttree",
        "improvecrops",
        "improvetrees",
        "fish",
    ];
    return ACTIONS.some(function (action) {
        return action
            && actionStates[action.id] === Activity.Active
            && gatheringActionIds.indexOf(action.id) !== -1;
    });
}

function flushPendingFocusSkipTime() {
    if (flushingFocusSkip
        || (pendingFocusSkipTime <= 0
            && pendingFocusOverspendDamage <= 0)) {
        return false;
    }
    if (typeof hasActiveGatheringActionForAutoFocus === "function"
        && hasActiveGatheringActionForAutoFocus()) {
        return false;
    }

    const total = pendingFocusSkipTime;
    pendingFocusSkipTime = 0;
    const overspendDamage = pendingFocusOverspendDamage;
    pendingFocusOverspendDamage = 0;
    flushingFocusSkip = true;
    try {
        if (typeof simulateTimePassage === "function") {
            simulateTimePassage(total, {
                skipManaRegen: true,
                // The deferred span can be many seconds. Restore stamina/HP as
                // usual but skip the hunger it would add, otherwise a slow
                // auto-cook batch runs during this single flush.
                skipRegenHunger: true,
            });
        }
    } finally {
        flushingFocusSkip = false;
    }
    if (overspendDamage > 0
        && typeof inflictManaOverspendDamage === "function") {
        inflictManaOverspendDamage(overspendDamage);
        if (typeof checkPlayerDeath === "function") {
            checkPlayerDeath("Your body gave out.");
        }
    }
    return true;
}

// Auto-focus skips several seconds at once. During gathering actions the skip
// time is accumulated in `pendingFocusSkipTime` and simulated once afterwards,
// so the action loop is not stalled on every tick.
function tryAutoFocusMana() {
    if (autoFocusManaRunning || flushingFocusSkip) return false;
    if (timeShiftRunning) return false;
    if (getAutoFocusTimeWarpRemainingSeconds() <= 0) return false;
    if (isFocusFoodCooldownActive()) return false;
    // While a gathering action is active the skipped time is deferred. Stop
    // queueing more once the pending span reaches the cap so the single
    // deferred simulation does not grow without bound.
    if (pendingFocusSkipTime >= AUTO_FOCUS_MAX_PENDING_SKIP_SECONDS) return false;
    if (typeof isHabitEnabled !== "function"
        || !isHabitEnabled("autoFocusMana")) {
        return false;
    }
    if (typeof isFocusAvailable !== "function" || !isFocusAvailable()) {
        return false;
    }
    if (typeof player === "undefined" || !player) return false;

    const maxMana = Number(player.maxmana) || 0;
    if (maxMana <= 0) return false;
    const regen = typeof getManaRegenPerSecond === "function"
        ? getManaRegenPerSecond()
        : 0;
    if ((Number(player.mana) || 0) + regen < maxMana) return false;
    if (typeof getFocusSkipManaCost === "function"
        && (Number(player.mana) || 0) < getFocusSkipManaCost()) {
        return false;
    }

    autoFocusManaRunning = true;
    try {
        const focusCost = typeof getFocusSkipManaCost === "function"
            ? getFocusSkipManaCost()
            : 0;
        if (!(focusCost > 0)) return false;

        let uses = 0;
        let simulatedMana = Number(player.mana) || 0;
        while (uses < 50 && isFocusAvailable()) {
            const currentRegen = typeof getManaRegenPerSecond === "function"
                ? getManaRegenPerSecond()
                : 0;
            if (simulatedMana + currentRegen < maxMana) break;
            if (simulatedMana < focusCost) break;
            simulatedMana -= focusCost;
            uses += 1;
        }
        if (uses <= 0) return false;
        return performFocusBatch(uses);
    } finally {
        autoFocusManaRunning = false;
    }
}

function canMove() {
    return currentTile.revealed >= EXPLORATION_COMPLETE;
}

const BURN_ACTION_DEFS = Object.freeze([
    Object.freeze({ id: "burnbranches", name: "Branches", resourceId: RESOURCE_IDS.BRANCHES, baseAmount: 1000, baseHeat: 10, baseAsh: 1 }),
    Object.freeze({ id: "burnleaves", name: "Leaves", resourceId: RESOURCE_IDS.LEAVES, baseAmount: 1000, baseHeat: 10, baseAsh: 1 }),
    Object.freeze({ id: "burnsticks", name: "Sticks", resourceId: RESOURCE_IDS.STICKS, baseAmount: 100, baseHeat: 12, baseAsh: 1 }),
    Object.freeze({ id: "burngrass", name: "Grass", resourceId: RESOURCE_IDS.GRASS, baseAmount: 1000, baseHeat: 9, baseAsh: 1 }),
    Object.freeze({ id: "burnpeat", name: "Peat", resourceId: RESOURCE_IDS.PEAT, baseAmount: 100, baseHeat: 15, baseAsh: 1 }),
    Object.freeze({ id: "burncoal", name: "Coal", resourceId: RESOURCE_IDS.COAL, baseAmount: 100, baseHeat: 250, baseAsh: 1 }),
    // Tar is scarcer than coal because it is dug a tenth at a time, so a burn
    // uses 50 Tar instead of 100. At 2 Heat Units per Tar it stays below coal
    // (2.5 per unit) while producing the same 1 Ash per batch.
    Object.freeze({ id: "burntar", name: "Tar", resourceId: RESOURCE_IDS.TAR, baseAmount: 50, baseHeat: 100, baseAsh: 1 }),
]);

function formatBurnAmount(value) {
    return String(round2(value));
}

function getBurnActionLabel(fuel) {
    return "Burn " + fuel.name + " x" + formatBurnAmount(
        getBurnScaledAmount(fuel.baseAmount)
    );
}

function createBurnAction(fuel) {
    return {
        id: fuel.id,
        label: "Burn " + fuel.name,
        tags: ["Production", "Instant"],
        description: function () {
            const required = getBurnScaledAmount(fuel.baseAmount);
            const heat = getBurnScaledAmount(fuel.baseHeat);
            const ash = getBurnScaledAmount(fuel.baseAsh);
            return "Burn " + fuel.name + " for Heat Units and Ash."
                + "<br>Consumes: " + formatBurnAmount(required) + " " + fuel.name
                + "<br>Produces: " + formatBurnAmount(heat) + " Heat Units and "
                + formatBurnAmount(ash) + " Ash."
                + "<br>Multiplier: WorkPower(STR, Smithing) x Smelt power = "
                + formatBurnAmount(getBurnMultiplier()) + "."
                + "<br>Requires a completed Smelter on the current tile.";
        },
        kind: ACTION_KIND.Instant,
        initialState: Activity.Idle,
        isVisible: function () {
            return (typeof isContentActionUnlocked !== "function"
                || isContentActionUnlocked(fuel.id))
                && getBurnSmeltPower() > 0;
        },
        isEnabled: function () {
            return (typeof isContentActionUnlocked !== "function"
                || isContentActionUnlocked(fuel.id))
                && canBurnFuel(fuel);
        },
        unavailableMessage: "Not enough " + fuel.name + " or Smelt power to burn.",
        getLabel: function () {
            return getBurnActionLabel(fuel);
        },
        run: function () {
            performBurnFuel(fuel);
        },
    };
}

// Metal parts use the same timed Production flow as bar smelting. One action is
// generated for every metal/part pair so each metal keeps its own inputs,
// outputs and action state.
function createSmithingPartAction(metal, part) {
    const metalName = metal.name;
    const metalLower = metalName.toLowerCase();
    const actionId = "make" + metalLower + part.key;
    const outputId = metal.ids[part.partIndex];
    const batchSuffix = part.outputPerBatch > 1
        ? " x" + part.outputPerBatch
        : "";

    return {
        id: actionId,
        label: "Make " + metalName + " " + part.actionName + batchSuffix,
        tags: ["Production"],
        description: function () {
            const barWord = part.metalPerBatch === 1 ? "Bar" : "Bars";
            const outputWord = part.outputPerBatch === 1
                ? part.outputSingular
                : part.outputName;
            return "Make " + metalName + " " + part.outputName
                + " from " + metalName + " bars."
                + " Requires a Smelter on the current tile."
                + "<br>Each batch consumes " + part.metalPerBatch + " "
                + metalName + " " + barWord + " and " + part.heatPerBatch
                + " Heat Units and produces " + part.outputPerBatch + " "
                + metalName + " " + outputWord + "."
                + "<br>Trains Smithing and Vitality; Smelt power increases processing speed.";
        },
        kind: ACTION_KIND.Timed,
        initialState: Activity.Idle,
        startMessage: "You start making " + metalLower + " "
            + part.actionName.toLowerCase(),
        stopMessage: "You stop making " + metalLower + " "
            + part.actionName.toLowerCase(),
        isVisible: function () {
            return (typeof isContentActionUnlocked !== "function"
                || isContentActionUnlocked(actionId))
                && canMakeSmithingPart(
                    metal.barId,
                    part.metalPerBatch,
                    part.heatPerBatch
                );
        },
        isComplete: function () {
            return (typeof isContentActionUnlocked === "function"
                && !isContentActionUnlocked(actionId))
                || isSmithingPartComplete(
                    metal.barId,
                    part.metalPerBatch,
                    part.heatPerBatch
                );
        },
        completeMessage: "You have no " + metalLower + " bars or heat left to make "
            + part.actionName.toLowerCase(),
        run: function (diff) {
            runSmithingPartProduction(
                diff,
                actionId,
                metal.barId,
                outputId,
                part.metalPerBatch,
                part.heatPerBatch,
                part.outputPerBatch
            );
        },
    };
}

const SMITHING_PART_ACTIONS = [];
SMITHING_METALS.forEach(function (metal) {
    SMITHING_PART_RECIPES.forEach(function (part) {
        SMITHING_PART_ACTIONS.push(createSmithingPartAction(metal, part));
    });
});

// Clock gears are made from a bar, a sheet plate and two nails of the same
// metal. One timed Production action is generated per metal so each variant
// keeps its own inputs, output and action state.
function createClockGearAction(metal) {
    const metalName = metal.name;
    const metalLower = metalName.toLowerCase();
    const actionId = "make" + metalLower + "clockgears";
    const barId = metal.barId;
    const plateId = metal.ids[3];
    const nailId = metal.ids[0];

    return {
        id: actionId,
        label: "Make " + metalName + " Clock Gears",
        tags: ["Production"],
        description: "Cut and fit precision " + metalLower + " clock gears."
            + " Requires a Smelter on the current tile."
            + "<br>Each batch consumes " + CLOCK_GEAR_BARS_PER_BATCH + " "
            + metalName + " Bar, " + CLOCK_GEAR_PLATES_PER_BATCH + " "
            + metalName + " Sheet Plate and " + CLOCK_GEAR_NAILS_PER_BATCH
            + " " + metalName + " Nails and produces "
            + CLOCK_GEAR_OUTPUT_PER_BATCH + " " + metalName
            + " Clock Gears."
            + "<br>Trains Clockworks and Agility; effectiveness scales with Agility and Clockworks.",
        kind: ACTION_KIND.Timed,
        initialState: Activity.Idle,
        startMessage: "You start making " + metalLower + " clock gears",
        stopMessage: "You stop making " + metalLower + " clock gears",
        isVisible: function () {
            return (typeof isContentActionUnlocked !== "function"
                || isContentActionUnlocked(actionId))
                && canMakeClockGears(barId, plateId, nailId);
        },
        isComplete: function () {
            return (typeof isContentActionUnlocked === "function"
                && !isContentActionUnlocked(actionId))
                || isClockGearProductionComplete(barId, plateId, nailId);
        },
        completeMessage: "You have no " + metalLower
            + " bars, plates or nails left to make clock gears",
        run: function (diff) {
            runClockGearProduction(diff, actionId);
        },
    };
}

const CLOCK_GEAR_ACTIONS = [];
SMITHING_METALS.forEach(function (metal) {
    CLOCK_GEAR_ACTIONS.push(createClockGearAction(metal));
});

// --- Hibernation ---------------------------------------------------------
// Endgame restoration action: starts Sleep and fast-forwards time with the
// same simulation Focus uses until HP, mana and stamina are all full. The
// time skip is paid for with 1 Tempus on activation; Focus mana is not spent.
const HIBERNATION_REQUIRED_LEVELS = Object.freeze({
    rest: 100,
    meditation: 100,
    dreammastery: 70,
    focus: 50,
});
// Skip time in short slices so the loop stops soon after the vitals fill up
// and reacts quickly to Starving. One simulated second is one in-game minute.
const HIBERNATION_SIMULATION_CHUNK_SECONDS = 30;
const HIBERNATION_MAX_SKIP_PER_TICK_SECONDS = 24 * GAME_MINUTES_PER_HOUR;
// Safety cap for one activation when regeneration is somehow unavailable.
const HIBERNATION_MAX_SKIP_SECONDS = 30 * GAME_MINUTES_PER_DAY;
let hibernationSimulating = false;
let hibernationSkippedSeconds = 0;

function meetsHibernationRequirements() {
    return getEffectiveLevel("rest") >= HIBERNATION_REQUIRED_LEVELS.rest
        && getEffectiveLevel("meditation") >= HIBERNATION_REQUIRED_LEVELS.meditation
        && getEffectiveLevel("dreammastery") >= HIBERNATION_REQUIRED_LEVELS.dreammastery
        && getEffectiveLevel("focus") >= HIBERNATION_REQUIRED_LEVELS.focus;
}

function isPlayerStarving() {
    if (typeof getActiveHungerTier !== "function") return false;
    const tier = getActiveHungerTier();
    return !!tier && tier.id === "starving";
}

function areHibernationVitalsFull() {
    if (typeof player === "undefined" || !player) return false;
    return Number(player.hp) >= Number(player.maxhp)
        && Number(player.mana) >= Number(player.maxmana)
        && Number(player.stamina) >= Number(player.maxstamina);
}

function consumeTempus(amount) {
    const cost = Math.max(0, Number(amount) || 0);
    const stack = typeof resources !== "undefined"
        ? resources[RESOURCE_IDS.TEMPUS]
        : null;
    if (!stack || cost <= 0) return false;

    const before = getTempusAmount();
    if (before < cost) return false;
    stack.amount = round2(Math.max(0, before - cost));
    return true;
}

function canStartHibernation() {
    if (!meetsHibernationRequirements()) return false;
    if (getTempusAmount() < 1) return false;
    if (isPlayerStarving()) return false;
    if (areHibernationVitalsFull()) return false;
    // Hibernation supplies its own Sleep sub-state.
    if (isActionActive("sleep")) return false;
    if (typeof player !== "undefined" && player && Number(player.hp) <= 0) {
        return false;
    }
    return true;
}

// Sleep is started as a free sub-state of Hibernation: it shares the single
// action point Hibernation already paid, so sleep stop/finish must not refund
// another point while Hibernation owns it.
function beginHibernationSleep() {
    if (typeof actionStates === "undefined" || !actionStates) return;
    if (actionStates.sleep === Activity.Active) return;
    if (typeof resetSleepTileDiscovery === "function") resetSleepTileDiscovery();
    actionStates.sleep = Activity.Active;
    if (typeof updateActionButton === "function") {
        updateActionButton("sleep");
        updateActionButton("focus");
    }
}

function endHibernationSleep() {
    if (typeof actionStates === "undefined" || !actionStates) return;
    if (actionStates.sleep !== Activity.Active) return;
    actionStates.sleep = Activity.Idle;
    if (typeof updateActionButton === "function") {
        updateActionButton("sleep");
        updateActionButton("focus");
    }
}

function isHibernationExhausted() {
    return hibernationSkippedSeconds >= HIBERNATION_MAX_SKIP_SECONDS;
}

function isHibernationComplete() {
    if (hibernationSimulating) return false;
    return isPlayerStarving()
        || areHibernationVitalsFull()
        || isHibernationExhausted()
        || (typeof playerDeathInProgress !== "undefined" && playerDeathInProgress);
}

function runHibernationProduction() {
    if (typeof actionStates === "undefined" || !actionStates) return;
    if (actionStates.hibernation !== Activity.Active) return;
    // Nested production loops replays Hibernation; only the outermost call
    // advances the skip. Offline catch-up already advances time normally.
    if (hibernationSimulating) return;
    if (typeof isOfflineSimulationRunning === "function"
        && isOfflineSimulationRunning()) {
        return;
    }
    // Starving or full: let runActiveActions finish the action with the right
    // message instead of skipping any more time.
    if (isPlayerStarving() || areHibernationVitalsFull() || isHibernationExhausted()) {
        return;
    }
    if (typeof playerDeathInProgress !== "undefined" && playerDeathInProgress) {
        return;
    }
    if (typeof simulateTimePassage !== "function") return;

    // Hibernation always keeps its Sleep sub-state while it is running.
    beginHibernationSleep();

    const budget = Math.min(
        HIBERNATION_MAX_SKIP_PER_TICK_SECONDS,
        HIBERNATION_MAX_SKIP_SECONDS - hibernationSkippedSeconds
    );
    if (!(budget > 0)) return;

    hibernationSimulating = true;
    try {
        let simulated = 0;
        while (simulated < budget) {
            if (actionStates.hibernation !== Activity.Active) break;
            if (isPlayerStarving()) break;
            if (areHibernationVitalsFull()) break;
            if (typeof playerDeathInProgress !== "undefined"
                && playerDeathInProgress) {
                break;
            }

            const chunk = Math.min(
                HIBERNATION_SIMULATION_CHUNK_SECONDS,
                budget - simulated
            );
            simulateTimePassage(chunk, { skipGUI: true });
            simulated += chunk;
            hibernationSkippedSeconds += chunk;
        }
    } finally {
        hibernationSimulating = false;
    }
}

const ACTIONS = [
    {
        id: "focus",
        label: "Focus",
        tags: ["Magic", "Instant"],
        description: function () {
            const timeskipBonus = getFocusTimeskipMultiplier() - 1;
            const costReduction = 1 - getFocusCostMultiplier();
            return "Skip time while another action is running."
                + "<br>Power: sqrt(Int * Focus) x action effectiveness."
                + "<br>Skips " + round2(getFocusSkipSeconds()) + " seconds"
                + (timeskipBonus > 0
                    ? " (+" + round2(timeskipBonus * PERCENT) + "% from equipment)"
                    : "")
                + "."
                + "<br>Mana cost: " + round2(getFocusSkipManaCost())
                + (costReduction > 0
                    ? " (-" + round2(costReduction * PERCENT) + "% from equipment)"
                    : "")
                + "."
                + "<br>Mana does not regenerate during the skipped time."
                + "<br>Requires an active action other than Rest or Sleep.";
        },
        kind: ACTION_KIND.Instant,
        initialState: Activity.Idle,
        isVisible: function () {
            return true;
        },
        isEnabled: isFocusAvailable,
        unavailableMessage: "Focus requires an active action other than Rest.",
        run: performFocus,
    },
    {
        id: "timeshift",
        label: "Time shift",
        tags: ["Magic", "Instant"],
        description: function () {
            return "Spend 1 Tempus to slip through a much longer stretch of time."
                + "<br>Skips " + round2(getTimeShiftSkipSeconds()) + " seconds (10 Focus uses)."
                + "<br>Mana cost: " + round2(getFocusSkipManaCost()) + "."
                + "<br>Cost: 1 Tempus."
                + "<br>Ignores the Focus max summary time warp limit."
                + "<br>Requires Focus to skip at least 24 in-game hours at once."
                + "<br>Requires an active action other than Rest or Sleep.";
        },
        kind: ACTION_KIND.Instant,
        initialState: Activity.Idle,
        isVisible: function () {
            return getFocusSkipSeconds() >= 24 * GAME_MINUTES_PER_HOUR;
        },
        isEnabled: canPerformTimeShift,
        unavailableMessage: "Time shift requires 24 hours of Focus skip, 1 Tempus and an active action.",
        run: performTimeShift,
    },
    {
        id: "spiritspeak",
        label: "Spirit Speak",
        tags: ["Magic", "Instant"],
        description: function () {
            const heal = typeof getSpiritSpeakHeal === "function"
                ? getSpiritSpeakHeal()
                : 0;
            const cost = typeof getSpiritSpeakManaCost === "function"
                ? getSpiritSpeakManaCost()
                : 0;
            return "Call on the spirits to heal your wounds outside combat."
                + "<br>Heals: " + round2(heal) + " HP."
                + "<br>Mana cost: " + round2(cost) + "."
                + "<br>Cooldown: 3s."
                + "<br>Requires no active combat. Can be used at full HP.";
        },
        kind: ACTION_KIND.Instant,
        initialState: Activity.Idle,
        isVisible: function () {
            return !(typeof isCombatActive === "function" && isCombatActive());
        },
        isEnabled: function () {
            return typeof canCastSpiritSpeakOutsideCombat === "function"
                ? canCastSpiritSpeakOutsideCombat()
                : false;
        },
        unavailableMessage: "Spirit Speak requires no active combat and no cooldown.",
        run: function () {
            return typeof performSpiritSpeakAction === "function"
                ? performSpiritSpeakAction()
                : false;
        },
    },
    {
        id: "forcesleep",
        label: "Force sleep",
        tags: ["Magic", "Instant"],
        description: function () {
            return "Force yourself to sleep, filling Sleepyness to its maximum."
                + "<br>Mana cost: 100."
                + "<br>Unlocked at DreamMastery above 100.";
        },
        kind: ACTION_KIND.Instant,
        initialState: Activity.Idle,
        isVisible: function () {
            return typeof getEffectiveLevel === "function"
                && getEffectiveLevel("dreammastery") > 100;
        },
        isEnabled: function () {
            return typeof getEffectiveLevel === "function"
                && getEffectiveLevel("dreammastery") > 100
                && Number(player && player.mana) >= 100
                && Number(player && player.sleepyness) < getSleepynessLimit();
        },
        unavailableMessage: "Force sleep requires 100 mana, DreamMastery above 100, and not being fully sleepy.",
        run: function () {
            if (!player
                || typeof getEffectiveLevel !== "function"
                || getEffectiveLevel("dreammastery") <= 100
                || Number(player.mana) < 100
                || Number(player.sleepyness) >= getSleepynessLimit()) {
                return false;
            }

            if (typeof spendPlayerMana === "function") {
                spendPlayerMana(100, { deferDamage: true });
            } else {
                player.mana = Math.max(0, Number(player.mana) - 100);
            }
            player.sleepyness = clampSleepyness(getSleepynessLimit());
            if (typeof logMessage === "function") {
                logMessage("You force yourself to sleep. Sleepyness is now at maximum.");
            }
            if (typeof updateGUI === "function") updateGUI();
            return true;
        },
    },
    {
        id: "caloriesbooster",
        label: "Calories booster",
        tags: ["Magic", "Toggleable"],
        description: function () {
            const level = Math.max(
                0,
                Number(getEffectiveLevel("digestomancy")) || 0
            );
            return "Toggle a magical digestion boost."
                + "<br>While active, hunger gain is divided by "
                + round2(1 + 0.01 * level) + "."
                + "<br>Toggleable actions do not spend action points."
                + "<br>Requires Digestomancy level 10.";
        },
        kind: ACTION_KIND.Toggle,
        initialState: Activity.Idle,
        isVisible: function () {
            return getEffectiveLevel("digestomancy") >= 10;
        },
        isEnabled: function () {
            return typeof isCombatActive !== "function" || !isCombatActive();
        },
        performToggle: function (action) {
            const active = isActionActive(action.id);
            actionStates[action.id] = active ? Activity.Idle : Activity.Active;
            logMessage(active
                ? "Calories booster deactivated."
                : "Calories booster activated.");
            updateActionButton(action.id);
        },
    },
    {
        id: "vitaminsrush",
        label: "Vitamins rush",
        tags: ["Magic", "Toggleable"],
        description: function () {
            const level = Math.max(
                0,
                Number(getEffectiveLevel("digestomancy")) || 0
            );
            return "Toggle a magical vitamin surge."
                + "<br>While active, potential bonuses from food are multiplied by "
                + round2(2 + 0.01 * level) + "."
                + "<br>Each food consumption costs 30 mana."
                + "<br>If mana is insufficient, the action switches itself off."
                + "<br>Requires Digestomancy level 5."
                + "<br>Toggleable actions do not spend action points.";
        },
        kind: ACTION_KIND.Toggle,
        initialState: Activity.Idle,
        isVisible: function () {
            return getEffectiveLevel("digestomancy") >= 5;
        },
        isEnabled: function () {
            return typeof isCombatActive !== "function" || !isCombatActive();
        },
        performToggle: function (action) {
            const active = isActionActive(action.id);
            actionStates[action.id] = active ? Activity.Idle : Activity.Active;
            logMessage(active
                ? "Vitamins rush deactivated."
                : "Vitamins rush activated.");
            updateActionButton(action.id);
        },
    },
    {
        id: "manadigestion",
        label: "Mana digestion",
        tags: ["Magic", "Toggleable"],
        description: function () {
            const level = Math.max(
                0,
                Number(getEffectiveLevel("digestomancy")) || 0
            );
            const scaled = level * 0.03;
            const divisor = scaled > 0 ? (1 + scaled) / scaled : 1;
            return "Toggle magical digestion paid with mana."
                + "<br>While active, half of every hunger gain is paid with mana instead."
                + "<br>Mana cost is divided by " + round2(divisor) + "."
                + "<br>If mana is insufficient, the action switches itself off."
                + "<br>Requires Digestomancy level 40.";
        },
        kind: ACTION_KIND.Toggle,
        initialState: Activity.Idle,
        isVisible: function () {
            return getEffectiveLevel("digestomancy") >= 40;
        },
        isEnabled: function () {
            return typeof isCombatActive !== "function" || !isCombatActive();
        },
        performToggle: function (action) {
            const active = isActionActive(action.id);
            actionStates[action.id] = active ? Activity.Idle : Activity.Active;
            logMessage(active
                ? "Mana digestion deactivated."
                : "Mana digestion activated.");
            updateActionButton(action.id);
        },
    },
    {
        id: "entercombat",
        label: "Enter combat",
        tags: ["combat"],
        description: "Fight a random mob. All other actions are blocked until combat ends.",
        kind: ACTION_KIND.Instant,
        initialState: Activity.Idle,
        isVisible: function () {
            return typeof player !== "undefined"
                && !!player
                && Number(player.lvl) >= 2
                && !(typeof isTraveling === "function" && isTraveling())
                && !(typeof isCombatActive === "function" && isCombatActive());
        },
        isEnabled: function () {
            return typeof player !== "undefined"
                && !!player
                && Number(player.lvl) >= 2
                && !(typeof isTraveling === "function" && isTraveling())
                && !(typeof isCombatActive === "function" && isCombatActive())
                && player.hp > 0;
        },
        unavailableMessage: "You cannot enter combat right now.",
        run: function () {
            return typeof enterCombat === "function"
                ? enterCombat()
                : false;
        },
    },
    {
        id: "trainwithdummy",
        label: "Train with dummy",
        tags: ["combat"],
        description: function () {
            const level = typeof getTargetDummyLevel === "function"
                ? getTargetDummyLevel()
                : 1;
            return "Fight the Target dummy on this tile. Its level is based on the building's quality (currently level "
                + level + "). The building is destroyed after you win. All other actions are blocked until combat ends.";
        },
        kind: ACTION_KIND.Instant,
        initialState: Activity.Idle,
        isVisible: function () {
            return typeof hasTargetDummy === "function"
                && hasTargetDummy()
                && !(typeof isTraveling === "function" && isTraveling())
                && !(typeof isCombatActive === "function" && isCombatActive());
        },
        isEnabled: function () {
            return typeof hasTargetDummy === "function"
                && hasTargetDummy()
                && !(typeof isTraveling === "function" && isTraveling())
                && !(typeof isCombatActive === "function" && isCombatActive())
                && Number(player && player.hp) > 0;
        },
        unavailableMessage: "There is no Target dummy here, or you cannot train right now.",
        run: function () {
            return typeof startTargetDummyTraining === "function"
                ? startTargetDummyTraining()
                : false;
        },
    },
    {
        id: "talktonpc",
        label: "Talk to NPC",
        tags: ["social"],
        description: function () {
            const max = typeof getMaxTalkActionsPerHour === "function"
                ? getMaxTalkActionsPerHour()
                : 1;
            const remaining = typeof getRemainingTalkActions === "function"
                ? getRemainingTalkActions()
                : max;
            return "Start a conversation with an NPC on the current tile. If several NPCs are here, choose who to talk to. All other actions are paused until you say goodbye."
                + "<br>Maximum Talk actions per game hour: " + max
                + " (1 + floor(Social / 2): 1 at Social 1, 2 at Social 2, 3 at Social 4, 5 at Social 8, 11 at Social 20)."
                + "<br>Remaining this hour: " + remaining + ".";
        },
        kind: ACTION_KIND.Instant,
        initialState: Activity.Idle,
        isVisible: function () {
            return typeof player !== "undefined"
                && !!player
                && typeof getNpcsAtTile === "function"
                && typeof currentTile !== "undefined"
                && !!currentTile
                && getNpcsAtTile(currentTile.x, currentTile.y).length > 0
                && !(typeof isTraveling === "function" && isTraveling())
                && !(typeof isCombatActive === "function" && isCombatActive())
                && !(typeof isNpcDialogueActive === "function"
                    && isNpcDialogueActive());
        },
        isEnabled: function () {
            return typeof getNpcsAtTile === "function"
                && typeof currentTile !== "undefined"
                && !!currentTile
                && getNpcsAtTile(currentTile.x, currentTile.y).length > 0
                && !(typeof isTraveling === "function" && isTraveling())
                && !(typeof isCombatActive === "function" && isCombatActive())
                && !(typeof isNpcDialogueActive === "function"
                    && isNpcDialogueActive())
                && (typeof canUseTalkAction !== "function"
                    || canUseTalkAction())
                && Number(player && player.hp) > 0;
        },
        unavailableMessage: "There is no NPC to talk to here, or you have no Talk actions left this hour.",
        run: function () {
            return typeof startNpcDialogue === "function"
                ? startNpcDialogue()
                : false;
        },
    },
    {
        id: "gift",
        label: "Gift",
        tags: ["social"],
        description: "Give an item from your inventory to an NPC on the current tile. Favor is based on the item's quality and rarity, doubled for every favorite tag it has. Food is consumed by the NPC and grants its bonuses. Equipment is equipped only if it is better than the NPC's current item; otherwise it is destroyed and Favor is divided by 4. Gemstones are always destroyed. The first gift to an NPC each game hour also raises its Boredom by half of the base gift value; favorite tags can increase it, but item quality, rarity and modifiers do not.",
        kind: ACTION_KIND.Instant,
        initialState: Activity.Idle,
        isVisible: function () {
            return typeof player !== "undefined"
                && !!player
                && typeof getNpcsAtTile === "function"
                && typeof currentTile !== "undefined"
                && !!currentTile
                && getNpcsAtTile(currentTile.x, currentTile.y).length > 0
                && !(typeof isTraveling === "function" && isTraveling())
                && !(typeof isCombatActive === "function" && isCombatActive())
                && !(typeof isNpcDialogueActive === "function"
                    && isNpcDialogueActive());
        },
        isEnabled: function () {
            return typeof player !== "undefined"
                && !!player
                && Number(player.hp) > 0
                && typeof openNpcChooser === "function"
                && typeof openGiftItemChooser === "function"
                && typeof getGiftableInventoryItems === "function"
                && getGiftableInventoryItems().length > 0;
        },
        unavailableMessage: "There is no NPC here, or you have no giftable items.",
        run: function () {
            if (typeof getNpcsAtTile !== "function"
                || typeof currentTile === "undefined"
                || !currentTile) {
                return false;
            }
            const candidates = getNpcsAtTile(currentTile.x, currentTile.y);
            if (!candidates.length) return false;

            return openNpcChooser(candidates, {
                title: "Who do you want to give a gift to?",
                onSelect: openGiftItemChooser,
                logMessage: "Several NPCs are here. Choose who to give a gift to.",
            });
        },
    },
    {
        id: "explore",
        label: "Explore",
        description: "Explore the entire tile for further investigate. <br>Full tile exploration reveals neighbour tiles",
        kind: ACTION_KIND.Timed,
        initialState: Activity.Idle,
        staminaPerSecond: ACTION_STAMINA_PER_SECOND,
        startMessage: "You begin explore the area",
        stopMessage: "You stop explore the area",
        isVisible: function () {
            return currentTile.revealed !== EXPLORATION_COMPLETE;
        },
        isComplete: function () {
            return currentTile.revealed >= EXPLORATION_COMPLETE;
        },
        completeMessage: "Dude. Looks like you explore the area. Well done. Go doing something else ore somewhere else.",
        run: runExploreProduction,
    },
    {
        id: "search",
        label: "Search",
        description: "Memorize points of interests for further interaction",
        kind: ACTION_KIND.Timed,
        initialState: Activity.Idle,
        staminaPerSecond: ACTION_STAMINA_PER_SECOND,
        startMessage: "You start yo search things",
        stopMessage: "You stop to search things",
        isVisible: function () {
            return currentTile.revealed > SEARCH_MIN_REVEAL && currentTile.investigated < currentTile.revealed;
        },
        isComplete: function () {
            return currentTile.investigated >= currentTile.revealed;
        },
        completeMessage: "Looks like you have investigated everything here.",
        run: runSearchProduction,
    },
    {
        id: "forage",
        label: "Forage",
        tags: ["harvest"],
        description: "Find things around. Probably garbage, but sometimes food.<br>Also gathers wild herbs, vegetables and crops. What you can find depends on the current biome, temperature and humidity.",
        kind: ACTION_KIND.Timed,
        initialState: Activity.Done,
        startMessage: "You start to gather things",
        stopMessage: "You stop foraging",
        availableMessage: "You are now understand how to find things. How about gather things which laying around?",
        isVisible: function () {
            return getEffectiveLevel("exploration") > FORAGE_UNLOCK_LEVEL && currentTile.hiddenstuff > 0;
        },
        isComplete: function () {
            return currentTile.hiddenstuff <= 0;
        },
        run: runForageProduction,
    },
    {
        id: "fish",
        label: "Fish",
        tags: ["harvest", "harvesting"],
        description: "Harvest fish and other underwater life from the water.<br>Action power: sqrt(((PER + AGI) / 2) * Fishing), increased by Fishing power. Available fish depend on water type, temperature and the amount of water on the tile. Trains Fishing and Agility.",
        kind: ACTION_KIND.Timed,
        initialState: Activity.Idle,
        startMessage: "You start fishing",
        stopMessage: "You stop fishing",
        completeMessage: "There is no water left to fish here",
        isVisible: function () {
            return typeof getFishingWaterKind === "function"
                && !!getFishingWaterKind(currentTile)
                && typeof getCharacterToolPower === "function"
                && getCharacterToolPower("fishing") >= 1
                && player.stamina >= 1;
        },
        isComplete: function () {
            return typeof getFishingWaterKind !== "function"
                || !getFishingWaterKind(currentTile)
                || typeof getCharacterToolPower !== "function"
                || getCharacterToolPower("fishing") < 1;
        },
        staminaPerSecond: function () {
            return 1;
        },
        onStart: resetFishingState,
        run: runFishingProduction,
    },
    {
        id: "treesharvest",
        label: "Trees Harvest",
        tags: ["harvest"],
        description: function () {
            const timeMultiplier = typeof getTreeHarvestTimeMultiplier === "function"
                ? getTreeHarvestTimeMultiplier()
                : 1;
            const duration = TREE_HARVEST_DURATION_SECONDS / timeMultiplier;
            return "Harvest a random fruit or nut tree for its resource every second. After "
                + round2(duration)
                + " seconds the tree gains the Harvested property until the next in-game month."
                + "<br>Harvest speed scales with SPEED above 100 and Cutting power; total resources per tree stay the same."
                + "<br>Amount per second: sqrt((AGI + PER) / 2 * (Gardening + Foraging / 2)) / 100."
                + "<br>Unlocked after experiencing hunger for the first time.";
        },
        kind: ACTION_KIND.Timed,
        initialState: Activity.Idle,
        startMessage: "You start harvesting trees",
        stopMessage: "You stop harvesting trees",
        completeMessage: "There are no more fruit or nut trees to harvest here",
        isVisible: function () {
            return typeof hasExperiencedHunger === "function"
                && hasExperiencedHunger()
                && typeof hasHarvestableTrees === "function"
                && hasHarvestableTrees();
        },
        isComplete: function () {
            return typeof hasExperiencedHunger !== "function"
                || !hasExperiencedHunger()
                || (typeof hasHarvestableTrees === "function"
                    && !hasHarvestableTrees());
        },
        run: runTreesHarvestProduction,
    },
    {
        id: "harvestcrops",
        label: "Harvest crops",
        tags: ["harvest", "harvesting"],
        description: "Harvest ripe Farm crop fields and planted trees on the current tile.<br>Each harvest takes 30 seconds and then the field or tree turns back into a growing state until the next month. A farm yields 100 units plus 10 more for every full quality level of that farm; planted trees yield 100 units. Harvest quality is the sum of the building's quality and the current action quality. Action quality is based on Vitality and Farming. Trains Farming and Vitality.",
        kind: ACTION_KIND.Timed,
        initialState: Activity.Idle,
        startMessage: "You start harvesting crops",
        stopMessage: "You stop harvesting crops",
        completeMessage: "There are no ripe crops left to harvest here",
        isVisible: function () {
            return typeof hasRipeFarmCrops === "function"
                && hasRipeFarmCrops();
        },
        isComplete: function () {
            return typeof hasRipeFarmCrops !== "function"
                || !hasRipeFarmCrops();
        },
        staminaPerSecond: function () { return 1; },
        onStart: resetFarmHarvestState,
        run: runFarmHarvestProduction,
    },
    {
        id: "improvecrops",
        label: "Improve crops",
        tags: ["improve", "farming"],
        description: "Improve a random completed Farm crop on the current tile every 10 seconds, spending 10 Fertile Soil each time.<br>Action quality: sqrt(VIT * Farming).<br>Target quality: Fertile Soil quality + action quality. The field's quality becomes the average between the target quality and its current quality.<br>Requires Farming level 10. Trains Farming and Vitality.",
        kind: ACTION_KIND.Timed,
        initialState: Activity.Idle,
        startMessage: "You start improving crops",
        stopMessage: "You stop improving crops",
        completeMessage: "There are no crops left to improve here",
        isVisible: function () {
            return typeof getEffectiveLevel === "function"
                && getEffectiveLevel("farming") >= 10
                && typeof hasCompletedFarmCrops === "function"
                && hasCompletedFarmCrops();
        },
        isComplete: function () {
            return typeof canImproveFarmCrops !== "function"
                || !canImproveFarmCrops();
        },
        staminaPerSecond: function () { return 1; },
        onStart: resetImproveCropsState,
        run: runImproveCropsProduction,
    },
    {
        id: "improvetrees",
        label: "Improve trees",
        tags: ["improve", "gardening"],
        description: "Improve a random completed planted tree on the current tile every 10 seconds, spending 10 Fertile Soil each time.<br>Action quality: sqrt(VIT * Gardening).<br>Target quality: Fertile Soil quality + action quality. The tree's quality becomes the average between the target quality and its current quality.<br>Requires Farming level 10. Trains Gardening and Vitality.",
        kind: ACTION_KIND.Timed,
        initialState: Activity.Idle,
        startMessage: "You start improving trees",
        stopMessage: "You stop improving trees",
        completeMessage: "There are no trees left to improve here",
        isVisible: function () {
            return typeof getEffectiveLevel === "function"
                && getEffectiveLevel("farming") >= 10
                && typeof hasCompletedPlantedTrees === "function"
                && hasCompletedPlantedTrees();
        },
        isComplete: function () {
            return typeof canImprovePlantedTrees !== "function"
                || !canImprovePlantedTrees();
        },
        staminaPerSecond: function () { return 1; },
        onStart: resetImproveTreesState,
        run: runImproveTreesProduction,
    },
    {
        id: "improveproductionbuildings",
        label: "Improve production buildings",
        tags: ["Production", "improve"],
        description: "Improve one completed production building on the current tile every second, cycling through them in construction order.<br>Production buildings are the automatic resource producers (Auto spindle, Auto millstone, Auto oil press, Auto loom, Clock, Maple extractor, Drying rack and Tanning tub) plus the KineticPower wheels (Water Wheel and Wind Wheel).<br>Each improvement pays the normal Build -> Improve cost: 10% of the construction WorkPoints plus 1 of every construction resource. Quality rises 10% of the gap towards the average quality of those resources, scaled by the building's construction skill.<br>Requires Architecture 150 and Autism 150. Stops when no production building can be improved or its resources are missing.",
        kind: ACTION_KIND.Timed,
        initialState: Activity.Idle,
        staminaPerSecond: function () { return 1; },
        startMessage: "You start improving production buildings",
        stopMessage: "You stop improving production buildings",
        completeMessage: "There are no production buildings that can be improved right now",
        isVisible: function () {
            return typeof getEffectiveLevel === "function"
                && getEffectiveLevel("architecture") >= 150
                && getEffectiveLevel("autism") >= 150
                && typeof hasCompletedProductionBuilding === "function"
                && hasCompletedProductionBuilding();
        },
        isComplete: function () {
            return typeof getNextProductionBuildingImprovement === "function"
                && !getNextProductionBuildingImprovement(
                    typeof currentTile !== "undefined" ? currentTile : null,
                    null
                );
        },
        onStart: resetImproveProductionBuildingsState,
        run: runImproveProductionBuildingsProduction,
    },
    {
        id: "cuttree",
        label: "Cut Tree",
        tags: ["harvest"],
        description: "Fell trees for timber. Every 2 minutes one tree on the current tile is replaced by 1 Fertile Soil.<br>Each felled tree yields Wooden logs, plus Branches, Sticks and Leaves equal to 1/2 of the action power. Action power: 1 + sqrt(STR * Lumberjack) + Chopping power; it scales the amount and quality of the logs and the stamina cost. Chop yield properties increase tree output but never Fertile Soil.<br>Requires trees on the tile and at least 1 Chopping power.",
        kind: ACTION_KIND.Timed,
        initialState: Activity.Idle,
        staminaPerSecond: getCutTreeStaminaPerSecond,
        startMessage: "You start cutting trees",
        stopMessage: "You stop cutting trees",
        completeMessage: "There are no more trees to cut here",
        isVisible: function () {
            return typeof hasCuttableTrees === "function"
                && hasCuttableTrees()
                && (typeof isCutTreeAllowedOnTile !== "function"
                    || isCutTreeAllowedOnTile())
                && typeof getCharacterToolPower === "function"
                && getCharacterToolPower("chopping") >= 1;
        },
        isComplete: function () {
            return typeof hasCuttableTrees === "function"
                && !hasCuttableTrees();
        },
        onStart: resetCutTreeProgress,
        run: runCutTreeProduction,
    },
    {
        id: "treebender",
        label: "Tree bender",
        tags: ["harvest"],
        description: function () {
            const power = typeof getTreeBenderPower === "function"
                ? getTreeBenderPower()
                : 0;
            const mana = typeof getTreeBenderManaPerSecond === "function"
                ? getTreeBenderManaPerSecond()
                : 0;
            return "Draw timber from living trees without felling them."
                + "<br>Each second grants 1/60 of a tree's logs and byproducts."
                + "<br>Action power: 1 + sqrt(Soul * Call of nature)."
                + "<br>Mana cost: " + round2(mana) + " per second."
                + "<br>Requires trees, Call of Nature 30 and Lumberjack 20.";
        },
        kind: ACTION_KIND.Timed,
        initialState: Activity.Idle,
        startMessage: "You begin bending the trees to your will",
        stopMessage: "You stop bending the trees",
        completeMessage: "There are no trees here to bend",
        isVisible: function () {
            return typeof hasCuttableTrees === "function"
                && hasCuttableTrees()
                && typeof getEffectiveLevel === "function"
                && getEffectiveLevel("callofnature") >= 30
                && getEffectiveLevel("lumberjack") >= 20;
        },
        isComplete: function () {
            return typeof hasCuttableTrees === "function"
                && !hasCuttableTrees();
        },
        run: runTreeBenderProduction,
    },
    {
        id: "dig",
        label: "Dig",
        tags: ["harvest"],
        description: "DIGGERS. STRIKE THE EARTH NOW! This soil is your prey.<br>Action power: 1 + sqrt(Digging * (STR + VIT) / 2) + Digging power. Digging trains Digging and Strength.",
        kind: ACTION_KIND.Timed,
        initialState: Activity.Idle,
        startMessage: "You start digging",
        stopMessage: "You stop digging",
        isVisible: function () {
            return player.stamina >= getDigStaminaPerSecond()
                && typeof getCharacterToolPower === "function"
                && getCharacterToolPower("digging") >= 1
                && typeof hasDigSpace === "function"
                && hasDigSpace();
        },
        run: runDigProduction,
    },
    {
        id: "mining",
        label: "Mining",
        tags: ["harvest"],
        description: "MINERS. STRIKE THE STONE NOW! This rock is your prey.<br>Action power: 1 + sqrt(STR * Mining) + Mining power. Mining trains Mining and Strength.<br>Each mined Rock has a 1/10 chance to become Limestone or Coal at Mining power 10, or Rocksalt at Mining power 20.<br>At Mining level 50 you start finding gemstones: the first gemstone type unlocks, then one more type every 5 Mining levels. Every unlocked type has its own 0.01% chance per second, and only buildings (Mine entrances) can raise that chance - level, Luck and gear do not.",
        kind: ACTION_KIND.Timed,
        initialState: Activity.Idle,
        startMessage: "You start mining",
        stopMessage: "You stop mining",
        isVisible: function () {
            return player.stamina >= getMiningStaminaPerSecond()
                && typeof getCharacterToolPower === "function"
                && getCharacterToolPower("mining") >= 1
                && typeof hasMiningSpace === "function"
                && hasMiningSpace();
        },
        run: runMiningProduction,
    },
    {
        id: "grindflour",
        label: "Grind Flour",
        tags: ["Production"],
        description: "Grind every seed resource into flour with a Big Grinding stone.<br>Every 10 seconds, 1 of each available seed becomes 1 flour. Only seed types you currently have are processed. Trains Milling and Vitality.",
        kind: ACTION_KIND.Timed,
        initialState: Activity.Idle,
        startMessage: "You start grinding flour",
        stopMessage: "You stop grinding flour",
        isVisible: function () {
            return typeof hasBigGrindingStone === "function"
                && hasBigGrindingStone()
                && getEffectiveLevel("milling") >= 1
                && typeof hasSeedResources === "function"
                && hasSeedResources()
                && player.stamina >= getGrindStaminaPerSecond();
        },
        isComplete: function () {
            return typeof hasBigGrindingStone !== "function"
                || !hasBigGrindingStone()
                || typeof hasSeedResources !== "function"
                || !hasSeedResources();
        },
        completeMessage: "You have no seeds left to grind",
        run: runGrindFlourProduction,
    },
    {
        id: "pressoil",
        label: "Press Oil",
        tags: ["Production"],
        description: "Press oil-bearing seeds and olives with an Oil press.<br>Every 10 seconds, 1 of each available oilseed or olive becomes its oil. Only types you currently have are processed. Trains Cooking and Vitality.",
        kind: ACTION_KIND.Timed,
        initialState: Activity.Idle,
        startMessage: "You start pressing oil",
        stopMessage: "You stop pressing oil",
        isVisible: function () {
            return typeof hasOilPress === "function"
                && hasOilPress()
                && getEffectiveLevel("cooking") >= 1
                && typeof hasOilSourceResources === "function"
                && hasOilSourceResources()
                && player.stamina >= getOilPressStaminaPerSecond();
        },
        isComplete: function () {
            return typeof hasOilPress !== "function"
                || !hasOilPress()
                || typeof hasOilSourceResources !== "function"
                || !hasOilSourceResources();
        },
        completeMessage: "You have no oilseeds or olives left to press",
        run: runPressOilProduction,
    },
    {
        id: "makesugarfromsugarcane",
        label: "Make sugar from sugarcane",
        tags: ["Production"],
        description: "Grind sugarcane into sugar with a Big Grinding stone.<br>Every second 0.5 Sugarcane becomes 0.1 Sugar. Trains Cooking and Vitality.",
        kind: ACTION_KIND.Timed,
        initialState: Activity.Idle,
        startMessage: "You start making sugar from sugarcane",
        stopMessage: "You stop making sugar from sugarcane",
        isVisible: function () {
            return typeof hasBigGrindingStone === "function"
                && hasBigGrindingStone()
                && getEffectiveLevel("cooking") >= 1
                && !!resources[SUGARCANE_RESOURCE_ID]
                && resources[SUGARCANE_RESOURCE_ID].amount >= SUGAR_INPUT_PER_BATCH
                && player.stamina >= SUGAR_STAMINA_PER_BATCH;
        },
        isComplete: function () {
            return typeof hasBigGrindingStone !== "function"
                || !hasBigGrindingStone()
                || !resources[SUGARCANE_RESOURCE_ID]
                || resources[SUGARCANE_RESOURCE_ID].amount < SUGAR_INPUT_PER_BATCH;
        },
        completeMessage: "You have no sugarcane left to make sugar",
        run: runMakeSugarFromSugarcaneProduction,
    },
    {
        id: "makesugarfrombeetroot",
        label: "Make sugar from beetroots",
        tags: ["Production"],
        description: "Grind beetroots into sugar with a Big Grinding stone.<br>Every second 0.5 Beetroot becomes 0.1 Sugar. Trains Cooking and Vitality.",
        kind: ACTION_KIND.Timed,
        initialState: Activity.Idle,
        startMessage: "You start making sugar from beetroots",
        stopMessage: "You stop making sugar from beetroots",
        isVisible: function () {
            return typeof hasBigGrindingStone === "function"
                && hasBigGrindingStone()
                && getEffectiveLevel("cooking") >= 1
                && !!resources[BEETROOT_RESOURCE_ID]
                && resources[BEETROOT_RESOURCE_ID].amount >= SUGAR_INPUT_PER_BATCH
                && player.stamina >= SUGAR_STAMINA_PER_BATCH;
        },
        isComplete: function () {
            return typeof hasBigGrindingStone !== "function"
                || !hasBigGrindingStone()
                || !resources[BEETROOT_RESOURCE_ID]
                || resources[BEETROOT_RESOURCE_ID].amount < SUGAR_INPUT_PER_BATCH;
        },
        completeMessage: "You have no beetroots left to make sugar",
        run: runMakeSugarFromBeetrootProduction,
    },
    {
        id: "makefibers",
        label: "Make fibers",
        tags: ["Production"],
        description: "Slaugher grass and exctract a fibers from them. A horrible way to make a basic textile resource.<br>Four recipes run at the same time: 10 Grass, 1 Hemp, 1 Cotton or 1 Flax each add 0.1 Fibers. Missing ingredients are skipped, so the action works with any combination of the four.",
        kind: ACTION_KIND.Timed,
        initialState: Activity.Idle,
        startMessage: "You start making fibers",
        stopMessage: "You stop making fibers",
        isVisible: function () {
            const hasFiberInput = [
                RESOURCE_IDS.GRASS, HEMP_RESOURCE_ID, COTTON_RESOURCE_ID,
                FLAX_RESOURCE_ID,
            ].some(function (resourceId) {
                return resources[resourceId]
                    && resources[resourceId].amount >= 1;
            });
            return typeof isContentUnlocked === "function"
                && isContentUnlocked("action", "makefibers")
                && getEffectiveLevel("survival") >= 5
                && hasFiberInput
                && player.stamina >= FIBER_STAMINA_PER_BATCH;
        },
        isComplete: function () {
            const hasFiberInput = [
                RESOURCE_IDS.GRASS, HEMP_RESOURCE_ID, COTTON_RESOURCE_ID,
                FLAX_RESOURCE_ID,
            ].some(function (resourceId) {
                return resources[resourceId]
                    && resources[resourceId].amount >= 1;
            });
            return (typeof isContentUnlocked === "function"
                && !isContentUnlocked("action", "makefibers"))
                || !hasFiberInput;
        },
        completeMessage: "You have no grass, hemp, cotton or flax left to process",
        run: runMakeFibersProduction,
    },
    {
        id: "makelinencloth",
        label: "Make linen cloth",
        tags: ["Production"],
        description: "Weave plant fibers into linen cloth on a Loom.<br>Every effectiveness unit turns 10 Fibers into 1 Linen cloth. Trains Tailoring and Agility. Loom quality increases processing amount and final quality.",
        kind: ACTION_KIND.Timed,
        initialState: Activity.Idle,
        startMessage: "You start weaving linen cloth",
        stopMessage: "You stop weaving linen cloth",
        isVisible: function () {
            return typeof isContentUnlocked === "function"
                && isContentUnlocked("action", "makelinencloth")
                && typeof hasLoom === "function"
                && hasLoom()
                && getEffectiveLevel("tailoring") >= 1
                && !!resources[RESOURCE_IDS.FIBERS]
                && resources[RESOURCE_IDS.FIBERS].amount >= LINEN_CLOTH_FIBERS_PER_BATCH
                && player.stamina >= LINEN_CLOTH_STAMINA_PER_BATCH;
        },
        isComplete: function () {
            return (typeof isContentUnlocked === "function"
                && !isContentUnlocked("action", "makelinencloth"))
                || typeof hasLoom !== "function"
                || !hasLoom()
                || !resources[RESOURCE_IDS.FIBERS]
                || resources[RESOURCE_IDS.FIBERS].amount < LINEN_CLOTH_FIBERS_PER_BATCH;
        },
        completeMessage: "You have no fibers left to weave",
        run: runMakeLinenClothProduction,
    },
    {
        id: "makequicklime",
        label: "Make quick lime",
        tags: ["Production"],
        description: "Burn limestone into caustic quick lime. Requires water on the current tile.<br>3 Limestone -> 1 Quick lime. Costs 3 stamina and 3 HP per batch. Trains Alchemy and Agility.",
        kind: ACTION_KIND.Timed,
        initialState: Activity.Idle,
        startMessage: "You start making quick lime",
        stopMessage: "You stop making quick lime",
        isVisible: function () {
            return typeof hasWaterOnCurrentTile === "function"
                && hasWaterOnCurrentTile()
                && getEffectiveLevel("alchemy") >= 1
                && !!resources[RESOURCE_IDS.LIMESTONE]
                && resources[RESOURCE_IDS.LIMESTONE].amount >= QUICK_LIME_LIMESTONE_PER_BATCH
                && player.stamina >= QUICK_LIME_STAMINA_PER_BATCH
                && player.hp >= QUICK_LIME_HEALTH_PER_BATCH;
        },
        isComplete: function () {
            return typeof hasWaterOnCurrentTile !== "function"
                || !hasWaterOnCurrentTile()
                || !resources[RESOURCE_IDS.LIMESTONE]
                || resources[RESOURCE_IDS.LIMESTONE].amount < QUICK_LIME_LIMESTONE_PER_BATCH
                || player.stamina < QUICK_LIME_STAMINA_PER_BATCH
                || player.hp < QUICK_LIME_HEALTH_PER_BATCH;
        },
        completeMessage: "You have no limestone, water or health left to make quick lime",
        run: runMakeQuickLimeProduction,
    },
    {
        id: "makegildedcloth",
        label: "Make gilded cloth",
        tags: ["Production"],
        description: "Weave linen cloth with quick lime and golden fittings on a Loom.<br>100 Linen cloth, 1 Quick lime, 10 Golden rivets and 20 Golden chains -> 20 Gilded cloth. Trains Tailoring and Agility. Loom quality increases processing amount and final quality.",
        kind: ACTION_KIND.Timed,
        initialState: Activity.Idle,
        startMessage: "You start weaving gilded cloth",
        stopMessage: "You stop weaving gilded cloth",
        isVisible: function () {
            return typeof isContentUnlocked === "function"
                && isContentUnlocked("action", "makegildedcloth")
                && typeof hasLoom === "function"
                && hasLoom()
                && getEffectiveLevel("tailoring") >= 1
                && !!resources[RESOURCE_IDS.LINEN_CLOTH]
                && resources[RESOURCE_IDS.LINEN_CLOTH].amount >= GILDED_CLOTH_LINEN_PER_BATCH
                && !!resources[RESOURCE_IDS.QUICK_LIME]
                && resources[RESOURCE_IDS.QUICK_LIME].amount >= GILDED_CLOTH_QUICK_LIME_PER_BATCH
                && !!resources[RESOURCE_IDS.GOLD_RIVETS]
                && resources[RESOURCE_IDS.GOLD_RIVETS].amount >= GILDED_CLOTH_GOLD_RIVETS_PER_BATCH
                && !!resources[RESOURCE_IDS.GOLD_CHAIN]
                && resources[RESOURCE_IDS.GOLD_CHAIN].amount >= GILDED_CLOTH_GOLD_CHAIN_PER_BATCH
                && player.stamina >= GILDED_CLOTH_STAMINA_PER_BATCH;
        },
        isComplete: function () {
            return (typeof isContentUnlocked === "function"
                && !isContentUnlocked("action", "makegildedcloth"))
                || typeof hasLoom !== "function"
                || !hasLoom()
                || !resources[RESOURCE_IDS.LINEN_CLOTH]
                || resources[RESOURCE_IDS.LINEN_CLOTH].amount < GILDED_CLOTH_LINEN_PER_BATCH
                || !resources[RESOURCE_IDS.QUICK_LIME]
                || resources[RESOURCE_IDS.QUICK_LIME].amount < GILDED_CLOTH_QUICK_LIME_PER_BATCH
                || !resources[RESOURCE_IDS.GOLD_RIVETS]
                || resources[RESOURCE_IDS.GOLD_RIVETS].amount < GILDED_CLOTH_GOLD_RIVETS_PER_BATCH
                || !resources[RESOURCE_IDS.GOLD_CHAIN]
                || resources[RESOURCE_IDS.GOLD_CHAIN].amount < GILDED_CLOTH_GOLD_CHAIN_PER_BATCH;
        },
        completeMessage: "You have no materials left to make gilded cloth",
        run: runMakeGildedClothProduction,
    },
    {
        id: "makeshafts",
        label: "Make shafts",
        tags: ["Production"],
        description: "Cut sticks into straight wooden shafts. 1 Stick becomes 1 Shaft. Trains Carpentry and a little Agility. Cutting power increases processing speed.",
        kind: ACTION_KIND.Timed,
        initialState: Activity.Idle,
        startMessage: "You start making shafts",
        stopMessage: "You stop making shafts",
        isVisible: function () {
            return getEffectiveLevel("carpentry") >= 1
                && !!resources[RESOURCE_IDS.STICKS]
                && resources[RESOURCE_IDS.STICKS].amount >= 1
                && player.stamina >= SHAFT_STAMINA_PER_BATCH;
        },
        isComplete: function () {
            return !resources[RESOURCE_IDS.STICKS]
                || resources[RESOURCE_IDS.STICKS].amount < 1;
        },
        completeMessage: "You have no sticks left to process",
        run: runMakeShaftsProduction,
    },
    {
        id: "makehandles",
        label: "Make Handle",
        tags: ["Production"],
        description: "Shape shafts into comfortable wooden handles. 0.4 Shafts become 1 Handle. Trains Carpentry and a little Agility. Cutting power increases processing speed.",
        kind: ACTION_KIND.Timed,
        initialState: Activity.Idle,
        startMessage: "You start making handles",
        stopMessage: "You stop making handles",
        isVisible: function () {
            return getEffectiveLevel("carpentry") >= 1
                && !!resources[RESOURCE_IDS.SHAFTS]
                && resources[RESOURCE_IDS.SHAFTS].amount >= HANDLE_SHAFTS_PER_BATCH
                && player.stamina >= HANDLE_STAMINA_PER_BATCH;
        },
        isComplete: function () {
            return !resources[RESOURCE_IDS.SHAFTS]
                || resources[RESOURCE_IDS.SHAFTS].amount < HANDLE_SHAFTS_PER_BATCH;
        },
        completeMessage: "You have no shafts left to process",
        run: runMakeHandlesProduction,
    },
    {
        id: "makeplanks",
        label: "Make Planks",
        tags: ["Production"],
        description: "Plane wooden logs into wooden planks. Each second 0.01 Wooden logs become 0.1 Wooden Plank. Trains Carpentry and a little Agility. Chopping power increases processing speed.",
        kind: ACTION_KIND.Timed,
        initialState: Activity.Idle,
        startMessage: "You start making planks",
        stopMessage: "You stop making planks",
        isVisible: function () {
            return getEffectiveLevel("carpentry") >= 1
                && !!resources[RESOURCE_IDS.WOODEN_LOGS]
                && resources[RESOURCE_IDS.WOODEN_LOGS].amount >= PLANK_LOGS_PER_BATCH
                && player.stamina >= PLANK_STAMINA_PER_BATCH;
        },
        isComplete: function () {
            return !resources[RESOURCE_IDS.WOODEN_LOGS]
                || resources[RESOURCE_IDS.WOODEN_LOGS].amount < PLANK_LOGS_PER_BATCH;
        },
        completeMessage: "You have no logs left to process",
        run: runMakePlanksProduction,
    },
    {
        id: "makewoodenbeams",
        label: "Make Wooden Beams",
        tags: ["Production"],
        description: "Square wooden logs into heavy wooden beams. Each second 0.1 Wooden logs become 0.01 Wooden Beams. Trains Carpentry and a little Agility. Chopping power increases processing speed.",
        kind: ACTION_KIND.Timed,
        initialState: Activity.Idle,
        startMessage: "You start making wooden beams",
        stopMessage: "You stop making wooden beams",
        isVisible: function () {
            return getEffectiveLevel("carpentry") >= 1
                && !!resources[RESOURCE_IDS.WOODEN_LOGS]
                && resources[RESOURCE_IDS.WOODEN_LOGS].amount >= BEAM_LOGS_PER_BATCH
                && player.stamina >= BEAM_STAMINA_PER_BATCH;
        },
        isComplete: function () {
            return !resources[RESOURCE_IDS.WOODEN_LOGS]
                || resources[RESOURCE_IDS.WOODEN_LOGS].amount < BEAM_LOGS_PER_BATCH;
        },
        completeMessage: "You have no logs left to square into beams",
        run: runMakeWoodenBeamsProduction,
    },
    {
        id: "makewoodengears",
        label: "Make Wooden Gears",
        tags: ["Production"],
        description: "Carve wooden planks into toothed wooden gears. Each second 1 Wooden Plank becomes 1 Wooden Gear. Trains Carpentry and a little Agility. Chopping power increases processing speed.<br>Requires TinkerZZZ level 1.",
        kind: ACTION_KIND.Timed,
        initialState: Activity.Idle,
        startMessage: "You start making wooden gears",
        stopMessage: "You stop making wooden gears",
        isVisible: function () {
            return (typeof isContentActionUnlocked !== "function"
                || isContentActionUnlocked("makewoodengears"))
                && getEffectiveLevel("carpentry") >= 1
                && !!resources[RESOURCE_IDS.WOODEN_PLANK]
                && resources[RESOURCE_IDS.WOODEN_PLANK].amount >= GEAR_PLANKS_PER_BATCH
                && player.stamina >= GEAR_STAMINA_PER_BATCH;
        },
        isComplete: function () {
            return (typeof isContentActionUnlocked === "function"
                && !isContentActionUnlocked("makewoodengears"))
                || !resources[RESOURCE_IDS.WOODEN_PLANK]
                || resources[RESOURCE_IDS.WOODEN_PLANK].amount < GEAR_PLANKS_PER_BATCH;
        },
        completeMessage: "You have no planks left to carve into gears",
        run: runMakeWoodenGearsProduction,
    },
    {
        id: "makemortar",
        label: "Make Mortar",
        tags: ["Production"],
        description: "Mix 20 Sand and 20 Clay with water into 1 Mortar per second. Requires Alchemy and water on the current tile. Trains Alchemy and a little Agility.",
        kind: ACTION_KIND.Timed,
        initialState: Activity.Idle,
        startMessage: "You start making mortar",
        stopMessage: "You stop making mortar",
        isVisible: function () {
            return getEffectiveLevel("alchemy") >= 1
                && hasWaterOnCurrentTile()
                && !!resources[RESOURCE_IDS.SAND]
                && resources[RESOURCE_IDS.SAND].amount >= MORTAR_SAND_PER_BATCH
                && !!resources[RESOURCE_IDS.CLAY]
                && resources[RESOURCE_IDS.CLAY].amount >= MORTAR_CLAY_PER_BATCH
                && player.stamina >= MORTAR_STAMINA_PER_BATCH;
        },
        isComplete: function () {
            return !hasWaterOnCurrentTile()
                || !resources[RESOURCE_IDS.SAND]
                || resources[RESOURCE_IDS.SAND].amount < MORTAR_SAND_PER_BATCH
                || !resources[RESOURCE_IDS.CLAY]
                || resources[RESOURCE_IDS.CLAY].amount < MORTAR_CLAY_PER_BATCH;
        },
        completeMessage: "You have no sand, clay or water left to make mortar",
        run: runMakeMortarProduction,
    },
    {
        id: "processpaper",
        label: "Process paper",
        tags: ["Production"],
        description: "Soak and press sawdust into clean paper. Requires water and a Campfire on the current tile.<br>100 Sawdust -> 1 Paper per batch; this fixed conversion ignores equipment yield bonuses. Trains BooksCraft and Intellect.",
        kind: ACTION_KIND.Timed,
        initialState: Activity.Idle,
        startMessage: "You start processing paper",
        stopMessage: "You stop processing paper",
        isVisible: canProcessPaper,
        isComplete: isProcessPaperComplete,
        completeMessage: "You have no water, campfire, sawdust or stamina left to process paper",
        run: runProcessPaperProduction,
    },
    {
        id: "makesawdustheat",
        label: "Make Heat Units from Sawdust",
        tags: ["Production"],
        description: "Press sawdust into a compact burning block.<br>10 Sawdust -> 1 Heat Unit per batch. This fixed conversion ignores WorkPower, Smelt power and equipment yield bonuses, so the ratio is always exact. Trains nothing but your patience.",
        kind: ACTION_KIND.Timed,
        initialState: Activity.Idle,
        startMessage: "You start burning sawdust",
        stopMessage: "You stop burning sawdust",
        isVisible: canMakeSawdustHeat,
        isComplete: isSawdustHeatComplete,
        completeMessage: "You have no sawdust or stamina left to make Heat Units",
        run: runSawdustHeatProduction,
    },
    {
        id: "bindscroll",
        label: "Bind Scroll",
        tags: ["Production"],
        description: "Write your notes onto paper and roll them into a scroll.<br>10 Paper + 100 mana -> 1 Scroll per batch. The action waits for mana and finishes whole scrolls only. Trains BooksCraft and Intellect.",
        kind: ACTION_KIND.Timed,
        initialState: Activity.Idle,
        startMessage: "You start binding scrolls",
        stopMessage: "You stop binding scrolls",
        isVisible: canBindScroll,
        isComplete: isBindScrollComplete,
        completeMessage: "You have no paper left to bind into scrolls",
        run: runBindScrollProduction,
    },
    {
        id: "bindbook",
        label: "Bind Book",
        tags: ["Production"],
        description: "Stitch a hundred scrolls into a leather-bound book.<br>1 Leather + 100 Scrolls + 10000 mana -> 1 Book per batch. The action waits for mana and finishes whole books only. Trains BooksCraft and Intellect.",
        kind: ACTION_KIND.Timed,
        initialState: Activity.Idle,
        startMessage: "You start binding books",
        stopMessage: "You stop binding books",
        isVisible: canBindBook,
        isComplete: isBindBookComplete,
        completeMessage: "You have no leather or scrolls left to bind into books",
        run: runBindBookProduction,
    },
    {
        id: "bindtome",
        label: "Bind Tome",
        tags: ["Production"],
        description: "Bind three books around a golden chain into a heavy tome.<br>3 Books + 1 Gold chain + 1000000 mana -> 1 Tome per batch. The action waits for mana and finishes whole tomes only. Trains BooksCraft and Intellect.",
        kind: ACTION_KIND.Timed,
        initialState: Activity.Idle,
        startMessage: "You start binding tomes",
        stopMessage: "You stop binding tomes",
        isVisible: canBindTome,
        isComplete: isBindTomeComplete,
        completeMessage: "You have no books or golden chains left to bind into tomes",
        run: runBindTomeProduction,
    },
    {
        id: "makeheatunits",
        label: "Make Heat Units",
        tags: ["Production"],
        description: function () {
            const fuelOrder = typeof BURN_ACTION_DEFS !== "undefined"
                ? BURN_ACTION_DEFS.map(function (fuel) {
                    return fuel.name;
                }).join(" -> ")
                : "";
            return "Burn available fuel automatically to make Heat Units and Ash."
                + "<br>Fuel order: " + fuelOrder + "."
                + "<br>Requires a completed Smelter on the current tile."
                + "<br>Multiplier: WorkPower(STR, Smithing) x Smelt power = "
                + formatBurnAmount(getBurnMultiplier()) + ".";
        },
        kind: ACTION_KIND.Timed,
        initialState: Activity.Idle,
        startMessage: "You start making heat units",
        stopMessage: "You stop making heat units",
        isVisible: canMakeHeatUnits,
        isComplete: isHeatProductionComplete,
        completeMessage: "You have no fuel or Smelt power left to make Heat Units",
        run: runHeatProduction,
    },
    {
        id: "smeltcopper",
        label: "Smelt Copper",
        tags: ["Production"],
        description: "Smelt copper ore into copper bars. Requires 1 Smelt power. Each batch consumes 10 Copper Ore and 100 Heat Units and produces 1 Copper Bar. Trains Smithing and Vitality; Smelt power increases processing speed.",
        kind: ACTION_KIND.Timed,
        initialState: Activity.Idle,
        startMessage: "You start smelting copper",
        stopMessage: "You stop smelting copper",
        isVisible: function () {
            return (typeof isContentActionUnlocked !== "function"
                || isContentActionUnlocked("smeltcopper"))
                && canSmeltOre(RESOURCE_IDS.COPPER_ORE, SMELT_COPPER_POWER);
        },
        isComplete: function () {
            return (typeof isContentActionUnlocked === "function"
                && !isContentActionUnlocked("smeltcopper"))
                || isSmeltComplete(RESOURCE_IDS.COPPER_ORE, SMELT_COPPER_POWER);
        },
        completeMessage: "You have no copper ore or heat left to smelt",
        run: function (diff) {
            runSmeltProduction(diff, "smeltcopper", RESOURCE_IDS.COPPER_ORE, RESOURCE_IDS.COPPER_BAR, SMELT_COPPER_POWER);
        },
    },
    {
        id: "smelttin",
        label: "Smelt Tin",
        tags: ["Production"],
        description: "Smelt tin ore into tin bars. Requires 1 Smelt power. Each batch consumes 10 Tin Ore and 100 Heat Units and produces 1 Tin Bar. Trains Smithing and Vitality; Smelt power increases processing speed.",
        kind: ACTION_KIND.Timed,
        initialState: Activity.Idle,
        startMessage: "You start smelting tin",
        stopMessage: "You stop smelting tin",
        isVisible: function () {
            return (typeof isContentActionUnlocked !== "function"
                || isContentActionUnlocked("smelttin"))
                && canSmeltOre(RESOURCE_IDS.TIN_ORE, SMELT_TIN_POWER);
        },
        isComplete: function () {
            return (typeof isContentActionUnlocked === "function"
                && !isContentActionUnlocked("smelttin"))
                || isSmeltComplete(RESOURCE_IDS.TIN_ORE, SMELT_TIN_POWER);
        },
        completeMessage: "You have no tin ore or heat left to smelt",
        run: function (diff) {
            runSmeltProduction(diff, "smelttin", RESOURCE_IDS.TIN_ORE, RESOURCE_IDS.TIN_BAR, SMELT_TIN_POWER);
        },
    },
    {
        id: "smeltiron",
        label: "Smelt Iron",
        tags: ["Production"],
        description: "Smelt iron ore into iron bars. Requires 2 Smelt power. Each batch consumes 10 Iron Ore and 100 Heat Units and produces 1 Iron Bar. Trains Smithing and Vitality; Smelt power increases processing speed.",
        kind: ACTION_KIND.Timed,
        initialState: Activity.Idle,
        startMessage: "You start smelting iron",
        stopMessage: "You stop smelting iron",
        isVisible: function () {
            return (typeof isContentActionUnlocked !== "function"
                || isContentActionUnlocked("smeltiron"))
                && canSmeltOre(RESOURCE_IDS.IRON_ORE, SMELT_IRON_POWER);
        },
        isComplete: function () {
            return (typeof isContentActionUnlocked === "function"
                && !isContentActionUnlocked("smeltiron"))
                || isSmeltComplete(RESOURCE_IDS.IRON_ORE, SMELT_IRON_POWER);
        },
        completeMessage: "You have no iron ore or heat left to smelt",
        run: function (diff) {
            runSmeltProduction(diff, "smeltiron", RESOURCE_IDS.IRON_ORE, RESOURCE_IDS.IRON_BAR, SMELT_IRON_POWER);
        },
    },
    {
        id: "smeltgold",
        label: "Smelt Gold",
        tags: ["Production"],
        description: "Smelt gold ore into gold bars. Requires 3 Smelt power. Each batch consumes 10 Gold Ore and 100 Heat Units and produces 1 Gold Bar. Trains Smithing and Vitality; Smelt power increases processing speed.",
        kind: ACTION_KIND.Timed,
        initialState: Activity.Idle,
        startMessage: "You start smelting gold",
        stopMessage: "You stop smelting gold",
        isVisible: function () {
            return (typeof isContentActionUnlocked !== "function"
                || isContentActionUnlocked("smeltgold"))
                && canSmeltOre(RESOURCE_IDS.GOLD_ORE, SMELT_GOLD_POWER);
        },
        isComplete: function () {
            return (typeof isContentActionUnlocked === "function"
                && !isContentActionUnlocked("smeltgold"))
                || isSmeltComplete(RESOURCE_IDS.GOLD_ORE, SMELT_GOLD_POWER);
        },
        completeMessage: "You have no gold ore or heat left to smelt",
        run: function (diff) {
            runSmeltProduction(diff, "smeltgold", RESOURCE_IDS.GOLD_ORE, RESOURCE_IDS.GOLD_BAR, SMELT_GOLD_POWER);
        },
    },
    ...SMITHING_PART_ACTIONS,
    ...CLOCK_GEAR_ACTIONS,
    ...BURN_ACTION_DEFS.map(createBurnAction),
    {
        id: "research",
        label: "Research",
        description: "Study the world around you and uncover new knowledge.",
        kind: ACTION_KIND.Timed,
        initialState: Activity.Idle,
        staminaPerSecond: ACTION_STAMINA_PER_SECOND,
        startMessage: "You begin researching",
        stopMessage: "You stop researching",
        completeMessage: "Research complete",
        isVisible: function () {
            return researchUnlocked;
        },
        isComplete: function () {
            return activeResearchTechnology === null;
        },
        run: runResearchProduction,
    },
    {
        id: "rest",
        tags: ["restoration"],
        label: "Rest",
        description: function () {
            const mana = typeof getRestManaRegenPerSecond === "function"
                ? getRestManaRegenPerSecond()
                : 0;
            return "Just doing nothing are not enough. Let's enjoy it to the fullest!"
                + (mana > 0
                    ? "<br>Also restores " + round2(mana)
                        + " mana per second from Soul and Meditation."
                    : "<br>At Meditation 10, also restores mana based on Soul and Meditation.");
        },
        kind: ACTION_KIND.Timed,
        initialState: Activity.Done,
        startMessage: "Lets rest",
        stopMessage: "Your rest is over",
        availableMessage: "How about rest?",
        isVisible: function () {
            const manaNeedsRest = getEffectiveLevel("meditation") >= 10
                && Number(player.mana) < Number(player.maxmana);
            return player.stamina < player.maxstamina || manaNeedsRest;
        },
        isComplete: function () {
            const manaDone = getEffectiveLevel("meditation") < 10
                || Number(player.mana) >= Number(player.maxmana);
            return player.stamina >= player.maxstamina && manaDone;
        },
        completeMessage: "You are rested enough",
        run: runRestProduction,
    },
    {
        id: "sleep",
        tags: ["restoration"],
        label: "Sleep",
        description: function () {
            return "Sleep and let the tiredness drain away. Available above "
                + round2(getSleepThreshold())
                + " sleepyness.<br>Sleep quality: " + round2(getSleepQuality())
                + " sleepyness per second; HP, MANA and SP regeneration x"
                + round2(getSleepQuality())
                + ".<br>Each second: " + round2(getSleepPotentialChance() * PERCENT)
                + "% chance to raise a random skill's potential by "
                + round2(getSleepQuality()) + "%."
                + "<br>Also trains INS and SOU by "
                + round2(getSleepQuality() / 2) + " exp per second."
                + "<br>Stops automatically at 0 sleepyness.";
        },
        kind: ACTION_KIND.Timed,
        initialState: Activity.Idle,
        startMessage: "You go to sleep",
        stopMessage: "You wake up",
        isVisible: function () {
            // Once asleep, the action runs until sleepyness reaches 0, even
            // after it falls below the entry threshold.
            return isActionActive("sleep") || player.sleepyness > getSleepThreshold();
        },
        isComplete: function () {
            // Hibernation owns Sleep and keeps it running until the vitals are
            // full, starving or the skip cap is reached.
            if (typeof actionStates !== "undefined"
                && actionStates.hibernation === Activity.Active) {
                return false;
            }
            return (Number(player.sleepyness) || 0) <= 0;
        },
        completeMessage: "You wake up fully rested",
        run: runSleepProduction,
    },
    {
        id: "hibernation",
        label: "Hibernation",
        tags: ["restoration", "Rest"],
        description: function () {
            const tempus = typeof getTempusAmount === "function"
                ? getTempusAmount()
                : 0;
            return "Enter a deep, time-bending sleep."
                + "<br>Starts Sleep and skips time like Focus until HP, mana"
                + " and stamina are all full."
                + "<br>Cost: 1 Tempus on activation (current: "
                + round2(tempus) + ")."
                + "<br>Does not spend Focus mana."
                + "<br>Requirements: Rest "
                + HIBERNATION_REQUIRED_LEVELS.rest + ", Meditation "
                + HIBERNATION_REQUIRED_LEVELS.meditation + ", DreamMastery "
                + HIBERNATION_REQUIRED_LEVELS.dreammastery + ", Focus "
                + HIBERNATION_REQUIRED_LEVELS.focus + "."
                + "<br>Stops immediately if you become Starving."
                + "<br>Requires missing HP, mana or stamina.";
        },
        kind: ACTION_KIND.Timed,
        initialState: Activity.Idle,
        startMessage: "You enter hibernation",
        stopMessage: "You wake up from hibernation",
        completeMessage: function () {
            if (isPlayerStarving()) {
                return "Hibernation ends: you are starving and cannot recover.";
            }
            if (isHibernationExhausted()) {
                return "Hibernation ends: your body cannot recover any further.";
            }
            if (typeof playerDeathInProgress !== "undefined"
                && playerDeathInProgress) {
                return "Hibernation ends.";
            }
            return "You wake up from hibernation fully restored";
        },
        isVisible: function () {
            if (isActionActive("hibernation")) return true;
            return meetsHibernationRequirements() && getTempusAmount() >= 1;
        },
        isEnabled: function () {
            // An active action must stay clickable so it can be stopped.
            return isActionActive("hibernation") || canStartHibernation();
        },
        canStart: canStartHibernation,
        unavailableMessage: "Hibernation requires Rest 100, Meditation 100, "
            + "DreamMastery 70, Focus 50, 1 Tempus and no Starving status.",
        isComplete: isHibernationComplete,
        onStart: function () {
            hibernationSkippedSeconds = 0;
            consumeTempus(1);
            beginHibernationSleep();
        },
        run: runHibernationProduction,
    },
    {
        id: "daydream",
        label: "DayDream",
        description: "Stare into the void for a while. Sometimes the void stares back with a useful thought.",
        kind: ACTION_KIND.Timed,
        initialState: Activity.Idle,
        startMessage: "You space out and start daydreaming",
        stopMessage: "You snap back to reality",
        isVisible: function () {
            return dayDreamUnlocked;
        },
        run: runDayDreamProduction,
    },
    {
        id: "communewithnature",
        label: "Commune with nature",
        tags: ["Magic", "Social"],
        description: function () {
            const power = typeof getCallOfNatureActionPower === "function"
                ? getCallOfNatureActionPower()
                : 0;
            const mana = typeof getCallOfNatureManaCostPerSecond === "function"
                ? getCallOfNatureManaCostPerSecond()
                : 0;
            return "Sit still and listen to the living world."
                + "<br>Action power: " + round2(power)
                + " XP per second and " + round2(mana)
                + " mana per second."
                + "<br>At Call Of Nature 10: 5% chance per second to restore"
                + " 5% of max HP or mana."
                + "<br>At level 20: 0.1% chance per second to attract a Fairy"
                + " on a tile with trees (max 3 per tile)."
                + "<br>At level 50: 5% chance per second to restore 5% of max"
                + " search units, and 1% chance per second to turn"
                + " FertileLand into Grass, Grass into Bushes or Bushes into"
                + " Tree. Every 50 levels above 50 converts one more object."
                + "<br>Stops when you cannot pay the mana cost.";
        },
        kind: ACTION_KIND.Timed,
        initialState: Activity.Idle,
        startMessage: "You begin communing with nature",
        stopMessage: "You stop communing with nature",
        isVisible: function () {
            return player.callOfNatureUnlocked === true;
        },
        run: runCommuneWithNatureProduction,
    },
    {
        id: "movetoxy",
        label: "MoveToXY",
        tags: ["moverment"],
        hasButton: false,
        description: "Travel to the selected map tile along the shortest four-directional path.",
        kind: ACTION_KIND.Instant,
        initialState: Activity.Idle,
        run: function () {
            return startMoveToXYTravel(pendingMoveToXY);
        },
    },
    {
        id: "north",
        label: "Go north",
        getLabel: getMovementActionLabel,
        tags: ["Moverment"],
        description: "Freeze to death.",
        kind: ACTION_KIND.Instant,
        isVisible: canMove,
        move: { dx: 0, dy: -1, message: "north yoo" },
    },
    {
        id: "south",
        label: "Go south",
        getLabel: getMovementActionLabel,
        tags: ["Moverment"],
        description: "Roastlands",
        kind: ACTION_KIND.Instant,
        isVisible: canMove,
        move: { dx: 0, dy: 1, message: "south yoo" },
    },
    {
        id: "east",
        label: "Go east",
        getLabel: getMovementActionLabel,
        tags: ["Moverment"],
        description: "Enjoy the anime.",
        kind: ACTION_KIND.Instant,
        isVisible: canMove,
        move: { dx: 1, dy: 0, message: "north yoo" },
    },
    {
        id: "west",
        label: "Go west",
        getLabel: getMovementActionLabel,
        tags: ["Moverment"],
        description: "Doing columbus.",
        kind: ACTION_KIND.Instant,
        isVisible: canMove,
        move: { dx: -1, dy: 0, message: "west yoo" },
    },
];

const ACTIONS_BY_ID = Object.create(null);
ACTIONS.forEach(function (action) {
    ACTIONS_BY_ID[action.id] = action;
});

const actionStates = {};
const actionVisibility = {};
let dayDreamUnlocked = false;
let researchUnlocked = false;
let activeResearchTechnology = null;
let ResearchLeft = 0;
// Set when the player manually stops Research. Automatic behavior must not
// immediately start it again; selecting a technology clears the block.
let researchAutoStartBlocked = false;
const MAX_RESEARCH_QUEUE = 2;
const researchQueue = [];
// Every non-restoration timed action the player starts is remembered here,
// so Lazy basics level 2 can resume all of them after rest or sleep.
let previousTimedActionIds = [];
// True while Rest was started by the Auto rest habit. Keeps the behavior
// model from switching to other actions until Rest finishes naturally.
let autoRestActive = false;
// Set before stamina regeneration when the tick began with low stamina, so
// huge regeneration cannot hide the low-stamina state from Auto rest.
let autoRestRequested = false;
let activeTravel = null;

function getResearchQueueLimit() {
    return MAX_RESEARCH_QUEUE + SCIENTIFIC_PLANS_TECHNOLOGY.level;
}
let idleWithoutActions = 0;

function resetActionStates() {
    ACTIONS.forEach(function (action) {
        actionStates[action.id] = action.initialState ?? Activity.Idle;
        actionVisibility[action.id] = false;
    });
}

function getAction(actionId) {
    return ACTIONS_BY_ID[actionId];
}

function getActionState(actionId) {
    return actionStates[actionId];
}

function isActionActive(actionId) {
    return actionStates[actionId] === Activity.Active;
}

function isActionVisible(action) {
    return action.isVisible ? action.isVisible() : true;
}

function getActionButton(actionId) {
    return document.getElementById("actionbutton-" + actionId);
}

function getActionTags(action) {
    if (!action || !Array.isArray(action.tags)) return [];
    return action.tags.filter(function (tag) {
        return typeof tag === "string" && tag.length > 0;
    });
}

function getActionDescription(action, iconOnly) {
    const description = typeof action.description === "function"
        ? action.description()
        : action.description;
    const tags = getActionTags(action);
    const tagsLine = tags.length
        ? '<br><span class="actiontooltip-tags">Tags: '
            + tags.join(", ") + "</span>"
        : "";
    // Only actions that got an achievement node produce this line; production
    // and generated actions have none.
    const achievementHint = typeof getAchievementTooltipHintHtml === "function"
        ? getAchievementTooltipHintHtml("action", action && action.id)
        : "";

    // Icon-only buttons hide the on-screen label, so the tooltip carries the
    // action name and its tags on the first lines before the description.
    if (iconOnly) {
        return '<span class="actiontooltip-title">'
            + escapeActionTooltipText(getActionLabel(action))
            + "</span>"
            + (tags.length
                ? '<br><span class="actiontooltip-tags">'
                    + escapeActionTooltipText(tags.join(", ")) + "</span>"
                : "")
            + (description ? "<br>" + String(description) : "")
            + achievementHint;
    }

    return String(description || "") + tagsLine + achievementHint;
}

function escapeActionTooltipText(value) {
    return String(value === undefined || value === null ? "" : value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

const MOVEMENT_WATER_TILE_NAMES = Object.freeze([
    "Ocean", "Deep Ocean", "Sea", "Deep Sea", "Lake",
]);
const MOVEMENT_MOUNTAIN_TILE_NAMES = Object.freeze([
    "Mountains", "Snowy Mountains", "High Mountains", "Volcano",
    "Mountain Peaks",
]);

function getMovementDestinationTile(action) {
    if (!action || !action.move
        || typeof currentTile === "undefined" || !currentTile) {
        return null;
    }

    const targetX = Number(currentTile.x) + Number(action.move.dx);
    const targetY = Number(currentTile.y) + Number(action.move.dy);
    if (!Number.isFinite(targetX) || !Number.isFinite(targetY)) return null;

    const world = typeof window !== "undefined" && window.mapView
        ? window.mapView.world
        : null;
    if (!world || typeof world.getTileData !== "function") return null;

    return world.getTileData(targetX, targetY);
}

function getMovementTileTypeName(tile) {
    if (!tile || typeof tile.type === "undefined") return "";

    const world = typeof window !== "undefined" && window.mapView
        ? window.mapView.world
        : null;
    const tileTypes = world && Array.isArray(world.tileTypes)
        ? world.tileTypes
        : [];
    const definition = tileTypes.find(function (type) {
        return type.id === tile.type;
    });

    return definition && definition.name ? definition.name : "";
}

function getMovementActionLabel(action) {
    const baseLabel = action && action.label ? String(action.label) : "";
    const match = baseLabel.match(/^Go\s+(.+)$/i);
    if (!match) return baseLabel;

    const direction = match[1];
    const tileName = getMovementTileTypeName(getMovementDestinationTile(action));

    if (MOVEMENT_WATER_TILE_NAMES.includes(tileName)) {
        return "Sail " + direction;
    }
    if (MOVEMENT_MOUNTAIN_TILE_NAMES.includes(tileName)) {
        return "Climb to " + direction;
    }
    return baseLabel;
}

function getActionLabel(action) {
    if (action && typeof action.getLabel === "function") {
        return action.getLabel(action);
    }
    return action && action.label ? action.label : "";
}

// ---------------------------------------------------------------- action icons
// Every action button gets a 32x32 pixel-art icon from images/actions. Static
// actions use images/actions/<action-id>.png. Generated actions share one
// generic icon (build:<uid> -> build.png, playwith-<uid> -> playwith.png), and
// the image error handler falls back to default.png for unknown ids.
const ACTION_ICON_FOLDER = "images/actions/";
const ACTION_ICON_DEFAULT = "default";
const ACTION_ICON_SIZE = 32;
const ACTION_ICON_GAP = 4;
const ACTION_ICON_PREFIXES = Object.freeze([
    Object.freeze({ prefix: "build:", file: "build" }),
    Object.freeze({ prefix: "playwith-", file: "playwith" }),
]);
let actionIconKnownIds = null;

function getActionIconKnownIds() {
    if (!actionIconKnownIds) {
        actionIconKnownIds = new Set();
        if (typeof ACTIONS !== "undefined" && Array.isArray(ACTIONS)) {
            ACTIONS.forEach(function (action) {
                if (!action || typeof action.id !== "string") return;
                for (let index = 0; index < ACTION_ICON_PREFIXES.length; index++) {
                    if (action.id.indexOf(ACTION_ICON_PREFIXES[index].prefix) === 0) {
                        return;
                    }
                }
                actionIconKnownIds.add(action.id);
            });
        }
    }
    return actionIconKnownIds;
}

function getActionIconFile(actionOrId) {
    const id = actionOrId && typeof actionOrId === "object"
        ? actionOrId.id
        : actionOrId;
    const actionId = typeof id === "string" ? id : "";
    for (let index = 0; index < ACTION_ICON_PREFIXES.length; index++) {
        const entry = ACTION_ICON_PREFIXES[index];
        if (actionId.indexOf(entry.prefix) === 0) return entry.file;
    }
    const safe = actionId.toLowerCase().replace(/[^a-z0-9_-]+/g, "-");
    if (!safe) return ACTION_ICON_DEFAULT;
    // Unknown runtime actions use the shared fallback icon.
    if (!getActionIconKnownIds().has(actionId)) return ACTION_ICON_DEFAULT;
    return safe;
}

function getActionIconPath(actionOrId) {
    return ACTION_ICON_FOLDER + getActionIconFile(actionOrId) + ".png";
}

function getActionAriaLabel(action) {
    const label = getActionLabel(action);
    const tags = getActionTags(action);
    return tags.length ? label + " (" + tags.join(", ") + ")" : label;
}

function onActionIconError(event) {
    const icon = event && event.currentTarget ? event.currentTarget : event;
    if (!icon) return;
    if (icon.dataset && icon.dataset.actionIconFallback !== "1") {
        icon.dataset.actionIconFallback = "1";
        icon.src = ACTION_ICON_FOLDER + ACTION_ICON_DEFAULT + ".png";
        return;
    }
    icon.style.display = "none";
    const button = icon.closest ? icon.closest(".actionbutton") : null;
    if (button) {
        button.classList.add("actionbutton-icon-missing");
        classifyActionButton(button);
    }
}

// Buttons pick one of three layouts: icon-only when the label does not fit,
// icon + label when there is spare room, and label-only in between.
const ACTION_FIT_ICON_ONLY = "icon-only";
const ACTION_FIT_WITH_ICON = "with-icon";
let actionButtonMeasureElement = null;
let actionButtonFitFrame = null;
let actionButtonFitQueue = null;
let actionButtonResizeObserver = null;

function getActionButtonMeasureElement() {
    if (actionButtonMeasureElement && actionButtonMeasureElement.isConnected) {
        return actionButtonMeasureElement;
    }
    actionButtonMeasureElement = document.createElement("span");
    actionButtonMeasureElement.className = "actionbutton-measure";
    actionButtonMeasureElement.setAttribute("aria-hidden", "true");
    document.body.appendChild(actionButtonMeasureElement);
    return actionButtonMeasureElement;
}

function measureActionButtonTextWidth(button, label, tagLine) {
    const probe = getActionButtonMeasureElement();
    const measure = function (element) {
        if (!element) return 0;
        const style = window.getComputedStyle(element);
        probe.style.fontFamily = style.fontFamily;
        probe.style.fontSize = style.fontSize;
        probe.style.fontWeight = style.fontWeight;
        probe.style.fontStyle = style.fontStyle;
        probe.style.letterSpacing = style.letterSpacing;
        probe.textContent = element.textContent || "";
        return probe.getBoundingClientRect().width;
    };
    return Math.max(measure(label), measure(tagLine));
}

function classifyActionButton(button) {
    if (!button || !button.isConnected || !button.classList.contains("actionbutton")) {
        return;
    }
    // Hidden panels report zero width; the ResizeObserver re-runs this when
    // the Actions panel becomes visible.
    const available = button.clientWidth;
    if (!available) return;

    const label = button.querySelector(".actionbutton-label");
    const tagLine = button.querySelector(".actionbutton-tags");
    let required = parseFloat(button.dataset.actionFitTextWidth || "");
    if (!Number.isFinite(required)) {
        required = measureActionButtonTextWidth(button, label, tagLine);
        button.dataset.actionFitTextWidth = String(required);
    }

    const iconMissing = showActionIcons === false
        || button.classList.contains("actionbutton-icon-missing");
    let mode = "";
    if (!iconMissing && available <= required) {
        mode = ACTION_FIT_ICON_ONLY;
    } else if (!iconMissing
        && available >= required + ACTION_ICON_SIZE + ACTION_ICON_GAP) {
        mode = ACTION_FIT_WITH_ICON;
    }

    const previous = button.dataset.actionFitMode || "";
    button.dataset.actionFitMode = mode;
    button.classList.toggle("actionbutton-icon-only", mode === ACTION_FIT_ICON_ONLY);
    button.classList.toggle("actionbutton-with-icon", mode === ACTION_FIT_WITH_ICON);
    if (previous === mode) return;

    const action = getAction(button.dataset.action);
    if (action) {
        button.setAttribute(
            "data-tooltip",
            getActionDescription(
                action,
                showActionIcons !== false && mode === ACTION_FIT_ICON_ONLY
            )
        );
    }
}

function scheduleActionButtonFit(button) {
    if (!button || !button.classList || !button.classList.contains("actionbutton")) {
        return;
    }
    if (!actionButtonFitQueue) actionButtonFitQueue = new Set();
    actionButtonFitQueue.add(button);
    if (actionButtonFitFrame !== null) return;

    const run = function () {
        actionButtonFitFrame = null;
        const queued = actionButtonFitQueue ? Array.from(actionButtonFitQueue) : [];
        actionButtonFitQueue = null;
        queued.forEach(classifyActionButton);
    };
    actionButtonFitFrame = typeof window.requestAnimationFrame === "function"
        ? window.requestAnimationFrame(run)
        : window.setTimeout(run, 16);
}

function scheduleAllActionButtonsFit(remeasure) {
    const buttons = document.querySelectorAll(".actionbutton");
    for (let index = 0; index < buttons.length; index++) {
        if (remeasure) buttons[index].dataset.actionFitTextWidth = "";
        scheduleActionButtonFit(buttons[index]);
    }
}

function isActionIconOnlyMode(button) {
    return showActionIcons !== false
        && !!button
        && button.dataset.actionFitMode === ACTION_FIT_ICON_ONLY;
}

function createActionIconElement(action) {
    const icon = document.createElement("img");
    icon.className = "actionbutton-icon";
    icon.alt = "";
    icon.width = ACTION_ICON_SIZE;
    icon.height = ACTION_ICON_SIZE;
    icon.draggable = false;
    icon.decoding = "async";
    icon.src = getActionIconPath(action);
    icon.addEventListener("error", onActionIconError);
    return icon;
}

// The icon stays out of the DOM entirely while the option is off, so a text
// only button never reserves icon space or falls into icon-only mode.
function syncActionButtonIcon(button) {
    if (!button) return;
    const text = button.querySelector(".actionbutton-text");
    const icon = button.querySelector(".actionbutton-icon");
    if (showActionIcons === false) {
        if (icon) icon.remove();
        button.classList.remove("actionbutton-icon-only", "actionbutton-with-icon");
        button.dataset.actionFitMode = "";
        return;
    }
    if (icon || !text) return;
    const action = getAction(button.dataset.action);
    if (!action) return;
    button.insertBefore(createActionIconElement(action), text);
}

function ensureActionButtonResizeObserver() {
    if (typeof ResizeObserver !== "function") return null;
    if (actionButtonResizeObserver) return actionButtonResizeObserver;

    actionButtonResizeObserver = new ResizeObserver(function (entries) {
        entries.forEach(function (entry) {
            const button = entry.target;
            if (!button.isConnected) return;
            const width = Math.round(entry.contentRect.width);
            if (button.dataset.actionFitWidth === String(width)
                && button.dataset.actionFitMode !== undefined) {
                return;
            }
            button.dataset.actionFitWidth = String(width);
            classifyActionButton(button);
        });
    });
    return actionButtonResizeObserver;
}

function observeActionButton(button) {
    const observer = ensureActionButtonResizeObserver();
    if (observer && button) observer.observe(button);
}

if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
    window.addEventListener("resize", function () {
        scheduleAllActionButtonsFit(true);
    });
}

// Fonts can change text metrics after the first paint; re-measure once loaded.
if (typeof document !== "undefined" && document.fonts
    && document.fonts.ready && typeof document.fonts.ready.then === "function") {
    document.fonts.ready.then(function () {
        scheduleAllActionButtonsFit(true);
    });
}

function getActionIdleColor(action) {
    const dark = typeof isDarkInterfaceTheme === "function"
        && isDarkInterfaceTheme();
    if (hasActionTag(action, "Magic")) {
        return dark ? ACTION_DARK_MAGIC_IDLE_COLOR : ACTION_MAGIC_IDLE_COLOR;
    }
    if (hasActionTag(action, "restoration")) {
        return dark
            ? ACTION_DARK_RESTORATION_IDLE_COLOR
            : ACTION_RESTORATION_IDLE_COLOR;
    }
    if (hasActionTag(action, "harvest")) {
        return dark ? ACTION_DARK_HARVEST_IDLE_COLOR : ACTION_HARVEST_IDLE_COLOR;
    }
    if (hasActionTag(action, "Production")) {
        return dark
            ? ACTION_DARK_PRODUCTION_IDLE_COLOR
            : ACTION_PRODUCTION_IDLE_COLOR;
    }
    if (hasActionTag(action, "Moverment")) {
        return dark
            ? ACTION_DARK_MOVEMENT_IDLE_COLOR
            : ACTION_MOVEMENT_IDLE_COLOR;
    }
    if (hasActionTag(action, "combat")) {
        return dark ? ACTION_DARK_COMBAT_IDLE_COLOR : ACTION_COMBAT_IDLE_COLOR;
    }
    if (hasActionTag(action, "social")) {
        return dark ? ACTION_DARK_SOCIAL_IDLE_COLOR : ACTION_SOCIAL_IDLE_COLOR;
    }
    return dark ? ACTION_DARK_IDLE_COLOR : ACTION_IDLE_COLOR;
}

function createActionButton(action) {
    const button = document.createElement("button");
    button.className = "actionbutton";
    button.id = "actionbutton-" + action.id;
    button.dataset.action = action.id;
    button.dataset.state = "idle";
    if (hasActionTag(action, "Magic")) {
        button.classList.add("action-magic");
    } else if (hasActionTag(action, "restoration")) {
        button.classList.add("action-restoration");
    } else if (hasActionTag(action, "harvest")) {
        button.classList.add("action-harvest");
    } else if (hasActionTag(action, "Production")) {
        button.classList.add("action-production");
    } else if (hasActionTag(action, "Moverment")) {
        button.classList.add("action-moverment");
    } else if (hasActionTag(action, "combat")) {
        button.classList.add("action-combat");
    } else if (hasActionTag(action, "social")) {
        button.classList.add("action-social");
    }
    button.style.visibility = "visible";

    if (showActionIcons !== false) {
        button.appendChild(createActionIconElement(action));
    }

    const text = document.createElement("span");
    text.className = "actionbutton-text";
    button.appendChild(text);

    const label = document.createElement("span");
    label.className = "actionbutton-label";
    label.innerText = getActionLabel(action);
    text.appendChild(label);

    const tags = getActionTags(action);
    if (tags.length) {
        const tagLine = document.createElement("span");
        tagLine.className = "actionbutton-tags";
        tagLine.innerText = tags.join(", ");
        text.appendChild(tagLine);
    }

    button.setAttribute("data-tooltip", getActionDescription(action));
    button.setAttribute("aria-label", getActionAriaLabel(action));
    observeActionButton(button);
    scheduleActionButtonFit(button);
    return button;
}

function updateActionButton(actionId) {
    if (typeof isOfflineSimulationRunning === "function"
        && isOfflineSimulationRunning()) {
        return;
    }
    const button = getActionButton(actionId);
    if (!button) return;

    // Action descriptions may depend on live values (Sleep does).
    const action = getAction(actionId);
    if (action) {
        button.setAttribute(
            "data-tooltip",
            getActionDescription(action, isActionIconOnlyMode(button))
        );
        const label = button.querySelector(".actionbutton-label");
        const nextLabel = getActionLabel(action);
        if (label && label.innerText !== nextLabel) {
            label.innerText = nextLabel;
            button.dataset.actionFitTextWidth = "";
            button.setAttribute("aria-label", getActionAriaLabel(action));
            scheduleActionButtonFit(button);
        }
        const combatLocked = (typeof isCombatActive === "function"
            && isCombatActive())
            || (typeof isNpcDialogueActive === "function"
                && isNpcDialogueActive());
        const enabled = !combatLocked
            && (typeof action.isEnabled !== "function"
                || action.isEnabled() === true);
        button.disabled = !enabled;
        button.classList.toggle("actiondisabled", !enabled);
    }

    const state = isActionActive(actionId) ? "active" : "idle";
    // Apply the colour even when the state did not change: freshly created
    // buttons start with data-state="idle" before their first paint.
    const darkTheme = typeof isDarkInterfaceTheme === "function"
        && isDarkInterfaceTheme();
    const activeColor = action && action.kind === ACTION_KIND.Toggle
        ? (darkTheme
            ? ACTION_DARK_TOGGLE_ACTIVE_COLOR
            : ACTION_TOGGLE_ACTIVE_COLOR)
        : (darkTheme
            ? (action && hasActionTag(action, "Production")
                ? ACTION_DARK_PRODUCTION_ACTIVE_COLOR
                : (action && hasActionTag(action, "social")
                    ? ACTION_DARK_SOCIAL_ACTIVE_COLOR
                    : ACTION_DARK_ACTIVE_COLOR))
            : (action && hasActionTag(action, "social")
                ? ACTION_SOCIAL_ACTIVE_COLOR
                : ACTION_ACTIVE_COLOR));
    button.style.backgroundColor = state === "active"
        ? activeColor
        : getActionIdleColor(action);
    if (button.dataset.state === state) return;

    button.dataset.state = state;
    button.setAttribute("aria-pressed", state === "active" ? "true" : "false");
}

function normalizePreviousTimedActionIds(ids, legacyId, maxSlots) {
    const source = ids !== undefined ? ids : legacyId;
    const limit = Math.max(1, Math.floor(Number(maxSlots) || getMaxActionSlots()));

    if (Array.isArray(source)) {
        const normalized = source.filter(function (actionId, index) {
            return typeof actionId === "string"
                && actionId
                && source.indexOf(actionId) === index;
        });
        return normalized.slice(-limit);
    }

    return typeof source === "string" && source
        ? [source].slice(-limit)
        : [];
}

function getMaxActionSlots() {
    const value = Math.floor(Number(
        typeof maxActions !== "undefined" ? maxActions : 1
    ) || 1);
    return Math.max(1, value);
}

function capPreviousTimedActionIds() {
    if (!Array.isArray(previousTimedActionIds)) {
        previousTimedActionIds = [];
        return;
    }
    const max = getMaxActionSlots();
    if (previousTimedActionIds.length > max) {
        previousTimedActionIds = previousTimedActionIds.slice(-max);
    }
}

function rememberPreviousTimedAction(actionId) {
    if (!actionId) return;
    previousTimedActionIds = previousTimedActionIds.filter(function (id) {
        return id !== actionId;
    });
    previousTimedActionIds.push(actionId);
    capPreviousTimedActionIds();
}

function forgetPreviousTimedAction(actionId) {
    if (!actionId) return;
    if (typeof isActionManagedByEnabledHabit === "function"
        && isActionManagedByEnabledHabit(actionId)) {
        return;
    }
    previousTimedActionIds = previousTimedActionIds.filter(function (id) {
        return id !== actionId;
    });
}

function hasActionTag(action, tag) {
    if (!action || !Array.isArray(action.tags)) return false;
    const wanted = String(tag).toLowerCase();
    return action.tags.some(function (actionTag) {
        return String(actionTag).toLowerCase() === wanted;
    });
}

function isRestorationAction(action) {
    return hasActionTag(action, "restoration");
}

function shouldRememberPreviousTimedAction(action) {
    if (!action || isRestorationAction(action)) return false;
    if (typeof isActionManagedByEnabledHabit === "function"
        && isActionManagedByEnabledHabit(action.id)) {
        return false;
    }
    // Lazy basics 5+ starts daydreaming itself whenever the character is idle.
    // Do not also feed it into the level 2 resume list.
    if (action.id === "daydream" && LAZY_BASICS_TECHNOLOGY.level >= 5) return false;
    // Harvest the yummies owns automatic tree harvesting. While its habit is
    // enabled, Trees Harvest must not also be resumed as a previous action.
    if (action.id === "treesharvest"
        && typeof isHarvestTreesAutomationEnabled === "function"
        && isHarvestTreesAutomationEnabled()) {
        return false;
    }
    return true;
}

function startTimedAction(action, options) {
    if (typeof isCombatActive === "function" && isCombatActive()) {
        logMessage("You cannot start actions during combat.");
        return false;
    }
    if (typeof isNpcDialogueActive === "function" && isNpcDialogueActive()) {
        logMessage("You cannot start actions during a conversation.");
        return false;
    }
    if (actionsCount <= 0) {
        logMessage("No action points.");
        return false;
    }
    if (typeof action.canStart === "function" && action.canStart() !== true) {
        if (action.unavailableMessage) logMessage(action.unavailableMessage);
        return false;
    }

    logMessage(action.startMessage);
    if (action.id === "daydream" && player) {
        player.hasDayDreamed = true;
    }
    if (action.id === "sleep" && typeof resetSleepTileDiscovery === "function") {
        resetSleepTileDiscovery();
    }
    if (typeof action.onStart === "function") action.onStart();
    actionStates[action.id] = Activity.Active;
    if (typeof noteAchievementActivity === "function") {
        noteAchievementActivity(action.id);
    }
    // Restoration actions are recovery, never something to auto-resume.
    // Remember every started action so several can be resumed together.
    if ((!options || options.remember !== false)
        && shouldRememberPreviousTimedAction(action)) {
        rememberPreviousTimedAction(action.id);
    }
    actionsCount -= 1;
    updateActionButton(action.id);
    if (action.id !== "focus") updateActionButton("focus");

    return true;
}

function stopTimedAction(action) {
    if (!isActionActive(action.id)) return false;

    // Waking the owned Sleep sub-state means waking from Hibernation. The
    // hibernation action point is refunded once, not once for each state.
    if (action.id === "sleep" && isActionActive("hibernation")) {
        actionStates.sleep = Activity.Idle;
        const hibernation = getAction("hibernation");
        return hibernation ? stopTimedAction(hibernation) : false;
    }

    logMessage(action.stopMessage);
    actionStates[action.id] = Activity.Idle;
    if (action.id === "hibernation") {
        hibernationSkippedSeconds = 0;
        endHibernationSleep();
    }
    if (action.id === "rest") autoRestActive = false;
    actionsCount += 1;
    updateActionButton(action.id);
    if (action.id !== "focus") updateActionButton("focus");
    return true;
}

function finishAction(actionId) {
    if (!isActionActive(actionId)) return;

    if (actionId === "hibernation") {
        hibernationSkippedSeconds = 0;
        endHibernationSleep();
    }
    // Sleep is a free sub-state that belongs to the Hibernation action point.
    if (actionId === "sleep" && isActionActive("hibernation")) {
        actionStates[actionId] = Activity.Done;
        refreshActionButtons();
        return;
    }

    actionStates[actionId] = Activity.Done;
    if (actionId === "rest") autoRestActive = false;
    actionsCount += 1;
    refreshActionButtons();
}

function startSearchAfterExploration() {
    if (LAZY_BASICS_TECHNOLOGY.level < 3) return;
    if (!isHabitEnabled("searchAfterExplore")) return;
    if (autoRestActive) return;

    const searchAction = getAction("search");
    if (!searchAction || isActionActive(searchAction.id)) return;
    if (!isActionVisible(searchAction)) return;
    if (searchAction.isComplete && searchAction.isComplete()) return;
    if (actionsCount <= 0) return;

    refreshActionButtons();
    startTimedAction(searchAction, { remember: false });
}

function startForageAfterSearch() {
    if (LAZY_BASICS_TECHNOLOGY.level < 4) return;
    if (autoRestActive) return;

    const forageAction = getAction("forage");
    if (!forageAction || isActionActive(forageAction.id)) return;
    if (!isActionVisible(forageAction)) return;
    if (forageAction.isComplete && forageAction.isComplete()) return;
    if (actionsCount <= 0) return;

    refreshActionButtons();
    startTimedAction(forageAction, { remember: false });
}

function startTreeHarvestIfEnabled() {
    if (typeof isHarvestTreesAutomationEnabled !== "function"
        || !isHarvestTreesAutomationEnabled()) {
        return false;
    }
    if (autoRestActive) return false;
    if (typeof isTraveling === "function" && isTraveling()) return false;
    if (typeof isCombatActive === "function" && isCombatActive()) return false;

    const treeHarvestAction = getAction("treesharvest");
    if (!treeHarvestAction || isActionActive(treeHarvestAction.id)) return false;
    if (!isActionVisible(treeHarvestAction)) return false;
    if (treeHarvestAction.isComplete && treeHarvestAction.isComplete()) return false;

    // Rest and sleep are recovery and must keep running.
    const activeTimedActions = ACTIONS.filter(function (action) {
        return action.kind === ACTION_KIND.Timed && isActionActive(action.id);
    });
    const hasRestoration = activeTimedActions.some(isRestorationAction);
    if (hasRestoration) return false;

    if (actionsCount <= 0) return false;

    refreshActionButtons();
    return startTimedAction(treeHarvestAction, { remember: false });
}

function startDayDreamIfIdle() {
    if (LAZY_BASICS_TECHNOLOGY.level < 5) return;
    if (!isHabitEnabled("daydreamIdle")) return;
    if (autoRestActive) return;

    const dayDreamAction = getAction("daydream");
    if (!dayDreamAction || isActionActive(dayDreamAction.id)) return;
    if (!isActionVisible(dayDreamAction)) return;
    if (actionsCount <= 0) return;

    const busy = ACTIONS.some(function (action) {
        return action.kind === ACTION_KIND.Timed && isActionActive(action.id);
    });
    if (busy) return;

    refreshActionButtons();
    startTimedAction(dayDreamAction, { remember: false });
}

function resumePreviousTimedActions() {    if (LAZY_BASICS_TECHNOLOGY.level < 2) return 0;
    if (!Array.isArray(previousTimedActionIds) || previousTimedActionIds.length === 0) return 0;

    // Old saves may still contain daydreaming in the resume list. At level 5+
    // the dedicated idle daydream automation owns it instead.
    if (LAZY_BASICS_TECHNOLOGY.level >= 5) {
        previousTimedActionIds = previousTimedActionIds.filter(function (actionId) {
            return actionId !== "daydream";
        });
    }
    // Actions already owned by an enabled habit are handled by their own
    // priority tier and must not be resumed as ordinary saved actions.
    if (typeof isActionManagedByEnabledHabit === "function") {
        previousTimedActionIds = previousTimedActionIds.filter(function (actionId) {
            return !isActionManagedByEnabledHabit(actionId);
        });
    }
    capPreviousTimedActionIds();

    const candidates = previousTimedActionIds.filter(function (actionId) {
        if (actionsCount <= 0) return false;
        const previousAction = getAction(actionId);
        if (!previousAction || isRestorationAction(previousAction)) return false;
        if (previousAction.kind !== ACTION_KIND.Timed) return false;
        if (isActionActive(previousAction.id)) return false;
        if (!isActionVisible(previousAction)) return false;
        if (previousAction.isComplete && previousAction.isComplete()) return false;
        return true;
    });
    if (!candidates.length) return 0;

    refreshActionButtons();
    let resumed = 0;
    candidates.forEach(function (actionId) {
        if (actionsCount <= 0) return;
        const previousAction = getAction(actionId);
        if (!previousAction) return;
        if (startTimedAction(previousAction, { remember: false })) resumed += 1;
    });

    return resumed;
}

// Actions that were interrupted by combat. They are resumed when combat ends
// unless the character died.
let combatResumeActionIds = [];

function captureCombatResumeActions() {
    combatResumeActionIds = ACTIONS.filter(function (action) {
        return action.kind === ACTION_KIND.Timed
            && action.id !== "sleep"
            && action.id !== "hibernation"
            && isActionActive(action.id);
    }).map(function (action) {
        return action.id;
    });
    return combatResumeActionIds.slice();
}

function resumeCombatPreviousActions() {
    const ids = combatResumeActionIds.slice();
    combatResumeActionIds = [];
    if (typeof playerDeathInProgress !== "undefined" && playerDeathInProgress) {
        return 0;
    }

    let resumed = 0;
    ids.forEach(function (actionId) {
        if (actionsCount <= 0) return;
        const action = getAction(actionId);
        if (!action || action.kind !== ACTION_KIND.Timed) return;
        if (isActionActive(action.id)) return;
        if (!isActionVisible(action)) return;
        if (action.isComplete && action.isComplete()) return;
        if (startTimedAction(action)) resumed += 1;
    });
    return resumed;
}

function stopActiveTimedActions() {
    ACTIONS.forEach(function (activeAction) {
        if (activeAction.kind === ACTION_KIND.Timed && isActionActive(activeAction.id)) {
            stopTimedAction(activeAction);
        }
    });
}

function toggleTimedAction(action) {
    if (isActionActive(action.id)) {
        stopTimedAction(action);
        forgetPreviousTimedAction(action.id);
        if (action.id === "research") {
            researchAutoStartBlocked = true;
        }
    } else if (isActionVisible(action)) {
        if (LAZY_BASICS_TECHNOLOGY.level >= 6 && actionsCount <= 0) {
            stopActiveTimedActions();
        }
        startTimedAction(action);
    }
}

function isTraveling() {
    return activeTravel !== null;
}

function updateTravelOverlay() {
    const actionPlace = document.getElementById("actionplace");
    if (!actionPlace) return;

    let overlay = document.getElementById("traveloperlay");
    if (!overlay) {
        overlay = document.createElement("div");
        overlay.id = "traveloperlay";
        overlay.className = "traveloperlay";
        actionPlace.appendChild(overlay);
    }

    const traveling = isTraveling();
    // The remaining time is refreshed on every action-button refresh, so the
    // overlay counts down with the travel itself.
    overlay.textContent = traveling
        ? "Travelling... " + formatTravelTime(activeTravel.remaining)
        : "Travelling...";
    overlay.style.display = traveling ? "flex" : "none";
}

function getTravelTimeMultiplier() {
    const level = Math.max(0, getEffectiveLevel("traveling"));
    const reduction = Math.min(
        TRAVEL_MAX_TIME_REDUCTION,
        level * TRAVEL_TIME_REDUCTION_PER_LEVEL
    );
    return 1 - reduction;
}

function getTravelPassabilityForTile(targetX, targetY) {
    if (!window.mapView || typeof window.mapView.getTilePassability !== "function") {
        return 1;
    }

    const passability = Number(window.mapView.getTilePassability(targetX, targetY));
    return Number.isFinite(passability) && passability > 0 ? passability : 1;
}

// Travel is faster through tiles the player already knows. Fully explored
// tiles are twice as fast (time x0.5); fully scouted tiles also cut travel
// time by 50%.
const FULLY_EXPLORED_TILE_TRAVEL_TIME_MULTIPLIER = 0.5;
const FULLY_SCOUTED_TILE_TRAVEL_TIME_MULTIPLIER = 0.5;

function getExploredTileTravelTimeMultiplier(targetX, targetY) {
    const world = typeof window !== "undefined" && window.mapView
        ? window.mapView.world
        : null;
    if (!world || typeof world.getTileData !== "function") return 1;

    const tile = world.getTileData(
        Math.trunc(Number(targetX) || 0),
        Math.trunc(Number(targetY) || 0)
    );
    if (!tile) return 1;

    if (Number(tile.investigated) >= EXPLORATION_COMPLETE) {
        return FULLY_EXPLORED_TILE_TRAVEL_TIME_MULTIPLIER;
    }
    if (Number(tile.revealed) >= EXPLORATION_COMPLETE) {
        return FULLY_SCOUTED_TILE_TRAVEL_TIME_MULTIPLIER;
    }
    return 1;
}

function getTravelPassabilityMultiplier(dx, dy) {
    const targetX = currentTile.x + (Number(dx) || 0);
    const targetY = currentTile.y + (Number(dy) || 0);
    return getTravelPassabilityForTile(targetX, targetY);
}

function getEquippedBootsMovementMultiplier() {
    // Every Boots item grants a deterministic tilesMoveSpeed stat (percentage
    // points) scaled by its set multiplier. Cap the total at +75% so the
    // movement bonus stays bounded even if future gear is layered on top.
    if (typeof getEquippedStatBonus !== "function") return 1;
    const bonus = Math.max(0, Number(getEquippedStatBonus("tilesMoveSpeed")) || 0);
    return 1 + Math.min(75, bonus) / 100;
}

function getTravelBaseDurationSeconds() {
    // Both old travel speed and the newer tiles move speed shorten the time
    // spent travelling between tiles. Boots add their own set-scaled bonus on
    // top of random travelSpeed/tilesMoveSpeed properties.
    const speed = Math.max(1, getEffectiveLevel("speed"))
        * getGlobalPropertyMultiplier("travelSpeed")
        * getGlobalPropertyMultiplier("tilesMoveSpeed")
        * getEquippedBootsMovementMultiplier();
    const baseDuration = BASE_TRAVEL_TIME_SECONDS * STARTING_SPEED_LEVEL / speed;
    // Traveling is applied to the full travel time, so each level takes away
    // exactly 1% of it. Energetic / Snoozy / Sleepy then scale the result.
    return baseDuration * getTravelTimeMultiplier()
        / (typeof getActionSkillSpeedMultiplier === "function"
            ? getActionSkillSpeedMultiplier()
            : 1)
        * getTravelSleepynessMultiplier()
        * (typeof getGameWeatherTravelTimeMultiplier === "function"
            ? getGameWeatherTravelTimeMultiplier()
            : 1)
        * (typeof getDarkTravelTimeMultiplier === "function"
            ? getDarkTravelTimeMultiplier()
            : 1);
}

function getTravelDurationSecondsTo(targetX, targetY) {
    // The destination tile's passability is a speed multiplier: lower values
    // make the crossing take proportionally longer. Tiles that are fully
    // scouted or explored are faster to cross. A completed Stone road on the
    // destination tile cuts the time further. Rounding keeps the tick count
    // clean (no 3.0000000002s).
    const roadMultiplier = typeof getRoadTravelTimeMultiplierAt === "function"
        ? getRoadTravelTimeMultiplierAt(targetX, targetY)
        : 1;
    return round2(
        getTravelBaseDurationSeconds()
        / getTravelPassabilityForTile(targetX, targetY)
        * getExploredTileTravelTimeMultiplier(targetX, targetY)
        * roadMultiplier
    );
}

function getTravelDurationSeconds(dx, dy) {
    return getTravelDurationSecondsTo(
        currentTile.x + (Number(dx) || 0),
        currentTile.y + (Number(dy) || 0)
    );
}

function addTravelExperience(seconds) {
    if (!Number.isFinite(seconds) || seconds <= 0) return;

    const exp = seconds * TRAVEL_EXP_PER_SECOND;
    if (player.speed) player.speed.addexp(exp);
    if (player.traveling) player.traveling.addexp(exp);
}

function formatTravelTime(seconds) {
    const totalSeconds = Math.max(0, Math.ceil(seconds));
    const minutes = Math.floor(totalSeconds / 60);
    const remainingSeconds = totalSeconds % 60;
    return minutes + "m " + String(remainingSeconds).padStart(2, "0") + "s";
}

// --- MoveToXY --------------------------------------------------------------
// A* movement over the map. Four-directional only: diagonal steps are never
// considered. The edge cost is the current travel time for entering a tile,
// so slower terrain is naturally avoided when a faster route exists.
const MOVE_TO_XY_SEARCH_MARGIN = 8;
const MOVE_TO_XY_MAX_NODES = 40000;

let pendingMoveToXY = null;

function getMaxTilePassability() {
    const world = typeof window !== "undefined" && window.mapView
        ? window.mapView.world
        : null;
    const tileTypes = world && Array.isArray(world.tileTypes)
        ? world.tileTypes
        : [];
    let maxPassability = 1;
    tileTypes.forEach(function (type) {
        const passability = Number(type && type.passability);
        if (Number.isFinite(passability) && passability > maxPassability) {
            maxPassability = passability;
        }
    });
    return maxPassability;
}

function getMoveToXYTileKey(x, y) {
    return x + "," + y;
}

function findMoveToXYPath(startX, startY, targetX, targetY) {
    const fromX = Math.trunc(Number(startX));
    const fromY = Math.trunc(Number(startY));
    const toX = Math.trunc(Number(targetX));
    const toY = Math.trunc(Number(targetY));
    if (![fromX, fromY, toX, toY].every(Number.isFinite)) return null;
    if (fromX === toX && fromY === toY) {
        return { path: [], travelAmount: 0 };
    }

    const baseDuration = getTravelBaseDurationSeconds();
    const minTileTimeMultiplier = Math.min(
        FULLY_EXPLORED_TILE_TRAVEL_TIME_MULTIPLIER,
        FULLY_SCOUTED_TILE_TRAVEL_TIME_MULTIPLIER
    );
    const minRoadMultiplier = typeof getMinRoadTravelTimeMultiplier === "function"
        ? getMinRoadTravelTimeMultiplier()
        : 1;
    const heuristicStepCost = baseDuration / getMaxTilePassability()
        * minTileTimeMultiplier
        * minRoadMultiplier;
    const heuristic = function (x, y) {
        return (Math.abs(x - toX) + Math.abs(y - toY)) * heuristicStepCost;
    };

    const minX = Math.min(fromX, toX) - MOVE_TO_XY_SEARCH_MARGIN;
    const maxX = Math.max(fromX, toX) + MOVE_TO_XY_SEARCH_MARGIN;
    const minY = Math.min(fromY, toY) - MOVE_TO_XY_SEARCH_MARGIN;
    const maxY = Math.max(fromY, toY) + MOVE_TO_XY_SEARCH_MARGIN;

    const open = new MinHeap();
    const closed = new Set();
    const gScore = new Map();
    const cameFrom = new Map();
    const startKey = getMoveToXYTileKey(fromX, fromY);

    gScore.set(startKey, 0);
    open.push({
        x: fromX,
        y: fromY,
        priority: heuristic(fromX, fromY),
    });

    const directions = [
        { x: 0, y: -1 },
        { x: 1, y: 0 },
        { x: 0, y: 1 },
        { x: -1, y: 0 },
    ];
    let visited = 0;

    while (open.size > 0 && visited < MOVE_TO_XY_MAX_NODES) {
        const current = open.pop();
        const currentKey = getMoveToXYTileKey(current.x, current.y);
        if (closed.has(currentKey)) continue;
        closed.add(currentKey);
        visited += 1;

        if (current.x === toX && current.y === toY) {
            const path = [];
            let cursor = { x: toX, y: toY };
            while (!(cursor.x === fromX && cursor.y === fromY)) {
                path.push({ x: cursor.x, y: cursor.y });
                cursor = cameFrom.get(getMoveToXYTileKey(cursor.x, cursor.y));
                if (!cursor) return null;
            }
            path.reverse();

            let travelAmount = 0;
            path.forEach(function (step) {
                travelAmount += getTravelDurationSecondsTo(step.x, step.y);
            });

            return {
                path: path,
                travelAmount: round2(travelAmount),
            };
        }

        const currentG = gScore.get(currentKey);
        if (!Number.isFinite(currentG)) continue;

        directions.forEach(function (direction) {
            const nextX = current.x + direction.x;
            const nextY = current.y + direction.y;
            if (nextX < minX || nextX > maxX || nextY < minY || nextY > maxY) {
                return;
            }

            const nextKey = getMoveToXYTileKey(nextX, nextY);
            if (closed.has(nextKey)) return;

            const passability = getTravelPassabilityForTile(nextX, nextY);
            const roadMultiplier = typeof getRoadTravelTimeMultiplierAt === "function"
                ? getRoadTravelTimeMultiplierAt(nextX, nextY)
                : 1;
            const stepCost = baseDuration / passability
                * getExploredTileTravelTimeMultiplier(nextX, nextY)
                * roadMultiplier;
            const tentativeG = currentG + stepCost;
            const previousG = gScore.get(nextKey);

            if (previousG !== undefined && tentativeG >= previousG) return;

            cameFrom.set(nextKey, { x: current.x, y: current.y });
            gScore.set(nextKey, tentativeG);
            open.push({
                x: nextX,
                y: nextY,
                priority: tentativeG + heuristic(nextX, nextY),
            });
        });
    }

    return null;
}

function areMovementActionsAvailable() {
    if (typeof currentTile === "undefined" || !currentTile) return false;
    if (isTraveling()) return false;

    return ["north", "south", "east", "west"].some(function (actionId) {
        const action = getAction(actionId);
        if (!action) return false;
        if (!isActionVisible(action)) return false;
        return typeof action.isEnabled !== "function"
            || action.isEnabled() === true;
    });
}

function closeMapTravelDialog() {
    const dialog = document.getElementById("maptraveldialog");
    if (dialog) dialog.remove();
}

function showMapTravelDialog(tileX, tileY, pathInfo) {
    closeMapTravelDialog();

    const mapView = typeof window !== "undefined" ? window.mapView : null;
    const container = mapView && mapView.container;
    if (!container) return;

    const dialog = document.createElement("div");
    dialog.id = "maptraveldialog";
    dialog.className = "map-travel-dialog";
    dialog.setAttribute("role", "dialog");

    const text = document.createElement("div");
    text.className = "map-travel-dialog-text";
    text.innerText = "You need " + formatTravelTime(pathInfo.travelAmount)
        + " time to travel, proceed?";
    dialog.appendChild(text);

    const actions = document.createElement("div");
    actions.className = "map-travel-dialog-actions";

    const yesButton = document.createElement("button");
    yesButton.type = "button";
    yesButton.className = "map-travel-dialog-yes";
    yesButton.innerText = "Yes Lets travel";
    yesButton.addEventListener("click", function () {
        // Confirmed map travel is manual: while Rob Robin is active, its home
        // becomes this destination. Rob Robin's own travel never sets it.
        pathInfo.manual = true;
        pendingMoveToXY = pathInfo;
        closeMapTravelDialog();
        const action = getAction("movetoxy");
        if (action) performAction(action);
    });
    actions.appendChild(yesButton);

    const noButton = document.createElement("button");
    noButton.type = "button";
    noButton.className = "map-travel-dialog-no";
    noButton.innerText = "No";
    noButton.addEventListener("click", closeMapTravelDialog);
    actions.appendChild(noButton);

    dialog.appendChild(actions);
    container.appendChild(dialog);

    // Center the dialog on the clicked tile. The canvas and the dialog share
    // the same container origin, so camera-relative tile coordinates apply.
    const centerX = (tileX + 0.5) * mapView.tileSize - mapView.cameraX;
    const centerY = (tileY + 0.5) * mapView.tileSize - mapView.cameraY;
    dialog.style.left = centerX + "px";
    dialog.style.top = centerY + "px";

    const halfWidth = dialog.offsetWidth / 2;
    const halfHeight = dialog.offsetHeight / 2;
    const safeX = Math.max(halfWidth + 4, Math.min(
        container.clientWidth - halfWidth - 4,
        centerX
    ));
    const safeY = Math.max(halfHeight + 4, Math.min(
        container.clientHeight - halfHeight - 4,
        centerY
    ));
    dialog.style.left = safeX + "px";
    dialog.style.top = safeY + "px";
}

function handleMapTileDoubleClick(tileX, tileY, event) {
    if (event && typeof event.preventDefault === "function") {
        event.preventDefault();
    }

    if (!areMovementActionsAvailable()) {
        logMessage("Moverment between tiles is not available right now");
        return;
    }

    const targetX = Math.trunc(Number(tileX));
    const targetY = Math.trunc(Number(tileY));
    if (!Number.isFinite(targetX) || !Number.isFinite(targetY)) return;

    if (targetX === currentTile.x && targetY === currentTile.y) {
        logMessage("You are already here.");
        return;
    }

    const pathInfo = findMoveToXYPath(
        currentTile.x,
        currentTile.y,
        targetX,
        targetY
    );
    if (!pathInfo || pathInfo.path.length === 0) {
        logMessage("Moverment between tiles is not available right now");
        return;
    }

    pathInfo.targetX = targetX;
    pathInfo.targetY = targetY;
    showMapTravelDialog(targetX, targetY, pathInfo);
}

function startMoveToXYTravel(travel) {
    pendingMoveToXY = null;
    if (!travel || !Array.isArray(travel.path) || travel.path.length === 0) {
        return false;
    }
    if (typeof isNpcDialogueActive === "function" && isNpcDialogueActive()) {
        logMessage("You cannot travel during a conversation.");
        return false;
    }
    if (!areMovementActionsAvailable()) {
        logMessage("Moverment between tiles is not available right now");
        return false;
    }

    // Manual map travel moves Rob Robin's home to the chosen destination.
    // Set it at travel start so the destination is already home for the
    // arrival tick (auto travel carries no manual flag).
    if (travel.manual === true
        && typeof getSelectedTileHabitModel === "function"
        && typeof setRobRobinHomeTile === "function") {
        const model = getSelectedTileHabitModel();
        if (model && model.id === "robRobin") {
            setRobRobinHomeTile(travel.targetX, travel.targetY);
            if (typeof updateRobRobinHomeStatus === "function") {
                updateRobRobinHomeStatus();
            }
        }
    }

    stopActiveTimedActions();
    activeTravel = {
        path: travel.path.map(function (step) {
            return { x: step.x, y: step.y };
        }),
        targetX: travel.targetX,
        targetY: travel.targetY,
        message: "You travel to X: " + travel.targetX + ", Y: " + travel.targetY,
        remaining: travel.travelAmount,
        duration: travel.travelAmount,
    };
    logMessage("You start traveling." + formatTravelTime(travel.travelAmount));
    refreshActionButtons();
    return true;
}

function movePlayer(dx, dy, message) {
    if (isTraveling()) {
        logMessage("You are already traveling.");
        return;
    }

    stopActiveTimedActions();

    const duration = getTravelDurationSeconds(dx, dy);
    activeTravel = {
        dx: dx,
        dy: dy,
        message: message,
        remaining: duration,
        duration: duration,
    };
    logMessage("You start traveling." + formatTravelTime(duration));
    refreshActionButtons();
}

function runTravelProduction(diff) {
    if (!activeTravel) return;

    // Only count the time actually spent on the road: a long tick (for example
    // after a background tab) must not grant exp for time after arrival.
    const traveledSeconds = Math.min(
        Math.max(0, diff),
        Math.max(0, activeTravel.remaining)
    );

    activeTravel.remaining -= diff;
    if (traveledSeconds > 0) addTravelExperience(traveledSeconds);
    if (activeTravel.remaining > 0) return;

    const travel = activeTravel;
    activeTravel = null;

    const nextX = travel.targetX !== null && travel.targetX !== undefined
        && Number.isFinite(Number(travel.targetX))
        ? Number(travel.targetX)
        : currentTile.x + travel.dx;
    const nextY = travel.targetY !== null && travel.targetY !== undefined
        && Number.isFinite(Number(travel.targetY))
        ? Number(travel.targetY)
        : currentTile.y + travel.dy;
    if (window.mapView && typeof window.mapView.getGameplayTile === "function") {
        currentTile = window.mapView.getGameplayTile(nextX, nextY);
        if (typeof window.mapView.focusTile === "function") {
            window.mapView.focusTile(nextX, nextY);
        } else {
            window.mapView.refresh();
        }
    }

    // A freshly generated tile does not know which completed wheels provide
    // tile KineticPower, so rebuild that value on arrival.
    if (typeof syncTileKineticPower === "function") {
        syncTileKineticPower(currentTile);
    }

    logMessage(travel.message);
    logMessage("You have arrived.");
    // Arriving on a new tile is a second weather-change trigger.
    if (typeof notifyGameTileChanged === "function") notifyGameTileChanged();
    refreshActionButtons();
}

function performAction(action) {
    if (typeof noteAchievementActivity === "function") {
        noteAchievementActivity(action.id);
    }
    if (typeof isCombatActive === "function" && isCombatActive()) {
        logMessage("All actions are blocked during combat.");
        return;
    }
    if (typeof isNpcDialogueActive === "function" && isNpcDialogueActive()) {
        logMessage("All actions are blocked during a conversation.");
        return;
    }
    if (action.kind === ACTION_KIND.Timed) {
        toggleTimedAction(action);
    } else if (action.kind === ACTION_KIND.Toggle) {
        if (typeof action.performToggle === "function") {
            action.performToggle(action);
        }
    } else if (action.move) {
        movePlayer(action.move.dx, action.move.dy, action.move.message);
    } else if (action.run) {
        action.run();
    }
}

function isCaloriesBoosterActive() {
    return actionStates.caloriesbooster === Activity.Active
        && typeof getEffectiveLevel === "function"
        && getEffectiveLevel("digestomancy") >= 10;
}

function isVitaminsRushActive() {
    return actionStates.vitaminsrush === Activity.Active
        && typeof getEffectiveLevel === "function"
        && getEffectiveLevel("digestomancy") >= 5;
}

// Returns the potential-bonus multiplier for one food consumption. The 30 mana
// is charged only while the toggle is active; a failed payment switches it off
// and leaves the food unboosted.
function consumeVitaminsRushMana() {
    if (!isVitaminsRushActive()) return 1;

    const cost = 30;
    const mana = Math.max(0, Number(player && player.mana) || 0);
    if (mana < cost) {
        actionStates.vitaminsrush = Activity.Idle;
        updateActionButton("vitaminsrush");
        logMessage("Vitamins rush fizzles: not enough mana.");
        return 1;
    }

    player.mana = round2(Math.max(0, mana - cost));
    logMessage("Vitamins rush consumes 30 mana.");
    const level = Math.max(
        0,
        Number(getEffectiveLevel("digestomancy")) || 0
    );
    return 2 + 0.01 * level;
}

function consumeCaloriesBoosterMana() {
    if (!isCaloriesBoosterActive()) return true;

    const cost = 5;
    const mana = Math.max(0, Number(player && player.mana) || 0);
    if (mana < cost) {
        actionStates.caloriesbooster = Activity.Idle;
        updateActionButton("caloriesbooster");
        logMessage("Calories booster fizzles: not enough mana.");
        return false;
    }

    player.mana = round2(Math.max(0, mana - cost));
    logMessage("Calories booster consumes 5 mana.");
    return true;
}

function isManaDigestionActive() {
    return actionStates.manadigestion === Activity.Active
        && typeof getEffectiveLevel === "function"
        && getEffectiveLevel("digestomancy") >= 40;
}

function getManaDigestionCostDivisor() {
    const level = Math.max(
        0,
        Number(getEffectiveLevel("digestomancy")) || 0
    );
    if (level <= 0) return 1;
    const scaled = level * 0.03;
    return (1 + scaled) / scaled;
}

// Half of the actual hunger gain is replaced with mana. The mana cost is
// divided by the Digestomancy-based divisor; failed payment switches the
// toggle off and leaves the hunger gain unchanged.
function applyManaDigestionToHunger(hungerGain) {
    const gain = Math.max(0, Number(hungerGain) || 0);
    if (!isManaDigestionActive() || gain <= 0) return gain;

    const half = gain / 2;
    const cost = half / getManaDigestionCostDivisor();
    const mana = Math.max(0, Number(player && player.mana) || 0);
    if (mana < cost) {
        actionStates.manadigestion = Activity.Idle;
        updateActionButton("manadigestion");
        logMessage("Mana digestion fizzles: not enough mana.");
        return gain;
    }

    player.mana = round2(Math.max(0, mana - cost));
    return half;
}

function clickAction(actionId) {
    const action = getAction(actionId);
    if (!action) {
        logMessage("actionbtnid" + actionId);
        return;
    }

    if (typeof action.isEnabled === "function" && action.isEnabled() !== true) {
        if (action.unavailableMessage) logMessage(action.unavailableMessage);
        updateActionButton(action.id);
        return;
    }

    if (typeof applyActionRepetitionBoredom === "function"
        && action.noRepetitionBoredom !== true) {
        applyActionRepetitionBoredom(action.id);
    }

    performAction(action);
    logMessage("derpp" + action.label);
}

// Action buttons are grouped into collapsible sections by their primary tag.
// The first tag is the author-assigned category; the remaining tags (Instant,
// Toggleable, harvesting, farming, ...) stay metadata for the tooltip so the
// same action never appears in two sections.
const ACTION_CATEGORY_ORDER = Object.freeze([
    "production",
    "magic",
    "harvest",
    "improve",
    "restoration",
    "combat",
    "social",
    "moverment",
    "instant",
    "toggleable",
]);

// Author tag variants that mean the same category.
const ACTION_CATEGORY_ALIASES = Object.freeze({
    harvesting: "harvest",
    farming: "improve",
    gardening: "improve",
    movement: "moverment",
});

const ACTION_CATEGORY_LABELS = Object.freeze({
    production: "Production",
    magic: "Magic",
    harvest: "Harvest",
    improve: "Improvement",
    restoration: "Restoration",
    combat: "Combat",
    social: "Social",
    moverment: "Movement",
    instant: "Instant",
    toggleable: "Toggleable",
});

const ACTION_OTHER_CATEGORY = "other";
// Collapsed state lasts for the session and survives every re-render.
const collapsedActionCategories = Object.create(null);

function getActionCategoryInfo(action) {
    const tags = getActionTags(action);
    const rawTag = tags.length ? tags[0] : "";
    let key = rawTag.toLowerCase();
    if (key) key = ACTION_CATEGORY_ALIASES[key] || key;
    if (!key) key = ACTION_OTHER_CATEGORY;

    const orderIndex = ACTION_CATEGORY_ORDER.indexOf(key);
    const label = ACTION_CATEGORY_LABELS[key]
        || (rawTag
            ? rawTag.charAt(0).toUpperCase() + rawTag.slice(1)
            : "Other");

    return {
        key: key,
        label: label,
        order: key === ACTION_OTHER_CATEGORY
            ? ACTION_CATEGORY_ORDER.length + 1
            : (orderIndex === -1
                ? ACTION_CATEGORY_ORDER.length
                : orderIndex),
    };
}

function getActionCategoriesContainer() {
    const actionPlace = document.getElementById("actionplace");
    if (!actionPlace) return null;

    let container = document.getElementById("actioncategories");
    if (!container) {
        container = document.createElement("div");
        container.id = "actioncategories";
        container.className = "actioncategories";
        actionPlace.appendChild(container);
    }
    return container;
}

function applyActionCategoryCollapsed(categoryElement, titleElement, key, name, collapsed) {
    collapsedActionCategories[key] = !!collapsed;
    categoryElement.classList.toggle("collapsed", !!collapsed);
    titleElement.setAttribute("aria-expanded", collapsed ? "false" : "true");
    titleElement.setAttribute("data-tooltip",
        "Click to hide/show " + name + " section.");
}

function getOrCreateActionCategory(categoryInfo) {
    const container = getActionCategoriesContainer();
    if (!container) return null;

    for (let index = 0; index < container.children.length; index++) {
        const child = container.children[index];
        if (child.dataset.actionCategory === categoryInfo.key) return child;
    }

    const category = document.createElement("div");
    category.className = "actioncategory habitcategory";
    category.classList.add(
        "actioncategory-" + String(categoryInfo.key).replace(/[^a-z0-9_-]/gi, "-")
    );
    category.dataset.actionCategory = categoryInfo.key;
    category.dataset.actionCategoryOrder = String(categoryInfo.order);
    category.dataset.actionCategoryLabel = categoryInfo.label;
    category.hidden = true;

    const title = document.createElement("div");
    title.className = "habitcategorytitle habitcollapsible actioncategorytitle";
    title.innerText = categoryInfo.label;
    title.setAttribute("role", "button");
    title.setAttribute("tabindex", "0");

    const toggle = function () {
        applyActionCategoryCollapsed(
            category,
            title,
            categoryInfo.key,
            categoryInfo.label,
            !category.classList.contains("collapsed")
        );
    };
    title.addEventListener("click", toggle);
    title.addEventListener("keydown", function (event) {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        toggle();
    });
    category.appendChild(title);

    const content = document.createElement("div");
    content.className = "actioncategorycontent";
    category.appendChild(content);

    applyActionCategoryCollapsed(
        category,
        title,
        categoryInfo.key,
        categoryInfo.label,
        collapsedActionCategories[categoryInfo.key] === true
    );

    container.appendChild(category);
    return category;
}

function placeActionButtonInOrderedContainer(container, button, actionIndex, actionIndexById) {
    if (!container) return;

    const children = Array.from(container.children);
    let nextButton = null;
    for (let index = 0; index < children.length; index++) {
        const child = children[index];
        if (child === button) continue;
        const childIndex = actionIndexById.get(child.dataset.action);
        if (typeof childIndex === "number" && childIndex > actionIndex) {
            nextButton = child;
            break;
        }
    }

    if (button.parentElement !== container
        || button.nextElementSibling !== nextButton) {
        container.insertBefore(button, nextButton);
    }
}

function placeActionButtonInCategory(category, button, actionIndex, actionIndexById) {
    if (!category) return;
    placeActionButtonInOrderedContainer(
        category.querySelector(".actioncategorycontent"),
        button,
        actionIndex,
        actionIndexById
    );
}

// Flat mode: one scrollable group with no category headers, used when the
// "Sort actions by groups" option is off.
function getActionFlatGroup() {
    const container = getActionCategoriesContainer();
    if (!container) return null;

    let group = document.getElementById("actionflatgroup");
    if (!group) {
        group = document.createElement("div");
        group.id = "actionflatgroup";
        group.className = "actioncategorycontent actionflatgroup";
        container.appendChild(group);
    }
    return group;
}

function setSortActionsByGroups(value) {
    sortActionsByGroups = value !== false;
    const toggle = document.getElementById("sortactionsbygroups");
    if (toggle) toggle.checked = sortActionsByGroups;
    if (typeof refreshActionButtons === "function") refreshActionButtons();
}

function setShowActionIcons(value) {
    showActionIcons = value !== false;
    const toggle = document.getElementById("showiconsinactions");
    if (toggle) toggle.checked = showActionIcons;
    if (typeof refreshActionButtons === "function") refreshActionButtons();
}

function updateActionCategoryVisibility() {
    const container = document.getElementById("actioncategories");
    if (!container) return;

    for (let index = 0; index < container.children.length; index++) {
        const category = container.children[index];
        if (!category.classList.contains("actioncategory")) continue;
        category.hidden = category.querySelector(".actionbutton") === null;
    }
}

function sortActionCategories() {
    const container = document.getElementById("actioncategories");
    if (!container) return;

    const categories = [];
    for (let index = 0; index < container.children.length; index++) {
        const child = container.children[index];
        if (child.classList.contains("actioncategory")) categories.push(child);
    }
    categories.sort(function (left, right) {
        const leftOrder = Number(left.dataset.actionCategoryOrder) || 0;
        const rightOrder = Number(right.dataset.actionCategoryOrder) || 0;
        if (leftOrder !== rightOrder) return leftOrder - rightOrder;
        return String(left.dataset.actionCategoryLabel || "")
            .localeCompare(String(right.dataset.actionCategoryLabel || ""));
    });

    let needsReorder = false;
    for (let index = 0; index < categories.length; index++) {
        if (container.children[index] !== categories[index]) {
            needsReorder = true;
            break;
        }
    }
    if (!needsReorder) return;

    categories.forEach(function (category) {
        container.appendChild(category);
    });
}

function refreshActionButtons(silent) {
    if (typeof isOfflineSimulationRunning === "function"
        && isOfflineSimulationRunning()) {
        return;
    }
    const actionPlace = document.getElementById("actionplace");
    if (!actionPlace) return;

    const actionIndexById = new Map();
    ACTIONS.forEach(function (action, index) {
        actionIndexById.set(action.id, index);
    });

    const grouped = sortActionsByGroups !== false;
    const flatGroup = grouped ? null : getActionFlatGroup();

    ACTIONS.forEach(function (action) {
        // Some actions are triggered from the world (MoveToXY) and must never
        // create a button in the actions panel.
        if (action.hasButton === false) {
            actionVisibility[action.id] = false;
            const hiddenButton = getActionButton(action.id);
            if (hiddenButton) hiddenButton.remove();
            return;
        }

        const visible = isActionVisible(action);
        const wasVisible = actionVisibility[action.id] === true;

        if (visible && !wasVisible && !silent && action.availableMessage && getActionState(action.id) === Activity.Done) {
            logMessage(action.availableMessage);
            actionStates[action.id] = Activity.Idle;
        }
        if (visible && !wasVisible && typeof noteAchievementEvent === "function") {
            noteAchievementEvent("actionUnlocked", { actionId: action.id });
        }
        actionVisibility[action.id] = visible;

        let button = getActionButton(action.id);
        if (!visible) {
            if (isActionActive(action.id)) {
                actionStates[action.id] = Activity.Done;
                if (action.kind === ACTION_KIND.Timed) actionsCount += 1;
            }
            if (button) button.remove();
            return;
        }

        const category = grouped
            ? getOrCreateActionCategory(getActionCategoryInfo(action))
            : null;

        if (!button) {
            button = createActionButton(action);
        }
        syncActionButtonIcon(button);
        if (grouped) {
            placeActionButtonInCategory(
                category,
                button,
                actionIndexById.get(action.id),
                actionIndexById
            );
        } else {
            placeActionButtonInOrderedContainer(
                flatGroup,
                button,
                actionIndexById.get(action.id),
                actionIndexById
            );
        }
        updateActionButton(action.id);
    });

    updateActionCategoryVisibility();
    sortActionCategories();
    if (grouped) {
        // Leaving flat mode: the buttons were moved back into their sections,
        // so the now-empty flat container can go away.
        const staleFlatGroup = document.getElementById("actionflatgroup");
        if (staleFlatGroup) staleFlatGroup.remove();
    }

    updateTravelOverlay();
    if (typeof updateBehaviorSummary === "function") updateBehaviorSummary();
    // Re-check icon/text fit after every render without re-measuring text
    // unless the label itself changed.
    scheduleAllActionButtonsFit(false);
}

function clearActionButtons() {
    const actionPlace = document.getElementById("actionplace");
    if (actionPlace) {
        actionPlace.querySelectorAll(".actionbutton").forEach(function (button) {
            button.remove();
        });
    }

    ACTIONS.forEach(function (action) {
        actionVisibility[action.id] = false;
    });
}

function updateTechnologyButtons() {
    TECHNOLOGIES.forEach(function (technology) {
        const button = document.getElementById(technology.buttonId);
        if (!button) return;

        const researching = technology.status === TechnologyStatus.Researching;
        const completed = technology.status === TechnologyStatus.Completed;

        button.classList.toggle("researching", researching);
        button.classList.toggle("completed", completed);
        button.disabled = completed;
        button.dataset.level = String(technology.level);
        button.dataset.maxLevel = Number.isFinite(Number(technology.maxLevel))
            ? String(technology.maxLevel)
            : "∞";
        const levelsDescription = technology.getLevelsDescription();
        button.setAttribute(
            "data-tooltip",
            technology.getDescription()
                + (levelsDescription ? "<br><br><b>Level effects:</b><br>" + levelsDescription : "")
                + "<br><br>Research points: " + technology.getRequiredResearch()
        );
    });
    if (typeof updateHabitVisibility === "function") updateHabitVisibility();
    if (typeof updateHabitSettings === "function") updateHabitSettings();
    if (typeof updateTechnologyVisibility === "function") updateTechnologyVisibility();
}

function getAutoRestStaminaThreshold() {
    const maxStamina = Math.max(0, Number(player && player.maxstamina) || 0);
    return Math.max(MIN_STAMINA_TO_FORAGE, maxStamina * 0.1);
}

function tryActivateAutoRest() {
    if (LAZY_BASICS_TECHNOLOGY.level < 1) return false;
    if (!isHabitEnabled("autoRest")) return false;
    const threshold = getAutoRestStaminaThreshold();
    if (!autoRestRequested && player.stamina > threshold) return false;
    if (player.stamina >= player.maxstamina) return false;

    const restAction = getAction("rest");
    if (!restAction || isActionActive("rest")) return false;
    if (!isActionVisible(restAction)) return false;
    if (actionsCount <= 0) return false;
    if (isActionActive("sleep")) return false;

    refreshActionButtons();
    const started = startTimedAction(restAction, { remember: false });
    if (started) autoRestActive = true;
    return started;
}

function beginResearch(technology) {
    activeResearchTechnology = technology;
    ResearchLeft = technology.getRequiredResearch();
    technology.status = TechnologyStatus.Researching;
    researchUnlocked = true;
    updateTechnologyButtons();
}

function getNextQueuedResearch() {
    while (researchQueue.length > 0) {
        const technology = researchQueue.shift();
        if (!technology || technology.status === TechnologyStatus.Completed) continue;

        if (!technology.meetsRequirements()) {
            logMessage(technology.name + " cannot be researched yet; skipped.");
            continue;
        }

        return technology;
    }

    return null;
}

function getCheapestAvailableResearch() {
    let cheapest = null;
    let cheapestCost = Infinity;

    TECHNOLOGIES.forEach(function (technology) {
        if (technology.status === TechnologyStatus.Completed) return;
        if (!technology.meetsRequirements()) return;

        const cost = technology.getRequiredResearch();
        if (!Number.isFinite(cost)) return;
        if (cost < cheapestCost) {
            cheapest = technology;
            cheapestCost = cost;
        }
    });

    return cheapest;
}

function tryStartResearch(technology) {
    if (!technology || technology.status === TechnologyStatus.Completed) return;

    if (isActionActive("research")) {
        const queueLimit = getResearchQueueLimit();
        if (researchQueue.length >= queueLimit) {
            logMessage("Research queue is full.");
            return;
        }

        researchQueue.push(technology);
        logMessage(technology.name + " added to research queue (" + researchQueue.length + "/" + queueLimit + ")");
        return;
    }

    const hasActiveTimedAction = ACTIONS.some(function (action) {
        return action.kind === ACTION_KIND.Timed && isActionActive(action.id);
    });
    const canAutoSwitch = hasActiveTimedAction
        && actionsCount <= 0
        && researchQueue.length === 0
        && COZY_SCIENCE_TECHNOLOGY.level >= 1
        && isHabitEnabled("cozyScienceAutoResearch");

    if (canAutoSwitch) {
        if (!technology.meetsRequirements()) {
            logMessage("You do not meet the requirements for " + technology.name + ".");
            return;
        }
        stopActiveTimedActions();
        logMessage("Cozy science cancels the current action to start research.");
    } else if (actionsCount <= 0) {
        logMessage("No free actions to start research.");
        return;
    }

    if (!technology.meetsRequirements()) {
        logMessage("You do not meet the requirements for " + technology.name + ".");
        return;
    }

    beginResearch(technology);
    researchAutoStartBlocked = false;
    refreshActionButtons();
    return startTimedAction(getAction("research"), { remember: false });
}

function updateDayDreamUnlock(diff) {
    if (dayDreamUnlocked) return;

    const hasActiveAction = ACTIONS.some(function (action) {
        return action.kind === ACTION_KIND.Timed && isActionActive(action.id);
    });

    if (hasActiveAction) {
        idleWithoutActions = 0;
        return;
    }

    idleWithoutActions += Number(diff) || 0;
    if (idleWithoutActions >= DAYDREAM_UNLOCK_SECONDS) {
        dayDreamUnlocked = true;
        logMessage("Doing nothing for so long... how about daydreaming?");
    }
}

function runActiveActions(diff) {
    if (typeof isCombatActive === "function" && isCombatActive()) return;
    if (typeof isNpcDialogueActive === "function" && isNpcDialogueActive()) return;
    ACTIONS.forEach(function (action) {
        if (action.kind !== ACTION_KIND.Timed || !isActionActive(action.id)) return;

        const actionSpeedMultiplier = typeof getGlobalActionSpeedMultiplier === "function"
            ? getGlobalActionSpeedMultiplier()
            : 1;
        action.run(diff * actionSpeedMultiplier);
        if (!isActionActive(action.id)) return;
        consumeActionStamina(action, diff);

        if (action.isComplete && action.isComplete()) {
            const completeMessage = typeof action.completeMessage === "function"
                ? action.completeMessage(action)
                : action.completeMessage;
            if (completeMessage) logMessage(completeMessage);
            finishAction(action.id);
            if (action.id === "explore") startSearchAfterExploration();
            if (action.id === "search") startForageAfterSearch();
        }
    });

    if (typeof runPlayerBehavior === "function") {
        runPlayerBehavior("active-actions");
    }
}

// Above 900 sleepyness the character may doze off against their will.
// Never triggers while traveling between tiles.
function getForcedSleepChance() {
    const sleepyness = Number(player && player.sleepyness) || 0;
    const wonderland = typeof getWonderlandSleepMultiplier === "function"
        ? getWonderlandSleepMultiplier()
        : 1;
    return Math.max(
        0,
        Math.min(1, (sleepyness - FORCED_SLEEP_THRESHOLD * wonderland) / PERCENT)
    );
}

function tryFallAsleep(diff) {
    if (!player || isTraveling()) return;
    if (typeof isCombatActive === "function" && isCombatActive()) return;
    if (typeof isNpcDialogueActive === "function" && isNpcDialogueActive()) return;
    if (isActionActive("sleep")) return;

    const seconds = Math.max(0, Number(diff) || 0);
    if (seconds <= 0) return;

    const chancePerSecond = getForcedSleepChance();
    if (chancePerSecond <= 0) return;

    // Convert the per-second chance into one roll for the whole tick.
    const chance = 1 - Math.pow(1 - chancePerSecond, seconds);
    if (Math.random() >= chance) return;

    const sleepAction = getAction("sleep");
    if (!sleepAction) return;

    logMessage("You can't keep your eyes open...");
    stopActiveTimedActions();
    startTimedAction(sleepAction);
}

document.addEventListener("click", function (event) {
    const button = event.target.closest(".actionbutton");
    if (!button || !button.dataset.action) return;
    clickAction(button.dataset.action);
});

resetActionStates();
