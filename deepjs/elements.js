    //retarded js element creation
    let resourcePanel = document.createElement('div');
    let mainMenu = document.createElement('div');
    let logPanel = document.createElement('div');
    let logScroll = document.createElement('div');
    let actionSelector = document.createElement('tab');
    let charTab = document.createElement('button');
    let actionTabButton = document.createElement('button');
    let mapTab = document.createElement('button');
    let researchTab = document.createElement('button');
    let habitsTab = document.createElement('button');
    let craftTab = document.createElement('button')
    let buildTab = document.createElement('button')
    let optionsTab = document.createElement('button')
    let actionContent = document.createElement('div');
    let charContent = document.createElement('div');
    let craftContent = document.createElement('div');
    let buildContent = document.createElement('div');
    let optionsContent = document.createElement('div');
    let saveSlotButtons = [];
    let loadSlotButtons = [];
    let saveSlotLabels = [];
    let debugFilterButton = document.createElement('button');
    let actionText = document.createElement('b2');
    let charState = document.createElement('div');
    let playerNameInput = document.createElement('input');
    let playerLevelText = document.createElement('span');
    let hpBar = document.createElement('div');
    let manaBar = document.createElement('div');
    let staminaBar = document.createElement('div');
    let expBar = document.createElement('div');
    let hpBarText = document.createElement('div');
    let manaBarText = document.createElement('div');
    let staminaBarText = document.createElement('div');
    let expBarText = document.createElement('div');
    let resourcesTab = document.createElement('div');
    let skillsTab = document.createElement('div');
    let leftSelector = document.createElement('div');
    let resourcesButton = document.createElement('button');
    let skillsButton = document.createElement('button'); 
    let mapContent = document.createElement('div');
    let researchContent = document.createElement('div');
    let habitsContent = document.createElement('div');
    let focusPointsDisplay = document.createElement('div');
    //class names for CSS shit, properties and ID
    logPanel.className = "rightbar";
    mainMenu.className = "topic";
    mainMenu.id = "mainmenu";
    mainMenu.innerHTML = "";
    resourcePanel.className = "resbl";
    actionSelector.className = "actionselect";
    charTab.innerHTML = "Inventory";
    researchTab.innerHTML = '<i class="fa fa-flask"></i> Research';
    habitsTab.innerHTML = '<i class="fa fa-leaf"></i> Habits';
    craftTab.innerHTML = "Craft";
    buildTab.innerHTML = "Build";
    actionTabButton.innerHTML = "Action";
    optionsTab.innerHTML = '<i class="fa fa-cog"></i> Options';
    actionContent.innerHTML = "";
    actionContent.className = "actionplace";
    craftContent.className = "actionplace";
    buildContent.className = "actionplace";
    charContent.innerHTML = "";
    charTab.className = "actiontab";
    craftTab.className = "actiontab";
    buildTab.className = "actiontab";
    actionTabButton.className = "actiontab";
    optionsTab.className = "actiontab";
    mapTab.className = "actiontab"
    mapTab.innerHTML = "Map";
    researchTab.className = "actiontab";
    habitsTab.className = "actiontab";
    researchContent.className = "actionplace";
    habitsContent.className = "actionplace habitsplace";
    focusPointsDisplay.className = "focuspoints";
    charContent.className = "actionplace flexplace";
    actionText.ClassName = "actiontext";
    actionText.innerText = "";
    charState.className = "charstate";
    playerNameInput.className = "charactername";
    playerNameInput.id = "charactername";
    playerNameInput.type = "text";
    playerNameInput.value = player.name;
    playerNameInput.setAttribute("aria-label", "Character name");
    playerLevelText.className = "characterlevel";
    playerLevelText.id = "characterlevel";
    playerLevelText.innerText = "lv" + player.lvl;
    hpBar.className = "hpbar";
    manaBar.className = "manabar";
    staminaBar.className = "staminabar";
    expBar.className = "expbar";
    hpBar.innerText = "\200";
    manaBar.innerText = "\200";
    staminaBar.innerText = "\200";
    expBar.innerText = "\200";
    hpBarText.className = "hpbartext";
    manaBarText.className = "manabartext";
    staminaBarText.className = "staminabartext";
    expBarText.className = "expbartext"; 
    leftSelector.className = "leftselector";
    leftSelector.innerText = "";
    resourcesButton.innerText = "resources";
    resourcesButton.className = "restab";
    skillsButton.innerText = "stats&skills";
    skillsButton.className = "restab";
    resourcesTab.className = "lefttabs";
    skillsTab.className = "lefttabs";
    skillsTab.innerText = "whoaskills";
    mapContent.innerHTML = "map";
    mapContent.className = "actionplace";
    optionsContent.className = "actionplace";
    optionsContent.style.display = "none";
    debugFilterButton.innerHTML = '<i class="fa fa-bug"></i> Debug messages: ON';
    debugFilterButton.className = "optionsbutton active";
    debugFilterButton.setAttribute('data-tooltip', 'Show or hide debug messages in the log. Cheat menu: ~');
    //storaeg.className = "res";
     //id
     charTab.id = "chartab";
     actionTabButton.id = "actiontab";
     optionsTab.id = "optionstab";
     mapTab.id = "maptab";
     researchTab.id = "researchtab";
     habitsTab.id = "habitstab";
     habitsContent.id = "habitscontent";
     focusPointsDisplay.id = "focuspoints";
     craftTab.id = "crafttab";
     buildTab.id = "buildtab";
     optionsContent.id = "optionsplace";
     debugFilterButton.id = "debugfilterbutton";
     mapContent.id = "mapcontent";
     researchContent.id = "researchplace";
     //stupidResConstructor('div', 'actionplace', 'map', 'mapplace', 'maptab', "THE MAP! DIRECTLY STOLEN FROM DORA!!!")
    //storaeg.id = "storage";
    charContent.id = "charcontent";
    actionContent.id = "actionplace";
    buildContent.id = "buildplace";
    craftContent.id = "craftplace";
    hpBar.id = "hpbar";    
    hpBarText.id = "hpbartext";        
    manaBar.id = "manabar";
    staminaBar.id = "staminabar";
    expBar.id = "expbar";
    staminaBarText.id = "staminabartext"; 
    manaBarText.id = "manabartext"; 
    expBarText.id = "expbartext";
    resourcesButton.id = "resbutton";
    skillsButton.id = "skillsbutton";
    resourcesTab.id = "resourcetab";
    skillsTab.id = "skillstab";
    logPanel.id = "gamelog";
    logScroll.id = "gamelogscroll";
    logScroll.className = "logscroll";
    //shit appear
    // The game panels are absolutely positioned against this wrapper instead
    // of the viewport, so the tip ticker below keeps its own 26px row and
    // never covers the interface.
    const gameViewport = document.createElement('div');
    gameViewport.id = 'gameviewport';
    gameViewport.className = 'gameviewport';
    document.body.appendChild(gameViewport);

    gameViewport.appendChild(resourcePanel);
    gameViewport.appendChild(mainMenu);
    // The clock is a separate child of the top status bar, next to the
    // coordinates and buff icons.
    if (typeof renderGameClock === 'function') renderGameClock();
    gameViewport.appendChild(logPanel);
    logPanel.appendChild(logScroll);
    gameViewport.appendChild(actionSelector);
    actionSelector.appendChild(actionTabButton);
    actionSelector.appendChild(researchTab);
    actionSelector.appendChild(habitsTab);
    actionSelector.appendChild(mapTab);
    actionSelector.appendChild(charTab);
    actionSelector.appendChild(craftTab);
    actionSelector.appendChild(buildTab);
    actionSelector.appendChild(optionsTab);
    gameViewport.appendChild(actionContent);
    gameViewport.appendChild(charContent);
    gameViewport.appendChild(mapContent);
    gameViewport.appendChild(researchContent);
    gameViewport.appendChild(habitsContent);
    habitsContent.appendChild(focusPointsDisplay);
    updateFocusPointsDisplay();
    gameViewport.appendChild(craftContent);
    gameViewport.appendChild(buildContent);
    gameViewport.appendChild(optionsContent);

    // Fresh-run control. This deliberately starts a run outside the save
    // slots: autosave stays off until the run is saved manually, and the
    // permanent Limbo progression in localStorage is left untouched.
    const newGameRow = document.createElement('div');
    newGameRow.className = 'saveslot newgamerow';

    const newGameLabel = document.createElement('span');
    newGameLabel.className = 'saveslotlabel';
    newGameLabel.innerText = 'Start a fresh run without Limbo or a save slot.';
    newGameRow.appendChild(newGameLabel);

    const newGameButton = document.createElement('button');
    newGameButton.type = 'button';
    newGameButton.className = 'optionsbutton';
    newGameButton.id = 'startnewgame';
    newGameButton.innerText = 'Start new game';
    newGameButton.setAttribute(
        'data-tooltip',
        'Starts a new run that ignores Limbo points, upgrades and XP bonuses. '
        + 'It has no save slot and autosave stays off until you save manually. '
        + 'Limbo progress and existing saves are left untouched.'
    );
    newGameButton.addEventListener('click', function () {
        const confirmed = window.confirm(
            'Start a new game without Limbo progression?\n\n'
            + 'Current unsaved progress will be lost. This run has no save '
            + 'slot and autosave stays off until you save manually. Limbo '
            + 'progress and existing saves are not changed.'
        );
        if (!confirmed) return;
        if (typeof window.startNewGameWithoutLimbo === 'function') {
            window.startNewGameWithoutLimbo();
        } else {
            window.location.reload();
        }
    });
    newGameRow.appendChild(newGameButton);
    optionsContent.appendChild(newGameRow);

    for (let slot = 1; slot <= 3; slot++) {
        const saveSlot = document.createElement('div');
        saveSlot.className = 'saveslot';
        saveSlot.id = 'saveslot' + slot;

        const slotLabel = document.createElement('span');
        slotLabel.className = 'saveslotlabel';
        slotLabel.id = 'saveslotlabel' + slot;
        slotLabel.innerText = 'Slot ' + slot + ': empty';

        const saveButton = document.createElement('button');
        saveButton.innerHTML = '<i class="fa fa-floppy-o"></i>';
        saveButton.className = 'optionsbutton';
        saveButton.id = 'savegameslot' + slot;
        saveButton.setAttribute('data-tooltip', 'Save your progress to slot ' + slot + '.');

        const loadButton = document.createElement('button');
        loadButton.innerHTML = '<i class="fa fa-arrow-up"></i>';
        loadButton.className = 'optionsbutton';
        loadButton.id = 'loadgameslot' + slot;
        loadButton.setAttribute('data-tooltip', 'Load your progress from slot ' + slot + '.');

        saveSlot.appendChild(slotLabel);
        saveSlot.appendChild(saveButton);
        saveSlot.appendChild(loadButton);
        optionsContent.appendChild(saveSlot);
        saveSlotLabels.push(slotLabel);
        saveSlotButtons.push(saveButton);
        loadSlotButtons.push(loadButton);
    }

    // Autosave options. The interval is real time and travels with the save.
    const autoSaveRow = document.createElement('label');
    autoSaveRow.className = 'habitsetting autosaverow';
    autoSaveRow.setAttribute(
        'data-tooltip',
        'Automatically save the game to the last used slot. The interval is measured in real minutes.'
    );

    const autoSaveName = document.createElement('span');
    autoSaveName.className = 'habitname';
    autoSaveName.innerText = 'Autosave:';
    autoSaveRow.appendChild(autoSaveName);

    const autoSaveToggle = document.createElement('input');
    autoSaveToggle.type = 'checkbox';
    autoSaveToggle.id = 'autosavetoggle';
    autoSaveToggle.checked = autoSaveEnabled === true;

    const autoSaveInterval = document.createElement('input');
    autoSaveInterval.type = 'number';
    autoSaveInterval.className = 'habitrange habitnumber autosaveinterval';
    autoSaveInterval.id = 'autosaveinterval';
    autoSaveInterval.min = String(AUTO_SAVE_MIN_INTERVAL_MINUTES);
    autoSaveInterval.max = String(AUTO_SAVE_MAX_INTERVAL_MINUTES);
    autoSaveInterval.step = '1';
    autoSaveInterval.value = String(
        clampAutoSaveIntervalMinutes(autoSaveIntervalMinutes)
    );
    autoSaveInterval.disabled = autoSaveEnabled !== true;

    const autoSaveValue = document.createElement('span');
    autoSaveValue.className = 'habitrangevalue';
    autoSaveValue.innerText = 'minutes';

    autoSaveToggle.addEventListener('change', function () {
        autoSaveEnabled = autoSaveToggle.checked;
        autoSaveInterval.disabled = !autoSaveEnabled;
        autoSaveLastAt = Date.now();
        logMessage('Autosave ' + (autoSaveEnabled ? 'enabled' : 'disabled') + '.');
    });

    autoSaveInterval.addEventListener('change', function () {
        autoSaveIntervalMinutes = clampAutoSaveIntervalMinutes(
            autoSaveInterval.value
        );
        autoSaveInterval.value = String(autoSaveIntervalMinutes);
        autoSaveLastAt = Date.now();
        logMessage('Autosave interval: every '
            + autoSaveIntervalMinutes + ' minute(s).');
    });

    autoSaveRow.appendChild(autoSaveToggle);
    autoSaveRow.appendChild(autoSaveInterval);
    autoSaveRow.appendChild(autoSaveValue);
    optionsContent.appendChild(autoSaveRow);

    const copySaveTextToClipboard = function (text) {
        if (navigator.clipboard
            && typeof navigator.clipboard.writeText === "function") {
            return navigator.clipboard.writeText(text);
        }
        return new Promise(function (resolve, reject) {
            const area = document.createElement("textarea");
            area.value = text;
            area.style.position = "fixed";
            area.style.left = "-9999px";
            document.body.appendChild(area);
            area.select();
            try {
                const ok = document.execCommand("copy");
                area.remove();
                if (ok) resolve();
                else reject(new Error("copy failed"));
            } catch (error) {
                area.remove();
                reject(error);
            }
        });
    };

    const saveTransfer = document.createElement("div");
    saveTransfer.className = "saveslot savetransfer";
    saveTransfer.id = "savetransfer";

    const saveTransferTitle = document.createElement("span");
    saveTransferTitle.className = "saveslotlabel savetransferstatus";
    saveTransferTitle.innerText = "Save transfer";
    saveTransfer.appendChild(saveTransferTitle);

    const saveTransferSlot = document.createElement("select");
    saveTransferSlot.id = "savetransferslot";
    saveTransferSlot.className = "habitselect savetransferslot";
    for (let slot = 1; slot <= 3; slot++) {
        const option = document.createElement("option");
        option.value = String(slot);
        option.innerText = "Slot " + slot;
        saveTransferSlot.appendChild(option);
    }
    saveTransfer.appendChild(saveTransferSlot);

    const saveTransferText = document.createElement("textarea");
    saveTransferText.id = "savetransfertext";
    saveTransferText.className = "savetransfertext";
    saveTransferText.placeholder = "Save JSON";
    saveTransfer.appendChild(saveTransferText);

    const saveTransferButtons = document.createElement("div");
    saveTransferButtons.className = "savetransferbuttons";

    const saveTransferStatus = document.createElement("span");
    saveTransferStatus.id = "savetransferstatus";
    saveTransferStatus.className = "saveslotlabel savetransferstatus";
    saveTransferStatus.innerText = "Ready.";

    const setSaveTransferStatus = function (message, isError) {
        saveTransferStatus.innerText = message;
        saveTransferStatus.classList.toggle("error", !!isError);
    };

    const exportCurrentButton = document.createElement("button");
    exportCurrentButton.type = "button";
    exportCurrentButton.className = "optionsbutton";
    exportCurrentButton.innerText = "Export current";
    exportCurrentButton.title = "Put the current game save into the text box.";
    exportCurrentButton.addEventListener("click", function () {
        const exportTask = function () {
            if (typeof window.exportCurrentSaveToString !== "function") {
                setSaveTransferStatus("Export is not available.", true);
                return;
            }
            try {
                const text = window.exportCurrentSaveToString();
                saveTransferText.value = text;
                setSaveTransferStatus(
                    "Current save exported (" + text.length + " chars)."
                );
            } catch (error) {
                setSaveTransferStatus("Export failed.", true);
            }
        };

        if (typeof window.runWithSaveLoadOverlay === "function") {
            window.runWithSaveLoadOverlay("Exporting save...", exportTask);
        } else {
            exportTask();
        }
    });
    saveTransferButtons.appendChild(exportCurrentButton);

    const copySaveButton = document.createElement("button");
    copySaveButton.type = "button";
    copySaveButton.className = "optionsbutton";
    copySaveButton.innerText = "Copy";
    copySaveButton.title = "Copy the save string to the clipboard.";
    copySaveButton.addEventListener("click", function () {
        let text = saveTransferText.value.trim();
        if (!text && typeof window.exportCurrentSaveToString === "function") {
            text = window.exportCurrentSaveToString();
            saveTransferText.value = text;
        }
        if (!text) {
            setSaveTransferStatus("Nothing to copy.", true);
            return;
        }
        copySaveTextToClipboard(text).then(function () {
            setSaveTransferStatus("Copied to clipboard.");
        }).catch(function () {
            setSaveTransferStatus("Clipboard copy failed.", true);
        });
    });
    saveTransferButtons.appendChild(copySaveButton);

    const importSaveButton = document.createElement("button");
    importSaveButton.type = "button";
    importSaveButton.className = "optionsbutton";
    importSaveButton.innerText = "Import to slot";
    importSaveButton.title = "Validate the save string, write it to the selected slot and load it.";
    importSaveButton.addEventListener("click", function () {
        const importTask = function () {
            const text = saveTransferText.value.trim();
            const slot = Number(saveTransferSlot.value) || 1;
            if (!text) {
                setSaveTransferStatus("Paste a save string or choose a file first.", true);
                return;
            }
            if (typeof window.importSaveStringToSlot !== "function") {
                setSaveTransferStatus("Import is not available.", true);
                return;
            }
            const ok = window.importSaveStringToSlot(text, slot);
            setSaveTransferStatus(ok
                ? "Imported into slot " + slot + "."
                : "Import failed. See the log.", !ok);
        };

        if (typeof window.runWithSaveLoadOverlay === "function") {
            window.runWithSaveLoadOverlay("Importing save...", importTask);
        } else {
            importTask();
        }
    });
    saveTransferButtons.appendChild(importSaveButton);

    const downloadSaveButton = document.createElement("button");
    downloadSaveButton.type = "button";
    downloadSaveButton.className = "optionsbutton";
    downloadSaveButton.innerText = "Download file";
    downloadSaveButton.title = "Download the save string as a JSON file.";
    downloadSaveButton.addEventListener("click", function () {
        let text = saveTransferText.value.trim();
        if (!text && typeof window.exportCurrentSaveToString === "function") {
            text = window.exportCurrentSaveToString();
            saveTransferText.value = text;
        }
        if (!text) {
            setSaveTransferStatus("Nothing to download.", true);
            return;
        }
        if (typeof window.downloadSaveTextFile !== "function") {
            setSaveTransferStatus("Download is not available.", true);
            return;
        }
        window.downloadSaveTextFile(
            text,
            "muuguu-save-slot-"
                + (Number(saveTransferSlot.value) || 1) + ".json"
        );
        setSaveTransferStatus("Download started.");
    });
    saveTransferButtons.appendChild(downloadSaveButton);

    const uploadSaveButton = document.createElement("button");
    uploadSaveButton.type = "button";
    uploadSaveButton.className = "optionsbutton";
    uploadSaveButton.innerText = "Choose file";
    uploadSaveButton.title = "Load a save JSON file into the text box.";
    saveTransferButtons.appendChild(uploadSaveButton);

    const saveFileInput = document.createElement("input");
    saveFileInput.type = "file";
    saveFileInput.id = "savefileinput";
    saveFileInput.accept = ".json,application/json,text/plain";
    saveFileInput.style.display = "none";
    uploadSaveButton.addEventListener("click", function () {
        saveFileInput.click();
    });
    saveFileInput.addEventListener("change", function () {
        const file = saveFileInput.files && saveFileInput.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = function () {
            saveTransferText.value = String(reader.result || "");
            setSaveTransferStatus("File loaded. Click Import to slot.");
        };
        reader.onerror = function () {
            setSaveTransferStatus("Could not read the file.", true);
        };
        reader.readAsText(file);
        saveFileInput.value = "";
    });

    saveTransfer.appendChild(saveTransferButtons);
    saveTransfer.appendChild(saveFileInput);
    saveTransfer.appendChild(saveTransferStatus);
    optionsContent.appendChild(saveTransfer);

    optionsContent.appendChild(debugFilterButton);

    const numberFormatRow = document.createElement('label');
    numberFormatRow.className = 'habitsetting numberformatrow';
    numberFormatRow.setAttribute(
        'data-tooltip',
        'Format of all displayed numbers except percentages.'
    );

    const numberFormatLabel = document.createElement('span');
    numberFormatLabel.className = 'habitname';
    numberFormatLabel.innerText = 'Number format:';
    numberFormatRow.appendChild(numberFormatLabel);

    const numberFormatSelect = document.createElement('select');
    numberFormatSelect.id = 'numberformatselect';
    numberFormatSelect.className = 'habitselect numberformatselect';
    NUMBER_FORMAT_OPTIONS.forEach(function (optionDefinition) {
        const option = document.createElement('option');
        option.value = optionDefinition.value;
        option.innerText = optionDefinition.label;
        numberFormatSelect.appendChild(option);
    });
    numberFormatSelect.value = getNumberFormat();
    numberFormatSelect.addEventListener('change', function () {
        setNumberFormat(numberFormatSelect.value);
    });
    numberFormatRow.appendChild(numberFormatSelect);
    optionsContent.appendChild(numberFormatRow);

    const sortActionsRow = document.createElement('label');
    sortActionsRow.className = 'habitsetting sortactionsrow';
    sortActionsRow.setAttribute(
        'data-tooltip',
        'Group the Action panel into collapsible tag sections. Turn this off to show every available action in one flat list.'
    );

    const sortActionsLabel = document.createElement('span');
    sortActionsLabel.className = 'habitname';
    sortActionsLabel.innerText = 'Sort actions by groups';
    sortActionsRow.appendChild(sortActionsLabel);

    const sortActionsToggle = document.createElement('input');
    sortActionsToggle.type = 'checkbox';
    sortActionsToggle.id = 'sortactionsbygroups';
    sortActionsToggle.checked = sortActionsByGroups !== false;
    sortActionsToggle.addEventListener('change', function () {
        if (typeof setSortActionsByGroups === 'function') {
            setSortActionsByGroups(sortActionsToggle.checked);
        } else {
            sortActionsByGroups = sortActionsToggle.checked;
            if (typeof refreshActionButtons === 'function') refreshActionButtons();
        }
        logMessage('Action grouping '
            + (sortActionsByGroups ? 'enabled' : 'disabled') + '.');
    });
    sortActionsRow.appendChild(sortActionsToggle);
    optionsContent.appendChild(sortActionsRow);

    const showActionIconsRow = document.createElement('label');
    showActionIconsRow.className = 'habitsetting showactioniconsrow';
    showActionIconsRow.setAttribute(
        'data-tooltip',
        'Show a pixel-art icon on Action buttons. Turn this off to display only action names.'
    );

    const showActionIconsLabel = document.createElement('span');
    showActionIconsLabel.className = 'habitname';
    showActionIconsLabel.innerText = 'Show icons in actions';
    showActionIconsRow.appendChild(showActionIconsLabel);

    const showActionIconsToggle = document.createElement('input');
    showActionIconsToggle.type = 'checkbox';
    showActionIconsToggle.id = 'showiconsinactions';
    showActionIconsToggle.checked = showActionIcons !== false;
    showActionIconsToggle.addEventListener('change', function () {
        if (typeof setShowActionIcons === 'function') {
            setShowActionIcons(showActionIconsToggle.checked);
        } else {
            showActionIcons = showActionIconsToggle.checked;
            if (typeof refreshActionButtons === 'function') refreshActionButtons();
        }
        logMessage('Action icons '
            + (showActionIcons !== false ? 'enabled' : 'disabled') + '.');
    });
    showActionIconsRow.appendChild(showActionIconsToggle);
    optionsContent.appendChild(showActionIconsRow);

    const clickTooltipsRow = document.createElement('label');
    clickTooltipsRow.className = 'habitsetting clicktooltipsrow';
    clickTooltipsRow.setAttribute(
        'data-tooltip',
        'Show an object tooltip on double-click. Inventory items use triple-click because double-click pins or eats them. Disabled by default.'
    );

    const clickTooltipsLabel = document.createElement('span');
    clickTooltipsLabel.className = 'habitname';
    clickTooltipsLabel.innerText = 'Double/triple click for tooltip';
    clickTooltipsRow.appendChild(clickTooltipsLabel);

    const clickTooltipsToggle = document.createElement('input');
    clickTooltipsToggle.type = 'checkbox';
    clickTooltipsToggle.id = 'clicktooltips';
    clickTooltipsToggle.checked = clickTooltipsEnabled === true;
    clickTooltipsToggle.addEventListener('change', function () {
        if (typeof setClickTooltipsEnabled === 'function') {
            setClickTooltipsEnabled(clickTooltipsToggle.checked);
        } else {
            clickTooltipsEnabled = clickTooltipsToggle.checked === true;
        }
        logMessage('Click tooltips '
            + (clickTooltipsEnabled === true ? 'enabled' : 'disabled') + '.');
    });
    clickTooltipsRow.appendChild(clickTooltipsToggle);
    optionsContent.appendChild(clickTooltipsRow);

    const focusMaxWarpRow = document.createElement('label');
    focusMaxWarpRow.className = 'habitsetting focusmaxwarprow';
    focusMaxWarpRow.setAttribute(
        'data-tooltip',
        'Maximum in-game hours that automatic Focus may skip per in-game day.'
    );

    const focusMaxWarpLabel = document.createElement('span');
    focusMaxWarpLabel.className = 'habitname';
    focusMaxWarpLabel.innerText = 'Focus max summary time warp:';
    focusMaxWarpRow.appendChild(focusMaxWarpLabel);

    const focusMaxWarpInput = document.createElement('input');
    focusMaxWarpInput.type = 'number';
    focusMaxWarpInput.id = 'focusmaxtimewarphours';
    focusMaxWarpInput.className = 'habitrange habitnumber';
    focusMaxWarpInput.min = String(FOCUS_MAX_SUMMARY_TIME_WARP_MIN_HOURS);
    focusMaxWarpInput.max = String(FOCUS_MAX_SUMMARY_TIME_WARP_MAX_HOURS);
    focusMaxWarpInput.step = '1';
    focusMaxWarpInput.value = String(focusMaxSummaryTimeWarpHours);
    focusMaxWarpInput.addEventListener('change', function () {
        const next = clampFocusMaxSummaryTimeWarpHours(focusMaxWarpInput.value);
        focusMaxSummaryTimeWarpHours = next;
        focusMaxWarpInput.value = String(next);
        logMessage('Focus max summary time warp: ' + next + ' game hours per day.');
    });
    focusMaxWarpRow.appendChild(focusMaxWarpInput);

    const focusMaxWarpSuffix = document.createElement('span');
    focusMaxWarpSuffix.className = 'habitrangevalue';
    focusMaxWarpSuffix.innerText = 'game hours';
    focusMaxWarpRow.appendChild(focusMaxWarpSuffix);

    optionsContent.appendChild(focusMaxWarpRow);

    const INTERFACE_THEME_STORAGE_KEY = 'muuguu_interface_theme';

    function normalizeInterfaceTheme(value) {
        return value === 'dark' ? 'dark' : 'light';
    }

    function readStoredInterfaceTheme() {
        try {
            return normalizeInterfaceTheme(
                localStorage.getItem(INTERFACE_THEME_STORAGE_KEY)
            );
        } catch (error) {
            return 'light';
        }
    }

    const DEUTSCHLAND_MODE_STORAGE_KEY = 'muuguu_deutschland_mode';

    function readStoredDeutschlandMode() {
        try {
            return localStorage.getItem(DEUTSCHLAND_MODE_STORAGE_KEY) === '1';
        } catch (error) {
            return false;
        }
    }

    // Deutschland mode swaps the UI font in both interface themes. The body
    // class is independent of the theme so light and dark share the setting.
    function applyDeutschlandMode(value) {
        const enabled = value === true;
        document.body.classList.toggle('deutschland-mode', enabled);
        document.body.dataset.deutschlandMode = enabled ? 'on' : 'off';
        return enabled;
    }

    function applyInterfaceTheme(value) {
        const theme = normalizeInterfaceTheme(value);
        document.body.classList.toggle('theme-dark', theme === 'dark');
        document.body.dataset.interfaceTheme = theme;
        applyDeutschlandMode(readStoredDeutschlandMode());
        if (typeof refreshActionButtons === "function") {
            refreshActionButtons(true);
        }
        return theme;
    }

    let interfaceTheme = applyInterfaceTheme(readStoredInterfaceTheme());

    const themeRow = document.createElement('label');
    themeRow.className = 'habitsetting themerow';
    themeRow.setAttribute(
        'data-tooltip',
        'Switch between the light and dark interface themes.'
    );

    const themeLabel = document.createElement('span');
    themeLabel.className = 'habitname';
    themeLabel.innerText = 'Interface theme:';
    themeRow.appendChild(themeLabel);

    const themeSelect = document.createElement('select');
    themeSelect.id = 'interfacetheme';
    themeSelect.className = 'habitselect interfacethemeselect';
    [['light', 'Light'], ['dark', 'Dark']].forEach(function (definition) {
        const option = document.createElement('option');
        option.value = definition[0];
        option.innerText = definition[1];
        themeSelect.appendChild(option);
    });
    themeSelect.value = interfaceTheme;
    themeSelect.addEventListener('change', function () {
        interfaceTheme = applyInterfaceTheme(themeSelect.value);
        try {
            localStorage.setItem(INTERFACE_THEME_STORAGE_KEY, interfaceTheme);
        } catch (error) {}
    });
    themeRow.appendChild(themeSelect);
    optionsContent.appendChild(themeRow);

    const deutschlandRow = document.createElement('label');
    deutschlandRow.className = 'habitsetting deutschlandrow';
    deutschlandRow.setAttribute(
        'data-tooltip',
        'Render the interface font as blackletter Fraktur. Works with both the light and dark interface themes.'
    );

    const deutschlandLabel = document.createElement('span');
    deutschlandLabel.className = 'habitname';
    deutschlandLabel.innerText = 'Deutschland mode:';
    deutschlandRow.appendChild(deutschlandLabel);

    const deutschlandToggle = document.createElement('input');
    deutschlandToggle.type = 'checkbox';
    deutschlandToggle.id = 'deutschlandmode';
    deutschlandToggle.checked = readStoredDeutschlandMode();
    deutschlandToggle.addEventListener('change', function () {
        try {
            localStorage.setItem(
                DEUTSCHLAND_MODE_STORAGE_KEY,
                deutschlandToggle.checked ? '1' : '0'
            );
        } catch (error) {}
        const enabled = applyDeutschlandMode(deutschlandToggle.checked);
        logMessage('Deutschland mode ' + (enabled ? 'enabled' : 'disabled') + '.');
    });
    deutschlandRow.appendChild(deutschlandToggle);
    optionsContent.appendChild(deutschlandRow);

    actionContent.appendChild(actionText);
    resourcePanel.appendChild(charState);
    charState.appendChild(playerNameInput);
    charState.appendChild(playerLevelText);
    playerNameInput.addEventListener("input", function () {
        player.name = playerNameInput.value.trim() || "You";
    });
    playerNameInput.addEventListener("blur", function () {
        if (!player.name) player.name = "You";
        playerNameInput.value = player.name;
    });
    charState.appendChild(hpBar);
    charState.appendChild(manaBar);
    charState.appendChild(staminaBar);
    charState.appendChild(expBar);
    charState.appendChild(hpBarText);
    charState.appendChild(manaBarText);
    charState.appendChild(staminaBarText);
    charState.appendChild(expBarText);
    resourcePanel.appendChild(leftSelector);
    leftSelector.appendChild(resourcesButton);
    leftSelector.appendChild(skillsButton);
    resourcePanel.appendChild(resourcesTab);
    resourcePanel.appendChild(skillsTab);

    
    //retarded resource taebl 
    function createChildElement(elementType, classname, innertext, id, parent, tooltip){
      if (checkExist(id)) return;

      const element = document.createElement(elementType);
      element.className = classname;
      element.innerText = innertext;
      element.id = id;
      document.getElementById(parent).appendChild(element);
      element.setAttribute('data-tooltip', tooltip);
    }
    function checkExist(elementId){
      return document.getElementById(elementId) !== null;
    }
    function decorateResearchNode(buttonId, iconClass, technology){
      const button = document.getElementById(buttonId);
      if (!button) return;

      const labelText = button.textContent;
      button.innerHTML = '';

      const icon = document.createElement('span');
      icon.className = 'research-node-icon';

      const technologyName = technology && technology.name ? technology.name : '';
      const subCategory = technology
        && String(technology.buttonId || '').indexOf('knowledge') === 0
          ? 'Knowledge'
          : 'Habits';
      const normalizedName = typeof normalizeItemImageName === 'function'
        ? normalizeItemImageName(technologyName)
        : String(technologyName).toLowerCase().replace(/[\s_-]+/g, '');

      const iconImage = document.createElement('img');
      iconImage.className = 'research-node-image';
      iconImage.src = 'images/science/' + subCategory + '/' + normalizedName + '.png';
      iconImage.alt = '';
      iconImage.width = 32;
      iconImage.height = 32;
      iconImage.addEventListener('error', function () {
        if (icon.querySelector('i')) return;
        iconImage.remove();
        const iconGlyph = document.createElement('i');
        iconGlyph.className = 'fa ' + iconClass;
        icon.appendChild(iconGlyph);
      });
      icon.appendChild(iconImage);

      const label = document.createElement('span');
      label.className = 'research-node-label';
      label.textContent = labelText;

      button.appendChild(icon);
      button.appendChild(label);

      const level = Number(technology && technology.level);
      button.dataset.level = String(Number.isFinite(level) ? level : 0);
      button.dataset.maxLevel = technology && Number.isFinite(Number(technology.maxLevel))
        ? String(technology.maxLevel)
        : '∞';
    }
    // Click-drag panning for a research tree. The tree itself is the scroll
    // container, so dragging only moves scrollLeft/scrollTop and the browser
    // clamps those to the content edges. A short threshold keeps ordinary
    // research clicks intact; after a real drag the following click is
    // swallowed in the capture phase before it reaches a research button.
    function setupResearchPanning(container){
      if (!container || container.dataset.researchPanBound === 'true') return;
      container.dataset.researchPanBound = 'true';

      const dragThreshold = 5;
      let pointerId = null;
      let startX = 0;
      let startY = 0;
      let startScrollLeft = 0;
      let startScrollTop = 0;
      let dragging = false;
      let suppressClick = false;

      function hasOverflow(){
        return container.scrollWidth > container.clientWidth + 1
          || container.scrollHeight > container.clientHeight + 1;
      }
      function updateCursor(){
        container.classList.toggle('can-pan', hasOverflow());
      }
      function endDrag(event){
        if (pointerId === null) return;
        if (event && event.pointerId !== pointerId) return;
        if (container.hasPointerCapture && container.hasPointerCapture(pointerId)) {
          container.releasePointerCapture(pointerId);
        }
        pointerId = null;
        dragging = false;
        container.classList.remove('panning');
        updateCursor();
      }

      container.addEventListener('pointerenter', updateCursor);
      container.addEventListener('pointerdown', function (event) {
        if (event.button !== 0) return;
        updateCursor();
        suppressClick = false;
        if (!hasOverflow()) return;
        // Native scrollbar drags are left to the browser.
        const box = container.getBoundingClientRect();
        if (event.clientX - box.left > container.clientWidth
            || event.clientY - box.top > container.clientHeight) return;
        pointerId = event.pointerId;
        startX = event.clientX;
        startY = event.clientY;
        startScrollLeft = container.scrollLeft;
        startScrollTop = container.scrollTop;
        dragging = false;
      });
      container.addEventListener('pointermove', function (event) {
        if (pointerId === null || event.pointerId !== pointerId) return;
        const dx = event.clientX - startX;
        const dy = event.clientY - startY;
        if (!dragging) {
          if (Math.abs(dx) < dragThreshold && Math.abs(dy) < dragThreshold) return;
          dragging = true;
          suppressClick = true;
          container.classList.add('panning');
          if (container.setPointerCapture) container.setPointerCapture(pointerId);
        }
        event.preventDefault();
        const maxLeft = Math.max(0, container.scrollWidth - container.clientWidth);
        const maxTop = Math.max(0, container.scrollHeight - container.clientHeight);
        container.scrollLeft = Math.max(0, Math.min(maxLeft, startScrollLeft - dx));
        container.scrollTop = Math.max(0, Math.min(maxTop, startScrollTop - dy));
      });
      container.addEventListener('pointerup', endDrag);
      container.addEventListener('pointercancel', endDrag);
      window.addEventListener('pointerup', endDrag);
      window.addEventListener('pointercancel', endDrag);
      window.addEventListener('blur', function () { endDrag(); });
      window.addEventListener('resize', updateCursor);
      container.addEventListener('dragstart', function (event) {
        if (hasOverflow()) event.preventDefault();
      });
      container.addEventListener('click', function (event) {
        if (!suppressClick) return;
        suppressClick = false;
        event.preventDefault();
        event.stopPropagation();
      }, true);
    }
    function getResourceCategory(resource){
      const definition = RESOURCE_DEFS[resource.id];
      return definition ? definition.category : null;
    }
    function isFoodResource(resource){
      return getResourceCategory(resource) === RESOURCE_CATEGORIES.Food;
    }
    function isRawResource(resource){
      return getResourceCategory(resource) === RESOURCE_CATEGORIES.Raw;
    }
    function isIntermediateResource(resource){
      return getResourceCategory(resource) === RESOURCE_CATEGORIES.Intermediate;
    }
    function isMushroomResource(resource){
      return !!resource
        && typeof MUSHROOM_RESOURCE_IDS !== 'undefined'
        && MUSHROOM_RESOURCE_IDS.indexOf(resource.id) !== -1;
    }
    function isFruitResource(resource){
      return !!resource
        && typeof FRUIT_RESOURCE_IDS !== 'undefined'
        && FRUIT_RESOURCE_IDS.indexOf(resource.id) !== -1;
    }
    function isNutResource(resource){
      return !!resource
        && typeof NUT_RESOURCE_IDS !== 'undefined'
        && NUT_RESOURCE_IDS.indexOf(resource.id) !== -1;
    }
    function getHerbDefinitionForResource(resource){
      return resource && typeof getHerbDefinition === 'function'
        ? getHerbDefinition(resource.id)
        : null;
    }
    function isEdibleHerbResource(resource){
      const herb = getHerbDefinitionForResource(resource);
      return !!herb && typeof HERB_USE !== 'undefined' && herb.use === HERB_USE.Edible;
    }
    function isMedicalHerbResource(resource){
      const herb = getHerbDefinitionForResource(resource);
      return !!herb && typeof HERB_USE !== 'undefined' && herb.use === HERB_USE.Medical;
    }
    function isSpiceHerbResource(resource){
      const herb = getHerbDefinitionForResource(resource);
      return !!herb && typeof HERB_USE !== 'undefined' && herb.use === HERB_USE.Spice;
    }
    function isAlchemyHerbResource(resource){
      const herb = getHerbDefinitionForResource(resource);
      return !!herb && typeof HERB_USE !== 'undefined'
        && (herb.use === HERB_USE.Alchemical || herb.use === HERB_USE.Magical);
    }
    function isVegetableFoodResource(resource){
      return !!resource && typeof isVegetableResource === 'function'
        && isVegetableResource(resource.id);
    }
    function isCropFoodResource(resource){
      return !!resource && typeof isCropResource === 'function'
        && isCropResource(resource.id);
    }
    function isFlourFoodResource(resource){
      return !!resource && typeof isFlourResource === 'function'
        && isFlourResource(resource.id);
    }
    function getResourceTree(){
      let tree = document.getElementById('resourcetree');
      if (tree) return tree;

      tree = document.createElement('ul');
      tree.id = 'resourcetree';
      tree.className = 'tree resource-tree';
      resourcesTab.appendChild(tree);
      return tree;
    }
    function ensureResourceBranch(parentId, branchId, label, tooltip){
      const existingBranch = document.getElementById(branchId);
      if (existingBranch) return document.getElementById(branchId + '-items');

      const branch = document.createElement('li');
      branch.id = branchId;
      branch.className = 'resource-branch open';
      branch.setAttribute('data-tooltip', tooltip);

      const link = document.createElement('a');
      link.href = '#';
      link.innerText = label;
      link.setAttribute('data-tooltip', tooltip);

      const items = document.createElement('ul');
      items.id = branchId + '-items';
      items.className = 'resource-items';

      branch.appendChild(link);
      branch.appendChild(items);
      document.getElementById(parentId).appendChild(branch);
      return items;
    }
    function getFoodResourceContainer(resource){
      getResourceTree();
      ensureResourceBranch('resourcetree', 'raw-food', 'raw food', "The gordon says: IT'S A RAW!!!");
      // Fixed branch order under Raw food, regardless of which resources
      // happen to be visible. Empty branches are hidden by the tree updater.
      ensureResourceBranch('raw-food-items', 'berries', 'Berries', 'Mmmmm berries...');
      ensureResourceBranch('raw-food-items', 'mushrooms', 'Mushrooms', 'Edible mushrooms and other forest finds');
      ensureResourceBranch('raw-food-items', 'nuts', 'Nuts', 'Nuts and seeds from nut trees');
      ensureResourceBranch('raw-food-items', 'fruits', 'Fruits', 'Fruits from fruit trees');
      ensureResourceBranch('raw-food-items', 'meat', 'Meat', 'Fresh meat from creatures');
      ensureResourceBranch('raw-food-items', 'eggs', 'Eggs', 'Eggs gathered from bird nests');
      ensureResourceBranch('raw-food-items', 'jelly', 'Jelly', 'Wobbly edible jelly');
      ensureResourceBranch('raw-food-items', 'fish', 'Fish', 'Fresh catches from seas, rivers and lakes');
      ensureResourceBranch('fish-items', 'fish-sea', 'Sea Fish', 'Salt-water fish and marine life');
      ensureResourceBranch('fish-items', 'fish-river', 'River Fish', 'Fish that live in flowing rivers');
      ensureResourceBranch('fish-items', 'fish-lake', 'Lake Fish', 'Fresh-water fish found outside the sea');
      ensureResourceBranch('fish-items', 'fish-shellfish', 'Shellfish', 'Crabs, molluscs and other invertebrates');
      ensureResourceBranch('fish-items', 'fish-beasts', 'Sea Beasts', 'Whales, sharks and other giants of the sea');
      ensureResourceBranch('raw-food-items', 'food-herbs', 'herbs', 'Edible wild herbs gathered with Forage');

      if (isMushroomResource(resource)) return document.getElementById('mushrooms-items');
      if (isNutResource(resource)) return document.getElementById('nuts-items');
      if (isFruitResource(resource)) return document.getElementById('fruits-items');
      if (resource && RESOURCE_DEFS[resource.id] && RESOURCE_DEFS[resource.id].meat) {
        return document.getElementById('meat-items');
      }
      if (resource && RESOURCE_DEFS[resource.id] && RESOURCE_DEFS[resource.id].fish) {
        const fishCategory = RESOURCE_DEFS[resource.id].fishCategory;
        return document.getElementById('fish-' + fishCategory + '-items');
      }
      if (resource && resource.id === RESOURCE_IDS.JELLY) return document.getElementById('jelly-items');
      if (resource && resource.id === RESOURCE_IDS.EGG) return document.getElementById('eggs-items');
      if (isEdibleHerbResource(resource)) return document.getElementById('food-herbs-items');
      return document.getElementById('berries-items');
    }
    function getRawResourceContainer(resource){
      getResourceTree();
      ensureResourceBranch('resourcetree', 'raw-resources', 'raw resources', 'Raw unedible things to find');
      ensureResourceBranch('raw-resources-items', 'nature-resources', 'nature resources', 'Your local treasury from nature');
      ensureResourceBranch('nature-resources-items', 'vegetables', 'Vegetables', 'Vegetables grown in gardens and wild patches');
      ensureResourceBranch('nature-resources-items', 'crops', 'Crops', 'Grain and field crops');
      ensureResourceBranch('raw-resources-items', 'gemstones', 'Gemstones', 'Raw gemstones with dormant item bonuses');
      ensureResourceBranch('raw-resources-items', 'wild-herbs', 'herbs', 'Medical and spice herbs gathered with Forage');
      ensureResourceBranch('wild-herbs-items', 'medicinal-herbs', 'medicinal', 'Healing herbs used by herbalists');
      ensureResourceBranch('wild-herbs-items', 'spice-herbs', 'spices', 'Aromatic herbs for cooking');

      if (resource && RESOURCE_DEFS[resource.id] && RESOURCE_DEFS[resource.id].gemstone) {
        return document.getElementById('gemstones-items');
      }
      if (isVegetableFoodResource(resource)) return document.getElementById('vegetables-items');
      if (isCropFoodResource(resource)) return document.getElementById('crops-items');
      if (isMedicalHerbResource(resource)) return document.getElementById('medicinal-herbs-items');
      if (isSpiceHerbResource(resource)) return document.getElementById('spice-herbs-items');
      return document.getElementById('nature-resources-items');
    }
    function getIntermediateResourceContainer(resource){
      getResourceTree();
      ensureResourceBranch('resourcetree', 'intermediate-resources', 'Intermediate', 'Processed and intermediate resources');
      ensureResourceBranch('intermediate-resources-items', 'masonry', 'Masonry', 'Sand, clay and mortar for construction');
      ensureResourceBranch('intermediate-resources-items', 'smithing', 'smithing', 'Heat units and refined metal bars for smithing');
      ensureResourceBranch('intermediate-resources-items', 'cooking', 'Cooking', 'Flour and other cooking intermediates');
      ensureResourceBranch('cooking-items', 'flour', 'Flour', 'Stone-ground flour made with a Big Grinding stone');
      ensureResourceBranch('cooking-items', 'oil', 'Oil', 'Cold-pressed oils from seeds and olives');
      ensureResourceBranch('cooking-items', 'spices', 'Spices', 'Ground and blended spices made in the kitchen');
      ensureResourceBranch('cooking-items', 'sweets', 'Sweets', 'Maple sirup and sugar from sweet plants');
      ensureResourceBranch('intermediate-resources-items', 'wizardy', 'Wizardy', 'Arcane and spirit remains');
      ensureResourceBranch('wizardy-items', 'mob-spirit', 'Mob spirit', 'Spirit drops from slain mobs');
      ensureResourceBranch('wizardy-items', 'chrono', 'Chrono', 'Clockwork gears and time distilled from skipped moments');
      ensureResourceBranch('wizardy-items', 'books', 'Books', 'Paper and other bookmaking materials');
      if (resource && RESOURCE_DEFS[resource.id] && RESOURCE_DEFS[resource.id].books) {
        return document.getElementById('books-items');
      }
      if (resource && RESOURCE_DEFS[resource.id] && RESOURCE_DEFS[resource.id].chrono) {
        return document.getElementById('chrono-items');
      }
      if (resource && (resource.id === RESOURCE_IDS.MAPLE_SIRUP
          || resource.id === RESOURCE_IDS.SUGAR)) {
        return document.getElementById('sweets-items');
      }
      if (isFlourFoodResource(resource)) {
        return document.getElementById('flour-items');
      }
      if (resource && RESOURCE_DEFS[resource.id] && RESOURCE_DEFS[resource.id].oil) {
        return document.getElementById('oil-items');
      }
      if (resource && RESOURCE_DEFS[resource.id] && RESOURCE_DEFS[resource.id].spice) {
        return document.getElementById('spices-items');
      }
      if (resource && typeof SMITHING_RESOURCE_IDS !== 'undefined'
          && SMITHING_RESOURCE_IDS.indexOf(resource.id) !== -1) {
        return document.getElementById('smithing-items');
      }
      if (resource && resource.id === RESOURCE_IDS.MORTAR) {
        return document.getElementById('masonry-items');
      }
      if (resource && (resource.id === RESOURCE_IDS.SHAFTS
          || resource.id === RESOURCE_IDS.HANDLES
          || resource.id === RESOURCE_IDS.WOODEN_PLANK
          || resource.id === RESOURCE_IDS.WOODEN_BEAMS
          || resource.id === RESOURCE_IDS.WOODEN_GEARS)) {
        return ensureResourceBranch('intermediate-resources-items', 'carpentry', 'carpentry', 'Shafts, handles, planks, beams, gears and other carpentry materials');
      }
      if (resource && RESOURCE_DEFS[resource.id] && RESOURCE_DEFS[resource.id].mobSpirit) {
        return document.getElementById('mob-spirit-items');
      }
      if (resource && (resource.id === RESOURCE_IDS.ASH
        || resource.id === RESOURCE_IDS.SPIRIT_ASPIC
        || resource.id === RESOURCE_IDS.QUICK_LIME
        || resource.id === RESOURCE_IDS.SAWDUST)) {
        return ensureResourceBranch('intermediate-resources-items', 'alchemy', 'alchemy', 'Ash, sawdust and other alchemical materials');
      }
      ensureResourceBranch('intermediate-resources-items', 'herbs', 'herbs', 'Alchemical and magical herbs gathered with Forage');
      ensureResourceBranch('herbs-items', 'herbs-alchemy', 'alchemy', 'Alchemical and magical herb reagents');
      if (isAlchemyHerbResource(resource)) return document.getElementById('herbs-alchemy-items');
      return ensureResourceBranch('intermediate-resources-items', 'tailoring', 'tailoring', 'Fibers and other tailoring materials');
    }
    function getResourceContainer(resource){
      if (isVegetableFoodResource(resource) || isCropFoodResource(resource)) {
        return getRawResourceContainer(resource);
      }
      if (isFlourFoodResource(resource)) return getIntermediateResourceContainer(resource);
      if (resource && resource.id === RESOURCE_IDS.MAPLE_SIRUP) {
        return getIntermediateResourceContainer(resource);
      }
      if (isFoodResource(resource)) return getFoodResourceContainer(resource);
      if (isRawResource(resource)) return getRawResourceContainer(resource);
      if (isIntermediateResource(resource)) return getIntermediateResourceContainer(resource);
      return null;
    }
    function getResourceItemId(resource){
      // "Fertile Soil" contains a space, which is not valid in an element id.
      return 'resource-' + String(resource.name).replace(/\s+/g, '-');
    }
    function formatResourceQuality(resource){
      const quality = Number.isFinite(resource.quality)
        ? resource.quality
        : RESOURCE_DEFAULT_QUALITY;
      return round2(quality);
    }
    function formatResourceAmountForDisplay(resource){
      const amount = Number(resource && resource.amount) || 0;
      // Tempus accrues in tiny fractions (0.001 per skipped game hour), so a
      // two-decimal resource counter would hide the whole first hour.
      if (resource && resource.id === RESOURCE_IDS.TEMPUS) {
        return String(Math.round(amount * 1000) / 1000);
      }
      // Sawdust trickles in by fractions of a plank; a two-decimal counter
      // would show zero until a noticeable pile has built up.
      if (resource && resource.id === RESOURCE_IDS.SAWDUST) {
        return String(Math.round(amount * 10000) / 10000);
      }
      return String(round2(amount));
    }
    function renderResource(resource){
      const container = getResourceContainer(resource);
      if (!container) return;

      const itemId = getResourceItemId(resource);
      let item = document.getElementById(itemId);
      if (!item) {
        item = document.createElement('li');
        item.id = itemId;
        item.className = 'resource-item';
        container.appendChild(item);
      }

      let label = item.querySelector('.resource-name');
      if (!label) {
        label = document.createElement('span');
        label.className = 'resource-name';
        item.appendChild(label);
      }
      renderItemImage(item, resource.name);
      label.innerText = resource.name + ' Q' + formatResourceQuality(resource) + ' x:' + formatResourceAmountForDisplay(resource) + resource.unitType;

      const definition = RESOURCE_DEFS[resource.id];
      const gemLines = [];
      if (definition && definition.gemstone) {
        const rarityDefinition = typeof ITEM_RARITY_DEFS !== 'undefined'
          ? ITEM_RARITY_DEFS[definition.gemRarity]
          : null;
        gemLines.push('Gemstone rarity: ' + (rarityDefinition
          ? rarityDefinition.label
          : definition.gemRarity));
        gemLines.push('Item quality: Q' + round2(definition.gemQuality));
        const gemProperties = Array.isArray(definition.gemProperties)
          ? definition.gemProperties
          : [];
        if (gemProperties.length) {
          gemLines.push('Dormant item bonuses:');
          gemProperties.forEach(function (property) {
            const label = typeof getItemPropertyLabel === 'function'
              ? getItemPropertyLabel(property)
              : String(property.key);
            gemLines.push('<span class="itemproperty">' + label + '</span>');
          });
        } else {
          gemLines.push('Dormant item bonuses: none');
        }
      }
      const foodLines = [];
      const herb = getHerbDefinitionForResource(resource);
      const plant = typeof getPlantDefinition === 'function'
        ? getPlantDefinition(resource.id)
        : null;
      const herbLines = [];
      if (herb) {
        herbLines.push('Herb: ' + herb.useLabel);
        const biomeNames = typeof getHerbBiomeNames === 'function'
          ? getHerbBiomeNames(herb)
          : [];
        if (biomeNames.length) {
          herbLines.push('Biomes: ' + biomeNames.join(', '));
        }
        herbLines.push(
          'Tile temperature: ' + round2(herb.tempMin)
          + ' .. ' + round2(herb.tempMax)
        );
      }
      if (plant) {
        herbLines.push(plant.kind === 'crop' ? 'Crop' : 'Vegetable');
        const biomeNames = typeof getPlantBiomeNames === 'function'
          ? getPlantBiomeNames(plant)
          : [];
        if (biomeNames.length) {
          herbLines.push('Biomes: ' + biomeNames.join(', '));
        }
        herbLines.push(
          'Tile temperature: ' + round2(plant.tempMin)
          + ' .. ' + round2(plant.tempMax)
        );
        if (plant.humidityMin > -2 || plant.humidityMax < 2) {
          herbLines.push(
            'Tile humidity: ' + round2(plant.humidityMin)
            + ' .. ' + round2(plant.humidityMax)
          );
        }
      }
      const resourceTags = typeof getResourceTags === 'function'
        ? getResourceTags(resource.id)
        : [];
      if (resourceTags.length) {
        herbLines.push('Tags: ' + resourceTags.join(', '));
      }
      if (definition && definition.RestoresHunger) {
        foodLines.push('RestoresHunger: Yes');
        if (typeof getResourceHungerRestorePerUnit === 'function') {
          const hungerRestore = getResourceHungerRestorePerUnit(resource.id);
          if (hungerRestore > 0) {
            foodLines.push('Hunger restore: ' + round2(hungerRestore) + ' per unit');
          }
        }
        if (typeof getResourceHungerRestoreForQuality === 'function') {
          foodLines.push(
            'Base hunger per unit (Q1/Q10/Q100): '
            + round2(getResourceHungerRestoreForQuality(resource.id, 1, false))
            + ' / '
            + round2(getResourceHungerRestoreForQuality(resource.id, 10, false))
            + ' / '
            + round2(getResourceHungerRestoreForQuality(resource.id, 100, false))
          );
        }
        const tastymeter = Number(definition.Tastymeter);
        if (Number.isFinite(tastymeter)) {
          foodLines.push('Tastymeter: ' + round2(tastymeter) + '/10');
        }
        if (definition.fish) {
          foodLines.push('Fishing difficulty: '
            + round2(Number(definition.fishDifficulty) || 1));
          foodLines.push('Size: '
            + round2(Number(definition.fishSize) || 1) + ' kg');
        }
        const statName = typeof getFoodStatBindingName === "function"
          ? getFoodStatBindingName(resource.id)
          : null;
        if (statName) {
          const quality = Number.isFinite(resource.quality) && resource.quality > 0
            ? resource.quality
            : RESOURCE_DEFAULT_QUALITY;
          foodLines.push(
            'Restores potential: ' + statName
            + ' (+' + round2(1 + quality / 10) + ' per unit)'
          );
        }
      } else if (herb) {
        const statName = typeof getFoodStatBindingName === "function"
          ? getFoodStatBindingName(resource.id)
          : null;
        if (statName) {
          herbLines.push('Potential affinity: ' + statName);
        }
      }
      const explicitBonuses = definition && definition.potentialBonuses;
      if (explicitBonuses && typeof explicitBonuses === 'object') {
        const quality = Number.isFinite(resource.quality) && resource.quality > 0
          ? resource.quality
          : RESOURCE_DEFAULT_QUALITY;
        Object.keys(explicitBonuses).forEach(function (statKey) {
          const value = Number(explicitBonuses[statKey]);
          if (!Number.isFinite(value) || value <= 0) return;
          foodLines.push(
            'Dish bonus: ' + describeItemStat(
              statKey,
              value * (1 + quality / 10)
            )
          );
        });
      }
      item.setAttribute(
        'data-tooltip',
        resource.description
        + (gemLines.length ? '<br>' + gemLines.join('<br>') : '')
        + (herbLines.length ? '<br>' + herbLines.join('<br>') : '')
        + (foodLines.length ? '<br>' + foodLines.join('<br>') : '')
      );
      item.hidden = false;
    }
    function hideResourceItem(resource){
      const item = document.getElementById(getResourceItemId(resource));
      if (item) item.hidden = true;
    }
    function updateResourceBranchVisibility(branch){
      const items = document.getElementById(branch.id + '-items');
      if (!items) {
        branch.hidden = true;
        return false;
      }

      let hasVisibleItems = false;
      for (const child of items.children) {
        if (child.classList.contains('resource-branch')) {
          const childVisible = updateResourceBranchVisibility(child);
          child.hidden = !childVisible;
          if (childVisible) hasVisibleItems = true;
        } else if (child.classList.contains('resource-item') && !child.hidden) {
          hasVisibleItems = true;
        }
      }
      branch.hidden = !hasVisibleItems;
      return hasVisibleItems;
    }
    function updateResourceTreeVisibility(){
      const tree = getResourceTree();
      for (const branch of tree.children) {
        if (branch.classList.contains('resource-branch')) updateResourceBranchVisibility(branch);
      }
    }
    function renderResourceBranches(){
      getFoodResourceContainer();
      getRawResourceContainer();
      getIntermediateResourceContainer();
    }
    function renderResources(){
      renderResourceBranches();
      for (const resource of Object.values(resources)) {
        if (resource.amount > 0) {
          renderResource(resource);
        } else {
          hideResourceItem(resource);
        }
      }
      updateResourceTreeVisibility();
    }
  renderResources();
