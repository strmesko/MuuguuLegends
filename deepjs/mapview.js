function ensureGameplayTileState(tile, x, y) {
    if (!tile) return null;

    tile.x = x;
    tile.y = y;
    if (typeof tile.revealed !== "number") {
        tile.revealed = typeof tile.scouted === "number" ? tile.scouted : 0;
    }
    delete tile.scouted;
    if (typeof tile.investigated !== "number") tile.investigated = 0;
    if (typeof tile.hiddenstuff !== "number") tile.hiddenstuff = 0;
    if (typeof tile.maxSearchUnits !== "number") {
        tile.maxSearchUnits = tile.hiddenstuff;
    }
    if (typeof tile.discovered !== "boolean") {
        tile.discovered = false;
    }
    if (!tile.land) tile.land = { trees: 0, grass: 0, rocks: 0, water: 0 };
    if (!tile.resourceMultipliers) tile.resourceMultipliers = {};
    if (!tile.space) tile.space = { EmptySpace: 1000, RoomSpace: 0 };
    if (typeof tile.space.RoomSpace !== "number") tile.space.RoomSpace = 0;
    if (!tile.harvestedTrees || typeof tile.harvestedTrees !== "object") {
        tile.harvestedTrees = {};
    }
    if (!Array.isArray(tile.buildings)) tile.buildings = [];
    if (tile.discovered === false
        && typeof window !== "undefined"
        && window.mapView
        && typeof window.mapView.isDiscoveredTile === "function"
        && window.mapView.isDiscoveredTile(x, y)) {
        tile.discovered = true;
    }
    if (typeof attachBuildingsToTile === "function") attachBuildingsToTile(tile);
    return tile;
}

// Item property bonuses can push the effective Perception/Exploration levels
// far beyond their base values, which makes getSightRange() return an enormous
// radius (hundreds of thousands of tiles in late-game saves). Walking that
// whole circle blocks the main thread for minutes the first time the map is
// drawn. The cap only affects absurd radii: normal sight ranges stay intact.
const MAX_TILE_DISCOVERY_RADIUS = 256;

function isDefaultDiscoveredTileState(state) {
    if (!state || typeof state !== "object" || state.discovered !== true) {
        return false;
    }
    return !(Number(state.revealed) > 0)
        && !(Number(state.investigated) > 0)
        && !(Number(state.hiddenstuff) > 0)
        && !(Number(state.maxSearchUnits) > 0)
        && !(Number(state.scouted) > 0);
}

class MapView {
    constructor(container, seed = null) {
        this.container = container;
        // New games reuse the seed that was already used for stat bindings.
        const worldSeed = seed ?? (typeof getOrCreateMapSeed === "function"
            ? getOrCreateMapSeed()
            : undefined);
        this.world = new WorldGen(worldSeed);
        this.tileSize = 28;
        this.minTileSize = 8;
        this.maxTileSize = 64;
        // Building icons and the Tent overlay turn into unreadable noise when
        // zoomed far out, so they are skipped below this tile size.
        this.minBuildingOverlayTileSize = 12;
        this.cameraX = 0;
        this.cameraY = 0;
        this.width = 0;
        this.height = 0;
        this.dragging = false;
        this.dragStartX = 0;
        this.dragStartY = 0;
        this.cameraStartX = 0;
        this.cameraStartY = 0;
        this.hover = null;
        this.focalTile = { x: 0, y: 0 };
        // Exploration and search state lives directly on each generated tile.
        // No second cache is kept: the world chunks are the single source of
        // truth, and saves merely serialize those fields.
        this.discoveryBounds = null;
        this.generationMargin = 12;
        this.tileTypeById = new Map(this.world.tileTypes.map((type) => [type.id, type]));
        this.chunkLayers = new Map();
        this.discoveredByRow = new Map();
        this.lastDiscoveryCenterX = null;
        this.lastDiscoveryCenterY = null;
        this.lastDiscoveryRange = null;

        this.container.innerHTML = '';

        this.canvas = document.createElement('canvas');
        this.canvas.className = 'map-canvas';
        this.container.appendChild(this.canvas);
        // Keeping the map on a CPU-backed, opaque 2D canvas avoids Firefox
        // 32-bit GPU-canvas bugs where the surface stays black.
        this.ctx = this.canvas.getContext('2d', {
            alpha: false,
            willReadFrequently: true,
        });

        // Firefox can lose a 2D canvas surface after a GPU reset or a tab
        // restore. Rebuild the backing store instead of leaving a black map.
        this.canvas.addEventListener('contextlost', (event) => {
            event.preventDefault();
            this.ctx = null;
        });
        this.canvas.addEventListener('contextrestored', () => {
            this.ctx = this.canvas.getContext('2d', {
                alpha: false,
                willReadFrequently: true,
            });
            this.resize();
        });

        this.coordinates = document.createElement('div');
        this.coordinates.className = 'map-coordinates';
        this.coordinates.textContent = 'X: 0, Y: 0';
        this.container.appendChild(this.coordinates);

        this.centerButton = document.createElement('button');
        this.centerButton.type = 'button';
        this.centerButton.className = 'map-center-button';
        this.centerButton.innerText = 'Center on character';
        this.centerButton.addEventListener('click', () => {
            if (typeof currentTile !== 'undefined' && currentTile) {
                this.centerOn(currentTile.x, currentTile.y);
            }
        });
        this.container.appendChild(this.centerButton);

        // A tile that only holds camping buildings is represented by the Tent
        // image, exactly as before. Every other building type uses its own
        // 32x32 icon from images/Buildings/icons/<defId>.png.
        this.campingOverlayImage = new Image();
        this.campingOverlayImage.src = 'images/Buildings/Tent.png';
        this.campingOverlayImage.addEventListener('load', () => this.draw());
        this.buildingIconImages = new Map();

        this.tooltip = document.createElement('div');
        this.tooltip.className = 'tooltip';
        this.tooltip.style.display = 'none';
        this.tooltip.style.pointerEvents = 'none';
        this.tooltip.style.zIndex = '20';
        document.body.appendChild(this.tooltip);

        this.bindEvents();
        this.resize();
        this.jumpToStart();

        if (typeof ResizeObserver !== 'undefined') {
            this.resizeObserver = new ResizeObserver(() => this.resize());
            this.resizeObserver.observe(this.container);
        }
        // Keep the window listener as well: some Firefox builds do not emit a
        // usable ResizeObserver entry when a hidden tab becomes visible.
        window.addEventListener('resize', () => this.resize());
        window.addEventListener('pageshow', () => this.resize());
        document.addEventListener('visibilitychange', () => {
            if (!document.hidden) this.resize();
        });

        requestAnimationFrame(() => this.draw());
    }

