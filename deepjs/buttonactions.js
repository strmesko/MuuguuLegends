    //clucker actions
    //middle tab selector
    charTab.onclick = function(){
        actionTab(event, 'charcontent')
        logMessage('Character click');
    };
    actionTabButton.onclick = function(){
        actionTab(event, 'actionplace')
        logMessage('actions click');
    };
    mapTab.onclick = function(){
        actionTab(event, 'mapcontent')
        logMessage('map click');
    };
    researchTab.onclick = function(){
        actionTab(event, 'researchplace')
        logMessage('research click');
    };
    habitsTab.onclick = function(){
        actionTab(event, 'habitscontent')
        logMessage('habits click');
    };
    craftTab.onclick = function(){
        actionTab(event, 'craftplace')
        logMessage('craft click');
    };
    buildTab.onclick = function(){
        actionTab(event, 'buildplace')
        logMessage('build click');
    };
    optionsTab.onclick = function(){
        actionTab(event, 'optionsplace')
        logMessage('options click');
    };
    saveSlotButtons.forEach(function(button, index){
        button.onclick = function(){
            const saveTask = function(){ saveGame(index + 1); };
            if (typeof window.runWithSaveLoadOverlay === "function") {
                window.runWithSaveLoadOverlay("Saving...", saveTask);
            } else {
                saveTask();
            }
        };
    });
    loadSlotButtons.forEach(function(button, index){
        button.onclick = function(){
            const loadTask = function(){ loadGame(index + 1); };
            if (typeof window.runWithSaveLoadOverlay === "function") {
                window.runWithSaveLoadOverlay("Loading...", loadTask);
            } else {
                loadTask();
            }
        };
    });
    debugFilterButton.onclick = function(){
        toggleDebugMessages();
    };
    //left tab selector
    resourcesButton.onclick = function(){
        leftActionTab(event, 'resourcetab')
        logMessage('resourceclick');
    };
    skillsButton.onclick = function(){
        leftActionTab(event, 'skillstab')
        logMessage('skillsclick');
    };
    //craft tab selector
    craftcommon.onclick = function(){
        craftSubTab(event, 'commonplace')
        logMessage('commonclick');
    };
    craftfood.onclick = function(){
        craftSubTab(event, 'foodplace')
        logMessage('foodclick');
    };
    crafttools.onclick = function(){
        craftSubTab(event, 'toolsplace')
        logMessage('toolsclick');
    };
    craftjewerly.onclick = function(){
        craftSubTab(event, 'jewerlyplace')
        logMessage('jewelryclick');
    };
    //research tab selector
    researchhabits.onclick = function(){
        researchSubTab(event, 'habitsplace')
        logMessage('habitsclick');
    };
    researchknowledge.onclick = function(){
        researchSubTab(event, 'knowledgeplace')
        logMessage('knowledgeclick');
    };
    //technology selector
    habitlazybasics.onclick = function(){
        tryStartResearch(LAZY_BASICS_TECHNOLOGY);
    };
    habitdietbasics.onclick = function(){
        tryStartResearch(DIET_BASICS_TECHNOLOGY);
    };
    habitharvesttheyummies.onclick = function(){
        tryStartResearch(HARVEST_THE_YUMMIES_TECHNOLOGY);
    };
    const habitquartermister = document.getElementById('habitquartermister');
    if (habitquartermister) {
        habitquartermister.onclick = function(){
            tryStartResearch(QUARTERMISTER_TECHNOLOGY);
        };
    }
    const habitmultitilemacro = document.getElementById('habitmultitilemacro');
    if (habitmultitilemacro) {
        habitmultitilemacro.onclick = function(){
            tryStartResearch(MULTI_TILE_MACRO_TECHNOLOGY);
        };
    }
    const habitsalemchizo = document.getElementById('habitsalemchizo');
    if (habitsalemchizo) {
        habitsalemchizo.onclick = function(){
            tryStartResearch(SALEM_CHIZO_TECHNOLOGY);
        };
    }
    const habitrobrobin = document.getElementById('habitrobrobin');
    if (habitrobrobin) {
        habitrobrobin.onclick = function(){
            tryStartResearch(ROB_ROBIN_TECHNOLOGY);
        };
    }
    habitfaunabully.onclick = function(){
        tryStartResearch(FAUNA_BULLY_TECHNOLOGY);
    };
    knowledgesurvival101.onclick = function(){
        tryStartResearch(SURVIVAL_101_TECHNOLOGY);
    };
    knowledgebuildings.onclick = function(){
        tryStartResearch(BUILDINGS_TECHNOLOGY);
    };
    const knowledgedwarfworks = document.getElementById('knowledgedwarfworks');
    if (knowledgedwarfworks) {
        knowledgedwarfworks.onclick = function(){
            tryStartResearch(DWARF_WORKS_TECHNOLOGY);
        };
    }
    const knowledgeassfashion = document.getElementById('knowledgeassfashion');
    if (knowledgeassfashion) {
        knowledgeassfashion.onclick = function(){
            tryStartResearch(ASS_FASHION_TECHNOLOGY);
        };
    }
    const knowledgenoblestilistic = document.getElementById('knowledgenoblestilistic');
    if (knowledgenoblestilistic) {
        knowledgenoblestilistic.onclick = function(){
            tryStartResearch(NOBLE_STILISTIC_TECHNOLOGY);
        };
    }
    const knowledgetinkerzzz = document.getElementById('knowledgetinkerzzz');
    if (knowledgetinkerzzz) {
        knowledgetinkerzzz.onclick = function(){
            tryStartResearch(TINKERZZZ_TECHNOLOGY);
        };
    }
    habitcozyscience.onclick = function(){
        tryStartResearch(COZY_SCIENCE_TECHNOLOGY);
    };
    habitscientificplans.onclick = function(){
        tryStartResearch(SCIENTIFIC_PLANS_TECHNOLOGY);
    };
    const habitbulkyscience = document.getElementById('habitbulkyscience');
    if (habitbulkyscience) {
        habitbulkyscience.onclick = function(){
            tryStartResearch(BULKY_SCIENCE_TECHNOLOGY);
        };
    }
    knowledgepotental.onclick = function(){
        tryStartResearch(SKILL_POTENTIAL_TECHNOLOGY);
    };
    knowledgenotsoworthless.onclick = function(){
        tryStartResearch(NOT_SO_WORTHLESS_TECHNOLOGY);
    };