//    stupidResConstructor('ul', 'res', 'test', 'testtab', 'rawfoodtab', "WHOA TUULTIP");
    //    stupidResConstructor('ul', 'res', 'test', 'testtab', 'rawfoodtab', "WHOA TUULTIP");



    ////default TIPS
    document.getElementById('actiontab').setAttribute('data-tooltip', 'ACTIONS. take a proper job and change the world here');
    document.getElementById('chartab').setAttribute('data-tooltip', 'Your equipment and inventory.');
    document.getElementById('maptab').setAttribute('data-tooltip', 'THE MAP! DIRECTLY STOLEN FROM DORA!!!');
    document.getElementById('researchtab').setAttribute('data-tooltip', 'Discover new knowledge here');
    document.getElementById('habitstab').setAttribute('data-tooltip', 'Your habits and focus');
    document.getElementById('crafttab').setAttribute('data-tooltip', 'Just make your garbage more complicated here');
    document.getElementById('buildtab').setAttribute('data-tooltip', 'UNABLE TO COMPLY THE BULDING IN PROGRESS. UNABLE TO COMPLY THE BULDING IN PROGRESS. UNABLE TO COMPLY THE BULDING IN PROGRESS. UNABLE TO COMPLY THE BULDING IN PROGRESS. ');
    document.getElementById('optionstab').setAttribute('data-tooltip', 'Save and load your progress.');
    document.getElementById('optionsplace').setAttribute('data-tooltip', 'Game options');
    document.getElementById('resbutton').setAttribute('data-tooltip', 'The palace if your stuff. Sanctuary of garbage');
    document.getElementById('skillsbutton').setAttribute('data-tooltip', 'Faster, Smarter, Stronger...');
    document.getElementById('hpbartext').setAttribute('data-tooltip', 'Your Health status. Not mental Health of course.');
    document.getElementById('manabartext').setAttribute('data-tooltip', 'This shows your spirit fullness... or emptyness.');
    document.getElementById('staminabartext').setAttribute('data-tooltip', 'Try the way to deal with all workforce you have.');
    document.getElementById('expbartext').setAttribute('data-tooltip', 'Just progress it.');