    bindEvents() {
        this.canvas.addEventListener('mousedown', (event) => this.startDrag(event));
        this.canvas.addEventListener('mousemove', (event) => this.onMouseMove(event));
        this.canvas.addEventListener('mouseleave', () => {
            if (!this.dragging) this.clearHover();
        });
        this.canvas.addEventListener('wheel', (event) => this.onWheel(event), { passive: false });
        this.canvas.addEventListener('dblclick', (event) => this.onDoubleClick(event));
        window.addEventListener('mouseup', () => this.stopDrag());
        window.addEventListener('blur', () => this.stopDrag());
    }

    getTileStateKey(x, y) {
        return x + ',' + y;
    }

    setTileStates(states, discoveredTiles) {
        const source = states && typeof states === 'object' ? states : {};
        this.releaseChunkLayers();
        this.discoveryBounds = null;
        this.discoveredByRow.clear();
        this.lastDiscoveryCenterX = null;
        this.lastDiscoveryCenterY = null;
        this.lastDiscoveryRange = null;
        if (this.world && typeof this.world.setGenerationBounds === "function") {
            this.world.setGenerationBounds(null);
        }

        if (Array.isArray(discoveredTiles)) {
            this.applyDiscoveredRows(discoveredTiles);
        }

        Object.keys(source).forEach((key) => {
            const state = source[key];
            if (!state || typeof state !== "object") return;

            const coordinates = String(key).split(",");
            const x = Number(coordinates[0]);
            const y = Number(coordinates[1]);
            if (!Number.isFinite(x) || !Number.isFinite(y)) return;

            if (isDefaultDiscoveredTileState(state)) {
                this.noteDiscoveredTile(x, y);
                return;
            }

            const tile = ensureGameplayTileState(
                this.world.getTileData(x, y),
                x,
                y
            );
            if (!tile) return;

            this.applyTileStateData(tile, state);
            if (tile.discovered) this.noteDiscoveredTile(x, y);
        });

        this.updateGenerationBounds();
    }

    noteDiscoveredBounds(tileX, tileY) {
        if (!this.discoveryBounds) {
            this.discoveryBounds = {
                minX: tileX, maxX: tileX, minY: tileY, maxY: tileY,
            };
            return;
        }
        this.discoveryBounds.minX = Math.min(this.discoveryBounds.minX, tileX);
        this.discoveryBounds.maxX = Math.max(this.discoveryBounds.maxX, tileX);
        this.discoveryBounds.minY = Math.min(this.discoveryBounds.minY, tileY);
        this.discoveryBounds.maxY = Math.max(this.discoveryBounds.maxY, tileY);
    }

    addDiscoveredRow(x, y) {
        const tileX = Number(x);
        const tileY = Number(y);
        if (!Number.isFinite(tileX) || !Number.isFinite(tileY)) return;
        let row = this.discoveredByRow.get(tileY);
        if (!row) {
            row = new Set();
            this.discoveredByRow.set(tileY, row);
        }
        row.add(tileX);
    }

    isDiscoveredTile(x, y) {
        const row = this.discoveredByRow.get(Number(y));
        return !!row && row.has(Number(x));
    }

    applyDiscoveredRows(rows) {
        if (!Array.isArray(rows)) return;
        rows.forEach((row) => {
            if (!row || !Array.isArray(row.ranges)) return;
            const y = Number(row.y);
            if (!Number.isFinite(y)) return;
            row.ranges.forEach((range) => {
                if (!Array.isArray(range) || range.length < 2) return;
                const start = Math.floor(Number(range[0]));
                const end = Math.floor(Number(range[1]));
                if (!Number.isFinite(start) || !Number.isFinite(end)) return;
                for (let x = start; x <= end; x++) {
                    this.addDiscoveredRow(x, y);
                }
                this.noteDiscoveredBounds(start, y);
                this.noteDiscoveredBounds(end, y);
            });
        });
    }

    noteDiscoveredTile(x, y) {
        const tileX = Number(x);
        const tileY = Number(y);
        if (!Number.isFinite(tileX) || !Number.isFinite(tileY)) return;
        this.addDiscoveredRow(tileX, tileY);
        this.noteDiscoveredBounds(tileX, tileY);
    }

    collectDiscoveredTiles() {
        const rows = [];
        this.discoveredByRow.forEach((xSet, y) => {
            if (!xSet || !xSet.size) return;
            const values = Array.from(xSet).sort((a, b) => a - b);
            const ranges = [];
            let start = values[0];
            let end = values[0];
            for (let i = 1; i < values.length; i++) {
                const x = values[i];
                if (x === end + 1) {
                    end = x;
                    continue;
                }
                ranges.push([start, end]);
                start = x;
                end = x;
            }
            ranges.push([start, end]);
            rows.push({ y: Number(y), ranges: ranges });
        });
        rows.sort((a, b) => a.y - b.y);
        return rows;
    }

    updateGenerationBounds() {
        if (!this.discoveryBounds || !this.world
            || typeof this.world.setGenerationBounds !== "function") {
            return;
        }
        const margin = this.generationMargin;
        this.world.setGenerationBounds({
            minX: this.discoveryBounds.minX - margin,
            maxX: this.discoveryBounds.maxX + margin,
            minY: this.discoveryBounds.minY - margin,
            maxY: this.discoveryBounds.maxY + margin,
        });
    }

    applyTileStateData(tile, state) {
        if (!tile || !state || typeof state !== "object") return tile;

        const revealed = Number(state.revealed);
        const legacyScouted = Number(state.scouted);
        const investigated = Number(state.investigated);
        const hiddenstuff = Number(state.hiddenstuff);
        const maxSearchUnits = Number(state.maxSearchUnits);

        if (Number.isFinite(revealed)) {
            tile.revealed = Math.max(0, revealed);
        } else if (Number.isFinite(legacyScouted)) {
            // Old saves stored the same value under `scouted`.
            tile.revealed = Math.max(0, legacyScouted);
        }
        if (Number.isFinite(investigated)) {
            tile.investigated = Math.max(0, investigated);
        }
        if (Number.isFinite(hiddenstuff)) {
            tile.hiddenstuff = Math.max(0, hiddenstuff);
        }
        if (typeof state.discovered === "boolean") {
            tile.discovered = state.discovered;
        } else if ((Number.isFinite(revealed) && revealed > 0)
            || (Number.isFinite(investigated) && investigated > 0)) {
            // Old saves had no discovery flag: anything already explored was
            // necessarily seen before.
            tile.discovered = true;
        }
        if (tile.revealed >= EXPLORATION_COMPLETE) tile.discovered = true;
        tile.maxSearchUnits = Number.isFinite(maxSearchUnits)
            ? Math.max(tile.hiddenstuff, maxSearchUnits)
            : Math.max(tile.maxSearchUnits || 0, tile.hiddenstuff);
        return tile;
    }

