// Fichas de ayuda del panel del Juego de la Vida: al pasar el ratón (o enfocar con el teclado)
// por cada opción aparece una explicación de muy pocas palabras al lado del panel. Textos en castellano e inglés.
const toolbar = document.querySelector("[data-life-toolbar]");

if (toolbar) {
  const en = () => document.documentElement.lang === "en";

  // [selector, título ES, texto ES, título EN, texto EN]
  const TIPS = [
    ["[data-life-info-button]", "INFO", "Qué es este juego.", "INFO", "What this game is."],
    ['[data-life-tool="pencil"]', "LÁPIZ", "Dibuja células.", "PENCIL", "Draws cells."],
    ['[data-life-tool="eraser"]', "GOMA", "Borra células.", "ERASER", "Erases cells."],
    ["[data-life-color-trigger]", "COLOR", "El color de las células.", "COLOUR", "The colour of the cells."],
    [".life-select-field", "SEMILLA", "El dibujo inicial.", "SEED", "The starting pattern."],
    ["label:has([data-life-density])", "DENSIDAD", "Cuántas células hay al azar.", "DENSITY", "How many random cells."],
    ["label:has([data-life-speed])", "VELOCIDAD", "Lo rápido que va.", "SPEED", "How fast it goes."],
    ["label:has([data-life-scale])", "ESCALA", "El tamaño de las células.", "SCALE", "The size of the cells."],
    ["label:has([data-life-wrap])", "TORO", "Lo que sale por un lado entra por el otro.", "TORUS", "What leaves one side enters the other."],
    ["label:has([data-life-trails])", "RASTRO", "Las células dejan huella.", "TRAIL", "Cells leave a mark."],
    ['[data-life-action="play"]', "INICIAR", "Lo pone en marcha.", "START", "Sets it going."],
    ['[data-life-action="pause"]', "PAUSAR", "Lo para.", "PAUSE", "Stops it."],
    ['[data-life-action="step"]', "AVANZAR", "Avanza un paso.", "STEP", "Moves one step."],
    ['[data-life-action="randomize"]', "ALEATORIO", "Llena de células al azar.", "RANDOM", "Fills with random cells."],
    ['[data-life-action="reset"]', "REINICIAR", "Vuelve al principio.", "RESET", "Back to the start."],
    ['[data-life-action="clear"]', "VACIAR", "Lo borra todo.", "CLEAR", "Erases everything."],
  ];

  const tip = document.createElement("div");
  tip.className = "life-tip";
  tip.setAttribute("role", "tooltip");
  tip.id = "life-tip";
  tip.hidden = true;
  document.body.append(tip);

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
