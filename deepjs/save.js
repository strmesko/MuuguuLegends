    function showSaveLoadOverlay(message) {
        const existing = document.getElementById("saveloadoverlay");
        if (existing) existing.remove();

        const overlay = document.createElement("div");
        overlay.id = "saveloadoverlay";
        overlay.className = "save-load-overlay";

        const box = document.createElement("div");
        box.className = "save-load-box";

        const spinner = document.createElement("div");
        spinner.className = "save-load-spinner";

        const text = document.createElement("div");
        text.className = "save-load-text";
        text.innerText = message || "Please wait...";

        box.appendChild(spinner);
        box.appendChild(text);
        overlay.appendChild(box);
        document.body.appendChild(overlay);
        return overlay;
    }

    function runWithSaveLoadOverlay(message, task) {
        const overlay = showSaveLoadOverlay(message);
        let started = false;
        const runTask = function () {
            if (started) return;
            started = true;
            try {
                if (typeof task === "function") task();
            } finally {
                overlay.remove();
            }
        };
        requestAnimationFrame(function () {
            requestAnimationFrame(runTask);
        });
        setTimeout(runTask, 60);
    }

    window.runWithSaveLoadOverlay = runWithSaveLoadOverlay;

    const SAVE_VERSION = 3;
    const SAVE_STORAGE_KEY = "data";
    const SAVE_SLOT_COUNT = 3;
    const SAVE_SLOT_KEY_PREFIX = "data_slot_";
    // LAST_SAVE_SESSION_STORAGE_KEY is declared in variables.js because the
    // startup code there must read it before this file is parsed.
    const RESTORABLE_PLAYER_SKILLS = [
        "forage",
        "exploration",
        "rest",
        "athletics",
        "focus",
        "meditation",
        "tactics",
        "anatomy",
        "dodging",
        "bullseye",
        "axechopping",
        "swordsswingin",
        "knifesstabbing",
        "spearsspooning",
        "brawlbaps",
        "hammerscrushworks",
        "dodgedancing",
        "critomancy",
        "spiritspeak",
        "callofnature",
        "digestomancy",
        "manaspanking",
        "hacking",
        "wizardy",
        "alchemy",
        "masonry",
        "pottery",
        "regeneration",
        "autism",
        "science",
        "traveling",
        "dreammastery",
        "survival",
        "ropemaking",
        "tailoring",
        "bookscraft",
        "fishing",
        "farming",
        "social",
        "jewerly",
        "carpentry",
        "architecture",
        "gardening",
        "digging",
        "mining",
        "smithing",
        "clockworks",
        "cooking",
        "milling",
        "lumberjack",
    ];
    const RESTORABLE_PLAYER_STATS = [
        "str",
        "agi",
        "vit",
        "per",
        "int",
        "ins",
        "sou",
        "cha",
        "luck",
        "speed",
    ];

    function restoreSkill(savedSkill) {
        const skill = new Skill(savedSkill.name, savedSkill.description);
        skill.clone(savedSkill);
        return skill;
    }

    function createDefaultSkill(skillName) {
        const template = player && player[skillName];
        return template
            ? new Skill(template.name, template.description)
            : new Skill(skillName, "");
    }

    function createDefaultStat(statName) {
        const template = player && player[statName];
        return template
            ? new Stat(template.name, template.description)
            : new Stat(statName, "");
    }

    function restoreStat(savedStat, statName) {
        if (!savedStat || typeof savedStat !== "object") {
            return createDefaultStat(statName);
        }
        const stat = new Stat(savedStat.name, savedStat.description);
        stat.clone(savedStat);
        return stat;
    }

    function getTechnologies() {
        return TECHNOLOGIES;
    }

    function getTechnologyByName(name) {
        return getTechnologies().find(function (technology) {
            return technology.name === name;
        }) || null;
    }

    function collectTechnologyData() {
        return getTechnologies().map(function (technology) {
            return {
                name: technology.name,
                level: technology.level,
                researchPoints: technology.researchPoints,
                status: technology.status,
            };
        });
    }

    function collectSaveData() {
        const tileStateSave = window.mapView
            && typeof window.mapView.collectTileStateSave === "function"
            ? window.mapView.collectTileStateSave()
            : {
                tileStates: window.mapView
                    && typeof window.mapView.collectTileStates === "function"
                    ? window.mapView.collectTileStates()
                    : {},
                discoveredTiles: [],
            };
        return {
            version: SAVE_VERSION,
            player: player,
            name: player.name,
            maxInventory: maxInventory,
            scrapRarityFilter: scrapRarityFilter,
            lastUpdate: lastUpdate,
            gameMinutes: typeof gameTime !== "undefined" ? gameTime.totalMinutes : null,
            gameWeatherId: typeof gameTime !== "undefined" ? gameTime.weatherId : null,
            gameWeatherCheckSegment: typeof gameTime !== "undefined" ? gameTime.weatherCheckSegment : null,
            currentTile: {
                x: currentTile.x,
                y: currentTile.y,
                land: Object.assign({}, currentTile.land),
                resourceMultipliers: Object.assign({}, currentTile.resourceMultipliers),
                space: Object.assign({}, currentTile.space),
                harvestedTrees: Object.assign({}, currentTile.harvestedTrees || {}),
            },
            startX: getStartCoordinates().x,
            startY: getStartCoordinates().y,
            // Detailed progress only for tiles with non-default state.
            tileStates: tileStateSave.tileStates,
            // Compact list of discovered-only tiles, regenerated on load.
            discoveredTiles: tileStateSave.discoveredTiles,
            logLength: logLength,
            maxActions: maxActions,
            actionsCount: actionsCount,
            showDebugMessages: showDebugMessages,
            numberFormat: numberFormat,
            sortActionsByGroups: sortActionsByGroups !== false,
            showActionIcons: showActionIcons !== false,
            clickTooltipsEnabled: clickTooltipsEnabled === true,
            focusMaxSummaryTimeWarpHours: focusMaxSummaryTimeWarpHours,
            actionStates: Object.assign({}, actionStates),
            actionVisibility: Object.assign({}, actionVisibility),
            previousTimedActionIds: previousTimedActionIds
                .slice(-getMaxActionSlots()),
            focusFoodCooldownUntil: Math.max(0, Number(focusFoodCooldownUntil) || 0),
            activeTravel: activeTravel ? Object.assign({}, activeTravel) : null,
            dayDreamUnlocked: dayDreamUnlocked,
            researchUnlocked: researchUnlocked,
            activeResearchTechnology: activeResearchTechnology ? activeResearchTechnology.name : null,
            ResearchLeft: ResearchLeft,
            researchAutoStartBlocked: researchAutoStartBlocked === true,
            researchQueue: researchQueue.map(function (technology) { return technology.name; }),
            technologies: collectTechnologyData(),
            achievements: typeof collectAchievementSaveData === "function"
                ? collectAchievementSaveData()
                : null,
            searchOpened: searchOpened,
            focusPoints: focusPoints,
            minPotentialBonusPercent: minPotentialBonusPercent,
            habitToggles: Object.assign({}, habitToggles),
            dietAutoEatThresholdPercent: dietAutoEatThresholdPercent,
            dietPriorityStat: dietPriorityStat,
            dietAutoCookCategory: dietAutoCookCategory,
            dietAutoCookExtraDishes: dietAutoCookExtraDishes,
            harvestTreePriorityStat: harvestTreePriorityStat,
            harvestCommuneThresholdPercent: harvestCommuneThresholdPercent,
            tileHabitModel: tileHabitModel,
            landTotals: landTotals,
            resources: resources,
            foodStatBindings: Object.assign({}, foodStatBindings),
            buildings: typeof serializeBuildings === "function" ? serializeBuildings() : [],
            npcs: typeof serializeNpcs === "function" ? serializeNpcs() : [],
            hearthfireFuelElapsed: round2(hearthfireFuelElapsed),
            DramaMeter: typeof DramaMeter !== "undefined" ? DramaMeter : 0,
            dramaEventTimer: typeof dramaEventTimer !== "undefined" ? dramaEventTimer : 0,
            catchedColdRemaining: typeof catchedColdRemaining !== "undefined" ? catchedColdRemaining : 0,
            earthShakingRemaining: typeof earthShakingRemaining !== "undefined" ? earthShakingRemaining : 0,
            dramaDebuffs: typeof getDramaDebuffsSnapshot === "function"
                ? getDramaDebuffsSnapshot()
                : {},
            assPoisonStacks: typeof getAssPoisonSnapshot === "function"
                ? getAssPoisonSnapshot().stacks
                : 0,
            assPoisonRemaining: typeof getAssPoisonSnapshot === "function"
                ? getAssPoisonSnapshot().remaining
                : 0,
            ascensionPoints: typeof ascensionPoints !== "undefined"
                ? Math.max(0, Number(ascensionPoints) || 0)
                : 0,
            ascensionFriendPoints: typeof ascensionFriendPoints !== "undefined"
                ? Math.max(0, Math.floor(Number(ascensionFriendPoints) || 0))
                : 0,
            ascensionFriendshipSelection:
                typeof ascensionFriendshipSelection !== "undefined"
                    && Array.isArray(ascensionFriendshipSelection)
                    ? ascensionFriendshipSelection.slice()
                    : [],
            ascensionSkillPercent: typeof ascensionSkillPercent !== "undefined"
                ? Math.max(0, Number(ascensionSkillPercent) || 0)
                : 0,
            ascensionStatPercent: typeof ascensionStatPercent !== "undefined"
                ? Math.max(0, Number(ascensionStatPercent) || 0)
                : 0,
            ascensionUpgrades: typeof ascensionUpgrades !== "undefined"
                ? Object.assign({}, ascensionUpgrades)
                : {},
            // A run started from Options -> Start new game ignores Limbo. The
            // flag travels with the save so loading it later keeps the rules.
            noLimboRun: typeof isLimboDisabledForRun === "function"
                ? isLimboDisabledForRun()
                : false,
            // Pending rebirth state lives in separate localStorage keys. Keep
            // the raw strings so a save file can move them to another browser.
            smuggledItem: readStorageString("muuguu_smuggled_item"),
            transferredNpcs: readStorageString("muuguu_transferred_npcs"),
            nextWorldSeed: readStorageString("muuguu_next_seed"),
            autoSaveEnabled: autoSaveEnabled === true,
            autoSaveIntervalMinutes: clampAutoSaveIntervalMinutes(
                autoSaveIntervalMinutes
            ),
            mapSeed: window.mapView ? window.mapView.getSeed() : null,
        };
    }

    function readStorageString(key) {
        try {
            const value = localStorage.getItem(key);
            return typeof value === "string" && value ? value : null;
        } catch (error) {
            return null;
        }
    }

    function writeStorageString(key, value) {
        if (typeof value !== "string" || !value) return false;
        try {
            localStorage.setItem(key, value);
            return true;
        } catch (error) {
            return false;
        }
    }

    function restoreAscensionState(saved) {
        if (saved.ascensionPoints == null
            && saved.ascensionFriendPoints == null
            && saved.ascensionFriendshipSelection == null
            && saved.ascensionSkillPercent == null
            && saved.ascensionStatPercent == null
            && saved.ascensionUpgrades == null) {
            // Old save without ascension data: keep the local Limbo progress.
            return;
        }

        // Limbo is permanent meta-progression: loading any save (including an
        // older one) must never reduce progress earned in this browser. Merge
        // instead of overwriting so points, Friend points, upgrades and the
        // permanent skill/stat growth bonuses all stay intact.
        ascensionPoints = Math.max(
            ascensionPoints,
            Math.max(0, Math.floor(Number(saved.ascensionPoints) || 0))
        );
        if (saved.ascensionFriendPoints != null) {
            ascensionFriendPoints = Math.max(
                ascensionFriendPoints,
                Math.max(0, Math.floor(
                    Number(saved.ascensionFriendPoints) || 0
                ))
            );
        }
        if (Array.isArray(saved.ascensionFriendshipSelection)
            && typeof normalizeFriendshipSelection === "function") {
            // Selection belongs to the NPCs restored from this save, so the
            // save is authoritative for the pending Ethernal friendship pick.
            ascensionFriendshipSelection = normalizeFriendshipSelection(
                saved.ascensionFriendshipSelection
            );
        }
        // Growth bonuses only increase; an older save must not roll them back.
        ascensionSkillPercent = Math.max(
            ascensionSkillPercent,
            Number(saved.ascensionSkillPercent) || 0
        );
        ascensionStatPercent = Math.max(
            ascensionStatPercent,
            Number(saved.ascensionStatPercent) || 0
        );

        const savedUpgrades = saved.ascensionUpgrades
            && typeof saved.ascensionUpgrades === "object"
            ? saved.ascensionUpgrades
            : {};
        if (typeof ASCENSION_UPGRADE_DEFS !== "undefined") {
            ASCENSION_UPGRADE_DEFS.forEach(function (definition) {
                const currentLevel = Math.max(0, Math.floor(
                    Number(ascensionUpgrades[definition.id]) || 0
                ));
                const savedLevel = Math.max(0, Math.floor(
                    Number(savedUpgrades[definition.id]) || 0
                ));
                ascensionUpgrades[definition.id] = Math.max(
                    currentLevel,
                    savedLevel
                );
            });
        }

        if (typeof saveAscensionProgress === "function") {
            saveAscensionProgress();
        }
        if (typeof updateAscensionMultiplierDisplay === "function") {
            updateAscensionMultiplierDisplay();
        }
    }

    function getSaveSlotKey(slot) {
        return SAVE_SLOT_KEY_PREFIX + slot;
    }

    function isValidSaveSlot(slot) {
        return Number.isInteger(slot) && slot >= 1 && slot <= SAVE_SLOT_COUNT;
    }

    // --- last opened save / session restoration ---------------------------
    // The record tells the next page load what to do:
    //   { kind: "slot", slot: 1..3 }   -> auto-load that slot
    //   { kind: "newgame", noLimbo }   -> start a fresh unslotted run
    function readLastSessionRecord() {
        try {
            const raw = localStorage.getItem(LAST_SAVE_SESSION_STORAGE_KEY);
            if (!raw) return null;
            const parsed = JSON.parse(raw);
            if (!parsed || typeof parsed !== "object") return null;
            if (parsed.kind === "slot") {
                const slot = Math.floor(Number(parsed.slot));
                if (!isValidSaveSlot(slot)) return null;
                return { kind: "slot", slot: slot };
            }
            if (parsed.kind === "newgame") {
                return { kind: "newgame", noLimbo: parsed.noLimbo === true };
            }
            return null;
        } catch (error) {
            return null;
        }
    }

    function writeLastSessionRecord(record) {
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

    function rememberOpenSaveSlot(slot) {
        if (!isValidSaveSlot(slot)) return false;
        return writeLastSessionRecord({
            kind: "slot",
            slot: slot,
            key: getSaveSlotKey(slot),
        });
    }

    // An unslotted run: no autosave target and no save to auto-load on the
    // next refresh. Limbo progress and existing slots stay untouched.
    function markUnslottedRun(noLimbo) {
        return writeLastSessionRecord({
            kind: "newgame",
            noLimbo: noLimbo === true,
        });
    }

    function readSaveSlotRaw(slot) {
        const rawSave = localStorage.getItem(getSaveSlotKey(slot));
        if (rawSave) return rawSave;
        if (slot === 1) return localStorage.getItem(SAVE_STORAGE_KEY);
        return null;
    }

    function decodeSaveText(rawSave) {
        return typeof decodeSaveString === "function"
            ? decodeSaveString(rawSave)
            : rawSave;
    }

    function encodeSaveText(saveData, saveText) {
        if (typeof encodeSaveString !== "function") return saveText;
        return encodeSaveString(saveText, {
            name: saveData.name ?? (saveData.player ? saveData.player.name : null) ?? "You",
            savedAt: saveData.savedAt ?? saveData.lastUpdate ?? null,
            level: saveData.player ? saveData.player.lvl : null,
        });
    }

    function getSaveSlotMetadata(rawSave) {
        return typeof getSaveStringMetadata === "function"
            ? getSaveStringMetadata(rawSave)
            : null;
    }

    function getSaveSlotInfo(slot) {
        const rawSave = readSaveSlotRaw(slot);
        if (!rawSave) return null;

        try {
            const metadata = getSaveSlotMetadata(rawSave);
            if (metadata) {
                return {
                    name: metadata.name ?? "You",
                    savedAt: metadata.savedAt ?? null,
                };
            }
            const saveData = JSON.parse(rawSave);
            const savedAt = saveData.savedAt ?? saveData.lastUpdate ?? null;
            return {
                name: saveData.name ?? (saveData.player ? saveData.player.name : null) ?? "You",
                savedAt: savedAt,
            };
        } catch (error) {
            return null;
        }
    }

    function updateSaveSlotLabels() {
        for (let slot = 1; slot <= SAVE_SLOT_COUNT; slot++) {
            const label = document.getElementById('saveslotlabel' + slot);
            if (!label) continue;

            const info = getSaveSlotInfo(slot);
            if (!info) {
                label.innerText = 'Slot ' + slot + ': empty';
                continue;
            }

            const timestamp = info.savedAt ? new Date(info.savedAt).toLocaleString() : 'unknown time';
            label.innerText = 'Slot ' + slot + ': ' + info.name + ' - ' + timestamp;
        }
    }

    function getSavedPlayerLevel(slot) {
        const rawSave = readSaveSlotRaw(slot);
        if (!rawSave) return null;

        try {
            const metadata = getSaveSlotMetadata(rawSave);
            if (metadata) {
                const metadataLevel = Number(metadata.level);
                if (Number.isFinite(metadataLevel)) return metadataLevel;
            }
            const saveData = JSON.parse(decodeSaveText(rawSave));
            const savedPlayer = saveData && saveData.player ? saveData.player : saveData;
            const savedLevel = Number(savedPlayer && savedPlayer.lvl);
            return Number.isFinite(savedLevel) ? savedLevel : null;
        } catch (error) {
            return null;
        }
    }

    function shouldConfirmOverwrite(slot) {
        const savedLevel = getSavedPlayerLevel(slot);
        if (savedLevel === null) return false;

        const currentLevel = Number(player && player.lvl);
        if (!Number.isFinite(currentLevel)) return false;

        return savedLevel > currentLevel;
    }

    function saveGame(slot, options) {
        const targetSlot = isValidSaveSlot(slot) ? slot : 1;
        const silent = !!(options && options.silent);
        const force = !!(options && options.force);

        // Refuse to silently overwrite a more advanced save.
        if (!force
            && readSaveSlotRaw(targetSlot)
            && shouldConfirmOverwrite(targetSlot)) {
            const confirmed = window.confirm(
                "Characters level in save file is higher than from current game. Are you sure to overwrite it?"
            );
            if (!confirmed) {
                logMessage("Save to slot " + targetSlot + " cancelled.");
                return false;
            }
        }

        const saveData = collectSaveData();
        saveData.slot = targetSlot;
        saveData.savedAt = Date.now();
        const saveText = JSON.stringify(saveData);
        const encodedSave = encodeSaveText(saveData, saveText);
        if (!writeStorageString(getSaveSlotKey(targetSlot), encodedSave)) {
            logMessage("Could not write save slot.");
            return false;
        }
        activeSaveSlot = targetSlot;
        autoSaveArmed = true;
        autoSaveLastAt = Date.now();
        rememberOpenSaveSlot(targetSlot);
        if (!silent) {
            logMessage('Game saved to slot ' + targetSlot);
        }
        updateSaveSlotLabels();
        return true;
    }

    // Real-time autosave: the main loop calls this once per tick. It writes to
    // the slot used by the last manual save/load, so autosave never silently
    // fills an unrelated empty slot.
    function tryAutoSaveTick() {
        if (autoSaveEnabled !== true) return false;
        // Never write a slot before the player has saved or loaded one: an
        // autosave must not silently replace an unrelated existing game.
        if (autoSaveArmed !== true) return false;
        // An unslotted run (Start new game) has activeSaveSlot = 0 and must
        // never fall back to slot 1.
        if (!isValidSaveSlot(activeSaveSlot)) return false;
        if (typeof offlineSimulationActive !== "undefined"
            && offlineSimulationActive) {
            return false;
        }
        if (typeof playerDeathInProgress !== "undefined"
            && playerDeathInProgress) {
            return false;
        }
        if (typeof player === "undefined" || !player) return false;

        const intervalMs = clampAutoSaveIntervalMinutes(autoSaveIntervalMinutes)
            * 60 * 1000;
        if (Date.now() - autoSaveLastAt < intervalMs) return false;

        autoSaveLastAt = Date.now();
        const saved = saveGame(activeSaveSlot, { force: true, silent: true });
        if (saved) {
            logMessage('Autosaved to slot ' + activeSaveSlot + '.');
        }
        return saved;
    }

    function readSavedGame(slot) {
        const targetSlot = isValidSaveSlot(slot) ? slot : 1;
        const rawSave = readSaveSlotRaw(targetSlot);
        if (!rawSave) return null;

        return normalizeSaveData(JSON.parse(decodeSaveText(rawSave)));
    }

    function normalizeActionStates(saveData) {
        const legacyStates = {
            explore: saveData.exploreState ?? saveData.exploreactive,
            search: saveData.searchState ?? saveData.searchactive,
            forage: saveData.forageState ?? saveData.forageactive,
            rest: saveData.restState ?? saveData.restactive,
        };
        const normalized = Object.assign({}, legacyStates, saveData.actionStates || {});

        Object.keys(normalized).forEach(function (actionId) {
            if (normalized[actionId] == null) delete normalized[actionId];
        });
        return normalized;
    }

    function normalizeSaveData(saveData) {
        return {
            player: saveData.player ?? saveData.you,
            name: saveData.name ?? (saveData.player ? saveData.player.name : null) ?? "You",
            currentTile: saveData.currentTile ?? saveData.herezone,
            startX: saveData.startX ?? saveData.startx ?? null,
            startY: saveData.startY ?? saveData.starty ?? null,
            maxInventory: saveData.maxInventory ?? saveData.maxinventory,
            scrapRarityFilter: saveData.scrapRarityFilter,
            lastUpdate: saveData.lastUpdate ?? saveData.lastupdate,
            gameMinutes: saveData.gameMinutes
                ?? (saveData.gameTime ? saveData.gameTime.totalMinutes : null),
            gameWeatherId: saveData.gameWeatherId
                ?? (saveData.gameWeather ? saveData.gameWeather.id : null),
            gameWeatherCheckSegment: saveData.gameWeatherCheckSegment
                ?? (saveData.gameWeather ? saveData.gameWeather.checkSegment : null),
            logLength: saveData.logLength ?? saveData.loglengh,
            maxActions: saveData.maxActions ?? saveData.maxactions,
            actionsCount: saveData.actionsCount ?? saveData.actionscount,
            showDebugMessages: saveData.showDebugMessages ?? true,
            numberFormat: saveData.numberFormat ?? "standard",
            sortActionsByGroups: saveData.sortActionsByGroups !== false,
            showActionIcons: saveData.showActionIcons !== false,
            clickTooltipsEnabled: saveData.clickTooltipsEnabled === true,
            focusMaxSummaryTimeWarpHours:
                saveData.focusMaxSummaryTimeWarpHours
                ?? FOCUS_MAX_SUMMARY_TIME_WARP_DEFAULT_HOURS,
            actionStates: normalizeActionStates(saveData),
            actionVisibility: saveData.actionVisibility ?? {},
            previousTimedActionIds: normalizePreviousTimedActionIds(saveData.previousTimedActionIds, saveData.previousTimedActionId, saveData.maxActions),
            focusFoodCooldownUntil: Math.max(0, Number(saveData.focusFoodCooldownUntil) || 0),
            activeTravel: saveData.activeTravel ?? null,
            dayDreamUnlocked: saveData.dayDreamUnlocked ?? false,
            researchUnlocked: saveData.researchUnlocked ?? false,
            activeResearchTechnology: saveData.activeResearchTechnology ?? null,
            ResearchLeft: saveData.ResearchLeft ?? null,
            researchAutoStartBlocked: saveData.researchAutoStartBlocked === true,
            researchQueue: saveData.researchQueue ?? [],
            technologies: saveData.technologies ?? [],
            // Old saves have no achievement block: restoreAchievementSaveData
            // treats null as "nothing completed yet".
            achievements: saveData.achievements ?? null,
            searchOpened: saveData.searchOpened ?? saveData.searchopened,
            focusPoints: saveData.focusPoints ?? 0,
            minPotentialBonusPercent: saveData.minPotentialBonusPercent ?? null,
            habitToggles: saveData.habitToggles ?? {},
            dietAutoEatThresholdPercent: saveData.dietAutoEatThresholdPercent
                ?? DIET_AUTO_EAT_DEFAULT_PERCENT,
            dietPriorityStat: saveData.dietPriorityStat ?? "",
            dietAutoCookCategory: saveData.dietAutoCookCategory ?? "",
            dietAutoCookExtraDishes: saveData.dietAutoCookExtraDishes ?? 0,
            harvestTreePriorityStat: saveData.harvestTreePriorityStat ?? "",
            harvestCommuneThresholdPercent: saveData.harvestCommuneThresholdPercent
                ?? HARVEST_COMMUNE_DEFAULT_THRESHOLD_PERCENT,
            tileHabitModel: saveData.tileHabitModel ?? "",
            resources: saveData.resources ?? saveData.stocks,
            foodStatBindings: saveData.foodStatBindings ?? null,
            buildings: Array.isArray(saveData.buildings) ? saveData.buildings : [],
            npcs: Array.isArray(saveData.npcs) ? saveData.npcs : [],
            hearthfireFuelElapsed: saveData.hearthfireFuelElapsed ?? 0,
            DramaMeter: saveData.DramaMeter ?? 0,
            dramaEventTimer: saveData.dramaEventTimer ?? 0,
            catchedColdRemaining: saveData.catchedColdRemaining ?? 0,
            earthShakingRemaining: saveData.earthShakingRemaining ?? 0,
            dramaDebuffs: saveData.dramaDebuffs ?? {},
            assPoisonStacks: saveData.assPoisonStacks ?? 0,
            assPoisonRemaining: saveData.assPoisonRemaining ?? 0,
            // null means the save predates ascension persistence; loading it
            // must keep the local Limbo progress instead of wiping it.
            ascensionPoints: saveData.ascensionPoints ?? null,
            ascensionFriendPoints: saveData.ascensionFriendPoints ?? null,
            ascensionFriendshipSelection:
                saveData.ascensionFriendshipSelection ?? null,
            ascensionSkillPercent: saveData.ascensionSkillPercent ?? null,
            ascensionStatPercent: saveData.ascensionStatPercent ?? null,
            ascensionUpgrades: saveData.ascensionUpgrades ?? null,
            noLimboRun: saveData.noLimboRun === true,
            smuggledItem: saveData.smuggledItem ?? null,
            transferredNpcs: saveData.transferredNpcs ?? null,
            nextWorldSeed: saveData.nextWorldSeed ?? null,
            autoSaveEnabled: saveData.autoSaveEnabled !== false,
            autoSaveIntervalMinutes: clampAutoSaveIntervalMinutes(
                saveData.autoSaveIntervalMinutes
            ),
            mapSeed: saveData.mapSeed ?? null,
            tileStates: saveData.tileStates ?? {},
            discoveredTiles: Array.isArray(saveData.discoveredTiles)
                ? saveData.discoveredTiles
                : [],
            landTotals: saveData.landTotals ?? {
                trees: saveData.trees ?? 0,
                grass: saveData.grass ?? 0,
                rocks: saveData.rocks ?? 0,
                water: saveData.water ?? 0,
            },
        };
    }

    function restorePlayer(savedPlayer) {
        const restoredPlayer = Object.assign({}, savedPlayer);
        RESTORABLE_PLAYER_SKILLS.forEach(function (skillName) {
            const savedSkill = savedPlayer
                ? savedPlayer[skillName]
                : null;
            restoredPlayer[skillName] = savedSkill
                ? restoreSkill(savedSkill)
                // A skill missing from the save was added later (for example
                // Traveling or Meditation in old saves): start it at its
                // defaults instead of inheriting progress from the current session.
                : createDefaultSkill(skillName);
        });
        RESTORABLE_PLAYER_STATS.forEach(function (statName) {
            restoredPlayer[statName] = restoreStat(
                savedPlayer ? savedPlayer[statName] : null,
                statName
            );
        });
        restoredPlayer.equipment = restoreEquipment(
            savedPlayer && savedPlayer.equipment
        );
        restoredPlayer.equipinventory = restoreInventory(
            savedPlayer && savedPlayer.equipinventory
        );
        migrateLegacyEquipmentSlot(
            savedPlayer && savedPlayer.equipment,
            "hands",
            restoredPlayer
        );
        ensurePantsEquipped(restoredPlayer);
        // Old saves do not have sleepyness yet.
        restoredPlayer.sleepyness = clampSleepyness(savedPlayer && savedPlayer.sleepyness);
        // Greet cooldown was added with Charisma. Old saves simply start ready.
        const savedGreetHour = savedPlayer
            && savedPlayer.lastGreetGameHour != null
            ? Number(savedPlayer.lastGreetGameHour)
            : null;
        restoredPlayer.lastGreetGameHour = Number.isFinite(savedGreetHour)
            ? savedGreetHour
            : null;
        restoredPlayer.quartermisterTargets = savedPlayer
            && savedPlayer.quartermisterTargets
            && typeof savedPlayer.quartermisterTargets === "object"
            ? Object.assign({}, savedPlayer.quartermisterTargets)
            : {};
        // SalemChizo Auto building slots were added with the technology.
        restoredPlayer.autoBuildingSlots = savedPlayer
            && Array.isArray(savedPlayer.autoBuildingSlots)
            ? savedPlayer.autoBuildingSlots.slice()
            : [];
        // Rob Robin gather slots were added with the technology. Old saves
        // start with no configured slots.
        restoredPlayer.robRobinSlots = savedPlayer
            && Array.isArray(savedPlayer.robRobinSlots)
            ? savedPlayer.robRobinSlots.map(function (slot) {
                const optionId = slot && typeof slot.optionId === "string"
                    ? slot.optionId
                    : "";
                const target = slot && Number.isFinite(Number(slot.target))
                    ? Math.max(0, Math.floor(Number(slot.target)))
                    : 0;
                return { optionId: optionId, target: target };
            })
            : [];
        // Rob Robin home tile. Old saves have none; it is filled from the
        // restored current tile the first time the model needs it.
        restoredPlayer.robRobinHomeTile = savedPlayer
            && typeof normalizeRobRobinHomeTile === "function"
            ? normalizeRobRobinHomeTile(savedPlayer.robRobinHomeTile)
            : null;
        // Talk action charges were added with Social conversation limits.
        const savedTalkHour = savedPlayer
            && savedPlayer.lastTalkGameHour != null
            ? Number(savedPlayer.lastTalkGameHour)
            : null;
        restoredPlayer.lastTalkGameHour = Number.isFinite(savedTalkHour)
            ? savedTalkHour
            : null;
        const savedTalkUsed = Number(savedPlayer && savedPlayer.talkActionsUsed);
        restoredPlayer.talkActionsUsed = Number.isFinite(savedTalkUsed)
            ? Math.max(0, Math.floor(savedTalkUsed))
            : 0;
        // Old saves do not have hunger yet either; it is always hidden.
        const savedHunger = Number(savedPlayer && savedPlayer.hunger);
        restoredPlayer.hunger = Number.isFinite(savedHunger)
            ? Math.max(-100, savedHunger)
            : 0;
        // Call Of Nature is unlocked after 50 successful Spirit Speak uses.
        // Saves from before the skill simply start at zero and locked.
        const savedSpiritSpeakUses = Number(savedPlayer && savedPlayer.spiritSpeakUses);
        restoredPlayer.spiritSpeakUses = Number.isFinite(savedSpiritSpeakUses)
            ? Math.max(0, Math.floor(savedSpiritSpeakUses))
            : 0;
        restoredPlayer.callOfNatureUnlocked = savedPlayer
            && savedPlayer.callOfNatureUnlocked === true;
        if (!restoredPlayer.callOfNatureUnlocked
            && restoredPlayer.spiritSpeakUses >= 50) {
            restoredPlayer.callOfNatureUnlocked = true;
        }
        restoredPlayer.hasExperiencedHunger = savedPlayer
            && savedPlayer.hasExperiencedHunger === true;
        restoredPlayer.hasDayDreamed = savedPlayer
            && savedPlayer.hasDayDreamed === true;
        restoredPlayer.hasFullyScoutedTile = savedPlayer
            && savedPlayer.hasFullyScoutedTile === true;
        restoredPlayer.autoEatActive = savedPlayer
            && savedPlayer.autoEatActive === true;
        // Character exp uses its own level curve; recalculate the threshold so
        // old saves pick up the current formula immediately.
        restoredPlayer.maxexp = getCharacterExperienceRequiredForLevel(
            restoredPlayer.lvl || 1
        );
        return restoredPlayer;
    }

    function migrateLegacyEquipmentSlot(savedEquipment, legacySlotId, restoredPlayer) {
        const legacyItem = restoreItemInstance(savedEquipment && savedEquipment[legacySlotId]);
        if (!legacyItem) return;

        const targetSlotId = getItemEquipSlots(legacyItem).find(function (slotId) {
            return Object.prototype.hasOwnProperty.call(restoredPlayer.equipment, slotId)
                && !restoredPlayer.equipment[slotId];
        });

        if (targetSlotId) {
            restoredPlayer.equipment[targetSlotId] = legacyItem;
            return;
        }

        const visibleSlots = typeof getEffectiveInventorySlots === "function"
            ? getEffectiveInventorySlots(restoredPlayer)
            : INVENTORY_SLOTS;
        let emptyInventoryIndex = -1;
        for (let index = 0; index < visibleSlots; index++) {
            if (!restoredPlayer.equipinventory[index]) {
                emptyInventoryIndex = index;
                break;
            }
        }
        if (emptyInventoryIndex !== -1) {
            restoredPlayer.equipinventory[emptyInventoryIndex] = legacyItem;
        }
    }

    function restoreEquipment(savedEquipment) {
        const equipment = createEmptyEquipment();
        const source = savedEquipment && typeof savedEquipment === "object" ? savedEquipment : {};

        Object.keys(equipment).forEach(function (slotId) {
            const item = restoreItemInstance(source[slotId]);
            if (item) equipment[slotId] = item;
        });

        return equipment;
    }

    function restoreInventory(savedInventory) {
        const inventory = new Array(MAX_INVENTORY_STORAGE).fill(null);
        if (!Array.isArray(savedInventory)) return inventory;

        // Compact restored items to the front. Keeping the original indices
        // could strand items beyond the current effective slot count, where
        // the inventory grid does not render them.
        const slotCount = Math.min(savedInventory.length, MAX_INVENTORY_STORAGE);
        let targetIndex = 0;
        for (let slotIndex = 0; slotIndex < slotCount; slotIndex++) {
            const item = restoreItemInstance(savedInventory[slotIndex]);
            if (!item) continue;
            inventory[targetIndex] = item;
            targetIndex += 1;
        }

        return inventory;
    }

    function restoreTechnologies(savedTechnologies) {
        getTechnologies().forEach(function (technology) {
            const savedTechnology = (savedTechnologies || []).find(function (entry) {
                return entry && entry.name === technology.name;
            });
            if (!savedTechnology) return;

            technology.level = savedTechnology.level ?? 0;
            technology.researchPoints = savedTechnology.researchPoints ?? technology.getRequiredResearch();
            technology.status = savedTechnology.status ?? TechnologyStatus.NotResearched;

            // Older saves were written when a technology had a lower max
            // level. If it was marked complete below the current maximum (for
            // example DietBasics at level 2), make the remaining levels
            // researchable again.
            if (technology.status === TechnologyStatus.Completed
                && technology.level < technology.maxLevel) {
                technology.status = TechnologyStatus.NotResearched;
                technology.researchPoints = technology.getRequiredResearch();
            }
        });
    }

    function applySavedState(saved) {
        // Keep a no-Limbo run no-Limbo when its save is loaded later, and
        // switch back to normal Limbo effects for a regular save.
        runWithoutLimbo = saved.noLimboRun === true;
        player = restorePlayer(saved.player);
        player.name = saved.name || "You";
        if (typeof setFoodStatBindings === "function") {
            setFoodStatBindings(saved.foodStatBindings, saved.mapSeed);
        }
        if (typeof ensureGemstoneProperties === "function") {
            ensureGemstoneProperties(saved.mapSeed);
        }
        maxInventory = INVENTORY_SLOTS;
        scrapRarityFilter = normalizeScrapRarityFilter(saved.scrapRarityFilter);
        lastUpdate = saved.lastUpdate;
        if (typeof restoreGameTime === "function") restoreGameTime(saved.gameMinutes);
        if (typeof restoreGameWeather === "function") {
            restoreGameWeather(saved.gameWeatherId, saved.gameWeatherCheckSegment);
        }
        logLength = saved.logLength;
        maxActions = saved.maxActions;
        actionsCount = saved.actionsCount;
        showDebugMessages = saved.showDebugMessages;
        numberFormat = NUMBER_FORMAT_OPTIONS.some(function (option) {
            return option.value === saved.numberFormat;
        }) ? saved.numberFormat : "standard";
        // Old saves predate the option and keep the grouped panel.
        sortActionsByGroups = saved.sortActionsByGroups !== false;
        // Old saves also predate the icon option and keep icons on.
        showActionIcons = saved.showActionIcons !== false;
        // Click-triggered tooltips are new and stay off for old saves.
        clickTooltipsEnabled = saved.clickTooltipsEnabled === true;
        dayDreamUnlocked = saved.dayDreamUnlocked === true;
        researchUnlocked = saved.researchUnlocked === true;
        previousTimedActionIds = normalizePreviousTimedActionIds(
            saved.previousTimedActionIds,
            saved.previousTimedActionId,
            saved.maxActions
        ).map(function (actionId) {
            return actionId === "meditate" ? "focus" : actionId;
        });
        focusFoodCooldownUntil = Math.max(0, Number(saved.focusFoodCooldownUntil) || 0);
        activeTravel = restoreTravel(saved.activeTravel);
        hearthfireStacks = 0;
        hearthfireFuelElapsed = Math.max(0, Number(saved.hearthfireFuelElapsed) || 0);
        hearthfireActiveCampfireUid = null;
        if (typeof restoreDramaState === "function") {
            restoreDramaState(
                saved.DramaMeter,
                saved.dramaEventTimer,
                saved.catchedColdRemaining,
                saved.earthShakingRemaining,
                saved.dramaDebuffs
            );
        }
        if (typeof restoreAssPoison === "function") {
            restoreAssPoison(saved.assPoisonStacks, saved.assPoisonRemaining);
        }
        restoreTechnologies(saved.technologies);
        if (typeof restoreAchievementSaveData === "function") {
            restoreAchievementSaveData(saved.achievements);
        }
        minPotentialBonusPercent = saved.minPotentialBonusPercent
            ?? (NOT_SO_WORTHLESS_TECHNOLOGY.level * MIN_POTENTIAL_BONUS_PER_LEVEL);
        if (typeof clampAllPotentials === "function") {
            clampAllPotentials();
        }
        activeResearchTechnology = getTechnologyByName(saved.activeResearchTechnology);
        ResearchLeft = saved.ResearchLeft ?? (activeResearchTechnology ? activeResearchTechnology.getRequiredResearch() : 0);
        researchAutoStartBlocked = saved.researchAutoStartBlocked === true;
        researchQueue.length = 0;
        (saved.researchQueue || []).forEach(function (technologyName) {
            const technology = getTechnologyByName(technologyName);
            if (technology) researchQueue.push(technology);
        });
        // Building actions are dynamic, so they must exist before saved action
        // states are applied.
        if (typeof restoreBuildings === "function") {
            restoreBuildings(saved.buildings);
        }
        if (typeof restoreNpcs === "function") {
            restoreNpcs(saved.npcs);
        }
        resetActionStates();
        Object.keys(saved.actionStates || {}).forEach(function (savedActionId) {
            const actionId = savedActionId === "meditate" ? "focus" : savedActionId;
            if (Object.prototype.hasOwnProperty.call(actionStates, actionId) && saved.actionStates[savedActionId] != null) {
                actionStates[actionId] = saved.actionStates[savedActionId];
            }
        });
        searchOpened = saved.searchOpened;
        focusPoints = saved.focusPoints ?? 0;
        updateFocusPointsDisplay();
        Object.keys(habitToggles).forEach(function (habitId) {
            if (saved.habitToggles && Object.prototype.hasOwnProperty.call(saved.habitToggles, habitId)) {
                habitToggles[habitId] = saved.habitToggles[habitId] === true;
            }
        });
        dietAutoEatThresholdPercent = clampDietAutoEatThreshold(saved.dietAutoEatThresholdPercent);
        dietPriorityStat = CORE_STAT_NAMES.includes(saved.dietPriorityStat)
            ? saved.dietPriorityStat
            : "";
        dietAutoCookCategory = DIET_AUTO_COOK_CATEGORIES.includes(saved.dietAutoCookCategory)
            ? saved.dietAutoCookCategory
            : "";
        dietAutoCookExtraDishes = clampDietAutoCookExtraDishes(
            saved.dietAutoCookExtraDishes
        );
        harvestTreePriorityStat = CORE_STAT_NAMES.includes(saved.harvestTreePriorityStat)
            ? saved.harvestTreePriorityStat
            : "";
        harvestCommuneThresholdPercent = clampHarvestCommuneThreshold(
            saved.harvestCommuneThresholdPercent
        );
        tileHabitModel = "";
        if (saved.tileHabitModel) {
            // The saved current tile is restored below; the home fallback is
            // applied afterwards so an old save does not pick a stale tile.
            setTileHabitModel(saved.tileHabitModel, { skipHomeInit: true });
        }
        restoreAscensionState(saved);
        // A save file carries the pending rebirth state; a missing value means
        // an old save and must not delete an item already queued locally.
        if (saved.smuggledItem) {
            writeStorageString("muuguu_smuggled_item", saved.smuggledItem);
        }
        if (saved.transferredNpcs) {
            writeStorageString(
                "muuguu_transferred_npcs",
                saved.transferredNpcs
            );
        }
        if (saved.nextWorldSeed) {
            writeStorageString("muuguu_next_seed", saved.nextWorldSeed);
        }
        autoSaveEnabled = saved.autoSaveEnabled !== false;
        autoSaveIntervalMinutes = clampAutoSaveIntervalMinutes(
            saved.autoSaveIntervalMinutes
        );
        focusMaxSummaryTimeWarpHours = clampFocusMaxSummaryTimeWarpHours(
            saved.focusMaxSummaryTimeWarpHours
        );
        autoSaveLastAt = Date.now();
        updateHabitToggles();
        updateHabitVisibility();
        landTotals = saved.landTotals;
        if (window.mapView && saved.mapSeed != null) {
            window.mapView.setSeed(saved.mapSeed);
        }
        if (window.mapView && typeof window.mapView.setTileStates === "function") {
            window.mapView.setTileStates(
                saved.tileStates || {},
                saved.discoveredTiles || null
            );
        }
        restoreCurrentTile(saved.currentTile);
        if (typeof restoreStartCoordinates === "function") {
            restoreStartCoordinates(saved.startX, saved.startY);
        }
        if (typeof attachBuildingsToCurrentTile === "function") {
            attachBuildingsToCurrentTile();
        }
        // Old saves with Rob Robin already selected get their home from the
        // restored current tile; a saved home wins.
        if (typeof getSelectedTileHabitModel === "function"
            && typeof ensureRobRobinHomeTile === "function") {
            const selectedHabitModel = getSelectedTileHabitModel();
            if (selectedHabitModel && selectedHabitModel.id === "robRobin") {
                ensureRobRobinHomeTile(currentTile);
            }
        }
    }

    function restoreCurrentTile(savedTile) {
        const tileState = savedTile || {};
        const tileX = tileState.x ?? 0;
        const tileY = tileState.y ?? 0;

        if (window.mapView && typeof window.mapView.getGameplayTile === "function") {
            currentTile = window.mapView.getGameplayTile(tileX, tileY);
        } else {
            currentTile = { x: tileX, y: tileY, land: {}, resourceMultipliers: {} };
        }

        // Research state now lives only on the tile. CurrentTile carries the
        // rest of the tile payload for compatibility; old saves that only have
        // research values here are migrated into the tile on first load.
        const hasLoadedResearchState = Number(currentTile.revealed) > 0
            || Number(currentTile.investigated) > 0
            || Number(currentTile.hiddenstuff) > 0
            || currentTile.discovered === true;
        if (!hasLoadedResearchState) {
            currentTile.revealed = tileState.revealed ?? tileState.scouted ?? 0;
            currentTile.investigated = tileState.investigated ?? 0;
            currentTile.hiddenstuff = tileState.hiddenstuff ?? 0;
            currentTile.maxSearchUnits = Math.max(
                currentTile.hiddenstuff,
                tileState.maxSearchUnits ?? currentTile.hiddenstuff
            );
            currentTile.discovered = typeof tileState.discovered === "boolean"
                ? tileState.discovered
                : currentTile.revealed > 0;
        }
        currentTile.land = Object.assign({ trees: 0, grass: 0, rocks: 0, water: 0 }, tileState.land || {});
        currentTile.resourceMultipliers = Object.assign({}, tileState.resourceMultipliers || {});
        currentTile.space = Object.assign(
            { EmptySpace: 1000, RoomSpace: 0 },
            tileState.space || {}
        );
        currentTile.harvestedTrees = Object.assign(
            {},
            tileState.harvestedTrees || {}
        );

        // Completed wheel buildings are restored before the current tile, so
        // their derived KineticPower can be rebuilt from the building list.
        if (typeof syncTileKineticPower === "function") {
            syncTileKineticPower(currentTile);
        }
    }

    function restoreTravel(savedTravel) {
        if (!savedTravel || typeof savedTravel !== "object") return null;

        const dx = Number(savedTravel.dx);
        const dy = Number(savedTravel.dy);
        const remaining = Number(savedTravel.remaining);
        const duration = Number(savedTravel.duration);
        if (!Number.isFinite(remaining)) return null;

        const path = Array.isArray(savedTravel.path)
            ? savedTravel.path
                .map(function (step) {
                    return {
                        x: Math.trunc(Number(step && step.x)),
                        y: Math.trunc(Number(step && step.y)),
                    };
                })
                .filter(function (step) {
                    return Number.isFinite(step.x) && Number.isFinite(step.y);
                })
            : null;
        const targetX = Number(savedTravel.targetX);
        const targetY = Number(savedTravel.targetY);

        if (!path && (!Number.isFinite(dx) || !Number.isFinite(dy))) {
            return null;
        }

        return {
            dx: Number.isFinite(dx) ? dx : 0,
            dy: Number.isFinite(dy) ? dy : 0,
            path: path && path.length ? path : null,
            targetX: Number.isFinite(targetX) ? targetX : undefined,
            targetY: Number.isFinite(targetY) ? targetY : undefined,
            message: savedTravel.message || "travel",
            remaining: Math.max(0, remaining),
            duration: Number.isFinite(duration) ? Math.max(0, duration) : Math.max(0, remaining),
        };
    }

    function restoreResources(savedResources) {
        Object.keys(RESOURCE_DEFS).forEach(function (resourceId) {
            const savedResource = savedResources ? savedResources[resourceId] : null;
            const stack = new ResourceStack(Number(resourceId));
            if (savedResource) {
                stack.amount = savedResource.amount ?? 0;
                const savedQuality = Number(savedResource.quality);
                stack.quality = Number.isFinite(savedQuality) && savedQuality > 0
                    ? savedQuality
                    : RESOURCE_DEFAULT_QUALITY;
            }
            resources[resourceId] = stack;
        });
    }

    function clearInterfaceForLoad(savedVisibility) {
        if (typeof resetNpcDialogueState === "function") {
            resetNpcDialogueState();
        }
        clearActionButtons();
        document.getElementById("skillstab").innerHTML = 'whoaskills';

        Object.keys(savedVisibility || {}).forEach(function (actionId) {
            if (Object.prototype.hasOwnProperty.call(actionVisibility, actionId)) {
                actionVisibility[actionId] = savedVisibility[actionId] === true;
            }
        });
    }

    function restoreSkillBars() {
        CORE_STAT_NAMES.forEach(createSkillBar);
        ensureSkillsDivider();

        const learnedSkills = [
            ['exploration', player.exploration.lvl > 1 || player.exploration.exp != BASE_EXP],
            ['forage', player.forage.lvl > 1 || player.forage.exp != BASE_EXP],
            ['rest', player.rest.lvl > 1 || player.rest.exp != BASE_EXP],
            ['focus', player.focus.lvl > 1 || player.focus.exp != BASE_EXP],
            ['meditation', player.meditation.lvl > 1 || player.meditation.exp != BASE_EXP],
            ['tactics', player.tactics.lvl > 1 || player.tactics.exp != BASE_EXP],
            ['anatomy', player.anatomy.lvl > 1 || player.anatomy.exp != BASE_EXP],
            ['dodging', player.dodging.lvl > 1 || player.dodging.exp != BASE_EXP],
            ['bullseye', player.bullseye.lvl > 1 || player.bullseye.exp != BASE_EXP],
            ['axechopping', player.axechopping.lvl > 1 || player.axechopping.exp != BASE_EXP],
            ['swordsswingin', player.swordsswingin.lvl > 1 || player.swordsswingin.exp != BASE_EXP],
            ['knifesstabbing', player.knifesstabbing.lvl > 1 || player.knifesstabbing.exp != BASE_EXP],
            ['spearsspooning', player.spearsspooning.lvl > 1 || player.spearsspooning.exp != BASE_EXP],
            ['brawlbaps', player.brawlbaps.lvl > 1 || player.brawlbaps.exp != BASE_EXP],
            ['hammerscrushworks', player.hammerscrushworks.lvl > 1 || player.hammerscrushworks.exp != BASE_EXP],
            ['dodgedancing', player.dodgedancing.lvl > 1 || player.dodgedancing.exp != BASE_EXP],
            ['critomancy', player.critomancy.lvl > 1 || player.critomancy.exp != BASE_EXP],
            ['spiritspeak', player.spiritspeak.lvl > 1 || player.spiritspeak.exp != BASE_EXP],
            ['callofnature', player.callOfNatureUnlocked === true
                || player.callofnature.lvl > 1
                || player.callofnature.exp != BASE_EXP],
            ['digestomancy', player.digestomancy.lvl > 1 || player.digestomancy.exp != BASE_EXP],
            ['manaspanking', player.manaspanking.lvl > 1 || player.manaspanking.exp != BASE_EXP],
            ['wizardy', player.wizardy.lvl > 1 || player.wizardy.exp != BASE_EXP],
            ['alchemy', player.alchemy.lvl > 1 || player.alchemy.exp != BASE_EXP],
            ['masonry', player.masonry.lvl > 1 || player.masonry.exp != BASE_EXP],
            ['pottery', player.pottery.lvl > 1 || player.pottery.exp != BASE_EXP],
            ['regeneration', player.regeneration.lvl > 1 || player.regeneration.exp != BASE_EXP],
            ['autism', player.autism.lvl > 1 || player.autism.exp != BASE_EXP],
            ['science', player.science.lvl > 1 || player.science.exp != BASE_EXP],
            ['traveling', player.traveling.lvl > 1 || player.traveling.exp != BASE_EXP],
            ['dreammastery', player.dreammastery.lvl > 1 || player.dreammastery.exp != BASE_EXP],
            ['survival', player.survival.lvl > 1 || player.survival.exp != BASE_EXP],
            ['ropemaking', player.ropemaking.lvl > 1 || player.ropemaking.exp != BASE_EXP],
            ['tailoring', player.tailoring.lvl > 1 || player.tailoring.exp != BASE_EXP],
            ['bookscraft', player.bookscraft.lvl > 1 || player.bookscraft.exp != BASE_EXP],
            ['fishing', player.fishing.lvl > 1 || player.fishing.exp != BASE_EXP],
            ['farming', player.farming.lvl > 1 || player.farming.exp != BASE_EXP],
            ['social', player.social.lvl > 1 || player.social.exp != BASE_EXP],
            ['jewerly', player.jewerly.lvl > 1 || player.jewerly.exp != BASE_EXP],
            ['carpentry', player.carpentry.lvl > 1 || player.carpentry.exp != BASE_EXP],
            ['architecture', player.architecture.lvl > 1 || player.architecture.exp != BASE_EXP],
            ['gardening', player.gardening.lvl > 1 || player.gardening.exp != BASE_EXP],
            ['digging', player.digging.lvl > 1 || player.digging.exp != BASE_EXP],
            ['mining', player.mining.lvl > 1 || player.mining.exp != BASE_EXP],
            ['smithing', player.smithing.lvl > 1 || player.smithing.exp != BASE_EXP],
            ['clockworks', player.clockworks.lvl > 1 || player.clockworks.exp != BASE_EXP],
            ['cooking', player.cooking.lvl > 1 || player.cooking.exp != BASE_EXP],
            ['milling', player.milling.lvl > 1 || player.milling.exp != BASE_EXP],
            ['lumberjack', player.lumberjack.lvl > 1 || player.lumberjack.exp != BASE_EXP],
        ];

        learnedSkills.forEach(function ([skillName, shouldCreate]) {
            if (shouldCreate) createSkillBar(skillName);
        });
    }

    function restoreMap() {
        if (window.mapView) {
            if (typeof window.mapView.focusTile === "function") {
                window.mapView.focusTile(currentTile.x, currentTile.y);
            } else {
                window.mapView.refresh();
            }
        }
        logMessage('Map seed: ' + (window.mapView ? window.mapView.getSeed() : 'none'));
    }

    function formatOfflineDuration(totalSeconds) {
        const seconds = Math.max(0, Math.floor(Number(totalSeconds) || 0));
        const days = Math.floor(seconds / 86400);
        const hours = Math.floor((seconds % 86400) / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const parts = [];
        if (days > 0) parts.push(days + "d");
        if (hours > 0) parts.push(hours + "h");
        if (minutes > 0) parts.push(minutes + "m");
        if (!parts.length) parts.push(seconds + "s");
        return parts.join(" ");
    }

    function getOfflineChunkSeconds(totalSeconds) {
        if (totalSeconds <= 60) return 5;
        if (totalSeconds <= 600) return 10;
        if (totalSeconds <= 3600) return 25;
        if (totalSeconds <= 21600) return 75;
        if (totalSeconds <= 86400) return 150;
        if (totalSeconds <= 604800) return 300;
        if (totalSeconds <= 7776000) return 4500;
        if (totalSeconds <= 31536000) return 9000;
        return 18000;
    }

    function createOfflineOverlay() {
        const overlay = document.createElement("div");
        overlay.className = "offlinesim";
        overlay.id = "offlinesimoverlay";

        const panel = document.createElement("div");
        panel.className = "offlinesim-panel";

        const title = document.createElement("div");
        title.className = "offlinesim-title";
        title.innerText = "Catching up...";
        panel.appendChild(title);

        const subtitle = document.createElement("div");
        subtitle.className = "offlinesim-subtitle";
        subtitle.innerText = "Simulating time while you were away";
        panel.appendChild(subtitle);

        const track = document.createElement("div");
        track.className = "offlinesim-track";
        const fill = document.createElement("div");
        fill.className = "offlinesim-fill";
        fill.id = "offlinesimfill";
        track.appendChild(fill);
        panel.appendChild(track);

        const status = document.createElement("div");
        status.className = "offlinesim-status";
        status.id = "offlinesimstatus";
        panel.appendChild(status);

        overlay.appendChild(panel);
        document.body.appendChild(overlay);
        return overlay;
    }

    function updateOfflineOverlay(overlay, simulated, total) {
        if (!overlay) return;
        const fill = overlay.querySelector("#offlinesimfill");
        const status = overlay.querySelector("#offlinesimstatus");
        const percent = total > 0
            ? Math.min(100, (simulated / total) * 100)
            : 100;

        if (fill) fill.style.width = percent.toFixed(1) + "%";
        if (status) {
            status.innerText = formatOfflineDuration(simulated)
                + " / " + formatOfflineDuration(total)
                + " (" + Math.floor(percent) + "%)";
        }
    }

    function startOfflineSimulation(totalSeconds, onDone) {
        const total = Math.max(0, Number(totalSeconds) || 0);
        if (total < 1) {
            lastUpdate = Date.now();
            if (typeof onDone === "function") onDone();
            return;
        }

        offlineSimulationActive = true;
        lastUpdate = Date.now();
        setLogSuppressed(true);
        suppressAutismLevelLogs = true;

        const overlay = createOfflineOverlay();
        updateOfflineOverlay(overlay, 0, total);
        let simulated = 0;
        let lastPaint = 0;
        // Long absences are replayed hierarchically: one detailed day, then the
        // rest of the time copied from that day (see simulateOfflineTimePassage
        // in engine.js). Very short skips keep the fine-grained loop.
        const bulkReplication = typeof simulateOfflineTimePassage === "function"
            && typeof isOfflineBulkSimulationApplicable === "function"
            && isOfflineBulkSimulationApplicable(total);
        // The hierarchical pass is synchronous, so give the freshly created
        // overlay one frame to paint before the heavy work starts.
        let bulkDeferred = false;

        function finish() {
            offlineSimulationActive = false;
            lastUpdate = Date.now();
            setLogSuppressed(false);
            suppressAutismLevelLogs = false;
            if (overlay && overlay.parentNode) {
                overlay.parentNode.removeChild(overlay);
            }
            if (typeof updateGUI === "function") updateGUI();
            if (typeof refreshActionButtons === "function") {
                refreshActionButtons(true);
            }
            if (typeof renderResources === "function") renderResources();
            if (typeof renderInventorySlots === "function") renderInventorySlots();
            logMessage("Simulated " + formatOfflineDuration(total)
                + " of offline progress.");
            if (typeof onDone === "function") onDone();
        }

        function step() {
            if (!offlineSimulationActive) return;
            const batchStarted = Date.now();

            try {
                // A long absence is one hierarchical pass; the detailed day
                // plus a handful of month/year steps finishes quickly, so there
                // is no point in slicing it into overlapping mini-batches.
                if (bulkReplication) {
                    if (!bulkDeferred) {
                        bulkDeferred = true;
                        // A timeout (unlike requestAnimationFrame) still runs
                        // in a background tab.
                        setTimeout(step, 16);
                        return;
                    }
                    simulateOfflineTimePassage(total, { skipGUI: true });
                    simulated = total;
                } else {
                    // Process as much as possible in a small time slice, then yield
                    // to the browser so the overlay can repaint and Firefox stays
                    // responsive during very long catch-up runs.
                    while (simulated < total
                        && Date.now() - batchStarted < 12) {
                        // The Limbo screen waits for the player's choice; the game
                        // clock does not advance either, so catch-up can end here.
                        if (typeof playerDeathInProgress !== "undefined"
                            && playerDeathInProgress) {
                            simulated = total;
                            break;
                        }
                        const remaining = total - simulated;
                        const chunk = getOfflineChunkSeconds(total);
                        const seconds = Math.min(chunk, remaining);

                        simulateTimePassage(seconds, { skipGUI: true });
                        simulated += seconds;
                    }
                }
            } catch (error) {
                console.error("Offline simulation failed", error);
                finish();
                return;
            }

            const now = Date.now();
            if (simulated >= total || now - lastPaint >= 50) {
                lastPaint = now;
                updateOfflineOverlay(overlay, simulated, total);
            }

            if (simulated < total) {
                setTimeout(step, 0);
            } else {
                finish();
            }
        }

        setTimeout(step, 0);
    }

    function loadGame(slot) {
        const targetSlot = isValidSaveSlot(slot) ? slot : 1;
        const saved = readSavedGame(targetSlot);
        if (!saved) {
            logMessage('Slot ' + targetSlot + ' is empty');
            return;
        }
        activeSaveSlot = targetSlot;
        autoSaveArmed = true;
        rememberOpenSaveSlot(targetSlot);

        const savedAt = Number(saved.lastUpdate);
        const offlineSeconds = Number.isFinite(savedAt)
            ? Math.max(0, (Date.now() - savedAt) / 1000)
            : 0;

        if (window.mapView && typeof window.mapView.clearDiscoveredTiles === "function") {
            window.mapView.clearDiscoveredTiles();
        }

        setLogSuppressed(true);
        // The first tick after loading may replay offline progress; hide the
        // Autism level-up spam it can produce.
        suppressAutismLevelLogs = true;
        try {
            applySavedState(saved);
            const autoSaveToggle = document.getElementById('autosavetoggle');
            if (autoSaveToggle) autoSaveToggle.checked = autoSaveEnabled === true;
            const autoSaveInterval = document.getElementById('autosaveinterval');
            if (autoSaveInterval) {
                autoSaveInterval.value = String(autoSaveIntervalMinutes);
                autoSaveInterval.disabled = autoSaveEnabled !== true;
            }
            restoreResources(saved.resources);
            calculateStats();
            clearInterfaceForLoad(saved.actionVisibility);
            refreshActionButtons(true);
            restoreSkillBars();
            // clearInterfaceForLoad empties the skills tab, which also removes
            // the Tool powers section. Rebuild it before refreshing the values.
            if (typeof createToolPowerSection === "function") {
                createToolPowerSection();
            }
            if (typeof createHousePowerSection === "function") {
                createHousePowerSection();
            }
            if (typeof updateCharacterPowerGUI === "function") {
                updateCharacterPowerGUI();
            }
            updateTechnologyButtons();
            updateCharacterHeader();
            updateDebugFilterButton();
            const numberFormatSelect = document.getElementById('numberformatselect');
            if (numberFormatSelect) numberFormatSelect.value = getNumberFormat();
            const sortActionsToggle = document.getElementById('sortactionsbygroups');
            if (sortActionsToggle) {
                sortActionsToggle.checked = sortActionsByGroups !== false;
            }
            const showActionIconsToggle = document.getElementById('showiconsinactions');
            if (showActionIconsToggle) {
                showActionIconsToggle.checked = showActionIcons !== false;
            }
            const clickTooltipsToggle = document.getElementById('clicktooltips');
            if (clickTooltipsToggle) {
                clickTooltipsToggle.checked = clickTooltipsEnabled === true;
            }
            if (typeof refreshNumberFormatDisplay === "function") {
                refreshNumberFormatDisplay();
            }
            restoreMap();
            if (typeof renderInventorySlots === "function") renderInventorySlots();
            if (typeof renderEquipmentItems === "function") renderEquipmentItems();
            if (typeof renderBuildPanels === "function") renderBuildPanels();
            if (typeof refreshUnlockedContent === "function") {
                refreshUnlockedContent();
            }
            // Old saves have no achievement ids. Re-evaluate them silently
            // after the whole player/technology/building state is restored so
            // already-earned milestones appear without a log flood.
            if (typeof syncAchievementsAfterLoad === "function") {
                syncAchievementsAfterLoad();
            }
            if (typeof renderGameClock === "function") renderGameClock();
        } finally {
            setLogSuppressed(false);
        }

        lastUpdate = Date.now();
        if (typeof clearLogMessages === "function") clearLogMessages();
        if (offlineSeconds >= 1) {
            startOfflineSimulation(offlineSeconds, function () {
                logMessage('Game loaded from slot ' + targetSlot
                    + (runWithoutLimbo ? ' (no Limbo)' : ''));
            });
        } else {
            logMessage('Game loaded from slot ' + targetSlot
                + (runWithoutLimbo ? ' (no Limbo)' : ''));
        }
    }

    function exportCurrentSaveToString() {
        const saveData = collectSaveData();
        return encodeSaveText(saveData, JSON.stringify(saveData));
    }

    function importSaveStringToSlot(text, slot) {
        const targetSlot = isValidSaveSlot(Number(slot)) ? Number(slot) : 1;
        const raw = typeof text === "string" ? text.trim() : "";
        if (!raw) {
            logMessage("Save string is empty.");
            return false;
        }

        let decoded;
        try {
            decoded = decodeSaveText(raw);
        } catch (error) {
            logMessage("Could not decompress save.");
            return false;
        }

        let parsed;
        try {
            parsed = JSON.parse(decoded);
        } catch (error) {
            logMessage("Invalid save JSON.");
            return false;
        }
        if (!parsed || typeof parsed !== "object") {
            logMessage("Invalid save data.");
            return false;
        }

        try {
            parsed = normalizeSaveData(parsed);
        } catch (error) {
            logMessage("Could not migrate save data.");
            return false;
        }
        if (!parsed) {
            logMessage("Invalid save data.");
            return false;
        }

        try {
            const saveText = JSON.stringify(parsed);
            const encodedSave = encodeSaveText(parsed, saveText);
            if (!writeStorageString(
                SAVE_SLOT_KEY_PREFIX + targetSlot,
                encodedSave
            )) {
                logMessage("Could not write save slot.");
                return false;
            }
        } catch (error) {
            logMessage("Could not write save slot.");
            return false;
        }

        updateSaveSlotLabels();
        loadGame(targetSlot);
        return true;
    }

    function downloadSaveTextFile(text, filename) {
        const raw = typeof text === "string" ? text : "";
        if (!raw) return false;

        const blob = new Blob([raw], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = filename || "muuguu-save.json";
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(function () {
            URL.revokeObjectURL(url);
        }, 1000);
        return true;
    }

    window.exportCurrentSaveToString = exportCurrentSaveToString;
    window.importSaveStringToSlot = importSaveStringToSlot;
    window.downloadSaveTextFile = downloadSaveTextFile;

    // --- startup session handling -----------------------------------------
    // A "newgame" record means there is no slot to restore: keep the fresh
    // run, disable autosave and (for Start new game) keep Limbo disabled.
    function applySessionRecordAtStartup() {
        const session = readLastSessionRecord();
        if (!session || session.kind !== "newgame") return;
        activeSaveSlot = 0;
        autoSaveArmed = false;
        runWithoutLimbo = session.noLimbo === true;
        if (runWithoutLimbo) {
            setTimeout(function () {
                logMessage('New game started without Limbo. This run has no '
                    + 'save slot; autosave stays off until you save manually.');
            }, 0);
        }
    }

    // Restore the last opened save after a page refresh. This runs after the
    // other DOMContentLoaded handlers (map view, craft, build) have built the
    // interface, so the restored save can use it.
    function autoLoadLastSaveOnStartup() {
        const session = readLastSessionRecord();
        if (!session || session.kind !== "slot") return false;

        // A pending smuggled item or transferred friend means a rebirth was
        // already chosen but the page was refreshed before the new world
        // started. Do not reopen the old save over that flow.
        try {
            if (localStorage.getItem("muuguu_smuggled_item")
                || localStorage.getItem("muuguu_transferred_npcs")) {
                return false;
            }
        } catch (error) {
            // Storage problems fall through to the normal validation below.
        }

        // Validate the stored text before touching the running game so a
        // corrupt save falls back to a normal new game.
        try {
            const raw = readSaveSlotRaw(session.slot);
            if (!raw) return false;
            JSON.parse(decodeSaveText(raw));
        } catch (error) {
            console.error(
                'Could not read the last save; starting a new game instead.',
                error
            );
            return false;
        }

        try {
            loadGame(session.slot);
            return true;
        } catch (error) {
            console.error('Could not auto-load the last save.', error);
            return false;
        }
    }

    // Options -> Start new game. Reloading rebuilds the world; the session
    // record tells startup that this run must ignore Limbo and stay outside
    // the save slots.
    window.startNewGameWithoutLimbo = function () {
        markUnslottedRun(true);
        window.location.reload();
    };

    applySessionRecordAtStartup();

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", function () {
            setTimeout(autoLoadLastSaveOnStartup, 0);
        });
    } else {
        setTimeout(autoLoadLastSaveOnStartup, 0);
    }

    updateSaveSlotLabels();