    getGameplayTile(x, y) {
        return ensureGameplayTileState(
            this.world.getTileData(x, y),
            x,
            y
        );
    }

    getTilePassability(x, y) {
        const tile = this.world.getTileData(x, y);
        const type = tile ? this.tileTypeById.get(tile.type) : null;
        const passability = Number(type && type.passability);
        return Number.isFinite(passability) && passability > 0 ? passability : 1;
    }

    serializeTileState(tile) {
        if (!tile) return null;
        const revealed = Math.max(0, Number(tile.revealed) || 0);
        const investigated = Math.max(0, Number(tile.investigated) || 0);
        const hiddenstuff = Math.max(0, Number(tile.hiddenstuff) || 0);
        const maxSearchUnits = Math.max(
            hiddenstuff,
            Number(tile.maxSearchUnits) || 0
        );
        const discovered = tile.discovered === true
            || revealed > 0
            || investigated > 0;
        if (!discovered && revealed <= 0 && investigated <= 0 && hiddenstuff <= 0) {
            return null;
        }
        return {
            revealed: revealed,
            investigated: investigated,
            hiddenstuff: hiddenstuff,
            maxSearchUnits: maxSearchUnits,
            discovered: discovered,
        };
    }

    hasFullyScoutedTile() {
        if (typeof currentTile !== "undefined" && currentTile
            && Number(currentTile.revealed) >= EXPLORATION_COMPLETE) {
            return true;
        }
        let found = false;
        this.world.chunks.forEach(function (chunk) {
            if (found) return;
            chunk.forEach(function (row) {
                if (found) return;
                row.forEach(function (tile) {
                    if (tile && Number(tile.revealed) >= EXPLORATION_COMPLETE) {
                        found = true;
                    }
                });
            });
        });
        return found;
    }

    collectTileStates() {
        const states = {};
        const size = this.world.chunkSize;

        this.world.chunks.forEach((chunk, key) => {
            const coordinates = String(key).split(',');
            const chunkX = Number(coordinates[0]);
            const chunkY = Number(coordinates[1]);
            if (!Number.isFinite(chunkX) || !Number.isFinite(chunkY)) return;

            chunk.forEach((row, localY) => {
                row.forEach((tile, localX) => {
                    if (!tile) return;
                    const worldX = chunkX * size + localX;
                    const worldY = chunkY * size + localY;
                    const state = this.serializeTileState(tile);
                    if (!state) return;
                    if (tile.discovered) this.addDiscoveredRow(worldX, worldY);
                    if (isDefaultDiscoveredTileState(state)) return;
                    states[this.getTileStateKey(worldX, worldY)] = state;
                });
            });
        });

        // The current tile normally belongs to a generated chunk, but keep a
        // fallback for the initial plain tile before the map has been built.
        if (typeof currentTile !== 'undefined' && currentTile) {
            const state = this.serializeTileState(currentTile);
            if (state) {
                if (currentTile.discovered) {
                    this.addDiscoveredRow(currentTile.x, currentTile.y);
                }
                if (!isDefaultDiscoveredTileState(state)) {
                    states[this.getTileStateKey(currentTile.x, currentTile.y)] = state;
                }
            }
        }

        return states;
    }

    collectTileStateSave() {
        return {
            tileStates: this.collectTileStates(),
            discoveredTiles: this.collectDiscoveredTiles(),
        };
    }

    getBuildingsOnTile(x, y) {
        if (typeof buildings !== 'undefined' && Array.isArray(buildings)) {
            return buildings.filter((building) => {
                return building && building.x === x && building.y === y;
            });
        }

        const tile = this.world.getTileData(x, y);
        return tile && Array.isArray(tile.buildings) ? tile.buildings : [];
    }

    // Categories that are represented on the map. Furniture is intentionally
    // left out: it has no map icons and the tile overlay only describes
    // camping, buildings and houses. Planted trees keep their own map art.
    getMapBuildingIconPath(defId) {
        return 'images/Buildings/icons/' + defId + '.png';
    }

    getBuildingIcon(defId) {
        if (!defId) return null;

        let image = this.buildingIconImages.get(defId);
        if (!image) {
            image = new Image();
            image.src = this.getMapBuildingIconPath(defId);
            image.addEventListener('load', () => this.draw());
            this.buildingIconImages.set(defId, image);
        }
        return image;
    }

    // Scans the buildings on one tile and returns both the unique non-tree
    // definitions that should be shown there and whether the tile holds any
    // camping building. Order follows the building list, so the first four
    // types are stable across redraws. Unfinished buildings are shown too,
    // matching the previous camping overlay behaviour.
    // Camping is excluded from the icon list, exactly like Stone road: a
    // camping-only tile keeps the single Tent image instead, and camping never
    // appears in the full-tile or 2x2 building grids.
    getMapBuildingOverlayData(x, y) {
        const tileBuildings = this.getBuildingsOnTile(x, y);
        const defs = [];
        const seen = new Set();
        let hasCamping = false;

        for (let i = 0; i < tileBuildings.length; i++) {
            const building = tileBuildings[i];
            if (!building) continue;

            const def = typeof getBuildingDefinition === 'function'
                ? getBuildingDefinition(building.defId)
                : null;
            if (!def || def.plantedTree) continue;
            // Roads are already drawn as connecting lines on the map.
            if (def.id === 'stone-road') continue;
            // Camping buildings share the Tent overlay instead of an icon.
            if (def.category === 'camping') {
                hasCamping = true;
                continue;
            }
            if (def.category !== 'buildings' && def.category !== 'houses') {
                continue;
            }

            const key = def.id || building.defId;
            if (seen.has(key)) continue;
            seen.add(key);
            defs.push(def);
        }

        return { defs: defs, hasCamping: hasCamping };
    }

    getMapDisplayBuildingDefs(x, y) {
        return this.getMapBuildingOverlayData(x, y).defs;
    }