function getSkillGroup(skillName){
    return CORE_STAT_NAMES.includes(skillName) ? "stat" : "skill";
}
function getSkillBarKey(skillName){
    const aliases = {
        Vitality: "vit",
        Perception: "per",
        // The displayed name of the `jewerly` skill uses the other spelling;
        // without this alias updateSkillGUI would create a duplicate bar.
        Jewelry: "jewerly",
        Jewerly: "jewerly",
    };
    return aliases[skillName] || String(skillName).toLowerCase().replace(/\s+/g, "");
}
function getSkillGroupIndex(skillGroup){
    return Array.from(skillsTab.children).filter(function (element) {
        return element.dataset.skillGroup === skillGroup;
    }).length;
}
function getSkillBarColorClass(skillGroup, groupIndex){
    if (skillGroup === "stat") {
        return groupIndex % 2 === 0 ? "skillsbar-even" : "skillsbar-odd";
    }
    return groupIndex % 2 === 0 ? "skillsbar-skill-even" : "skillsbar-skill-odd";
}
function ensureSkillsDivider(){
    if (document.getElementById('skillsdivider')) return;

    const divider = document.createElement('div');
    divider.id = 'skillsdivider';
    divider.className = 'skills-divider';
    divider.innerText = '꧁≋⌇〜⋆⌁⤳✧⌁〜〜⌁⤳〜⋆≋⌇꧂';

    // Categories wrap every skill row, so the divider sits before the whole
    // category block; fall back to the first loose skill row for old states.
    const categories = document.getElementById('skillcategories');
    if (categories) {
        skillsTab.insertBefore(divider, categories);
        return;
    }
    const firstSkill = Array.from(skillsTab.children).find(function (element) {
        return element.dataset.skillGroup === "skill";
    });
    skillsTab.insertBefore(divider, firstSkill || null);
}

