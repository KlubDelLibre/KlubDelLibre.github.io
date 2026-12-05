import Engine from "./assets/vendor/way-of-life/engine.js";

const stage = document.querySelector("[data-life-stage]");
const canvas = document.querySelector("[data-life-canvas]");

if (stage && canvas) {
  const context = canvas.getContext("2d", { alpha: false });
  const toolbar = document.querySelector("[data-life-toolbar]");
  const toolbarHandle = document.querySelector("[data-life-drag-handle]");
  const closeButton = document.querySelector("[data-life-close]");
  const launchButton = document.querySelector("[data-life-launch]");
  const readout = document.querySelector("[data-life-readout]");
  const generationOutput = document.querySelector("[data-life-generation]");
  const populationOutput = document.querySelector("[data-life-population]");
  const infoButton = document.querySelector("[data-life-info-button]");
  const infoPanel = document.querySelector("[data-life-info-panel]");
  const colorInput = document.querySelector("[data-life-color]");
  const colorTrigger = document.querySelector("[data-life-color-trigger]");
  const colorPicker = document.querySelector("[data-life-color-picker]");
  const colorSurface = document.querySelector("[data-life-color-surface]");
  const colorHandle = document.querySelector("[data-life-color-handle]");
  const hueInput = document.querySelector("[data-life-hue]");
  const colorOutput = document.querySelector("[data-life-color-output]");
  const toolButtons = [...document.querySelectorAll("[data-life-tool]")];
  const actionButtons = [...document.querySelectorAll("[data-life-action]")];
  const playButton = document.querySelector('[data-life-action="play"]');
  const pauseButton = document.querySelector('[data-life-action="pause"]');
  const mobileToolbarQuery = window.matchMedia("(max-width: 560px)");
  // ajustes fijos: tamaño de célula en píxeles, generaciones por segundo y parte de casillas llenas en «aleatorio»
  const cellCss = 5;
  const stepsPerSecond = 20;
  const randomDensity = 0.55;
  // colorines: lo que crece solo hereda el color de una célula vecina y, de vez en cuando, estrena otro
  const birthPalette = [
    0xff1a1a, 0xff7a00, 0xffc400, 0x8fd600, 0x00b84a, 0x00c8c8,
    0x0090ff, 0x0000ff, 0x7a00ff, 0xc800ff, 0xff00a0, 0xff5a7a,
  ];
  const newColorChance = 0.12;
  const acorn = [
    [0, 0],
    [1, 0],
    [1, 2],
    [3, 1],
    [4, 0],
    [5, 0],
    [6, 0],
  ];

  let engine;
  let columns = 0;
  let rows = 0;
  // tamaño de célula: cellCss = en px CSS; cellPx = el mismo tamaño redondeado a píxeles reales de la pantalla,
  // así cada célula cae entera en la rejilla de píxeles y se ve nítida a cualquier escala de Windows/Mac
  let pixelRatio = 1;
  let cellPx = Math.max(2, Math.round(cellCss));
  let cellSize = cellPx;
  let generation = 0;
  let population = 0;
  let running = false;
  let activeTool = "pencil";
  let pointerDrawing = false;
  let previousPointerCell = null;
  let initialCells = [];
  let trail = new Uint8Array();
  let cellColors = new Uint32Array();
  let nextCellColors = new Uint32Array();
  let aliveSnapshot = new Uint8Array();
  let trailColors = new Uint32Array();
  let selectedCellColor = Number.parseInt(colorInput.value.slice(1), 16);
  let lastStepAt = 0;
  let lastCanvasWidth = 0;
  let lastCanvasHeight = 0;
  let resizeFrame = 0;
  let toolbarDrag = null;
  let toolbarPosition = null;
  let colorSurfacePointer = null;
  let selectedHue = 240;
  let selectedSaturation = 1;
  let selectedValue = 1;

  const toolbarStorageKey = "kdl-life-toolbar-position-v5";
  const toolbarInset = 8;
  const colorCssCache = new Map();
  const neonCellColor = 0x00ff00;

  // «dibuja» de la portada: son casillas de verdad del juego, pero ancladas. Entre ellas no se afectan,
  // así la palabra no se deshace sola; lo que llega desde fuera sí choca con ellas, y la goma las borra
  const drawHint = document.querySelector("[data-draw-hint]");
  const wordColor = 0x0000ff;
  let anchored = new Uint8Array();
  let anchoredCells = [];

  const neonThemeActive = () => document.documentElement.dataset.theme === "neon";

  const randomBirthColor = () => birthPalette[Math.floor(Math.random() * birthPalette.length)];

  const colorToCss = (color) => {
    if (colorCssCache.has(color)) return colorCssCache.get(color);
    if (colorCssCache.size > 4096) colorCssCache.clear();
    const cssColor = `#${color.toString(16).padStart(6, "0")}`;
    colorCssCache.set(color, cssColor);
    return cssColor;
  };

  const clamp = (value, minimum, maximum) => Math.min(maximum, Math.max(minimum, value));

  const hsvToHex = (hue, saturation, value) => {
    const normalizedHue = ((hue % 360) + 360) % 360;
    const chroma = value * saturation;
    const sector = normalizedHue / 60;
    const secondary = chroma * (1 - Math.abs((sector % 2) - 1));
    const minimum = value - chroma;
    let red = 0;
    let green = 0;
    let blue = 0;

    if (sector < 1) [red, green] = [chroma, secondary];
    else if (sector < 2) [red, green] = [secondary, chroma];
    else if (sector < 3) [green, blue] = [chroma, secondary];
    else if (sector < 4) [green, blue] = [secondary, chroma];
    else if (sector < 5) [red, blue] = [secondary, chroma];
    else [red, blue] = [chroma, secondary];

    const component = (channel) => Math.round((channel + minimum) * 255)
      .toString(16)
      .padStart(2, "0");

    return `#${component(red)}${component(green)}${component(blue)}`;
  };

  const syncSelectedColor = () => {
    const color = hsvToHex(selectedHue, selectedSaturation, selectedValue);
    selectedCellColor = Number.parseInt(color.slice(1), 16);
    colorInput.value = color;
    colorTrigger.style.setProperty("--life-selected-color", color);
    colorPicker.style.setProperty("--life-picker-hue", selectedHue);
    colorHandle.style.left = `${selectedSaturation * 100}%`;
    colorHandle.style.top = `${(1 - selectedValue) * 100}%`;
    colorOutput.value = color.toUpperCase();
    colorOutput.textContent = colorOutput.value;
    colorSurface.setAttribute("aria-valuenow", String(Math.round(selectedSaturation * 100)));
    colorSurface.setAttribute("aria-valuetext", color.toUpperCase());
  };

  const setColorPickerOpen = (open) => {
    colorPicker.hidden = !open;
    colorTrigger.setAttribute("aria-expanded", String(open));
    if (open) colorSurface.focus();
  };

  const updateColorFromPointer = (event) => {
    const rect = colorSurface.getBoundingClientRect();
    selectedSaturation = clamp((event.clientX - rect.left) / rect.width, 0, 1);
    selectedValue = 1 - clamp((event.clientY - rect.top) / rect.height, 0, 1);
    syncSelectedColor();
  };

  // El panel se mueve por toda la pantalla de portada, también por encima del menú
  // (cuando el menú queda arriba en pantallas estrechas, el escenario empieza debajo: se permite subir hasta el borde de la página).
  // el panel puede ir a cualquier sitio de la pantalla
  const toolbarLimits = () => ({
    minLeft: toolbarInset,
    minTop: toolbarInset,
    maxLeft: Math.max(toolbarInset, stage.clientWidth - toolbar.offsetWidth - toolbarInset),
    maxTop: Math.max(toolbarInset, stage.clientHeight - toolbar.offsetHeight - toolbarInset),
  });

  const setToolbarPosition = (left, top, remember = true) => {
    const { minLeft, minTop, maxLeft, maxTop } = toolbarLimits();
    const clampedLeft = Math.min(maxLeft, Math.max(minLeft, left));
    const clampedTop = Math.min(maxTop, Math.max(minTop, top));

    toolbar.style.left = `${clampedLeft}px`;
    toolbar.style.top = `${clampedTop}px`;

    if (remember) {
      toolbarPosition = {
        x: maxLeft === minLeft ? 0 : (clampedLeft - minLeft) / (maxLeft - minLeft),
        y: maxTop === minTop ? 0 : (clampedTop - minTop) / (maxTop - minTop),
      };
    }
  };

  const applyToolbarPosition = () => {
    if (mobileToolbarQuery.matches) {
      toolbar.style.removeProperty("left");
      toolbar.style.removeProperty("top");
      return;
    }

    if (!toolbarPosition || toolbar.hidden) return;
    const { minLeft, minTop, maxLeft, maxTop } = toolbarLimits();
    setToolbarPosition(
      minLeft + toolbarPosition.x * (maxLeft - minLeft),
      minTop + toolbarPosition.y * (maxTop - minTop),
      false,
    );
  };

  const saveToolbarPosition = () => {
    if (!toolbarPosition) return;
    try {
      window.localStorage.setItem(toolbarStorageKey, JSON.stringify(toolbarPosition));
    } catch {
      // The panel remains draggable when storage is unavailable.
    }
  };

  try {
    const savedPosition = JSON.parse(window.localStorage.getItem(toolbarStorageKey));
    if (
      Number.isFinite(savedPosition?.x) &&
      Number.isFinite(savedPosition?.y) &&
      savedPosition.x >= 0 &&
      savedPosition.x <= 1 &&
      savedPosition.y >= 0 &&
      savedPosition.y <= 1
    ) {
      toolbarPosition = savedPosition;
    }
  } catch {
    toolbarPosition = null;
  }

  const setInfoOpen = (open) => {
    infoPanel.hidden = !open;
    infoButton.setAttribute("aria-expanded", String(open));
    if (open) setColorPickerOpen(false);
    applyToolbarPosition();
  };

  // la web empieza con el panel cerrado: lo abre el dibujito del planeador, al lado del idioma
  const setPanelOpen = (open) => {
    toolbar.hidden = !open;
    readout.hidden = !open;
    launchButton.setAttribute("aria-expanded", String(open));
    document.documentElement.dataset.lifePanel = open ? "open" : "closed";
    setColorPickerOpen(false);
    setInfoOpen(false);
  };

  const setRunning = (value) => {
    running = value;
    playButton.disabled = value;
    pauseButton.disabled = !value;
  };

  toolbarHandle.addEventListener("pointerdown", (event) => {
    if (!event.isPrimary || (event.pointerType === "mouse" && event.button !== 0)) return;
    if (event.target.closest?.("button")) return;

    const toolbarRect = toolbar.getBoundingClientRect();
    toolbarDrag = {
      pointerId: event.pointerId,
      offsetX: event.clientX - toolbarRect.left,
      offsetY: event.clientY - toolbarRect.top,
    };
    toolbarHandle.setPointerCapture(event.pointerId);
    toolbar.classList.add("is-dragging");
    event.preventDefault();
  });

  toolbarHandle.addEventListener("pointermove", (event) => {
    if (!toolbarDrag || event.pointerId !== toolbarDrag.pointerId) return;

    const stageRect = stage.getBoundingClientRect();
    setToolbarPosition(
      event.clientX - stageRect.left - toolbarDrag.offsetX,
      event.clientY - stageRect.top - toolbarDrag.offsetY,
    );
  });

  const stopToolbarDrag = (event) => {
    if (!toolbarDrag || event.pointerId !== toolbarDrag.pointerId) return;
    toolbarDrag = null;
    toolbar.classList.remove("is-dragging");
    saveToolbarPosition();
    if (toolbarHandle.hasPointerCapture(event.pointerId)) {
      toolbarHandle.releasePointerCapture(event.pointerId);
    }
  };

  toolbarHandle.addEventListener("pointerup", stopToolbarDrag);
  toolbarHandle.addEventListener("pointercancel", stopToolbarDrag);

  launchButton.addEventListener("click", () => setPanelOpen(toolbar.hidden));
  infoButton.addEventListener("click", () => setInfoOpen(infoPanel.hidden));
  closeButton.addEventListener("click", () => {
    setPanelOpen(false);
    launchButton.focus();
  });
  mobileToolbarQuery.addEventListener("change", applyToolbarPosition);

  const createEngine = () => {
    engine = new Engine(columns, rows);
    engine.init();
    const cellCount = columns * rows;
    trail = new Uint8Array(cellCount);
    cellColors = new Uint32Array(cellCount);
    nextCellColors = new Uint32Array(cellCount);
    aliveSnapshot = new Uint8Array(cellCount);
    trailColors = new Uint32Array(cellCount);
    anchored = new Uint8Array(cellCount);
    anchoredCells = [];
  };

  const setCell = (column, row, value = 1, color = selectedCellColor) => {
    if (column < 0 || column >= columns || row < 0 || row >= rows) return;
    const index = row * columns + column;
    engine.set(row + 1, column + 1, value);
    anchored[index] = 0;
    trail[index] = value ? 255 : 0;
    cellColors[index] = value ? color : 0;
    trailColors[index] = value ? color : 0;
  };

  const getAliveCells = () => {
    const cells = [];

    for (let row = 0; row < rows; row += 1) {
      for (let column = 0; column < columns; column += 1) {
        const index = row * columns + column;
        if (engine.cellSafe(row, column) && !anchored[index]) cells.push([column, row, cellColors[index]]);
      }
    }

    return cells;
  };

  const applyCells = (cells) => {
    cells.forEach(([column, row, color]) => {
      setCell(column, row, 1, color ?? selectedCellColor);
    });
  };

  const centerPattern = (cells) => {
    const width = Math.max(...cells.map(([column]) => column)) + 1;
    const height = Math.max(...cells.map(([, row]) => row)) + 1;
    const offsetColumn = Math.max(0, Math.floor((columns - width) / 2));
    const offsetRow = Math.max(0, Math.floor((rows - height) / 2));

    return cells.map(([column, row]) => [column + offsetColumn, row + offsetRow]);
  };

  const randomCells = () => {
    const cells = [];

    for (let row = 0; row < rows; row += 1) {
      for (let column = 0; column < columns; column += 1) {
        if (Math.random() < randomDensity) cells.push([column, row]);
      }
    }

    return cells;
  };

  // la bellota nace a la izquierda, en el hueco entre el menú y el pie, y desde ahí crece hacia la derecha
  const placeUnderMenu = (cells) => {
    const menu = document.querySelector(".site-header");
    const footer = document.querySelector(".site-footer");
    if (!menu || !footer) return centerPattern(cells);
    const width = Math.max(...cells.map(([column]) => column)) + 1;
    const height = Math.max(...cells.map(([, row]) => row)) + 1;
    const canvasRect = canvas.getBoundingClientRect();
    const gapTop = clamp(menu.getBoundingClientRect().bottom, 0, canvasRect.height);
    const gapBottom = clamp(footer.getBoundingClientRect().top, gapTop, canvasRect.height);
    const centerColumn = (canvasRect.width * 0.15) / cellSize;
    const centerRow = (gapTop + gapBottom) / 2 / cellSize;
    const offsetColumn = clamp(Math.round(centerColumn - width / 2), 0, Math.max(0, columns - width));
    const offsetRow = clamp(Math.round(centerRow - height / 2), 0, Math.max(0, rows - height - 8));

    // girada de lado: así la mayor parte de lo que nace va hacia la derecha
    return cells.map(([column, row]) => [width - 1 - column + offsetColumn, row + offsetRow]);
  };

  const wordOnScreen = () => document.documentElement.dataset.view !== "section" && drawHint?.getClientRects().length;

  const removeWord = () => {
    anchoredCells.forEach((index) => {
      if (!anchored[index]) return;
      setCell(index % columns, Math.floor(index / columns), 0);
      trail[index] = 255;
      trailColors[index] = wordColor;
    });
    anchoredCells = [];
  };

  // la palabra cae en la rejilla donde está el hueco del svg (centrada en él)
  const placeWord = () => {
    removeWord();
    if (!window.KDLDrawWord || !wordOnScreen()) return;
    const { cells, width, height } = window.KDLDrawWord();
    const canvasRect = canvas.getBoundingClientRect();
    const hintRect = drawHint.getBoundingClientRect();
    const centerColumn = (hintRect.left + hintRect.width / 2 - canvasRect.left) / cellSize;
    const centerRow = (hintRect.top + hintRect.height / 2 - canvasRect.top) / cellSize;
    const offsetColumn = clamp(Math.round(centerColumn - width / 2), 0, Math.max(0, columns - width));
    const offsetRow = clamp(Math.round(centerRow - height / 2), 0, Math.max(0, rows - height));

    cells.forEach(([column, row]) => {
      const x = column + offsetColumn;
      const y = row + offsetRow;
      if (x >= columns || y >= rows) return;
      setCell(x, y, 1, wordColor);
      const index = y * columns + x;
      anchored[index] = 1;
      anchoredCells.push(index);
    });
  };

  // vecinas vivas que no son de la palabra (con la misma vuelta de bordes que el juego)
  const freeNeighbors = (column, row) => {
    let count = 0;
    for (let rowOffset = -1; rowOffset <= 1; rowOffset += 1) {
      for (let columnOffset = -1; columnOffset <= 1; columnOffset += 1) {
        if (rowOffset === 0 && columnOffset === 0) continue;
        const neighborIndex =
          ((row + rowOffset + rows) % rows) * columns + ((column + columnOffset + columns) % columns);
        if (aliveSnapshot[neighborIndex] && !anchored[neighborIndex]) count += 1;
      }
    }
    return count;
  };

  const birthColor = (column, row, previousColors) => {
    if (Math.random() < newColorChance) return randomBirthColor();
    let inherited = 0;
    let count = 0;

    for (let rowOffset = -1; rowOffset <= 1; rowOffset += 1) {
      for (let columnOffset = -1; columnOffset <= 1; columnOffset += 1) {
        if (rowOffset === 0 && columnOffset === 0) continue;

        // lo que sale por un lado entra por el otro
        const neighborColumn = (column + columnOffset + columns) % columns;
        const neighborRow = (row + rowOffset + rows) % rows;
        const neighborIndex = neighborRow * columns + neighborColumn;
        if (!aliveSnapshot[neighborIndex]) continue;

        // todas las vecinas tienen la misma probabilidad de dar su color
        count += 1;
        if (Math.random() * count < 1) inherited = previousColors[neighborIndex];
      }
    }

    return count === 0 ? randomBirthColor() : inherited;
  };

  const updateReadout = () => {
    generationOutput.value = String(generation).padStart(6, "0");
    generationOutput.textContent = generationOutput.value;
    populationOutput.value = String(population).padStart(5, "0");
    populationOutput.textContent = populationOutput.value;
  };

  const scanPopulation = () => {
    let alive = 0;

    for (let row = 0; row < rows; row += 1) {
      for (let column = 0; column < columns; column += 1) {
        const index = row * columns + column;
        if (engine.cellSafe(row, column)) {
          alive += 1;
          trail[index] = 255;
          trailColors[index] = cellColors[index];
        } else if (trail[index] > 0) {
          trail[index] = Math.max(0, trail[index] - 32);
        } else {
          trail[index] = 0;
          trailColors[index] = 0;
        }
      }
    }

    population = alive;
    updateReadout();
  };

  const render = () => {
    const width = canvas.width;
    const height = canvas.height;
    const gap = cellPx >= 4 ? 1 : 0;
    const cellFill = Math.max(1, cellPx - gap);
    const neonTheme = neonThemeActive();

    context.fillStyle = neonTheme ? "#000000" : "#ffffff";
    context.fillRect(0, 0, width, height);

    for (let row = 0; row < rows; row += 1) {
      for (let column = 0; column < columns; column += 1) {
        const index = row * columns + column;
        const alive = engine.cellSafe(row, column);
        const history = trail[index];

        if (!alive && history === 0) continue;

        context.globalAlpha = alive ? 1 : (history / 255) * 0.2;
        const cellColor = alive ? cellColors[index] : trailColors[index];
        context.fillStyle = colorToCss(neonTheme ? neonCellColor : cellColor);
        context.fillRect(column * cellPx, row * cellPx, cellFill, cellFill);
      }
    }

    context.globalAlpha = 1;
    scanPopulation();
  };

  const sizeCanvas = () => {
    const width = Math.max(1, canvas.clientWidth);
    const height = Math.max(1, canvas.clientHeight);
    pixelRatio = Math.min(Math.max(window.devicePixelRatio || 1, 1), 3);
    cellPx = Math.max(2, Math.round(cellCss * pixelRatio));
    cellSize = cellPx / pixelRatio;

    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    context.setTransform(1, 0, 0, 1, 0, 0);
    context.imageSmoothingEnabled = false;

    columns = Math.max(8, Math.floor(canvas.width / cellPx));
    rows = Math.max(8, Math.floor(canvas.height / cellPx));
    lastCanvasWidth = width;
    lastCanvasHeight = height;
  };

  const seedUniverse = (cells = placeUnderMenu(acorn), withWord = true) => {
    setRunning(false);
    generation = 0;
    const coloredCells = cells.map(([column, row, color]) => [
      column,
      row,
      color ?? randomBirthColor(),
    ]);
    createEngine();
    applyCells(coloredCells);
    initialCells = coloredCells.map((cell) => [...cell]);
    if (withWord) placeWord();
    render();
  };

  const rebuildUniverse = () => {
    sizeCanvas();
    seedUniverse();
  };

  const resizeUniverse = () => {
    const cells = getAliveCells();
    const hadWord = anchoredCells.length > 0;
    const wasRunning = running;
    sizeCanvas();
    createEngine();
    applyCells(cells);
    if (hadWord) placeWord();
    render();
    setRunning(wasRunning, wasRunning ? "VIVO" : "PAUSA");
  };

  const stepUniverse = () => {
    for (let row = 0; row < rows; row += 1) {
      for (let column = 0; column < columns; column += 1) {
        const index = row * columns + column;
        aliveSnapshot[index] = engine.cellSafe(row, column);
      }
    }

    const previousColors = cellColors;
    engine.computeNextState();
    nextCellColors.fill(0);

    for (let row = 0; row < rows; row += 1) {
      for (let column = 0; column < columns; column += 1) {
        const index = row * columns + column;
        if (!engine.cellSafe(row, column)) continue;
        if (!aliveSnapshot[index] && !freeNeighbors(column, row)) {
          engine.set(row + 1, column + 1, 0);
          continue;
        }
        nextCellColors[index] = aliveSnapshot[index]
          ? previousColors[index]
          : birthColor(column, row, previousColors);
      }
    }

    // casillas de la palabra: si nada de fuera las toca, siguen igual; si las tocan, juegan como las demás
    anchoredCells = anchoredCells.filter((index) => {
      if (!anchored[index]) return false;
      const column = index % columns;
      const row = Math.floor(index / columns);
      if (!freeNeighbors(column, row)) {
        engine.set(row + 1, column + 1, 1);
        nextCellColors[index] = previousColors[index];
        return true;
      }
      if (engine.cellSafe(row, column)) return true;
      anchored[index] = 0;
      return false;
    });

    cellColors = nextCellColors;
    nextCellColors = previousColors;
    generation += 1;
    render();

    if (population === 0) setRunning(false, "VACIO");
  };

  const drawLine = (from, to, value) => {
    let [x0, y0] = from;
    const [x1, y1] = to;
    const deltaX = Math.abs(x1 - x0);
    const stepX = x0 < x1 ? 1 : -1;
    const deltaY = -Math.abs(y1 - y0);
    const stepY = y0 < y1 ? 1 : -1;
    let error = deltaX + deltaY;

    while (true) {
      setCell(x0, y0, value);
      if (x0 === x1 && y0 === y1) break;
      const doubledError = 2 * error;
      if (doubledError >= deltaY) {
        error += deltaY;
        x0 += stepX;
      }
      if (doubledError <= deltaX) {
        error += deltaX;
        y0 += stepY;
      }
    }
  };

  const pointerCell = (event) => {
    const rect = canvas.getBoundingClientRect();
    return [
      Math.floor((event.clientX - rect.left) / cellSize),
      Math.floor((event.clientY - rect.top) / cellSize),
    ];
  };

  const paintAtPointer = (event) => {
    const cell = pointerCell(event);
    const value = activeTool === "pencil" ? 1 : 0;
    drawLine(previousPointerCell || cell, cell, value);
    previousPointerCell = cell;
    render();
  };

  // se dibuja en toda la página, salvo encima de lo que se puede clicar y de las líneas de texto
  const clickable =
    'a, button, input, select, textarea, label, summary, [role="button"], .life-stage > *, .arena-strip, .publication-card-media';
  const root = document.documentElement;
  let touchTap = null;

  const onScrollbar = (event) => {
    const box = event.target.closest("main > section") || root;
    return event.clientX >= box.getBoundingClientRect().left + box.clientLeft + box.clientWidth;
  };

  // solo las letras: el blanco entre párrafos o al final de una línea corta no cuenta como texto
  const onText = (event) => {
    if (!(event.target instanceof Element) || event.target.closest(clickable)) return false;
    const range = document.createRange();
    return [...event.target.childNodes].some((node) => {
      if (node.nodeType !== Node.TEXT_NODE || !node.data.trim()) return false;
      range.selectNodeContents(node);
      return [...range.getClientRects()].some(
        (line) =>
          event.clientX >= line.left - 2 &&
          event.clientX <= line.right + 2 &&
          event.clientY >= line.top - 2 &&
          event.clientY <= line.bottom + 2,
      );
    });
  };

  window.addEventListener("pointerdown", (event) => {
    touchTap = null;
    if (!event.isPrimary || event.button !== 0 || !(event.target instanceof Element)) return;
    if (event.target.closest(clickable) || onScrollbar(event) || onText(event)) return;

    // con el dedo, fuera del lienzo: un toque dibuja y deslizar sigue moviendo la página
    if (event.pointerType !== "mouse" && event.target !== canvas) {
      touchTap = { id: event.pointerId, x: event.clientX, y: event.clientY };
      return;
    }

    pointerDrawing = true;
    previousPointerCell = null;
    window.getSelection()?.removeAllRanges();
    root.classList.add("is-drawing");
    root.setPointerCapture(event.pointerId);
    paintAtPointer(event);
  });

  window.addEventListener("pointermove", (event) => {
    if (!event.isPrimary) return;
    if (pointerDrawing) paintAtPointer(event);
    else if (!event.buttons) root.classList.toggle("is-over-text", onText(event));
  });

  const stopDrawing = (event) => {
    if (!event.isPrimary) return;
    if (touchTap && event.type === "pointerup" && event.pointerId === touchTap.id) {
      if (Math.hypot(event.clientX - touchTap.x, event.clientY - touchTap.y) < 8) paintAtPointer(event);
    }
    touchTap = null;
    pointerDrawing = false;
    previousPointerCell = null;
    root.classList.remove("is-drawing");
    if (root.hasPointerCapture(event.pointerId)) root.releasePointerCapture(event.pointerId);
  };

  window.addEventListener("pointerup", stopDrawing);
  window.addEventListener("pointercancel", stopDrawing);
  document.addEventListener("selectstart", (event) => {
    if (pointerDrawing) event.preventDefault();
  });

  toolButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeTool = button.dataset.lifeTool;
      toolButtons.forEach((candidate) => {
        const active = candidate === button;
        candidate.classList.toggle("is-active", active);
        candidate.setAttribute("aria-pressed", String(active));
      });
    });
  });

  actionButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const action = button.dataset.lifeAction;

      if (action === "play") {
        if (population === 0) seedUniverse();
        setRunning(true);
        lastStepAt = performance.now();
        pauseButton.focus();
      } else if (action === "pause") {
        setRunning(false);
        playButton.focus();
      } else if (action === "randomize") {
        seedUniverse(randomCells());
      } else if (action === "reset") {
        // después de vaciar no hay nada a lo que volver: se vuelve al dibujo del principio
        if (initialCells.length) seedUniverse(initialCells);
        else seedUniverse();
      } else if (action === "clear") {
        seedUniverse([], false);
      }
    });
  });

  toolbar.addEventListener("submit", (event) => event.preventDefault());

  colorTrigger.addEventListener("click", () => setColorPickerOpen(colorPicker.hidden));

  colorSurface.addEventListener("pointerdown", (event) => {
    if (!event.isPrimary || (event.pointerType === "mouse" && event.button !== 0)) return;
    colorSurfacePointer = event.pointerId;
    colorSurface.setPointerCapture(event.pointerId);
    updateColorFromPointer(event);
    event.preventDefault();
  });

  colorSurface.addEventListener("pointermove", (event) => {
    if (event.pointerId === colorSurfacePointer) updateColorFromPointer(event);
  });

  const stopColorSurfacePointer = (event) => {
    if (event.pointerId !== colorSurfacePointer) return;
    colorSurfacePointer = null;
    if (colorSurface.hasPointerCapture(event.pointerId)) {
      colorSurface.releasePointerCapture(event.pointerId);
    }
  };

  colorSurface.addEventListener("pointerup", stopColorSurfacePointer);
  colorSurface.addEventListener("pointercancel", stopColorSurfacePointer);

  colorSurface.addEventListener("keydown", (event) => {
    const largeStep = event.shiftKey ? 0.1 : 0.02;
    if (event.key === "ArrowLeft") selectedSaturation -= largeStep;
    else if (event.key === "ArrowRight") selectedSaturation += largeStep;
    else if (event.key === "ArrowUp") selectedValue += largeStep;
    else if (event.key === "ArrowDown") selectedValue -= largeStep;
    else return;

    selectedSaturation = clamp(selectedSaturation, 0, 1);
    selectedValue = clamp(selectedValue, 0, 1);
    syncSelectedColor();
    event.preventDefault();
  });

  hueInput.addEventListener("input", () => {
    selectedHue = Number(hueInput.value);
    syncSelectedColor();
  });

  document.addEventListener("pointerdown", (event) => {
    if (
      !colorPicker.hidden &&
      !colorPicker.contains(event.target) &&
      !colorTrigger.contains(event.target)
    ) {
      setColorPickerOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !colorPicker.hidden) {
      setColorPickerOpen(false);
      colorTrigger.focus();
    } else if (event.key === "Escape" && !infoPanel.hidden) {
      setInfoOpen(false);
      infoButton.focus();
    } else if (event.key === "Escape" && !toolbar.hidden) {
      setPanelOpen(false);
      launchButton.focus();
    }
  });

  const animate = (now) => {
    window.requestAnimationFrame(animate);
    if (!running || document.hidden) return;

    const interval = 1000 / stepsPerSecond;
    const elapsed = now - lastStepAt;
    if (elapsed < interval) return;

    const steps = Math.min(3, Math.floor(elapsed / interval));
    for (let index = 0; index < steps && running; index += 1) stepUniverse();
    lastStepAt = now - (elapsed % interval);
  };

  if ("ResizeObserver" in window) {
    const resizeObserver = new ResizeObserver(() => {
      window.cancelAnimationFrame(resizeFrame);
      resizeFrame = window.requestAnimationFrame(() => {
        const widthChanged = Math.abs(canvas.clientWidth - lastCanvasWidth) > 2;
        const heightChanged = Math.abs(canvas.clientHeight - lastCanvasHeight) > 2;
        if (widthChanged || heightChanged) resizeUniverse();
        applyToolbarPosition();
      });
    });
    resizeObserver.observe(stage);
    resizeObserver.observe(canvas);
  }

  document.addEventListener("visibilitychange", () => {
    lastStepAt = performance.now();
  });

  window.addEventListener("kdl:themechange", () => {
    render();
  });

  // otra lengua, otra palabra; fuera de la portada la palabra se va, y al volver se pone otra vez
  let wordFrame = 0;
  const refreshWord = () => {
    window.cancelAnimationFrame(wordFrame);
    wordFrame = window.requestAnimationFrame(() => {
      placeWord();
      render();
    });
  };
  window.addEventListener("kdl:languagechange", refreshWord);
  let lastView = document.documentElement.dataset.view;
  new MutationObserver(() => {
    const view = document.documentElement.dataset.view;
    if (view === lastView) return;
    lastView = view;
    refreshWord();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-view"] });

  syncSelectedColor();
  rebuildUniverse();
  setPanelOpen(false);
  // arranca sola nada más entrar (salvo que el dispositivo pida no mover cosas)
  setRunning(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  lastStepAt = performance.now();
  window.requestAnimationFrame(animate);
}