    drawBuildingIcon(image, screenX, screenY, size) {
        if (!image || size <= 0) return;
        if (!image.complete || image.naturalWidth <= 0) return;
        this.ctx.drawImage(image, screenX, screenY, size, size);
    }

    // Draws building icons over every visible tile. Called after the river and
    // road passes, so the overlay sits on top of those, but before fog of war.
    // The rules are deterministic:
    //   - far zoom -> no building overlay at all (roads/rivers stay visible);
    //   - camping-only tile -> the Tent image stretched over the tile;
    //   - exactly one displayed building type -> its icon stretched full tile;
    //   - otherwise -> up to four unique types in a 2x2 grid.
    drawBuildingOverlays(startX, startY, endX, endY) {
        if (this.tileSize < this.minBuildingOverlayTileSize) return;

        for (let y = startY; y <= endY; y++) {
            for (let x = startX; x <= endX; x++) {
                const overlay = this.getMapBuildingOverlayData(x, y);
                const defs = overlay.defs;
                if (!defs.length && !overlay.hasCamping) continue;

                const sx = x * this.tileSize - this.cameraX;
                const sy = y * this.tileSize - this.cameraY;

                if (!defs.length) {
                    this.drawBuildingIcon(this.campingOverlayImage, sx, sy, this.tileSize);
                    continue;
                }

                if (defs.length === 1) {
                    this.drawBuildingIcon(
                        this.getBuildingIcon(defs[0].id),
                        sx,
                        sy,
                        this.tileSize
                    );
                    continue;
                }

                const half = this.tileSize / 2;
                const positions = [
                    [sx, sy],
                    [sx + half, sy],
                    [sx, sy + half],
                    [sx + half, sy + half],
                ];
                const count = Math.min(4, defs.length);
                for (let i = 0; i < count; i++) {
                    this.drawBuildingIcon(
                        this.getBuildingIcon(defs[i].id),
                        positions[i][0],
                        positions[i][1],
                        half
                    );
                }
            }
        }
    }

    focusTile(x, y) {
        this.focalTile = { x, y };
        this.renderCoordinates(x, y, false);
        this.centerOn(x, y);
    }

    isForestRiverTile(x, y) {
        const tile = this.world.getTileData(x, y);
        return !!tile
            && (tile.type === 5 || tile.type === 6)
            && Array.isArray(tile.riverLinks)
            && tile.riverLinks.length > 0;
    }

    findNearestForestRiver(maxRadius = 256) {
        if (this.isForestRiverTile(0, 0)) return { x: 0, y: 0 };

        let best = null;
        let bestDistance = Infinity;
        for (let radius = 1; radius <= maxRadius; radius++) {
            if (best && radius * radius > bestDistance) break;

            const testTile = (x, y) => {
                if (!this.isForestRiverTile(x, y)) return;
                const distance = x * x + y * y;
                if (distance < bestDistance) {
                    bestDistance = distance;
                    best = { x, y };
                }
            };

            for (let dx = -radius; dx <= radius; dx++) {
                testTile(dx, -radius);
                testTile(dx, radius);
            }
            for (let dy = -radius + 1; dy < radius; dy++) {
                testTile(-radius, dy);
                testTile(radius, dy);
            }
        }

        return best;
    }

    jumpToStart(updateCurrentTile = true) {
        const startTile = this.findNearestForestRiver() || { x: 0, y: 0 };
        this.focalTile = startTile;
        this.renderCoordinates(startTile.x, startTile.y, false);

        if (updateCurrentTile && typeof currentTile !== 'undefined' && currentTile) {
            currentTile = this.getGameplayTile(startTile.x, startTile.y);
            if (typeof updateMenuStatus === 'function') updateMenuStatus();
        }

        this.centerOn(startTile.x, startTile.y);
    }

    getSeed() {
        return this.world.seed;
    }

    setSeed(seed) {
        this.world.setSeed(seed);
        this.discoveryBounds = null;
        this.hover = null;
        this.hideTooltip();
        this.jumpToStart(false);
    }

    startDrag(event) {
        if (event.button !== 0) return;
        this.dragging = true;
        this.dragStartX = event.clientX;
        this.dragStartY = event.clientY;
        this.cameraStartX = this.cameraX;
        this.cameraStartY = this.cameraY;
        this.hideTooltip();
        this.canvas.classList.add('dragging');
    }

    onMouseMove(event) {
        if (this.dragging) {
            this.cameraX = this.cameraStartX - (event.clientX - this.dragStartX);
            this.cameraY = this.cameraStartY - (event.clientY - this.dragStartY);
            this.draw();
            return;
        }
        this.updateHover(event);
    }

    stopDrag() {
        if (!this.dragging) return;
        this.dragging = false;
        this.canvas.classList.remove('dragging');
    }

    onWheel(event) {
        event.preventDefault();
        const rect = this.canvas.getBoundingClientRect();
        const mouseX = event.clientX - rect.left;
        const mouseY = event.clientY - rect.top;
        const worldX = (this.cameraX + mouseX) / this.tileSize;
        const worldY = (this.cameraY + mouseY) / this.tileSize;
        const factor = event.deltaY < 0 ? 1.12 : 1 / 1.12;
        const nextSize = Math.max(this.minTileSize, Math.min(this.maxTileSize, this.tileSize * factor));

        this.tileSize = nextSize;
        this.cameraX = worldX * nextSize - mouseX;
        this.cameraY = worldY * nextSize - mouseY;
        this.draw();
        this.updateHover(event);
    }

    clearHover() {
        this.hover = null;
        this.renderCoordinates(this.focalTile.x, this.focalTile.y, false);
        this.hideTooltip();
        this.draw();
    }

    // Re-renders the coordinate box without changing the focused or hovered
    // tile. Called after buildings on the tile change.
    refreshCoordinates() {
        const tile = this.hover || this.focalTile;
        this.renderCoordinates(tile.x, tile.y, this.hover != null);
    }

    formatBuildingQuality(value) {
        const quality = Number(value);
        const safeQuality = Number.isFinite(quality) && quality > 0 ? quality : 1;
        return Math.round(safeQuality * 100) / 100;
    }