// Skill categories live in deepjs/classes.js (SKILL_CATEGORIES). Keys missing
// from the map land in a trailing "Other" section instead of disappearing.
const SKILL_FALLBACK_CATEGORY = Object.freeze({
    id: "other",
    name: "Other",
    skills: [],
});

function getSkillCategoryDefinition(skillKey) {
    if (typeof SKILL_CATEGORIES !== "undefined") {
        for (let index = 0; index < SKILL_CATEGORIES.length; index++) {
            const category = SKILL_CATEGORIES[index];
            if (category.skills.indexOf(skillKey) !== -1) return category;
        }
    }
    return SKILL_FALLBACK_CATEGORY;
}

function getSkillCategoryIndex(skillKey) {
    const category = getSkillCategoryDefinition(skillKey);
    if (!category || !category.skills) return -1;
    return category.skills.indexOf(skillKey);
}

const collapsedSkillCategories = Object.create(null);

function applySkillCategoryCollapsed(section, title, key, name, collapsed) {
    collapsedSkillCategories[key] = !!collapsed;
    section.classList.toggle('collapsed', !!collapsed);
    title.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
    title.setAttribute('data-tooltip',
        'Click to hide/show ' + name + ' skills.');
}

function createSkillCategoryTitle(section, category) {
    const title = document.createElement('div');
    title.className = 'skillcategorytitle skillcollapsible';
    title.innerText = category.name;
    title.setAttribute('role', 'button');
    title.setAttribute('tabindex', '0');

    const toggle = function () {
        applySkillCategoryCollapsed(
            section,
            title,
            category.id,
            category.name,
            !section.classList.contains('collapsed')
        );
    };

    title.addEventListener('click', toggle);
    title.addEventListener('keydown', function (event) {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        toggle();
    });

    applySkillCategoryCollapsed(
        section,
        title,
        category.id,
        category.name,
        !!collapsedSkillCategories[category.id]
    );
    return title;
}

function createSkillCategorySection(category) {
    const section = document.createElement('div');
    section.className = 'skillcategory';
    section.id = 'skillcategory-' + category.id;
    // Categories stay out of the layout until a skill is actually shown in
    // them, so a fresh character does not see empty headings.
    section.hidden = true;

    section.appendChild(createSkillCategoryTitle(section, category));

    const content = document.createElement('div');
    content.className = 'skillcategorycontent';
    content.id = 'skillcategorycontent-' + category.id;
    section.appendChild(content);
    return section;
}

function ensureSkillCategories() {
    let container = document.getElementById('skillcategories');
    if (container) return container;

    container = document.createElement('div');
    container.className = 'skillcategories';
    container.id = 'skillcategories';
    skillsTab.appendChild(container);

    if (typeof SKILL_CATEGORIES !== 'undefined') {
        SKILL_CATEGORIES.forEach(function (category) {
            container.appendChild(createSkillCategorySection(category));
        });
    }
    return container;
}

function getSkillCategoryContent(skillKey) {
    const category = getSkillCategoryDefinition(skillKey);
    if (!category) return null;

    const container = ensureSkillCategories();
    let section = document.getElementById('skillcategory-' + category.id);
    if (!section) {
        // Unknown skills (or a future category added late) go last.
        section = createSkillCategorySection(category);
        container.appendChild(section);
    }
    section.hidden = false;
    return document.getElementById('skillcategorycontent-' + category.id);
}

function getSkillRowKey(row) {
    return String(row && row.id ? row.id : '').replace(/^skillsplace/, '');
}

// Bars can be created in any order (level-ups, save restores, old saves), so
// every insertion keeps the original within-category order from the map.
function insertSkillBarInCategory(content, skillPlace, skillKey) {
    const newIndex = getSkillCategoryIndex(skillKey);
    if (newIndex < 0) {
        content.appendChild(skillPlace);
        return;
    }

    const rows = Array.prototype.slice.call(content.querySelectorAll('.skillsbar'));
    for (let index = 0; index < rows.length; index++) {
        const row = rows[index];
        const rowIndex = getSkillCategoryIndex(getSkillRowKey(row));
        if (rowIndex === -1 || rowIndex > newIndex) {
            content.insertBefore(skillPlace, row);
            return;
        }
    }
    content.appendChild(skillPlace);
}

function refreshSkillCategoryStripes(content) {
    if (!content) return;
    Array.prototype.forEach.call(content.querySelectorAll('.skillsbar'), function (row, index) {
        row.classList.remove('skillsbar-skill-even', 'skillsbar-skill-odd');
        row.classList.add(index % 2 === 0 ? 'skillsbar-skill-even' : 'skillsbar-skill-odd');
    });
}

const SKILL_DISPLAY_NAMES = Object.freeze({
    focus: "Focus",
    athletics: "Athletics",
    meditation: "Meditation",
    tactics: "Tactics",
    anatomy: "Anatomy",
    dodging: "Dodging",
    bullseye: "BullsEye",
    axechopping: "Axe chopping",
    swordsswingin: "Swords swingin",
    knifesstabbing: "Knifes stabbing",
    spearsspooning: "Spears spooning",
    brawlbaps: "Brawl Baps",
    hammerscrushworks: "Hammers crushworks",
    dodgedancing: "Dodge dancing",
    critomancy: "Critomancy",
    spiritspeak: "Spirit speak",
    callofnature: "Call Of Nature",
    digestomancy: "Digestomancy",
    manaspanking: "ManaSpanking",
    hacking: "Hacking",
    fishing: "Fishing",
    farming: "Farming",
    bookscraft: "BooksCraft",
    social: "Social",
    jewerly: "Jewelry",
    wizardy: "Wizardy",
    alchemy: "Alchemy",
    masonry: "Masonry",
    pottery: "Pottery",
    architecture: "Architecture",
    digging: "Digging",
    lumberjack: "Lumberjack",
    mining: "Mining",
    smithing: "Smithing",
    clockworks: "Clockworks",
    cooking: "Cooking",
    milling: "Milling",
});

function createSkillBar(skillName){
    const skillKey = getSkillBarKey(skillName);
    if (document.getElementById('skillsplace' + skillKey)) return;
    const displayName = SKILL_DISPLAY_NAMES[skillKey] || skillName;

    const skillPlace = document.createElement('div');
    const skillBarBackground = document.createElement('div');
    const skillBar = document.createElement('div');
    const skillGroup = getSkillGroup(skillKey);
    const groupIndex = getSkillGroupIndex(skillGroup);

    skillBar.className = "statprogressbar";
    skillBarBackground.className = "statprogress";
    skillPlace.className = "skillsbar " + getSkillBarColorClass(skillGroup, groupIndex);
    skillPlace.id = 'skillsplace' + skillKey;
    skillPlace.dataset.skillGroup = skillGroup;
    skillBarBackground.id = 'skillbarback' + skillKey;
    skillBar.id = 'skillbar' + skillKey;
    skillPlace.innerText = displayName;
    skillBar.innerHTML = "\200";
    const skillParent = skillGroup === "skill"
        ? getSkillCategoryContent(skillKey)
        : null;
    if (skillGroup === "skill") ensureSkillsDivider();
    if (skillParent) {
        insertSkillBarInCategory(skillParent, skillPlace, skillKey);
    } else {
        skillsTab.appendChild(skillPlace);
    }
    skillPlace.appendChild(skillBarBackground);
    skillBarBackground.appendChild(skillBar);
    // Stripe rows by their position inside the category, no matter in which
    // order the bars were created (level-ups, save restore, old saves).
    refreshSkillCategoryStripes(skillParent);
    // Power sections always stay at the bottom, below every skill.
    moveToolPowersToEnd();
}
function createToolPowerRow(type) {
    const definition = ITEM_TOOL_POWER_TYPES[type];
    if (!definition) return;

    const row = document.createElement('div');
    row.className = 'toolpower-row';
    row.id = 'toolpower-' + type;
    row.setAttribute(
        'data-tooltip',
        'Highest ' + definition.label + ' among your carried and equipped items.'
    );

    const label = document.createElement('span');
    label.className = 'toolpower-label';
    label.innerText = definition.label;

    const value = document.createElement('span');
    value.className = 'toolpower-value';
    value.innerText = '0';

    row.appendChild(label);
    row.appendChild(value);
    skillsTab.appendChild(row);
}

function createToolPowerSection() {
    // Loading a save rebuilds the skills tab, so this function must be safe to
    // call again without duplicating the section.
    if (document.querySelector('.toolpowers-title')) return;

    const title = document.createElement('div');
    title.className = 'toolpowers-title';
    title.innerText = 'Tool powers';
    skillsTab.appendChild(title);

    Object.keys(ITEM_TOOL_POWER_TYPES).forEach(function (type) {
        createToolPowerRow(type);
    });
    moveToolPowersToEnd();
}

function createHousePowerRow(type) {
    const definition = HOUSE_POWER_TYPES[type];
    if (!definition) return;

    const row = document.createElement('div');
    row.className = 'housepower-row';
    row.id = 'housepower-' + type;
    row.setAttribute(
        'data-tooltip',
        'Total ' + definition.label + ' from completed buildings on the current tile.'
    );

    const label = document.createElement('span');
    label.className = 'housepower-label';
    label.innerText = definition.label;

    const value = document.createElement('span');
    value.className = 'housepower-value';
    value.innerText = '0';

    row.appendChild(label);
    row.appendChild(value);
    skillsTab.appendChild(row);
}

function createHousePowerSection() {
    // build.js loads after this file, so the section appears once the house
    // power definitions are available. It must also be safe to rebuild after
    // loading a save.
    if (typeof HOUSE_POWER_TYPES === 'undefined') return false;
    if (document.querySelector('.housepowers-title')) return true;

    const title = document.createElement('div');
    title.className = 'housepowers-title';
    title.innerText = 'House Powers';
    skillsTab.appendChild(title);

    Object.keys(HOUSE_POWER_TYPES).forEach(function (type) {
        createHousePowerRow(type);
    });
    moveToolPowersToEnd();
    return true;
}

// Skill bars are created and appended as skills level up, so the power
// sections can end up above them. Move Tool powers first and House Powers
// immediately after it, below every skill.
function moveToolPowersToEnd() {
    const toolTitle = skillsTab.querySelector('.toolpowers-title');
    const houseTitle = skillsTab.querySelector('.housepowers-title');
    if (!toolTitle && !houseTitle) return;

    const nodes = [];
    if (toolTitle) nodes.push(toolTitle);
    nodes.push.apply(
        nodes,
        Array.prototype.slice.call(skillsTab.querySelectorAll('.toolpower-row'))
    );
    if (houseTitle) nodes.push(houseTitle);
    nodes.push.apply(
        nodes,
        Array.prototype.slice.call(skillsTab.querySelectorAll('.housepower-row'))
    );

    nodes.forEach(function (node) {
        skillsTab.appendChild(node);
    });
}

function updateCharacterPowerGUI() {
    if (typeof HOUSE_POWER_TYPES !== 'undefined' && typeof createHousePowerSection === 'function') {
        createHousePowerSection();
    }

    if (typeof ITEM_TOOL_POWER_TYPES !== 'undefined') {
        Object.keys(ITEM_TOOL_POWER_TYPES).forEach(function (type) {
            const power = typeof getCharacterToolPower === 'function'
                ? getCharacterToolPower(type)
                : 0;
            // round2 is declared in engine.js, which loads after this file.
            const rounded = Math.round((Number(power) || 0) * 100) / 100;

            if (typeof player !== 'undefined' && player) {
                player[type + 'Power'] = rounded;
            }

            const row = document.getElementById('toolpower-' + type);
            if (!row) return;

            const value = row.querySelector('.toolpower-value');
            if (value) value.innerText = rounded;
        });
    }

    if (typeof HOUSE_POWER_TYPES !== 'undefined') {
        Object.keys(HOUSE_POWER_TYPES).forEach(function (type) {
            const power = typeof getCharacterHousePower === 'function'
                ? getCharacterHousePower(type)
                : 0;
            const rounded = Math.round((Number(power) || 0) * 100) / 100;

            if (typeof player !== 'undefined' && player) {
                player[type + 'Power'] = rounded;
            }

            const row = document.getElementById('housepower-' + type);
            if (!row) return;

            const value = row.querySelector('.housepower-value');
            if (value) value.innerText = rounded;
        });
    }
}

