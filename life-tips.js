// Fichas de ayuda del panel del Juego de la Vida: al pasar el ratón (o enfocar con el teclado)
// por cada opción aparece una explicación al lado del panel. Textos en castellano e inglés.
const toolbar = document.querySelector("[data-life-toolbar]");

if (toolbar) {
  const en = () => document.documentElement.lang === "en";

  const SEEDS = {
    invitation: [
      "INVITACIÓN", "el dibujo de bienvenida de KDL: unas figuras simétricas que se abren y se mezclan.",
      "INVITATION", "KDL's welcome drawing: symmetrical figures that open up and mix.",
    ],
    random: [
      "RUIDO", "células repartidas al azar. La DENSIDAD decide cuántas.",
      "NOISE", "cells scattered at random. DENSITY decides how many.",
    ],
    acorn: [
      "BELLOTA", "solo 7 células que crecen y crecen durante más de 5.000 generaciones antes de calmarse.",
      "ACORN", "just 7 cells that keep growing for over 5,000 generations before settling down.",
    ],
    "r-pentomino": [
      "R-PENTOMINO", "5 células con forma de R que desatan el caos durante más de 1.100 generaciones.",
      "R-PENTOMINO", "5 cells shaped like an R that unleash chaos for over 1,100 generations.",
    ],
    "glider-gun": [
      "CAÑÓN GOSPER", "una máquina que dispara planeadores sin parar, uno cada 30 generaciones.",
      "GOSPER GUN", "a machine that keeps firing gliders, one every 30 generations.",
    ],
    pulsar: [
      "PÚLSAR", "una figura que late: repite su forma cada 3 generaciones, para siempre.",
      "PULSAR", "a shape that beats: it repeats itself every 3 generations, forever.",
    ],
  };

  // [selector, título ES, texto ES, título EN, texto EN]
  const TIPS = [
    ['[data-life-info-button]', "INFO", "qué es el Juego de la Vida y de dónde viene.",
      "INFO", "what the Game of Life is and where it comes from."],
    ['[data-life-tool="pencil"]', "LÁPIZ", "haz clic o arrastra sobre la pantalla para dar vida a células nuevas.",
      "PENCIL", "click or drag on the screen to bring new cells to life."],
    ['[data-life-tool="eraser"]', "GOMA", "pasa por encima de las células para borrarlas.",
      "ERASER", "drag over cells to erase them."],
    ["[data-life-color-trigger]", "COLOR", "el color de las células que dibujas. Cuando nace una célula, mezcla los colores de sus vecinas.",
      "COLOUR", "the colour of the cells you draw. When a cell is born, it mixes the colours of its neighbours."],
    [".life-select-field", "SEMILLA", "el dibujo con el que arranca el universo.",
      "SEED", "the pattern the universe starts from."],
    ["label:has([data-life-density])", "DENSIDAD", "qué parte de la pantalla se llena de células (en %) con la semilla RUIDO o el botón de universo aleatorio.",
      "DENSITY", "how much of the screen fills with cells (in %) with the NOISE seed or the random universe button."],
    ["label:has([data-life-speed])", "VELOCIDAD", "cuántas generaciones pasan cada segundo.",
      "SPEED", "how many generations go by every second."],
    ["label:has([data-life-scale])", "ESCALA", "el tamaño de cada célula. Más pequeño = más células y más detalle.",
      "SCALE", "the size of each cell. Smaller = more cells and more detail."],
    ["label:has([data-life-wrap])", "TORO", "encendido, los bordes se tocan: lo que sale por un lado entra por el contrario, como si la pantalla fuera la superficie de un donut (un toro, en geometría). Apagado, los bordes son un muro y lo que llega ahí desaparece.",
      "TORUS", "on, the edges are joined: whatever leaves one side comes back on the opposite one, as if the screen were the surface of a doughnut (a torus, in geometry). Off, the edges are a wall and anything that reaches them disappears."],
    ["label:has([data-life-trails])", "RASTRO", "encendido, las células que mueren dejan una huella que se va borrando poco a poco. Apagado, solo se ven las vivas.",
      "TRAILS", "on, dying cells leave a mark that slowly fades away. Off, you only see the living ones."],
    ['[data-life-action="play"]', "INICIAR", "pone el universo en marcha.",
      "START", "sets the universe in motion."],
    ['[data-life-action="pause"]', "PAUSAR", "congela el universo tal y como está.",
      "PAUSE", "freezes the universe as it is."],
    ['[data-life-action="step"]', "AVANZAR", "avanza una sola generación, para verlo paso a paso.",
      "STEP", "moves forward a single generation, to watch it step by step."],
    ['[data-life-action="randomize"]', "ALEATORIO", "llena la pantalla de células al azar, según la DENSIDAD.",
      "RANDOM", "fills the screen with random cells, according to DENSITY."],
    ['[data-life-action="reset"]', "REINICIAR", "vuelve a empezar desde la SEMILLA elegida.",
      "RESET", "starts again from the chosen SEED."],
    ['[data-life-action="clear"]', "VACIAR", "borra todas las células para dibujar desde cero.",
      "CLEAR", "erases every cell so you can draw from scratch."],
  ];

  const RULES_ES = "Reglas: una célula con 2 o 3 vecinas vive; con menos o más, muere. En un hueco con exactamente 3 vecinas, nace una.";
  const RULES_EN = "Rules: a cell with 2 or 3 neighbours lives; with fewer or more, it dies. An empty spot with exactly 3 neighbours gives birth to one.";

  const tip = document.createElement("div");
  tip.className = "life-tip";
  tip.setAttribute("role", "tooltip");
  tip.id = "life-tip";
  tip.hidden = true;
  document.body.append(tip);

  const seedInput = document.querySelector("[data-life-seed]");
  let current = null;
  let hideTimer = 0;

  const add = (parent, tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    parent.append(node);
    return node;
  };

  const fill = (entry) => {
    const english = en();
    tip.replaceChildren();
    add(tip, "span", "life-tip-title", english ? entry[3] : entry[1]);
    add(tip, "p", "", english ? entry[4] : entry[2]);

    if (entry[0] === ".life-select-field" && seedInput) {
      const list = add(tip, "ul");
      [...seedInput.options].forEach((option) => {
        const text = SEEDS[option.value];
        if (!text) return;
        const item = add(list, "li", option.value === seedInput.value ? "is-current" : "");
        add(item, "b", "", english ? text[2] : text[0]);
        item.append(document.createTextNode(`: ${english ? text[3] : text[1]}`));
      });
    }

    if (entry[0] === "[data-life-info-button]") {
      add(tip, "p", "", english ? RULES_EN : RULES_ES).style.marginTop = "0.45rem";
    }
  };

  const place = (target) => {
    const gap = 8;
    const margin = 8;
    const panel = toolbar.getBoundingClientRect();
    const row = target.getBoundingClientRect();
    const width = tip.offsetWidth;
    const height = tip.offsetHeight;
    const viewportWidth = document.documentElement.clientWidth;
    const viewportHeight = document.documentElement.clientHeight;

    let left = panel.left - width - gap;
    if (left < margin) left = panel.right + gap;
    let top = row.top + row.height / 2 - height / 2;

    if (left + width > viewportWidth - margin) {
      // no cabe a ningún lado del panel: debajo (o encima) de la opción
      left = Math.min(Math.max(margin, row.left), viewportWidth - width - margin);
      top = row.bottom + gap;
      if (top + height > viewportHeight - margin) top = row.top - height - gap;
    }

    top = Math.min(Math.max(margin, top), viewportHeight - height - margin);
    tip.style.transform = "";
    tip.style.left = `${Math.round(left)}px`;
    tip.style.top = `${Math.round(top)}px`;
  };

  const show = (target, entry) => {
    window.clearTimeout(hideTimer);
    if (toolbar.classList.contains("is-dragging")) return;
    if (current === target && !tip.hidden) return;
    current = target;
    // sin la etiqueta nativa del navegador, para que no salgan dos ayudas a la vez
    const titled = target.matches("[title]") ? target : target.querySelector("[title]");
    if (titled) titled.removeAttribute("title");
    fill(entry);
    tip.hidden = false;
    target.setAttribute("aria-describedby", tip.id);
    place(target);
    window.requestAnimationFrame(() => tip.classList.add("is-visible"));
  };

  const hide = () => {
    window.clearTimeout(hideTimer);
    hideTimer = window.setTimeout(() => {
      tip.classList.remove("is-visible");
      if (current) current.removeAttribute("aria-describedby");
      current = null;
      hideTimer = window.setTimeout(() => {
        if (!current) tip.hidden = true;
      }, 180);
    }, 60);
  };

  TIPS.forEach((entry) => {
    let target = null;
    try {
      target = toolbar.querySelector(entry[0]);
    } catch {
      target = null;
    }
    if (!target) return;

    target.addEventListener("pointerenter", (event) => {
      if (event.pointerType === "touch") return;
      show(target, entry);
    });
    target.addEventListener("pointerleave", hide);
    target.addEventListener("focusin", () => {
      if (target.matches(":focus-visible") || target.querySelector(":focus-visible")) show(target, entry);
    });
    target.addEventListener("focusout", hide);
  });

  // al cambiar de semilla con el desplegable abierto, la lista marca la nueva
  seedInput?.addEventListener("change", () => {
    if (current?.matches(".life-select-field")) fill(TIPS.find((entry) => entry[0] === ".life-select-field"));
  });

  toolbar.addEventListener("pointerdown", (event) => {
    if (event.target.closest("[data-life-drag-handle]")) {
      tip.classList.remove("is-visible");
      tip.hidden = true;
      current = null;
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") hide();
  });
  window.addEventListener("scroll", () => {
    if (current) place(current);
  }, { passive: true });
}