    // Buildings on the tile, e.g. "Tent Q1, Leaf Bedroll Q3.67 (42%)".
    // Unfinished buildings are marked with their construction progress.
    getTileBuildingList(tileX, tileY) {
        let list = [];

        if (typeof buildings !== 'undefined' && Array.isArray(buildings)) {
            list = buildings.filter((building) => building
                && building.x === tileX
                && building.y === tileY);
        } else {
            const tile = this.world.getTileData(tileX, tileY);
            list = (tile && Array.isArray(tile.buildings) ? tile.buildings : [])
                .filter((building) => building);
        }

        if (!list.length) return 'none';

        return list.map((building) => {
            const def = typeof getBuildingDefinition === 'function'
                ? getBuildingDefinition(building.defId)
                : null;
            const name = (def && typeof getBuildingDisplayName === 'function')
                ? getBuildingDisplayName(building, def)
                : (def ? def.name : String(building.defId || 'Building'));
            const label = `${name} Q${this.formatBuildingQuality(building.quality)}`;

            if (building.completed) return label;

            const totalWork = def ? Number(def.workPoints) : 0;
            const workPoints = Number(building.workPoints);
            if (!Number.isFinite(totalWork) || totalWork <= 0 || !Number.isFinite(workPoints)) {
                return `${label} (unfinished)`;
            }

            const progress = Math.max(0, Math.min(1, (totalWork - workPoints) / totalWork));
            return `${label} (${Math.round(progress * 100)}%)`;
        }).join(', ');
    }

    renderCoordinates(tileX, tileY, detailed) {
        const tile = this.getGameplayTile(tileX, tileY);
        const sightRange = typeof getSightRange === "function" ? getSightRange() : 0;
        if (!tile || !tile.discovered) {
            this.coordinates.innerHTML = `X: ${tileX}, Y: ${tileY} | Not discovered territory`
                + `<br>SightRange: ${sightRange}`;
            return;
        }
        const type = this.tileTypeById.get(tile.type);
        const name = type ? type.name : 'Unknown';
        const char = type ? type.char : '';
        const passability = Number(type && type.passability);
        const safePassability = Number.isFinite(passability) && passability > 0
            ? passability
            : 1;

        let line = `X: ${tileX}, Y: ${tileY} | ${char} ${name}`;

        if (detailed) {
            const river = tile.river ? ' | 💧 River' : '';
            line += ` | H: ${tile.elevation.toFixed(3)} | T: ${tile.temperature.toFixed(3)} | W: ${tile.humidity.toFixed(3)}${river}`;
            line += `<br>Passability: ${Math.round(safePassability * 100)}% (travel x${Math.round(100 / safePassability) / 100})`;
            line += `<br>Space: ${this.formatTileSpace(tile.space, tile.harvestedTrees)}`;
        }

        line += `<br><span class="tile-buildings">Buildings: ${this.getTileBuildingList(tileX, tileY)}</span>`;
        line += `<br>SightRange: ${sightRange}`;
        this.coordinates.innerHTML = line;
    }

    hideTooltip() {
        this.tooltip.style.display = 'none';
    }

    formatTileSpace(space, harvestedTrees) {
        const entries = Object.entries(space || {}).filter(([, amount]) => Number(amount) > 0);
        if (entries.length === 0) return 'none';
        return entries.map(([name, amount]) => {
            const harvested = Number(harvestedTrees && harvestedTrees[name]) || 0;
            return harvested > 0
                ? `${name} ${amount} (${harvested} Harvested)`
                : `${name} ${amount}`;
        }).join(', ');
    }

    getTileAtClientPoint(event) {
        const rect = this.canvas.getBoundingClientRect();
        const mouseX = event.clientX - rect.left;
        const mouseY = event.clientY - rect.top;
        return {
            x: Math.floor((this.cameraX + mouseX) / this.tileSize),
            y: Math.floor((this.cameraY + mouseY) / this.tileSize),
        };
    }

    onDoubleClick(event) {
        event.preventDefault();
        const tile = this.getTileAtClientPoint(event);
        this.focalTile = { x: tile.x, y: tile.y };
        if (typeof handleMapTileDoubleClick === "function") {
            handleMapTileDoubleClick(tile.x, tile.y, event);
        }
    }

    updateHover(event) {
        const rect = this.canvas.getBoundingClientRect();
        const mouseX = event.clientX - rect.left;
        const mouseY = event.clientY - rect.top;
        const tileX = Math.floor((this.cameraX + mouseX) / this.tileSize);
        const tileY = Math.floor((this.cameraY + mouseY) / this.tileSize);
        const tile = this.getGameplayTile(tileX, tileY);
        if (!tile || !tile.discovered) {
            this.hover = { x: tileX, y: tileY };
            this.renderCoordinates(tileX, tileY, true);
            this.tooltip.innerHTML = "Not discovered territory";
            this.tooltip.style.display = 'block';

            const undiscoveredWidth = this.tooltip.offsetWidth;
            const undiscoveredHeight = this.tooltip.offsetHeight;
            let undiscoveredLeft = event.clientX + 14;
            let undiscoveredTop = event.clientY + 18;
            if (undiscoveredLeft + undiscoveredWidth > window.innerWidth - 4) {
                undiscoveredLeft = event.clientX - undiscoveredWidth - 14;
            }
            if (undiscoveredTop + undiscoveredHeight > window.innerHeight - 4) {
                undiscoveredTop = event.clientY - undiscoveredHeight - 14;
            }
            this.tooltip.style.left = Math.max(4, undiscoveredLeft) + 'px';
            this.tooltip.style.top = Math.max(4, undiscoveredTop) + 'px';
            this.draw();
            return;
        }
        const type = this.tileTypeById.get(tile.type);
        const passability = Number(type && type.passability);
        const safePassability = Number.isFinite(passability) && passability > 0
            ? passability
            : 1;

        this.hover = { x: tileX, y: tileY };
        this.renderCoordinates(tileX, tileY, true);

        const name = type ? type.name : 'Unknown';
        const char = type ? type.char : '';
        this.tooltip.innerHTML =
            `X: ${tileX}, Y: ${tileY}<br>${char} ${name}<br>H: ${tile.elevation.toFixed(3)} | T: ${tile.temperature.toFixed(3)} | W: ${tile.humidity.toFixed(3)}${tile.river ? '<br>💧 River' : ''}`
            + `<br>Passability: ${Math.round(safePassability * 100)}% (travel x${Math.round(100 / safePassability) / 100})`;
        this.tooltip.style.display = 'block';

        const tooltipWidth = this.tooltip.offsetWidth;
        const tooltipHeight = this.tooltip.offsetHeight;
        let left = event.clientX + 14;
        let top = event.clientY + 18;
        if (left + tooltipWidth > window.innerWidth - 4) left = event.clientX - tooltipWidth - 14;
        if (top + tooltipHeight > window.innerHeight - 4) top = event.clientY - tooltipHeight - 14;
        this.tooltip.style.left = Math.max(4, left) + 'px';
        this.tooltip.style.top = Math.max(4, top) + 'px';

        this.draw();
    }