createSkillBar("str");
createSkillBar("agi");
createSkillBar("vit");
createSkillBar("per");
createSkillBar("int");
createSkillBar("ins");
createSkillBar("sou");
createSkillBar("cha");
createSkillBar("luck");
createSkillBar("speed");
createToolPowerSection();
createHousePowerSection();
updateCharacterPowerGUI();
ensureSkillsDivider();
let tooltipElem = null;
let tooltipTarget = null;
let tooltipHideTimer = null;

function removeTooltip() {
  if (tooltipHideTimer) {
    clearTimeout(tooltipHideTimer);
    tooltipHideTimer = null;
  }
  if (tooltipElem) {
    tooltipElem.remove();
    tooltipElem = null;
  }
  tooltipTarget = null;
}

function cancelTooltipHide() {
  if (!tooltipHideTimer) return;
  clearTimeout(tooltipHideTimer);
  tooltipHideTimer = null;
}

function getTooltipTarget(node) {
  return node && typeof node.closest === "function"
    ? node.closest("[data-tooltip]")
    : null;
}

function showTooltip(target, htmlOverride) {
  const tooltipHtml = typeof htmlOverride === "string"
    ? htmlOverride
    : (target && target.dataset ? target.dataset.tooltip : "");
  if (!tooltipHtml) {
    removeTooltip();
    return;
  }

  // Every new tooltip replaces the previous one, so repeated mouseover events
  // on the same element can never leave orphaned tooltip nodes behind.
  removeTooltip();
  tooltipTarget = target;

  const tooltipClass = target && target.dataset
    ? target.dataset.tooltipClass
    : "";
  tooltipElem = document.createElement('div');
  tooltipElem.className = 'tooltip'
    + (tooltipClass ? ' ' + tooltipClass : '');
  tooltipElem.innerHTML = tooltipHtml;
  document.body.append(tooltipElem);

  // Default position is top center, clamped to the viewport so long texts
  // never run off screen.
  const coords = target.getBoundingClientRect();
  const viewportWidth = document.documentElement.clientWidth;
  const viewportHeight = document.documentElement.clientHeight;
  const gap = 8;

  let width = tooltipElem.offsetWidth;
  let height = tooltipElem.offsetHeight;
  let left = 0;
  let top = 0;
  let placed = false;

  const centeredLeft = function () {
    return Math.min(
      Math.max(0, coords.left + (coords.width - width) / 2),
      Math.max(0, viewportWidth - width)
    );
  };
  const centeredTop = function () {
    return Math.min(
      Math.max(0, coords.top + (coords.height - height) / 2),
      Math.max(0, viewportHeight - height)
    );
  };

  // Prefer a position that leaves the hovered element fully visible.
  if (coords.top - height - gap >= 0) {
    left = centeredLeft();
    top = coords.top - height - gap;
    placed = true;
  }
  if (!placed && coords.bottom + gap + height <= viewportHeight) {
    left = centeredLeft();
    top = coords.bottom + gap;
    placed = true;
  }
  if (!placed && coords.right + gap + width <= viewportWidth) {
    left = coords.right + gap;
    top = centeredTop();
    placed = true;
  }
  if (!placed && coords.left - gap - width >= 0) {
    left = coords.left - width - gap;
    top = centeredTop();
    placed = true;
  }

  if (!placed) {
    // No side has enough room for the whole tooltip. Cap its height to the
    // larger free area above or below the target and let it scroll.
    const spaceAbove = Math.max(0, coords.top - gap - 4);
    const spaceBelow = Math.max(
      0,
      viewportHeight - coords.bottom - gap - 4
    );
    const placeAbove = spaceAbove >= spaceBelow;
    const available = placeAbove ? spaceAbove : spaceBelow;
    const cap = Math.max(40, Math.floor(available));

    tooltipElem.style.maxHeight = cap + 'px';
    height = tooltipElem.offsetHeight;
    width = tooltipElem.offsetWidth;

    left = centeredLeft();
    top = placeAbove
      ? Math.max(0, coords.top - height - gap)
      : coords.bottom + gap;
  }

  tooltipElem.style.left = left + 'px';
  tooltipElem.style.top = top + 'px';

  if (tooltipElem.scrollHeight > tooltipElem.clientHeight + 1
      || tooltipElem.scrollWidth > tooltipElem.clientWidth + 1) {
    tooltipElem.classList.add('tooltip-scrollable');
  }
}

// --- optional click-triggered tooltips ------------------------------------
// Hover tooltips above stay untouched. When the option is enabled a
// double-click shows the same tooltip; inventory slots need a triple-click
// because their double-click equips/eats or pins the item. The Focus action
// is excluded on purpose.
let clickTooltipState = null;
let clickTooltipInventorySnapshot = null;
const CLICK_TOOLTIP_MULTI_CLICK_MS = 600;

function setClickTooltipsEnabled(value) {
    clickTooltipsEnabled = value === true;
    const toggle = document.getElementById("clicktooltips");
    if (toggle) toggle.checked = clickTooltipsEnabled;
    if (!clickTooltipsEnabled) {
        clickTooltipState = null;
        clickTooltipInventorySnapshot = null;
        if (tooltipElem) removeTooltip();
    }
}

function getClickTooltipTargetKey(target) {
    if (!target) return "";
    const inventorySlot = target.closest ? target.closest(".invslot") : null;
    if (inventorySlot) return "invslot:" + String(inventorySlot.id || "");
    const actionButton = target.closest ? target.closest(".actionbutton") : null;
    if (actionButton) {
        return "action:" + String(actionButton.dataset.action || "");
    }
    if (target.id) return "id:" + String(target.id);
    return "tag:" + String(target.tagName || "")
        + ":" + String(target.className || "");
}

// event.detail is the authoritative click count in real browsers; the local
// counter keeps synthetic events (and DOM re-renders between clicks) working.
function getClickTooltipCount(event, target) {
    const now = Number(event.timeStamp) || Date.now();
    const key = getClickTooltipTargetKey(target);
    const detail = Math.max(0, Math.floor(Number(event.detail) || 0));
    let count = 1;
    if (clickTooltipState && clickTooltipState.key === key
        && now - clickTooltipState.at <= CLICK_TOOLTIP_MULTI_CLICK_MS) {
        count = clickTooltipState.count + 1;
    }
    if (detail > count) count = detail;
    clickTooltipState = { key: key, count: count, at: now };
    return count;
}

function getInventoryTooltipSlot(target) {
    const slot = target && target.closest ? target.closest(".invslot") : null;
    return slot && String(slot.id || "").indexOf("invslot") === 0 ? slot : null;
}

function isFocusActionTooltipTarget(target) {
    const button = target && target.closest
        ? target.closest(".actionbutton")
        : null;
    return !!button && button.dataset.action === "focus";
}

document.addEventListener("click", function (event) {
    if (clickTooltipsEnabled !== true) return;
    const target = getTooltipTarget(event.target);
    if (!target) return;

    const count = getClickTooltipCount(event, target);
    if (isFocusActionTooltipTarget(target)) return;

    const inventorySlot = getInventoryTooltipSlot(target);
    if (inventorySlot) {
        const slotKey = "invslot:" + String(inventorySlot.id || "");
        if (count === 2) {
            // Capture the item tooltip before the double-click handler moves,
            // eats or pins the item and before the slot is re-rendered.
            clickTooltipInventorySnapshot = inventorySlot.classList.contains("has-item")
                ? { key: slotKey, html: inventorySlot.dataset.tooltip || "" }
                : null;
            return;
        }
        if (count >= 3 && clickTooltipInventorySnapshot
            && clickTooltipInventorySnapshot.key === slotKey
            && clickTooltipInventorySnapshot.html) {
            showTooltip(inventorySlot, clickTooltipInventorySnapshot.html);
        }
        return;
    }

    if (count >= 2) showTooltip(target);
});

// Real browsers fire click events before dblclick. Listening to dblclick as
// well keeps the option working for synthetic or unusual double-click events;
// inventory slots stay excluded because their double-click pins/eats.
document.addEventListener("dblclick", function (event) {
    if (clickTooltipsEnabled !== true) return;
    const target = getTooltipTarget(event.target);
    if (!target) return;
    if (isFocusActionTooltipTarget(target)) return;
    if (getInventoryTooltipSlot(target)) return;
    showTooltip(target);
});

document.addEventListener("mouseover", function (event) {
  // Keep a scrollable tooltip open while the pointer is over it.
  if (tooltipElem && tooltipElem.contains(event.target)) {
    cancelTooltipHide();
    return;
  }

  // Hovering an icon or label inside a button must still show the button's
  // tooltip, so use the nearest ancestor that actually has one.
  const target = getTooltipTarget(event.target);
  if (!target) {
    // Let a pending scrollable-tooltip hide run; otherwise close right away.
    if (!tooltipHideTimer) removeTooltip();
    return;
  }

  cancelTooltipHide();
  // Moving between children of the same tooltip owner keeps the tooltip and
  // does not recreate it.
  if (target === tooltipTarget && tooltipElem) return;
  showTooltip(target);
});

document.addEventListener("mouseout", function (event) {
  if (!tooltipElem) return;

  const related = event.relatedTarget;
  if (related && ((tooltipTarget && tooltipTarget.contains(related))
      || tooltipElem.contains(related))) {
    cancelTooltipHide();
    return;
  }

  // A scrollable tooltip may sit a few pixels away from its anchor. Give the
  // pointer a moment to reach it before closing.
  if (tooltipElem.classList.contains("tooltip-scrollable")) {
    cancelTooltipHide();
    tooltipHideTimer = setTimeout(function () {
      tooltipHideTimer = null;
      removeTooltip();
    }, 300);
    return;
  }

  removeTooltip();
});

// Re-rendered UI can remove the hovered node without firing mouseout, and a
// fixed tooltip would otherwise stay on screen forever. There is no auto-hide
// timer, so a tooltip can be read for as long as the pointer stays on it.
document.addEventListener("mousemove", function (event) {
  if (!tooltipElem) return;

  const target = event.target;
  if (tooltipElem.contains(target)) {
    cancelTooltipHide();
    return;
  }

  if (!tooltipTarget
      || !document.documentElement.contains(tooltipTarget)
      || (target !== tooltipTarget && !tooltipTarget.contains(target))) {
    if (!tooltipHideTimer) removeTooltip();
  }
}, { passive: true });

// Scrolling the page moves the anchor away from the fixed tooltip. Inner
// panels scroll on their own and must not close a tooltip the player is
// reading, so only the window scroll is observed here.
window.addEventListener("scroll", function () {
  if (tooltipElem) removeTooltip();
});

document.documentElement.addEventListener("mouseleave", function () {
  if (tooltipElem) removeTooltip();
});

window.addEventListener("blur", function () {
  if (tooltipElem) removeTooltip();
});

// --- buff / debuff icons -------------------------------------------------
// Icons live in the bottom-left corner of the top bar with the coordinates.
function getStatusIconsPanel() {
    let panel = document.getElementById('statusicons');
    if (panel) return panel;

    panel = document.createElement('div');
    panel.id = 'statusicons';
    panel.className = 'statusicons';
    mainMenu.appendChild(panel);
    return panel;
}

function renderStatusIcons() {
    const panel = getStatusIconsPanel();
    const sleepyStatuses = getActiveSleepynessStatuses();
    const hearthfireStatus = typeof getHearthfireStatus === 'function'
        ? getHearthfireStatus()
        : null;
    const darkStatus = typeof getDarkStatus === 'function'
        ? getDarkStatus()
        : null;
    const hungerStatus = typeof getHungerStatus === 'function'
        ? getHungerStatus()
        : null;
    const wellFedStatus = typeof getWellFedStatus === 'function'
        ? getWellFedStatus()
        : null;
    const catchedColdStatus = typeof getCatchedColdStatus === 'function'
        ? getCatchedColdStatus()
        : null;
    const earthShakingStatus = typeof getEarthShakingStatus === 'function'
        ? getEarthShakingStatus()
        : null;
    const dramaDebuffStatuses = typeof getActiveDramaDebuffStatuses === 'function'
        ? getActiveDramaDebuffStatuses()
        : [];
    const assPoisonStatus = typeof getAssPoisonStatus === 'function'
        ? getAssPoisonStatus()
        : null;
    const statuses = sleepyStatuses.slice();
    if (hearthfireStatus) statuses.push(hearthfireStatus);
    if (darkStatus) statuses.push(darkStatus);
    if (hungerStatus) statuses.push(hungerStatus);
    if (wellFedStatus) statuses.push(wellFedStatus);
    if (catchedColdStatus) statuses.push(catchedColdStatus);
    if (earthShakingStatus) statuses.push(earthShakingStatus);
    if (assPoisonStatus) statuses.push(assPoisonStatus);
    statuses.push.apply(statuses, dramaDebuffStatuses);

    const key = statuses.map(function (status) {
        return status.id + (status.stacks != null ? ':' + round2(status.stacks) : '');
    }).join('|');

    // Rebuild only when the set of active statuses changes.
    if (panel.dataset.statusKey !== key) {
        panel.dataset.statusKey = key;
        panel.innerHTML = '';

        statuses.forEach(function (status) {
            const icon = document.createElement('span');
            icon.className = 'statusicon statusicon-' + status.kind
                + ' statusicon-' + status.id;
            icon.dataset.statusId = status.id;
            icon.style.color = status.color;

            const glyph = document.createElement('i');
            glyph.className = 'fa ' + (status.icon || SLEEPYNESS_STATUS_ICON);
            glyph.setAttribute('aria-hidden', 'true');
            icon.appendChild(glyph);

            panel.appendChild(icon);
        });
    }

    // The tooltip always shows the live value, even without a rebuild.
    const sleepyness = round2((player && Number(player.sleepyness)) || 0);
    Array.prototype.forEach.call(panel.children, function (icon) {
        if (icon.dataset.statusId === 'dark') {
            const status = typeof getDarkStatus === 'function'
                ? getDarkStatus()
                : null;
            if (status) icon.setAttribute('data-tooltip', status.tooltip);
            return;
        }

        if (icon.dataset.statusId === 'hearthfire') {
            const status = typeof getHearthfireStatus === 'function'
                ? getHearthfireStatus()
                : null;
            if (status) icon.setAttribute('data-tooltip', status.tooltip);
            return;
        }

        if (icon.dataset.statusId === 'hungry'
            || icon.dataset.statusId === 'very-hungry'
            || icon.dataset.statusId === 'starving') {
            const status = typeof getHungerStatus === 'function'
                ? getHungerStatus()
                : null;
            if (status) icon.setAttribute('data-tooltip', status.tooltip);
            return;
        }

        if (icon.dataset.statusId === 'well-fed') {
            const status = typeof getWellFedStatus === 'function'
                ? getWellFedStatus()
                : null;
            if (status) icon.setAttribute('data-tooltip', status.tooltip);
            return;
        }

        if (icon.dataset.statusId === 'catched-cold') {
            const status = typeof getCatchedColdStatus === 'function'
                ? getCatchedColdStatus()
                : null;
            if (status) icon.setAttribute('data-tooltip', status.tooltip);
            return;
        }

        if (icon.dataset.statusId === 'earth-shaking') {
            const status = typeof getEarthShakingStatus === 'function'
                ? getEarthShakingStatus()
                : null;
            if (status) icon.setAttribute('data-tooltip', status.tooltip);
            return;
        }

        if (icon.dataset.statusId === 'ass-poison') {
            const status = typeof getAssPoisonStatus === 'function'
                ? getAssPoisonStatus()
                : null;
            if (status) icon.setAttribute('data-tooltip', status.tooltip);
            return;
        }

        const dramaStatus = typeof getDramaDebuffStatusById === 'function'
            ? getDramaDebuffStatusById(icon.dataset.statusId)
            : null;
        if (dramaStatus) {
            icon.setAttribute('data-tooltip', dramaStatus.tooltip);
            return;
        }

        const status = SLEEPYNESS_STATUSES.find(function (entry) {
            return entry.id === icon.dataset.statusId;
        });
        if (!status) return;

        const lines = [
            '<b>' + status.name + '</b>',
            (status.showAbove ? 'Appears above ' : 'Appears below ')
                + round2(typeof getSleepynessStatusThreshold === 'function'
                    ? getSleepynessStatusThreshold(status)
                    : status.threshold) + ' sleepyness.',
        ].concat(getSleepynessEffectDescriptions(status));
        lines.push('Sleepyness: ' + sleepyness + '/'
            + round2(typeof getSleepynessLimit === 'function'
                ? getSleepynessLimit()
                : SLEEPYNESS_LIMIT));

        icon.setAttribute('data-tooltip', lines.join('<br>'));
    });
}
  // equipment slots and separate inventory grid
  createChildElement('div', 'equipDisplay', '', 'quipdisplay', 'charcontent', 'Equipment slots. Dress your character.');
  createChildElement('div', 'inventoryPlace', '', 'inventoryPlace', 'charcontent', 'Your inventory. Resources are stored separately.');

  function renderEquipmentSlots() {
    const display = document.getElementById('quipdisplay');
    if (!display) return;

    display.innerHTML = '';

    const header = document.createElement('div');
    header.className = 'equipheader';
    header.innerText = 'quip your char duud';
    display.appendChild(header);

    EQUIPMENT_SLOT_GROUPS.forEach(function (group) {
      const groupElement = document.createElement('div');
      groupElement.className = 'equipgroup collapsible';
      groupElement.dataset.groupId = group.id;

      if (group.id === 'pounch') {
        groupElement.classList.add('pounchgroup');
      }

      const title = document.createElement('div');
      title.className = 'equipgrouptitle';
      title.innerText = group.name;
      title.classList.add('collapsible');
      title.setAttribute('role', 'button');
      title.setAttribute('tabindex', '0');
      title.setAttribute('aria-expanded', 'true');
      title.dataset.tooltip = 'Click to hide ' + group.name + ' section.';

      const setGroupCollapsed = function (collapsed) {
        groupElement.classList.toggle('collapsed', collapsed);
        title.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
        title.dataset.tooltip = (collapsed ? 'Click to show ' : 'Click to hide ')
          + group.name + ' section.';
      };

      title.addEventListener('click', function () {
        setGroupCollapsed(!groupElement.classList.contains('collapsed'));
      });

      title.addEventListener('keydown', function (event) {
        if (event.key !== 'Enter' && event.key !== ' ' && event.key !== 'Spacebar') return;
        event.preventDefault();
        setGroupCollapsed(!groupElement.classList.contains('collapsed'));
      });

      groupElement.appendChild(title);

      const slots = document.createElement('div');
      slots.id = 'equipgroup-slots-' + group.id;
      title.setAttribute('aria-controls', slots.id);
      if (group.id === 'rings') {
        slots.className = 'equipgrid ringgrid';
      } else if (group.id === 'arms') {
        slots.className = 'equipgrid armgrid';
      } else if (group.id === 'pounch') {
        slots.className = 'equipgrid pounchgrid';
      } else {
        slots.className = 'equipgrid';
      }

      group.slots.forEach(function (slot) {
        const slotElement = document.createElement('div');
        slotElement.className = 'equipslot';
        slotElement.id = 'equipslot-' + slot.id;
        slotElement.dataset.slot = slot.id;
        slotElement.dataset.label = slot.label;
        slotElement.dataset.description = slot.description || '';
        slotElement.setAttribute(
          'data-tooltip',
          slot.label + ': empty' + (slot.description ? '<br><i>' + slot.description + '</i>' : '')
        );

        const label = document.createElement('span');
        label.className = 'equipslotlabel';
        label.innerText = slot.label;
        slotElement.appendChild(label);

        slots.appendChild(slotElement);

        if (!Object.prototype.hasOwnProperty.call(player.equipment, slot.id)) {
          player.equipment[slot.id] = null;
        }
      });

      groupElement.appendChild(slots);
      display.appendChild(groupElement);
    });
  }

  renderEquipmentSlots();
  renderEquipmentItems();
  if (typeof updatePounchSlotVisibility === "function") updatePounchSlotVisibility();

  // Inventory grid is synced by renderInventorySlots so Leaf Belt rarity
  // bonuses can add or remove visible slots at runtime.
  renderInventorySlots();
    // subtabs for crafting 
    createChildElement('button', 'craftsub', 'common', 'craftcommon', 'craftplace', 'Just a common junk to craft');
    createChildElement('button', 'craftsub', 'food', 'craftfood', 'craftplace', 'Fuel for your infinite entropy');
    createChildElement('button', 'craftsub', 'tools', 'crafttools', 'craftplace', 'First step for civilization');
    createChildElement('button', 'craftsub', 'Cultery', 'craftcultery', 'craftplace', 'Wooden cutlery and tableware');
    createChildElement('button', 'craftsub', 'Jewelry', 'craftjewerly', 'craftplace', 'Cut and polish raw gemstones');
    createChildElement('div', 'craftsubplace', '', 'commonplace', 'craftplace', '');
    // crafting panels are built by deepjs/craft.js
    createChildElement('div', 'craftsubplace', 'food', 'foodplace', 'craftplace', '');
    createChildElement('div', 'craftsubplace', 'tools', 'toolsplace', 'craftplace', '');
    createChildElement('div', 'craftsubplace', 'cultery', 'culteryplace', 'craftplace', '');
    createChildElement('div', 'craftsubplace', 'jewerly', 'jewerlyplace', 'craftplace', '');
    // subtabs for research
    createChildElement('button', 'researchsub', 'Habits', 'researchhabits', 'researchplace', 'Your little quirks and habits');
    createChildElement('button', 'researchsub', 'Knowledge', 'researchknowledge', 'researchplace', 'Knowledge and self-improvement');
    createChildElement('div', 'researchsubplace', '', 'habitsplace', 'researchplace', '');
    createChildElement('ul', 'tree habit-tree', '', 'habitstree', 'habitsplace', '');
    createChildElement('li', 'habit-node open', '', 'habitlazybasicsnode', 'habitstree', '');
    createChildElement('button', 'habit-skill', LAZY_BASICS_TECHNOLOGY.name, 'habitlazybasics', 'habitlazybasicsnode', LAZY_BASICS_TECHNOLOGY.getDescription());
    decorateResearchNode('habitlazybasics', 'fa-bed', LAZY_BASICS_TECHNOLOGY);
    createChildElement('ul', 'habit-children', '', 'habitlazybasicschildren', 'habitlazybasicsnode', '');
    createChildElement('li', 'habit-node open', '', 'habitdietbasicsnode', 'habitlazybasicschildren', '');
    createChildElement('button', 'habit-skill', DIET_BASICS_TECHNOLOGY.name, 'habitdietbasics', 'habitdietbasicsnode', DIET_BASICS_TECHNOLOGY.getDescription());
    decorateResearchNode('habitdietbasics', 'fa-cutlery', DIET_BASICS_TECHNOLOGY);
    createChildElement('ul', 'habit-children', '', 'habitdietbasicschildren', 'habitdietbasicsnode', '');
    createChildElement('li', 'habit-node open', '', 'habitharvesttheyummiesnode', 'habitdietbasicschildren', '');
    createChildElement('button', 'habit-skill', HARVEST_THE_YUMMIES_TECHNOLOGY.name, 'habitharvesttheyummies', 'habitharvesttheyummiesnode', HARVEST_THE_YUMMIES_TECHNOLOGY.getDescription());
    decorateResearchNode('habitharvesttheyummies', 'fa-tree', HARVEST_THE_YUMMIES_TECHNOLOGY);
    createChildElement('ul', 'habit-children', '', 'habitharvesttheyummieschildren', 'habitharvesttheyummiesnode', '');
    createChildElement('li', 'habit-node open', '', 'habitquartermisternode', 'habitharvesttheyummieschildren', '');
    createChildElement('button', 'habit-skill', QUARTERMISTER_TECHNOLOGY.name, 'habitquartermister', 'habitquartermisternode', QUARTERMISTER_TECHNOLOGY.getDescription());
    decorateResearchNode('habitquartermister', 'fa-clipboard', QUARTERMISTER_TECHNOLOGY);
    createChildElement('ul', 'habit-children', '', 'habitmultitilemacrochildren', 'habitquartermisternode', '');
    createChildElement('li', 'habit-node open', '', 'habitmultitilemacronode', 'habitmultitilemacrochildren', '');
    createChildElement('button', 'habit-skill', MULTI_TILE_MACRO_TECHNOLOGY.name, 'habitmultitilemacro', 'habitmultitilemacronode', MULTI_TILE_MACRO_TECHNOLOGY.getDescription());
    decorateResearchNode('habitmultitilemacro', 'fa-map-signs', MULTI_TILE_MACRO_TECHNOLOGY);
    createChildElement('ul', 'habit-children', '', 'habitsalemchizochildren', 'habitmultitilemacronode', '');
    createChildElement('li', 'habit-node open', '', 'habitsalemchizonode', 'habitsalemchizochildren', '');
    createChildElement('button', 'habit-skill', SALEM_CHIZO_TECHNOLOGY.name, 'habitsalemchizo', 'habitsalemchizonode', SALEM_CHIZO_TECHNOLOGY.getDescription());
    decorateResearchNode('habitsalemchizo', 'fa-industry', SALEM_CHIZO_TECHNOLOGY);
    createChildElement('li', 'habit-node open', '', 'habitrobrobinnode', 'habitsalemchizochildren', '');
    createChildElement('button', 'habit-skill', ROB_ROBIN_TECHNOLOGY.name, 'habitrobrobin', 'habitrobrobinnode', ROB_ROBIN_TECHNOLOGY.getDescription());
    decorateResearchNode('habitrobrobin', 'fa-feather', ROB_ROBIN_TECHNOLOGY);
    createChildElement('li', 'habit-node open', '', 'habitfaunabullynode', 'habitdietbasicschildren', '');
    createChildElement('button', 'habit-skill', FAUNA_BULLY_TECHNOLOGY.name, 'habitfaunabully', 'habitfaunabullynode', FAUNA_BULLY_TECHNOLOGY.getDescription());
    decorateResearchNode('habitfaunabully', 'fa-hand-rock-o', FAUNA_BULLY_TECHNOLOGY);
    createChildElement('li', 'habit-node open', '', 'habitcozysciencenode', 'habitlazybasicschildren', '');
    createChildElement('button', 'habit-skill', COZY_SCIENCE_TECHNOLOGY.name, 'habitcozyscience', 'habitcozysciencenode', COZY_SCIENCE_TECHNOLOGY.getDescription());
    decorateResearchNode('habitcozyscience', 'fa-coffee', COZY_SCIENCE_TECHNOLOGY);
    createChildElement('ul', 'habit-children', '', 'habitcozysciencechildren', 'habitcozysciencenode', '');
    createChildElement('li', 'habit-node open', '', 'habitscientificplansnode', 'habitcozysciencechildren', '');
    createChildElement('button', 'habit-skill', SCIENTIFIC_PLANS_TECHNOLOGY.name, 'habitscientificplans', 'habitscientificplansnode', SCIENTIFIC_PLANS_TECHNOLOGY.getDescription());
    decorateResearchNode('habitscientificplans', 'fa-list-ol', SCIENTIFIC_PLANS_TECHNOLOGY);
    createChildElement('ul', 'habit-children', '', 'habitscientificplanschildren', 'habitscientificplansnode', '');
    createChildElement('li', 'habit-node', '', 'habitbulkysciencenode', 'habitscientificplanschildren', '');
    createChildElement('button', 'habit-skill', BULKY_SCIENCE_TECHNOLOGY.name, 'habitbulkyscience', 'habitbulkysciencenode', BULKY_SCIENCE_TECHNOLOGY.getDescription());
    decorateResearchNode('habitbulkyscience', 'fa-book', BULKY_SCIENCE_TECHNOLOGY);
    createChildElement('div', 'researchsubplace', '', 'knowledgeplace', 'researchplace', '');
    createChildElement('ul', 'tree habit-tree', '', 'knowledgetree', 'knowledgeplace', '');
    createChildElement('li', 'habit-node open', '', 'knowledgepotentialnode', 'knowledgetree', '');
    createChildElement('button', 'habit-skill', SKILL_POTENTIAL_TECHNOLOGY.name, SKILL_POTENTIAL_TECHNOLOGY.buttonId, 'knowledgepotentialnode', SKILL_POTENTIAL_TECHNOLOGY.getDescription());
    decorateResearchNode(SKILL_POTENTIAL_TECHNOLOGY.buttonId, 'fa-graduation-cap', SKILL_POTENTIAL_TECHNOLOGY);
    createChildElement('ul', 'habit-children', '', 'knowledgepotentialchildren', 'knowledgepotentialnode', '');
    createChildElement('li', 'habit-node open', '', 'knowledgenotsoworthlessnode', 'knowledgepotentialchildren', '');
    createChildElement('button', 'habit-skill', NOT_SO_WORTHLESS_TECHNOLOGY.name, NOT_SO_WORTHLESS_TECHNOLOGY.buttonId, 'knowledgenotsoworthlessnode', NOT_SO_WORTHLESS_TECHNOLOGY.getDescription());
    decorateResearchNode(NOT_SO_WORTHLESS_TECHNOLOGY.buttonId, 'fa-heartbeat', NOT_SO_WORTHLESS_TECHNOLOGY);
    // Survival 101 no longer requires Skill Potential, so it is a separate
    // root branch of the Knowledge tree instead of a child of that node.
    createChildElement('li', 'habit-node open', '', 'knowledgesurvival101node', 'knowledgetree', '');
    createChildElement('button', 'habit-skill', SURVIVAL_101_TECHNOLOGY.name, 'knowledgesurvival101', 'knowledgesurvival101node', SURVIVAL_101_TECHNOLOGY.getDescription());
    decorateResearchNode('knowledgesurvival101', 'fa-compass', SURVIVAL_101_TECHNOLOGY);
    createChildElement('ul', 'habit-children', '', 'knowledgesurvival101children', 'knowledgesurvival101node', '');
    createChildElement('li', 'habit-node open', '', 'knowledgelinenworksnode', 'knowledgesurvival101children', '');
    createChildElement('button', 'habit-skill', LINEN_WORKS_TECHNOLOGY.name, LINEN_WORKS_TECHNOLOGY.buttonId, 'knowledgelinenworksnode', LINEN_WORKS_TECHNOLOGY.getDescription());
    decorateResearchNode(LINEN_WORKS_TECHNOLOGY.buttonId, 'fa-th', LINEN_WORKS_TECHNOLOGY);
    createChildElement('ul', 'habit-children', '', 'knowledgelinenworkschildren', 'knowledgelinenworksnode', '');
    createChildElement('li', 'habit-node open', '', 'knowledgeassfashionnode', 'knowledgelinenworkschildren', '');
    createChildElement('button', 'habit-skill', ASS_FASHION_TECHNOLOGY.name, ASS_FASHION_TECHNOLOGY.buttonId, 'knowledgeassfashionnode', ASS_FASHION_TECHNOLOGY.getDescription());
    decorateResearchNode(ASS_FASHION_TECHNOLOGY.buttonId, 'fa-scissors', ASS_FASHION_TECHNOLOGY);
    createChildElement('li', 'habit-node open', '', 'knowledgenoblestilisticnode', 'knowledgelinenworkschildren', '');
    createChildElement('button', 'habit-skill', NOBLE_STILISTIC_TECHNOLOGY.name, NOBLE_STILISTIC_TECHNOLOGY.buttonId, 'knowledgenoblestilisticnode', NOBLE_STILISTIC_TECHNOLOGY.getDescription());
    decorateResearchNode(NOBLE_STILISTIC_TECHNOLOGY.buttonId, 'fa-diamond', NOBLE_STILISTIC_TECHNOLOGY);
    createChildElement('li', 'habit-node open', '', 'knowledgebuildingsnode', 'knowledgesurvival101children', '');
    createChildElement('button', 'habit-skill', BUILDINGS_TECHNOLOGY.name, 'knowledgebuildings', 'knowledgebuildingsnode', BUILDINGS_TECHNOLOGY.getDescription());
    decorateResearchNode('knowledgebuildings', 'fa-building', BUILDINGS_TECHNOLOGY);
    createChildElement('ul', 'habit-children', '', 'knowledgebuildingschildren', 'knowledgebuildingsnode', '');
    createChildElement('li', 'habit-node open', '', 'knowledgedwarfworksnode', 'knowledgebuildingschildren', '');
    createChildElement('button', 'habit-skill', DWARF_WORKS_TECHNOLOGY.name, DWARF_WORKS_TECHNOLOGY.buttonId, 'knowledgedwarfworksnode', DWARF_WORKS_TECHNOLOGY.getDescription());
    decorateResearchNode(DWARF_WORKS_TECHNOLOGY.buttonId, 'fa-fire', DWARF_WORKS_TECHNOLOGY);
    createChildElement('ul', 'habit-children', '', 'knowledgedwarfworkschildren', 'knowledgedwarfworksnode', '');
    createChildElement('li', 'habit-node open', '', 'knowledgetinkerzzznode', 'knowledgedwarfworkschildren', '');
    createChildElement('button', 'habit-skill', TINKERZZZ_TECHNOLOGY.name, TINKERZZZ_TECHNOLOGY.buttonId, 'knowledgetinkerzzznode', TINKERZZZ_TECHNOLOGY.getDescription());
    decorateResearchNode(TINKERZZZ_TECHNOLOGY.buttonId, 'fa-cogs', TINKERZZZ_TECHNOLOGY);
    setupResearchPanning(document.getElementById('habitstree'));
    setupResearchPanning(document.getElementById('knowledgetree'));
    document.getElementById('researchhabits').classList.add('active');
    document.getElementById('habitsplace').style.display = 'block';


    function updateHabitToggles(){
        Object.keys(habitToggles).forEach(function (habitId) {
            const input = document.getElementById('habittoggle-' + habitId);
            if (input) input.checked = habitToggles[habitId] === true;
        });
        updateHabitSettings();
    }

    function getHabitTechnology(habit) {
        if (habit.requiredTechnology === "cozyScience") {
            return typeof COZY_SCIENCE_TECHNOLOGY === "undefined" ? null : COZY_SCIENCE_TECHNOLOGY;
        }
        if (habit.requiredTechnology === "dietBasics") {
            return typeof DIET_BASICS_TECHNOLOGY === "undefined" ? null : DIET_BASICS_TECHNOLOGY;
        }
        if (habit.requiredTechnology === "harvestTheYummies") {
            return typeof HARVEST_THE_YUMMIES_TECHNOLOGY === "undefined" ? null : HARVEST_THE_YUMMIES_TECHNOLOGY;
        }
        if (habit.requiredTechnology === "faunaBully") {
            return typeof FAUNA_BULLY_TECHNOLOGY === "undefined" ? null : FAUNA_BULLY_TECHNOLOGY;
        }
        if (habit.requiredTechnology === "quartermister") {
            return typeof QUARTERMISTER_TECHNOLOGY === "undefined" ? null : QUARTERMISTER_TECHNOLOGY;
        }
        if (habit.requiredTechnology === "multiTileMacro") {
            return typeof MULTI_TILE_MACRO_TECHNOLOGY === "undefined" ? null : MULTI_TILE_MACRO_TECHNOLOGY;
        }
        if (habit.requiredTechnology === "salemChizo") {
            return typeof SALEM_CHIZO_TECHNOLOGY === "undefined" ? null : SALEM_CHIZO_TECHNOLOGY;
        }
        if (habit.requiredTechnology === "robRobin") {
            return typeof ROB_ROBIN_TECHNOLOGY === "undefined" ? null : ROB_ROBIN_TECHNOLOGY;
        }
        return typeof LAZY_BASICS_TECHNOLOGY === "undefined" ? null : LAZY_BASICS_TECHNOLOGY;
    }

    function updateHabitSettings() {
        const focusMaxWarp = document.getElementById('focusmaxtimewarphours');
        if (focusMaxWarp) {
            focusMaxWarp.value = String(
                clampFocusMaxSummaryTimeWarpHours(
                    focusMaxSummaryTimeWarpHours
                )
            );
        }

        const threshold = document.getElementById('habitsetting-dietAutoEatThreshold');
        if (threshold) {
            threshold.value = getDietAutoEatThresholdPercent();
            const valueLabel = document.getElementById('habitsettingvalue-dietAutoEatThreshold');
            if (valueLabel) valueLabel.innerText = threshold.value + '%';
        }

        const priority = document.getElementById('habitsetting-dietPriorityStat');
        if (priority) {
            priority.value = getDietPriorityStat() || '';
        }

        const harvestPriority = document.getElementById('habitsetting-harvestTreePriorityStat');
        if (harvestPriority) {
            harvestPriority.value = getHarvestTreePriorityStat() || '';
        }

        const communeThreshold = document.getElementById('habitsetting-harvestCommuneThreshold');
        if (communeThreshold) {
            communeThreshold.value = getHarvestCommuneThresholdPercent();
            const valueLabel = document.getElementById('habitsettingvalue-harvestCommuneThreshold');
            if (valueLabel) valueLabel.innerText = communeThreshold.value + '%';
        }

        const autoCookCategory = document.getElementById('habitsetting-dietAutoCookCategory');
        if (autoCookCategory) {
            autoCookCategory.value = getDietAutoCookCategory() || '';
        }

        const autoCookExtra = document.getElementById('habitsetting-dietAutoCookExtra');
        if (autoCookExtra) {
            autoCookExtra.value = String(getDietAutoCookExtraDishes());
        }

        const tileModelSelect = document.getElementById('habitsetting-tileHabitModel');
        if (tileModelSelect) {
            const availableModels = getAvailableTileHabitModels();
            const selectedModel = getSelectedTileHabitModel();
            tileModelSelect.innerHTML = '';
            const noneOption = document.createElement('option');
            noneOption.value = '';
            noneOption.innerText = 'None';
            tileModelSelect.appendChild(noneOption);
            availableModels.forEach(function (model) {
                const option = document.createElement('option');
                option.value = model.id;
                option.innerText = model.name;
                tileModelSelect.appendChild(option);
            });
            tileModelSelect.value = selectedModel ? selectedModel.id : '';
        }

        getRobRobinHabits().forEach(function (habit) {
            const select = document.getElementById('habitsetting-' + habit.id + 'Option');
            if (select) select.value = getRobRobinSlotOptionId(habit.slotIndex);
            const input = document.getElementById('habitsetting-' + habit.id + 'Target');
            if (input) input.value = String(getRobRobinSlotTarget(habit.slotIndex));
            updateRobRobinSlotStatus(habit.slotIndex);
        });

        getQuartermisterHabits().forEach(function (habit) {
            const input = document.getElementById('habitsetting-' + habit.id);
            if (input) input.value = String(getQuartermisterTarget(habit.id));
        });
        updateQuartermisterStatusLabels();

        const bulkInput = document.getElementById('habitsetting-bulkTarget');
        if (bulkInput) updateQuartermisterBulkFocusLabel(bulkInput.value);

        if (typeof updateBehaviorSummary === "function") updateBehaviorSummary();
    }

    function updateQuartermisterStatusLabels() {
        getQuartermisterHabits().forEach(function (habit) {
            const status = document.getElementById('habitsettingvalue-' + habit.id);
            if (!status) return;
            status.innerText = isQuartermisterActionAvailable(habit)
                ? "1 FP"
                : "Action is not available";
        });
    }

    function getVisibleQuartermisterHabits() {
        return getQuartermisterHabits().filter(function (habit) {
            const technology = typeof getHabitTechnology === "function"
                ? getHabitTechnology(habit)
                : null;
            return !!technology && technology.level >= habit.requiredLevel;
        });
    }

    // Positive values refund FP, negative values spend FP. Only the 0 <-> >0
    // transition costs or refunds; changing an enabled target is free.
    function getQuartermisterBulkFocusChange(value) {
        const target = Math.max(0, Math.floor(Number(value) || 0));
        let change = 0;

        getVisibleQuartermisterHabits().forEach(function (habit) {
            const cost = Math.max(0, Number(habit.focusCost) || 0);
            if (cost <= 0) return;

            const current = getQuartermisterTarget(habit.id);
            if (target > 0 && current <= 0) {
                change -= cost;
            } else if (target === 0 && current > 0) {
                change += cost;
            }
        });

        return change;
    }

    function updateQuartermisterBulkFocusLabel(value) {
        const label = document.getElementById('habitsettingvalue-bulkTarget');
        if (!label) return;

        const change = getQuartermisterBulkFocusChange(value);
        label.innerText = change === 0
            ? "0 FP"
            : (change > 0 ? "+" + change + " FP" : change + " FP");
    }

    function applyQuartermisterBulkTarget(value) {
        const target = Math.max(0, Math.floor(Number(value) || 0));
        const habits = getVisibleQuartermisterHabits();
        if (!habits.length) return false;

        const focusChange = getQuartermisterBulkFocusChange(target);
        if (focusChange < 0 && focusPoints < -focusChange) {
            if (typeof logMessage === "function") {
                logMessage("Not enough focus points to set all targets (need "
                    + (-focusChange) + " FP, have " + focusPoints + " FP).");
            }
            return false;
        }

        focusPoints += focusChange;
        habits.forEach(function (habit) {
            setQuartermisterTarget(habit.id, target);
        });

        if (typeof updateFocusPointsDisplay === "function") {
            updateFocusPointsDisplay();
        }
        if (typeof updateHabitSettings === "function") {
            updateHabitSettings();
        } else {
            updateQuartermisterBulkFocusLabel(target);
            updateQuartermisterStatusLabels();
        }

        if (typeof logMessage === "function") {
            let fpText = "";
            if (focusChange < 0) {
                fpText = " (-" + (-focusChange) + " FP)";
            } else if (focusChange > 0) {
                fpText = " (+" + focusChange + " FP refunded)";
            }
            logMessage("Set all Manage Resources targets to "
                + target + fpText + ".");
        }
        return true;
    }

    function createQuartermisterBulkSetting() {
        const item = document.createElement('div');
        item.className = 'habititem habititem-setting habitbulk-setting';
        item.id = 'habitbulk-manageResources';

        const setting = document.createElement('div');
        setting.className = 'habitsetting';
        setting.setAttribute('data-tooltip',
            'Set every visible Manage Resources target to the same value. '
            + 'Enabling a target costs 1 FP; setting it to 0 refunds 1 FP.');

        const name = document.createElement('span');
        name.className = 'habitname';
        name.innerText = 'Set all of them to:';

        const input = document.createElement('input');
        input.type = 'number';
        input.className = 'habitrange habitnumber';
        input.id = 'habitsetting-bulkTarget';
        input.min = '0';
        input.step = '1';
        input.value = '0';

        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'habitbulk-button';
        button.id = 'habitsetting-bulkApply';
        button.innerText = 'Set';

        const valueLabel = document.createElement('span');
        valueLabel.className = 'habitrangevalue quartermisterstatus';
        valueLabel.id = 'habitsettingvalue-bulkTarget';
        valueLabel.innerText = '0 FP';

        const apply = function () {
            const value = Math.max(0, Math.floor(Number(input.value) || 0));
            input.value = String(value);
            applyQuartermisterBulkTarget(value);
        };

        input.addEventListener('input', function () {
            updateQuartermisterBulkFocusLabel(input.value);
        });
        input.addEventListener('keydown', function (event) {
            if (event.key === 'Enter') {
                event.preventDefault();
                apply();
            }
        });
        button.addEventListener('click', apply);

        setting.appendChild(name);
        setting.appendChild(input);
        setting.appendChild(button);
        setting.appendChild(valueLabel);
        item.appendChild(setting);
        return item;
    }

    function updateRobRobinSlotStatus(slotIndex) {
        const status = document.getElementById(
            'habitsettingvalue-robRobinSlot' + (slotIndex + 1)
        );
        if (!status) return;

        const option = getRobRobinSlotOption(slotIndex);
        const target = getRobRobinSlotTarget(slotIndex);
        if (!option) {
            status.innerText = 'Pick a resource';
            return;
        }
        if (target <= 0) {
            status.innerText = 'Target off';
            return;
        }
        const amount = getRobRobinOptionAmount(option);
        const display = typeof round2 === 'function' ? round2(amount) : amount;
        status.innerText = display + ' / ' + target;
    }

    function createRobRobinSlotSetting(slotIndex) {
        const slotNumber = slotIndex + 1;
        const item = document.createElement('li');
        item.className = 'habititem habititem-setting';
        item.id = 'habititem-robRobinSlot' + slotNumber;

        const setting = document.createElement('label');
        setting.className = 'habitsetting';
        setting.setAttribute('data-tooltip',
            'Rob Robin slot ' + slotNumber
            + ': choose a resource and the target amount. The robin gathers it '
            + 'on matching tiles, or travels to the nearest discovered tile '
            + 'that can provide it.');

        const name = document.createElement('span');
        name.className = 'habitname';
        name.innerText = 'Slot ' + slotNumber + ':';

        const select = document.createElement('select');
        select.className = 'habitselect';
        select.id = 'habitsetting-robRobinSlot' + slotNumber + 'Option';

        const noneOption = document.createElement('option');
        noneOption.value = '';
        noneOption.innerText = 'None';
        select.appendChild(noneOption);
        ROB_ROBIN_SLOT_OPTIONS.forEach(function (option) {
            const optionElement = document.createElement('option');
            optionElement.value = option.id;
            optionElement.innerText = option.name;
            optionElement.title = option.description;
            select.appendChild(optionElement);
        });
        select.value = getRobRobinSlotOptionId(slotIndex);

        const targetInput = document.createElement('input');
        targetInput.type = 'number';
        targetInput.className = 'habitrange habitnumber';
        targetInput.id = 'habitsetting-robRobinSlot' + slotNumber + 'Target';
        targetInput.min = '0';
        targetInput.step = '1';
        targetInput.value = String(getRobRobinSlotTarget(slotIndex));
        targetInput.setAttribute('aria-label',
            'Rob Robin slot ' + slotNumber + ' target amount');

        const status = document.createElement('span');
        status.className = 'habitrangevalue';
        status.id = 'habitsettingvalue-robRobinSlot' + slotNumber;
        status.title = 'Current amount / target amount';

        select.addEventListener('change', function () {
            setRobRobinSlotOption(slotIndex, select.value);
            select.value = getRobRobinSlotOptionId(slotIndex);
            updateRobRobinSlotStatus(slotIndex);
            const option = getRobRobinSlotOption(slotIndex);
            if (typeof logMessage === 'function') {
                logMessage('Rob Robin slot ' + slotNumber + ': '
                    + (option ? option.name : 'none'));
            }
            if (typeof updateBehaviorSummary === 'function') {
                updateBehaviorSummary();
            }
            if (typeof runPlayerBehavior === 'function') {
                runPlayerBehavior('rob-robin');
            }
        });

        targetInput.addEventListener('change', function () {
            const next = Math.max(0, Math.floor(Number(targetInput.value) || 0));
            setRobRobinSlotTarget(slotIndex, next);
            targetInput.value = String(next);
            updateRobRobinSlotStatus(slotIndex);
            if (typeof updateBehaviorSummary === 'function') {
                updateBehaviorSummary();
            }
            if (typeof runPlayerBehavior === 'function') {
                runPlayerBehavior('rob-robin');
            }
        });

        setting.appendChild(name);
        setting.appendChild(select);
        setting.appendChild(targetInput);
        setting.appendChild(status);
        item.appendChild(setting);
        return item;
    }

    function updateHabitVisibility(){
        HABIT_CATEGORIES.forEach(function (category) {
            const categoryElement = document.getElementById('habitcategory-' + category.id);
            if (!categoryElement) return;

            let hasVisibleHabit = false;
            const isRobRobinCategory = category.id === "robRobin";
            const selectedModel = typeof getSelectedTileHabitModel === "function"
                ? getSelectedTileHabitModel()
                : null;
            const robRobinSelected = !!selectedModel
                && selectedModel.id === "robRobin";
            const habits = category.id === "autoBuilding"
                && typeof getAutoBuildingHabits === "function"
                ? getAutoBuildingHabits()
                : (isRobRobinCategory && typeof getRobRobinHabits === "function"
                    ? getRobRobinHabits()
                    : category.habits);
            habits.forEach(function (habit) {
                const item = document.getElementById('habititem-' + habit.id);
                if (!item) return;

                if (isRobRobinCategory && !robRobinSelected) {
                    item.hidden = true;
                    return;
                }

                const technology = getHabitTechnology(habit);
                const technologyLevel = technology ? technology.level : 0;

                const visible = technologyLevel >= habit.requiredLevel;
                item.hidden = !visible;
                if (visible) hasVisibleHabit = true;
            });
            categoryElement.hidden = !hasVisibleHabit;
        });
    }

    const collapsedHabitCategories = Object.create(null);

    function applyHabitCategoryCollapsed(categoryElement, titleElement, key, name, collapsed) {
        collapsedHabitCategories[key] = !!collapsed;
        categoryElement.classList.toggle('collapsed', !!collapsed);
        titleElement.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
        titleElement.setAttribute('data-tooltip',
            'Click to hide/show ' + name + ' section.');
    }

    function createHabitCategoryTitle(categoryElement, key, name) {
        const title = document.createElement('div');
        title.className = 'habitcategorytitle habitcollapsible';
        title.innerText = name;
        title.setAttribute('role', 'button');
        title.setAttribute('tabindex', '0');

        const toggle = function () {
            applyHabitCategoryCollapsed(
                categoryElement,
                title,
                key,
                name,
                !categoryElement.classList.contains('collapsed')
            );
        };

        title.addEventListener('click', toggle);
        title.addEventListener('keydown', function (event) {
            if (event.key !== 'Enter' && event.key !== ' ') return;
            event.preventDefault();
            toggle();
        });

        applyHabitCategoryCollapsed(
            categoryElement,
            title,
            key,
            name,
            !!collapsedHabitCategories[key]
        );
        return title;
    }

    function renderHabitCategories(){
        const content = document.getElementById('habitscontent');
        if (!content) return;

        let container = document.getElementById('habitcategories');
        if (!container) {
            container = document.createElement('div');
            container.id = 'habitcategories';
            container.className = 'habitcategories';
            content.appendChild(container);
        }
        container.innerHTML = '';

        const behaviorCategory = document.createElement('div');
        behaviorCategory.className = 'habitcategory habitbehavior';
        behaviorCategory.id = 'habitbehavior';

        const behaviorTitle = createHabitCategoryTitle(
            behaviorCategory,
            'behavior',
            'Automatic behavior'
        );
        behaviorCategory.appendChild(behaviorTitle);

        const behaviorPriority = document.createElement('div');
        behaviorPriority.className = 'habitbehaviorpriority';
        behaviorPriority.id = 'habitbehaviorpriority';
        behaviorCategory.appendChild(behaviorPriority);

        const behaviorSaved = document.createElement('div');
        behaviorSaved.className = 'habitbehaviorsaved';
        behaviorSaved.id = 'habitbehaviorsaved';
        behaviorCategory.appendChild(behaviorSaved);

        container.appendChild(behaviorCategory);

        HABIT_CATEGORIES.forEach(function (category) {
            const categoryElement = document.createElement('div');
            categoryElement.className = 'habitcategory';
            categoryElement.id = 'habitcategory-' + category.id;

            const categoryTitle = createHabitCategoryTitle(
                categoryElement,
                category.id,
                category.name
            );
            categoryElement.appendChild(categoryTitle);

            if (category.id === 'manageResources') {
                categoryElement.appendChild(createQuartermisterBulkSetting());
            }

            const list = document.createElement('ul');
            list.className = 'habitlist';

            if (category.id === 'robRobin') {
                getRobRobinHabits().forEach(function (habit) {
                    list.appendChild(createRobRobinSlotSetting(habit.slotIndex));
                });
                categoryElement.appendChild(list);
                container.appendChild(categoryElement);
                return;
            }

            const habits = category.id === 'autoBuilding'
                && typeof getAutoBuildingHabits === 'function'
                ? getAutoBuildingHabits()
                : category.habits;

            habits.forEach(function (habit) {
                const item = document.createElement('li');
                item.className = 'habititem' + (habit.control ? ' habititem-setting' : '');
                item.id = 'habititem-' + habit.id;

                if (habit.id === 'dietAutoCookExtra') {
                    const setting = document.createElement('label');
                    setting.className = 'habitsetting';
                    setting.setAttribute('data-tooltip', habit.description);

                    const name = document.createElement('span');
                    name.className = 'habitname';
                    name.innerText = habit.name;

                    const input = document.createElement('input');
                    input.type = 'number';
                    input.className = 'habitrange habitnumber';
                    input.id = 'habitsetting-' + habit.id;
                    input.min = '0';
                    input.step = '1';
                    input.value = String(getDietAutoCookExtraDishes());

                    const valueLabel = document.createElement('span');
                    valueLabel.className = 'habitrangevalue';
                    valueLabel.innerText = 'dishes';

                    input.addEventListener('change', function () {
                        const next = setDietAutoCookExtraDishes(input.value);
                        input.value = String(next);
                        if (typeof logMessage === 'function') {
                            logMessage('Extra auto-cook amount: ' + next + ' dishes.');
                        }
                    });

                    setting.appendChild(name);
                    setting.appendChild(input);
                    setting.appendChild(valueLabel);
                    item.appendChild(setting);
                    list.appendChild(item);
                    return;
                }

                if (habit.control === 'number') {
                    const setting = document.createElement('label');
                    setting.className = 'habitsetting';
                    setting.setAttribute('data-tooltip', habit.description);

                    const name = document.createElement('span');
                    name.className = 'habitname';
                    name.innerText = habit.name;

                    const input = document.createElement('input');
                    input.type = 'number';
                    input.className = 'habitrange habitnumber';
                    input.id = 'habitsetting-' + habit.id;
                    input.min = '0';
                    input.step = '1';
                    input.value = String(getQuartermisterTarget(habit.id));

                    const valueLabel = document.createElement('span');
                    valueLabel.className = 'habitrangevalue quartermisterstatus';
                    valueLabel.id = 'habitsettingvalue-' + habit.id;
                    valueLabel.innerText = isQuartermisterActionAvailable(habit)
                        ? '1 FP'
                        : 'Action is not available';

                    input.addEventListener('change', function () {
                        const previous = getQuartermisterTarget(habit.id);
                        const next = Math.max(0, Math.floor(Number(input.value) || 0));

                        if (next > 0 && previous <= 0) {
                            if (focusPoints < 1) {
                                input.value = String(previous);
                                if (typeof logMessage === 'function') {
                                    logMessage('Not enough focus points to enable '
                                        + habit.name + ' (1 FP required).');
                                }
                                return;
                            }
                            focusPoints -= 1;
                            updateFocusPointsDisplay();
                        } else if (next === 0 && previous > 0) {
                            focusPoints += 1;
                            updateFocusPointsDisplay();
                        }

                        setQuartermisterTarget(habit.id, next);
                        input.value = String(next);
                        valueLabel.innerText = isQuartermisterActionAvailable(habit)
                            ? '1 FP'
                            : 'Action is not available';

                        const bulkInput = document.getElementById('habitsetting-bulkTarget');
                        if (bulkInput) updateQuartermisterBulkFocusLabel(bulkInput.value);
                    });

                    setting.appendChild(name);
                    setting.appendChild(input);
                    setting.appendChild(valueLabel);
                    item.appendChild(setting);
                    list.appendChild(item);
                    return;
                }

                if (habit.control === 'range') {
                    const setting = document.createElement('label');
                    setting.className = 'habitsetting';
                    setting.setAttribute('data-tooltip', habit.description);

                    const name = document.createElement('span');
                    name.className = 'habitname';
                    name.innerText = habit.name;

                    const isHarvestCommuneThreshold = habit.id === 'harvestCommuneThreshold';

                    const input = document.createElement('input');
                    input.type = 'range';
                    input.className = 'habitrange';
                    input.id = 'habitsetting-' + habit.id;
                    input.min = habit.min;
                    input.max = habit.max;
                    input.step = habit.step || 1;
                    input.value = isHarvestCommuneThreshold
                        ? getHarvestCommuneThresholdPercent()
                        : getDietAutoEatThresholdPercent();

                    const valueLabel = document.createElement('span');
                    valueLabel.className = 'habitrangevalue';
                    valueLabel.id = 'habitsettingvalue-' + habit.id;
                    valueLabel.innerText = input.value + '%';

                    input.addEventListener('input', function () {
                        if (isHarvestCommuneThreshold) {
                            harvestCommuneThresholdPercent =
                                clampHarvestCommuneThreshold(input.value);
                            valueLabel.innerText = harvestCommuneThresholdPercent + '%';
                            return;
                        }
                        dietAutoEatThresholdPercent = clampDietAutoEatThreshold(input.value);
                        valueLabel.innerText = dietAutoEatThresholdPercent + '%';
                    });

                    setting.appendChild(name);
                    setting.appendChild(input);
                    setting.appendChild(valueLabel);
                    item.appendChild(setting);
                    list.appendChild(item);
                    return;
                }

                if (habit.control === 'select') {
                    const setting = document.createElement('label');
                    setting.className = 'habitsetting';
                    setting.setAttribute('data-tooltip', habit.description);

                    const name = document.createElement('span');
                    name.className = 'habitname';
                    name.innerText = habit.name;

                    const select = document.createElement('select');
                    select.className = 'habitselect';
                    select.id = 'habitsetting-' + habit.id;

                    if (typeof habit.slotIndex === 'number') {
                        const noneOption = document.createElement('option');
                        noneOption.value = '';
                        noneOption.innerText = 'None';
                        select.appendChild(noneOption);

                        const buildingDefs = typeof BUILDING_DEFS === 'object' && BUILDING_DEFS
                            && typeof getBuildingDefinition === 'function'
                            ? Object.keys(BUILDING_DEFS).map(function (defId) {
                                return getBuildingDefinition(defId);
                            }).filter(function (def) {
                                return !!def
                                    && (typeof isBuildingUnlocked !== 'function'
                                        || isBuildingUnlocked(def));
                            }).sort(function (a, b) {
                                return a.name.localeCompare(b.name);
                            })
                            : [];

                        buildingDefs.forEach(function (def) {
                            const option = document.createElement('option');
                            option.value = def.id;
                            option.innerText = def.name;
                            select.appendChild(option);
                        });

                        const slotIndex = habit.slotIndex;
                        const selectedDef = typeof getAutoBuildingSlotDefinition === 'function'
                            ? getAutoBuildingSlotDefinition(slotIndex)
                            : null;
                        select.value = selectedDef ? selectedDef.id : '';

                        select.addEventListener('change', function () {
                            if (typeof setAutoBuildingSlotSelection === 'function') {
                                setAutoBuildingSlotSelection(slotIndex, select.value);
                            }
                            const nextDef = typeof getAutoBuildingSlotDefinition === 'function'
                                ? getAutoBuildingSlotDefinition(slotIndex)
                                : null;
                            select.value = nextDef ? nextDef.id : '';
                            if (typeof logMessage === 'function') {
                                logMessage('Auto building slot ' + (slotIndex + 1) + ': '
                                    + (nextDef ? nextDef.name : 'none'));
                            }
                            if (typeof updateBehaviorSummary === 'function') {
                                updateBehaviorSummary();
                            }
                            if (typeof runPlayerBehavior === 'function') {
                                runPlayerBehavior('auto-building');
                            }
                        });

                        setting.appendChild(name);
                        setting.appendChild(select);
                        item.appendChild(setting);
                        list.appendChild(item);
                        return;
                    }

                    if (habit.id === 'tileHabitModel') {
                        const noneOption = document.createElement('option');
                        noneOption.value = '';
                        noneOption.innerText = 'None';
                        select.appendChild(noneOption);

                        getAvailableTileHabitModels().forEach(function (model) {
                            const option = document.createElement('option');
                            option.value = model.id;
                            option.innerText = model.name;
                            select.appendChild(option);
                        });

                        const currentModel = getSelectedTileHabitModel();
                        select.value = currentModel ? currentModel.id : '';
                        const homeStatus = document.createElement('span');
                        homeStatus.className = 'habitrangevalue';
                        homeStatus.id = 'tilehabithomestatus';
                        homeStatus.hidden = true;
                        select.addEventListener('change', function () {
                            if (!setTileHabitModel(select.value)) {
                                const fallback = getSelectedTileHabitModel();
                                select.value = fallback ? fallback.id : '';
                                if (typeof logMessage === 'function') {
                                    logMessage('This TileHabit model is not unlocked.');
                                }
                                updateRobRobinHomeStatus();
                                return;
                            }
                            const model = getSelectedTileHabitModel();
                            if (typeof logMessage === 'function') {
                                logMessage('TileHabit model: '
                                    + (model ? model.name : 'none'));
                            }
                            updateHabitSettings();
                            updateHabitVisibility();
                            updateRobRobinHomeStatus();
                            if (typeof updateBehaviorSummary === 'function') {
                                updateBehaviorSummary();
                            }
                            if (typeof runPlayerBehavior === 'function') {
                                runPlayerBehavior('tile-habit-model');
                            }
                        });

                        setting.appendChild(name);
                        setting.appendChild(select);
                        setting.appendChild(homeStatus);
                        item.appendChild(setting);
                        list.appendChild(item);
                        updateRobRobinHomeStatus();
                        return;
                    }

                    if (Array.isArray(habit.options)) {
                        habit.options.forEach(function (optionDefinition) {
                            const option = document.createElement('option');
                            option.value = optionDefinition.value;
                            option.innerText = optionDefinition.label;
                            select.appendChild(option);
                        });
                        if (habit.id === 'dietAutoCookCategory') {
                            select.value = getDietAutoCookCategory() || '';
                        }
                        select.addEventListener('change', function () {
                            if (habit.id === 'dietAutoCookCategory') {
                                dietAutoCookCategory =
                                    DIET_AUTO_COOK_CATEGORIES.includes(select.value)
                                        ? select.value
                                        : '';
                                logMessage('Auto-cook category: '
                                    + (getDietAutoCookCategory() || 'all dishes'));
                            }
                        });

                        setting.appendChild(name);
                        setting.appendChild(select);
                        item.appendChild(setting);
                        list.appendChild(item);
                        return;
                    }

                    const noneOption = document.createElement('option');
                    noneOption.value = '';
                    noneOption.innerText = 'None';
                    select.appendChild(noneOption);

                    CORE_STAT_NAMES.forEach(function (statKey) {
                        const option = document.createElement('option');
                        option.value = statKey;
                        option.innerText = player && player[statKey]
                            ? player[statKey].name
                            : statKey;
                        select.appendChild(option);
                    });
                    const isHarvestTreePriority = habit.id === 'harvestTreePriorityStat';
                    select.value = isHarvestTreePriority
                        ? (getHarvestTreePriorityStat() || '')
                        : (getDietPriorityStat() || '');
                    select.addEventListener('change', function () {
                        const selected = CORE_STAT_NAMES.includes(select.value)
                            ? select.value
                            : '';
                        if (isHarvestTreePriority) {
                            harvestTreePriorityStat = selected;
                            logMessage('Harvest trees priority stat: ' + (selected || 'none'));
                        } else {
                            dietPriorityStat = selected;
                            logMessage('Diet priority stat: ' + (selected || 'none'));
                        }
                    });

                    setting.appendChild(name);
                    setting.appendChild(select);
                    item.appendChild(setting);
                    list.appendChild(item);
                    return;
                }

                const label = document.createElement('label');
                label.className = 'habitswitch';
                label.setAttribute('data-tooltip', habit.description);

                const input = document.createElement('input');
                input.type = 'checkbox';
                input.id = 'habittoggle-' + habit.id;
                input.checked = habitToggles[habit.id] !== false;
                input.addEventListener('change', function () {
                    const focusCost = Math.max(0, Number(habit.focusCost) || 0);
                    if (focusCost > 0) {
                        if (input.checked) {
                            if (focusPoints < focusCost) {
                                input.checked = false;
                                habitToggles[habit.id] = false;
                                logMessage('Not enough focus points to enable ' + habit.name + ' ('
                                    + focusCost + ' FP required).');
                                return;
                            }
                            focusPoints -= focusCost;
                            habitToggles[habit.id] = true;
                            if (habit.id === 'harvestTrees'
                                && typeof previousTimedActionIds !== 'undefined'
                                && Array.isArray(previousTimedActionIds)) {
                                previousTimedActionIds = previousTimedActionIds.filter(function (actionId) {
                                    return actionId !== 'treesharvest';
                                });
                            }
                            if (habit.id === 'harvestCommune'
                                && typeof previousTimedActionIds !== 'undefined'
                                && Array.isArray(previousTimedActionIds)) {
                                previousTimedActionIds = previousTimedActionIds.filter(function (actionId) {
                                    return actionId !== 'communewithnature';
                                });
                            }
                            updateFocusPointsDisplay();
                            logMessage(habit.name + ' habit enabled (-'
                                + focusCost + ' FP).');
                            if (habit.id === 'harvestTrees'
                                && typeof startTreeHarvestIfEnabled === 'function') {
                                startTreeHarvestIfEnabled();
                            }
                            if (habit.id === 'harvestCommune'
                                && typeof runPlayerBehavior === 'function') {
                                runPlayerBehavior('harvest-the-yummies');
                            }
                        } else {
                            habitToggles[habit.id] = false;
                            focusPoints += focusCost;
                            updateFocusPointsDisplay();
                            logMessage(habit.name + ' habit disabled (+'
                                + focusCost + ' FP refunded).');
                            if (habit.id === 'harvestCommune'
                                && typeof runPlayerBehavior === 'function') {
                                runPlayerBehavior('harvest-the-yummies');
                            }
                        }
                        return;
                    }

                    habitToggles[habit.id] = input.checked;
                    logMessage(habit.name + ' habit ' + (input.checked ? 'enabled' : 'disabled'));
                });

                const slider = document.createElement('span');
                slider.className = 'habitslider';

                const name = document.createElement('span');
                name.className = 'habitname';
                name.innerText = habit.name;

                label.appendChild(input);
                label.appendChild(slider);
                label.appendChild(name);

                const focusCost = Math.max(0, Number(habit.focusCost) || 0);
                if (focusCost > 0) {
                    const costLabel = document.createElement('span');
                    costLabel.className = 'habitfocuscost';
                    costLabel.innerText = focusCost + ' FP';
                    label.appendChild(costLabel);
                }

                item.appendChild(label);
                list.appendChild(item);
            });

            categoryElement.appendChild(list);
            container.appendChild(categoryElement);
        });

        updateHabitVisibility();
    }

    renderHabitCategories();

    // subtabs for building