    resize() {
        const previousWidth = this.width || 0;
        const previousHeight = this.height || 0;
        const centerTileX = previousWidth > 0 ? (this.cameraX + previousWidth / 2) / this.tileSize : null;
        const centerTileY = previousHeight > 0 ? (this.cameraY + previousHeight / 2) / this.tileSize : null;

        const rect = this.container.getBoundingClientRect();
        const nextWidth = Math.max(1, Math.floor(rect.width));
        const nextHeight = Math.max(1, Math.floor(rect.height));
        if (!Number.isFinite(nextWidth) || !Number.isFinite(nextHeight)) return;

        this.width = nextWidth;
        this.height = nextHeight;

        // Integer backing-store scaling avoids fractional-device-pixel
        // canvas bugs in Firefox while keeping high-DPI output crisp enough.
        const dpr = Math.max(1, Math.min(2, Math.round(window.devicePixelRatio || 1)));
        const backingWidth = Math.max(1, Math.floor(this.width * dpr));
        const backingHeight = Math.max(1, Math.floor(this.height * dpr));

        this.canvas.style.width = this.width + 'px';
        this.canvas.style.height = this.height + 'px';

        // Only touching width/height when they actually change avoids a needless
        // canvas clear (and context reset) on every ResizeObserver callback.
        if (this.canvas.width !== backingWidth) this.canvas.width = backingWidth;
        if (this.canvas.height !== backingHeight) this.canvas.height = backingHeight;

        this.ctx = this.canvas.getContext('2d', {
            alpha: false,
            willReadFrequently: true,
        });
        if (!this.ctx) return;
        this.ctx.imageSmoothingEnabled = false;
        this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        if (centerTileX !== null && centerTileY !== null) {
            this.cameraX = centerTileX * this.tileSize - this.width / 2;
            this.cameraY = centerTileY * this.tileSize - this.height / 2;
        }

        this.draw();

        // A delayed repaint covers Firefox clearing the surface after the
        // synchronous resize or after a hidden map tab becomes visible.
        requestAnimationFrame(() => this.draw());
    }

    centerOn(tileX, tileY) {
        this.cameraX = (tileX + 0.5) * this.tileSize - this.width / 2;
        this.cameraY = (tileY + 0.5) * this.tileSize - this.height / 2;
        this.draw();
    }

    refresh() {
        this.draw();
    }

    updateDiscoveredTiles() {
        if (typeof currentTile === "undefined" || !currentTile) return;
        ensureGameplayTileState(currentTile, currentTile.x, currentTile.y);
        currentTile.discovered = true;
        this.noteDiscoveredTile(currentTile.x, currentTile.y);
        this.updateGenerationBounds();

        const range = typeof getSightRange === "function"
            ? Math.max(0, Math.floor(getSightRange()))
            : 0;
        const centerX = Number(currentTile.x) || 0;
        const centerY = Number(currentTile.y) || 0;

        if (this.lastDiscoveryCenterX === centerX
            && this.lastDiscoveryCenterY === centerY
            && this.lastDiscoveryRange === range) {
            return;
        }

        this.lastDiscoveryCenterX = centerX;
        this.lastDiscoveryCenterY = centerY;
        this.lastDiscoveryRange = range;
        this.discoverTilesAround(centerX, centerY, range);
    }

    discoverTilesAround(centerX, centerY, radius) {
        const range = Math.min(
            MAX_TILE_DISCOVERY_RADIUS,
            Math.max(0, Math.floor(Number(radius) || 0))
        );
        const maxDistanceSquared = range * range;
        const centerTileX = Number(centerX) || 0;
        const centerTileY = Number(centerY) || 0;

        for (let dy = -range; dy <= range; dy++) {
            const maxDx = Math.floor(Math.sqrt(
                Math.max(0, maxDistanceSquared - dy * dy)
            ));
            const y = centerTileY + dy;
            for (let dx = -maxDx; dx <= maxDx; dx++) {
                this.addDiscoveredRow(centerTileX + dx, y);
            }
        }

        this.noteDiscoveredBounds(centerTileX - range, centerTileY - range);
        this.noteDiscoveredBounds(centerTileX + range, centerTileY + range);
        this.updateGenerationBounds();
    }

    isRareDiscoveryTile(tile) {
        if (!tile) return false;
        return [
            19, 86, 87, 88, 90, 92, 93, 94, 95, 96, 97, 98, 99,
        ].indexOf(Number(tile.type)) !== -1;
    }

    discoverOneNewTile(centerX, centerY, radius) {        const range = Math.max(1, Math.floor(Number(radius) || 10));
        const rareCandidates = [];
        const otherCandidates = [];

        for (let dy = -range; dy <= range; dy++) {
            for (let dx = -range; dx <= range; dx++) {
                if (dx === 0 && dy === 0) continue;
                if (dx * dx + dy * dy > range * range) continue;

                const x = centerX + dx;
                const y = centerY + dy;
                const tile = this.getGameplayTile(x, y);
                if (!tile || tile.discovered) continue;

                const entry = { tile: tile, x: x, y: y };
                if (this.isRareDiscoveryTile(tile)) {
                    rareCandidates.push(entry);
                } else {
                    otherCandidates.push(entry);
                }
            }
        }

        const pool = rareCandidates.length ? rareCandidates : otherCandidates;
        if (!pool.length) return null;

        const chosen = pool[Math.floor(Math.random() * pool.length)];
        chosen.tile.discovered = true;
        this.noteDiscoveredTile(chosen.x, chosen.y);
        this.updateGenerationBounds();
        const type = this.tileTypeById.get(chosen.tile.type);
        return {
            x: chosen.x,
            y: chosen.y,
            name: type ? type.name : "Unknown",
            rare: this.isRareDiscoveryTile(chosen.tile),
        };
    }

    clearDiscoveredTiles() {
        this.world.chunks.forEach((chunk) => {
            chunk.forEach((row) => {
                row.forEach((tile) => {
                    if (tile) tile.discovered = false;
                });
            });
        });
        if (typeof currentTile !== "undefined" && currentTile) {
            currentTile.discovered = false;
        }
        this.discoveryBounds = null;
        this.discoveredByRow.clear();
        this.lastDiscoveryCenterX = null;
        this.lastDiscoveryCenterY = null;
        this.lastDiscoveryRange = null;
        if (this.world && typeof this.world.setGenerationBounds === "function") {
            this.world.setGenerationBounds(null);
        }
    }