// Rob Robin's current home tile is shown next to the TileHabits model select.
// Hidden for every other model.
function updateRobRobinHomeStatus() {
    const status = document.getElementById('tilehabithomestatus');
    if (!status) return;
    const model = typeof getSelectedTileHabitModel === 'function'
        ? getSelectedTileHabitModel()
        : null;
    if (!model || model.id !== 'robRobin'
        || typeof getRobRobinHomeTile !== 'function') {
        status.hidden = true;
        return;
    }
    const home = getRobRobinHomeTile();
    status.hidden = false;
    status.innerText = home
        ? 'Home tile: X ' + home.x + ', Y ' + home.y
        : 'Home tile: current tile';
}

// --- primary tab and child category visibility ------------------------------
// Tabs that lead to nothing useful are hidden until their unlock condition or
// at least one currently craftable/buildable entry exists.
function setTabElementHidden(elementId, hidden) {
    const element = document.getElementById(elementId);
    if (element) element.hidden = hidden === true;
}

function isPrimaryTabActive(elementId) {
    const element = document.getElementById(elementId);
    return !!element && element.classList.contains("active");
}

function getAvailableCraftCategoryIds() {
    if (typeof CRAFT_CATEGORIES === "undefined"
        || typeof getCraftRecipesByCategory !== "function"
        || typeof canCraftRecipe !== "function") {
        return [];
    }

    return CRAFT_CATEGORIES.filter(function (category) {
        const hasRecipe = getCraftRecipesByCategory(category.id).some(function (recipe) {
            return canCraftRecipe(recipe);
        });
        const hasUnlockedResearchRecipe = typeof isCraftRecipeUnlocked === "function"
            && typeof getContentUnlockRequirement === "function"
            && getCraftRecipesByCategory(category.id).some(function (recipe) {
                return isCraftRecipeUnlocked(recipe)
                    && getContentUnlockRequirement("craft", recipe.id) != null;
            });
        if (hasRecipe || hasUnlockedResearchRecipe) return true;
        return category.id === "food"
            && typeof SPICE_CRAFT_RECIPES !== "undefined"
            && typeof canCraftSpice === "function"
            && SPICE_CRAFT_RECIPES.some(canCraftSpice);
    }).map(function (category) {
        return category.id;
    });
}