    drawFogOfWar(startX, startY, endX, endY) {
        for (let y = startY; y <= endY; y++) {
            for (let x = startX; x <= endX; x++) {
                const tile = this.getGameplayTile(x, y);
                if (!tile) continue;

                const screenX = x * this.tileSize - this.cameraX;
                const screenY = y * this.tileSize - this.cameraY;
                if (!tile.discovered) {
                    this.ctx.fillStyle = "#000000";
                    this.ctx.fillRect(screenX, screenY, this.tileSize, this.tileSize);
                } else if (Number(tile.revealed) < EXPLORATION_COMPLETE) {
                    this.ctx.fillStyle = "rgba(0, 0, 0, 0.5)";
                    this.ctx.fillRect(screenX, screenY, this.tileSize, this.tileSize);
                }
            }
        }
    }

    releaseChunkLayers() {
        if (!this.chunkLayers) return;
        this.chunkLayers.forEach((layer) => {
            if (layer && layer.canvas) {
                layer.canvas.width = 0;
                layer.canvas.height = 0;
            }
        });
        this.chunkLayers.clear();
    }

    pruneChunkLayers(visibleKeys) {
        if (!this.chunkLayers) return;
        this.chunkLayers.forEach((layer, key) => {
            if (visibleKeys.has(key)) return;
            if (layer && layer.canvas) {
                layer.canvas.width = 0;
                layer.canvas.height = 0;
            }
            this.chunkLayers.delete(key);
        });
    }

    getChunkLayer(cx, cy) {
        const chunkSize = Math.max(1, Number(this.world && this.world.chunkSize) || 16);
        const dpr = Math.max(1, Math.min(2, Math.round(window.devicePixelRatio || 1)));
        const key = cx + ',' + cy + ',' + this.tileSize + ',' + dpr;
        const cached = this.chunkLayers.get(key);
        if (cached) return cached;

        const pixelSize = chunkSize * this.tileSize;
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(pixelSize * dpr));
        canvas.height = Math.max(1, Math.round(pixelSize * dpr));
        const ctx = canvas.getContext('2d', {
            alpha: false,
            willReadFrequently: true,
        });
        const segments = [];
        if (!ctx) {
            const fallback = { key: key, canvas: canvas, pixelSize: pixelSize, segments: segments };
            this.chunkLayers.set(key, fallback);
            return fallback;
        }

        ctx.imageSmoothingEnabled = false;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.fillStyle = '#000000';
        ctx.fillRect(0, 0, pixelSize, pixelSize);

        const baseX = cx * chunkSize;
        const baseY = cy * chunkSize;
        for (let ly = 0; ly < chunkSize; ly++) {
            for (let lx = 0; lx < chunkSize; lx++) {
                const tile = this.world.getTileData(baseX + lx, baseY + ly);
                if (!tile) continue;
                const type = this.tileTypeById.get(tile.type);
                const color = type && type.color ? type.color : '#4a8a4a';
                const char = type ? type.char : '';
                const riverLinks = Array.isArray(tile.riverLinks) ? tile.riverLinks : [];
                const screenX = lx * this.tileSize;
                const screenY = ly * this.tileSize;

                if (riverLinks.length > 0) {
                    const centerX = screenX + this.tileSize / 2;
                    const centerY = screenY + this.tileSize / 2;
                    for (const [dx, dy] of riverLinks) {
                        segments.push(
                            centerX, centerY,
                            centerX + dx * this.tileSize / 2,
                            centerY + dy * this.tileSize / 2
                        );
                    }
                }

                ctx.fillStyle = color;
                ctx.fillRect(screenX, screenY, this.tileSize, this.tileSize);

                if (this.tileSize > 20) {
                    ctx.font = `${this.tileSize - 8}px Arial`;
                    ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
                    ctx.fillText(char, screenX + 3, screenY + this.tileSize - 5);
                }
            }
        }

        const layer = { key: key, canvas: canvas, pixelSize: pixelSize, segments: segments };
        this.chunkLayers.set(key, layer);
        return layer;
    }

    draw() {
        if (!this.ctx || this.width <= 1 || this.height <= 1) return;
        // Do not build display chunks while the MAP tab is hidden. Unload any
        // cached layers as well, so hidden chunks never stay in the interface.
        if (!this.container || this.container.offsetParent === null) {
            this.releaseChunkLayers();
            return;
        }

        this.updateDiscoveredTiles();
        this.ctx.clearRect(0, 0, this.width, this.height);
        this.ctx.fillStyle = '#1a1a2e';
        this.ctx.fillRect(0, 0, this.width, this.height);

        const startX = Math.floor(this.cameraX / this.tileSize);
        const startY = Math.floor(this.cameraY / this.tileSize);
        const endX = Math.ceil((this.cameraX + this.width) / this.tileSize);
        const endY = Math.ceil((this.cameraY + this.height) / this.tileSize);
        const chunkSize = Math.max(1, Number(this.world && this.world.chunkSize) || 16);
        const layerSize = chunkSize * this.tileSize;
        const startChunkX = Math.floor(startX / chunkSize);
        const startChunkY = Math.floor(startY / chunkSize);
        const endChunkX = Math.floor(endX / chunkSize);
        const endChunkY = Math.floor(endY / chunkSize);
        const visibleChunkKeys = new Set();
        const riverSegments = [];

        for (let cy = startChunkY; cy <= endChunkY; cy++) {
            for (let cx = startChunkX; cx <= endChunkX; cx++) {
                const layer = this.getChunkLayer(cx, cy);
                if (!layer) continue;
                visibleChunkKeys.add(layer.key);

                const screenX = cx * chunkSize * this.tileSize - this.cameraX;
                const screenY = cy * chunkSize * this.tileSize - this.cameraY;
                this.ctx.drawImage(
                    layer.canvas,
                    screenX,
                    screenY,
                    layerSize,
                    layerSize
                );

                for (let i = 0; i < layer.segments.length; i += 4) {
                    riverSegments.push(
                        layer.segments[i] + screenX,
                        layer.segments[i + 1] + screenY,
                        layer.segments[i + 2] + screenX,
                        layer.segments[i + 3] + screenY
                    );
                }
            }
        }
        this.pruneChunkLayers(visibleChunkKeys);

        if (riverSegments.length > 0) {
            const riverWidth = Math.max(2.5, Math.min(11, this.tileSize * 0.16));
            this.ctx.beginPath();
            for (let i = 0; i < riverSegments.length; i += 4) {
                this.ctx.moveTo(riverSegments[i], riverSegments[i + 1]);
                this.ctx.lineTo(riverSegments[i + 2], riverSegments[i + 3]);
            }
            this.ctx.lineCap = 'round';
            this.ctx.lineJoin = 'round';

            this.ctx.strokeStyle = 'rgba(6, 24, 46, 0.8)';
            this.ctx.lineWidth = riverWidth + 2;
            this.ctx.stroke();

            this.ctx.strokeStyle = '#38bdf8';
            this.ctx.lineWidth = riverWidth;
            this.ctx.stroke();

            this.ctx.strokeStyle = 'rgba(224, 248, 255, 0.85)';
            this.ctx.lineWidth = Math.max(1, riverWidth * 0.35);
            this.ctx.stroke();

            this.ctx.lineCap = 'butt';
            this.ctx.lineJoin = 'miter';
        }

        // Stone road links: a road tile connects to neighbouring discovered
        // road tiles with a thin grey line outlined in black. Each tile draws
        // only its own half of a link, exactly like river segments, so lines
        // stop at the edge of undiscovered territory.
        if (typeof getRoadQualityOnTile === 'function') {
            const roadSegments = [];
            const isKnownRoadTile = (x, y) => {
                if (getRoadQualityOnTile(x, y) === null) return false;
                const tile = this.world.getTileData(x, y);
                if (!tile) return false;
                return tile.discovered === true
                    || Number(tile.revealed) > 0
                    || Number(tile.investigated) > 0;
            };
            const roadDirections = [[0, -1], [1, 0], [0, 1], [-1, 0]];

            for (let y = startY; y <= endY; y++) {
                for (let x = startX; x <= endX; x++) {
                    if (!isKnownRoadTile(x, y)) continue;

                    const centerX = x * this.tileSize - this.cameraX + this.tileSize / 2;
                    const centerY = y * this.tileSize - this.cameraY + this.tileSize / 2;

                    for (let i = 0; i < roadDirections.length; i++) {
                        const dx = roadDirections[i][0];
                        const dy = roadDirections[i][1];
                        if (!isKnownRoadTile(x + dx, y + dy)) continue;
                        roadSegments.push(
                            centerX, centerY,
                            centerX + dx * this.tileSize / 2,
                            centerY + dy * this.tileSize / 2
                        );
                    }
                }
            }

            if (roadSegments.length > 0) {
                const roadWidth = Math.max(1.5, Math.min(6, this.tileSize * 0.09));
                this.ctx.beginPath();
                for (let i = 0; i < roadSegments.length; i += 4) {
                    this.ctx.moveTo(roadSegments[i], roadSegments[i + 1]);
                    this.ctx.lineTo(roadSegments[i + 2], roadSegments[i + 3]);
                }
                this.ctx.lineCap = 'round';
                this.ctx.lineJoin = 'round';

                this.ctx.strokeStyle = '#000000';
                this.ctx.lineWidth = roadWidth + 2;
                this.ctx.stroke();

                this.ctx.strokeStyle = '#9ca3af';
                this.ctx.lineWidth = roadWidth;
                this.ctx.stroke();

                this.ctx.lineCap = 'butt';
                this.ctx.lineJoin = 'miter';
            }
        }

        this.drawBuildingOverlays(startX, startY, endX, endY);
        this.drawFogOfWar(startX, startY, endX, endY);

        if (this.hover) {
            const sx = this.hover.x * this.tileSize - this.cameraX;
            const sy = this.hover.y * this.tileSize - this.cameraY;
            this.ctx.strokeStyle = '#4cc9f0';
            this.ctx.lineWidth = 3;
            this.ctx.strokeRect(sx, sy, this.tileSize, this.tileSize);
        }

        if (typeof currentTile !== 'undefined' && currentTile) {
            const sx = currentTile.x * this.tileSize - this.cameraX;
            const sy = currentTile.y * this.tileSize - this.cameraY;
            const lineWidth = Math.max(3, Math.min(5, this.tileSize * 0.16));
            const inset = lineWidth / 2;
            this.ctx.strokeStyle = '#ff7a00';
            this.ctx.lineWidth = lineWidth;
            this.ctx.strokeRect(
                sx + inset,
                sy + inset,
                this.tileSize - lineWidth,
                this.tileSize - lineWidth
            );

            const visible = sx + this.tileSize > 0 &&
                sx < this.width &&
                sy + this.tileSize > 0 &&
                sy < this.height;

            if (!visible) {
                const tileCenterX = sx + this.tileSize / 2;
                const tileCenterY = sy + this.tileSize / 2;
                const angle = Math.atan2(tileCenterY - this.height / 2, tileCenterX - this.width / 2);

                this.ctx.save();
                this.ctx.translate(
                    this.width / 2 + Math.cos(angle) * 26,
                    this.height / 2 + Math.sin(angle) * 26
                );
                this.ctx.rotate(angle);
                this.ctx.beginPath();
                this.ctx.moveTo(9, 0);
                this.ctx.lineTo(-6, -7);
                this.ctx.lineTo(-3, 0);
                this.ctx.lineTo(-6, 7);
                this.ctx.closePath();
                this.ctx.strokeStyle = 'rgba(0, 0, 0, 0.75)';
                this.ctx.lineWidth = 2;
                this.ctx.stroke();
                this.ctx.fillStyle = '#ff7a00';
                this.ctx.fill();
                this.ctx.restore();
            }
        }
    }
}

function initMapView() {
    const mapContent = document.getElementById('mapcontent');
    if (!mapContent || window.mapView) return;
    window.mapView = new MapView(mapContent);
    if (typeof ensureStartCoordinates === "function") {
        ensureStartCoordinates();
    }
    // Ethernal friendship transfers arrive with the fresh world and spawn on
    // the starting tile before the first discovery refresh.
    if (typeof applyTransferredNpcs === "function") {
        applyTransferredNpcs();
    }
    if (window.mapView && typeof window.mapView.discoverTilesAround === "function"
        && typeof currentTile !== "undefined" && currentTile) {
        window.mapView.discoverTilesAround(currentTile.x, currentTile.y, 10);
        window.mapView.refresh();
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMapView);
} else {
    initMapView();
}