function getAvailableBuildCategoryIds() {
    if (typeof BUILDING_DEFS === "undefined"
        || typeof BUILDING_CATEGORIES === "undefined"
        || typeof canBuildBuilding !== "function") {
        return [];
    }

    const defs = Object.keys(BUILDING_DEFS).map(getBuildingDefinition).filter(Boolean);
    return BUILDING_CATEGORIES.filter(function (category) {
        if (category.id === BUILDING_IMPROVE_CATEGORY.id) {
            return typeof canImproveBuilding === "function"
                && Array.isArray(buildings)
                && buildings.some(canImproveBuilding);
        }
        return defs.some(function (def) {
            return def.category === category.id && canBuildBuilding(def);
        });
    }).map(function (category) {
        return category.id;
    });
}

function updateTechnologyVisibility() {
    if (showSpoilers === true) {
        const nodes = document.querySelectorAll(".habit-node");
        Array.prototype.forEach.call(nodes, function (node) {
            node.hidden = false;
        });
        return;
    }
    const buttons = document.querySelectorAll(".habit-node > .habit-skill");
    Array.prototype.forEach.call(buttons, function (button) {
        const node = button.parentElement;
        // Achievement nodes are not technologies: their visibility never
        // depends on a parent research level. They are managed by
        // deepjs/achievements.js.
        if (button.closest && button.closest(".achievement-tree")) {
            if (node) node.hidden = false;
            return;
        }
        const parentList = node ? node.parentElement : null;
        if (!node || !parentList
            || !parentList.classList.contains("habit-children")) {
            if (node) node.hidden = false;
            return;
        }

        const parentNode = parentList.parentElement;
        let parentButton = null;
        if (parentNode) {
            for (let index = 0; index < parentNode.children.length; index++) {
                const child = parentNode.children[index];
                if (child.classList && child.classList.contains("habit-skill")) {
                    parentButton = child;
                    break;
                }
            }
        }
        if (!parentButton) {
            node.hidden = false;
            return;
        }

        const parentLevel = Number(parentButton.dataset.level || 0);
        node.hidden = !(parentLevel >= 1);
    });
}

function refreshTabVisibility() {
    if (typeof player === "undefined" || !player) return;

    if (showSpoilers === true) {
        [
            "researchtab", "maptab", "habitstab", "crafttab", "buildtab",
            "researchknowledge", "researchhabits",
        ].forEach(function (id) {
            setTabElementHidden(id, false);
        });
        if (typeof CRAFT_CATEGORIES !== "undefined") {
            CRAFT_CATEGORIES.forEach(function (category) {
                setTabElementHidden(category.buttonId, false);
            });
        }
        if (typeof BUILDING_CATEGORIES !== "undefined") {
            BUILDING_CATEGORIES.forEach(function (category) {
                setTabElementHidden(category.buttonId, false);
            });
        }
        updateTechnologyVisibility();
        return;
    }

    // The Research tab is available from the very start because the
    // Achievements sub-tab must be reachable before DayDream. The Habits tree
    // keeps its DayDream gate so research cannot be started early.
    setTabElementHidden("researchtab", false);
    const habitsResearchVisible = player.hasDayDreamed === true
        || !document.getElementById("researchachievements");
    setTabElementHidden("researchhabits", !habitsResearchVisible);
    if (!habitsResearchVisible
        && typeof syncAchievementsResearchTab === "function") {
        syncAchievementsResearchTab();
    }

    // Knowledge is the advanced research sub-tab.
    const knowledgeVisible = Number(player.autism && player.autism.lvl) >= 10
        && Number(player.science && player.science.lvl) >= 5;
    setTabElementHidden("researchknowledge", !knowledgeVisible);
    if (!knowledgeVisible && isPrimaryTabActive("researchknowledge")) {
        const habitsResearch = document.getElementById("researchhabits");
        if (habitsResearch) habitsResearch.click();
    }

    // The standalone Habits tab appears after Lazy basics is researched.
    const habitsVisible = typeof LAZY_BASICS_TECHNOLOGY !== "undefined"
        && LAZY_BASICS_TECHNOLOGY.level >= 1;
    setTabElementHidden("habitstab", !habitsVisible);
    if (!habitsVisible && isPrimaryTabActive("habitstab")) {
        const actionButton = document.getElementById("actiontab");
        if (actionButton) actionButton.click();
    }

    // The Map is hidden until at least one tile reaches 100% exploration.
    let fullyScouted = player.hasFullyScoutedTile === true;
    if (!fullyScouted && window.mapView
        && typeof window.mapView.hasFullyScoutedTile === "function") {
        fullyScouted = window.mapView.hasFullyScoutedTile();
        if (fullyScouted) player.hasFullyScoutedTile = true;
    }
    setTabElementHidden("maptab", !fullyScouted);
    if (!fullyScouted && isPrimaryTabActive("maptab")) {
        const actionButton = document.getElementById("actiontab");
        if (actionButton) actionButton.click();
    }

    // Research technologies stay hidden until their parent technology in the
    // tree has been researched at least once.
    updateTechnologyVisibility();

    // Craft and its category tabs only appear while at least one recipe in
    // that category is currently craftable.
    const availableCraftCategories = getAvailableCraftCategoryIds();
    const craftVisible = availableCraftCategories.length > 0;
    setTabElementHidden("crafttab", !craftVisible);

    if (typeof CRAFT_CATEGORIES !== "undefined") {
        CRAFT_CATEGORIES.forEach(function (category) {
            const available = availableCraftCategories.indexOf(category.id) !== -1;
            setTabElementHidden(category.buttonId, !available);
            if (!available && isPrimaryTabActive(category.buttonId)
                && craftVisible
                && typeof setActiveCraftCategory === "function") {
                setActiveCraftCategory(availableCraftCategories[0]);
            }
        });
    }

    if (!craftVisible && isPrimaryTabActive("crafttab")) {
        const actionButton = document.getElementById("actiontab");
        if (actionButton) actionButton.click();
    }

    // Build and its category tabs follow the same rule using current
    // resources, room space and construction requirements.
    const availableBuildCategories = getAvailableBuildCategoryIds();
    const buildVisible = availableBuildCategories.length > 0;
    setTabElementHidden("buildtab", !buildVisible);

    if (typeof BUILDING_CATEGORIES !== "undefined") {
        BUILDING_CATEGORIES.forEach(function (category) {
            const available = availableBuildCategories.indexOf(category.id) !== -1;
            setTabElementHidden(category.buttonId, !available);
            if (!available && isPrimaryTabActive(category.buttonId)
                && buildVisible
                && typeof setActiveBuildCategory === "function") {
                setActiveBuildCategory(availableBuildCategories[0]);
            }
        });
    }

    if (!buildVisible && isPrimaryTabActive("buildtab")) {
        const actionButton = document.getElementById("actiontab");
        if (actionButton) actionButton.click();
    }
}
