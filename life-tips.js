// Fichas de ayuda del panel del Juego de la Vida: al pasar el ratón (o enfocar con el teclado)
// por cada opción aparece una explicación de muy pocas palabras al lado del panel. Textos en castellano, inglés y catalán.
const toolbar = document.querySelector("[data-life-toolbar]");

if (toolbar) {
  // dónde empieza cada idioma dentro de una ficha
  const columns = { es: 1, en: 3, ca: 5 };

  // [selector, título ES, texto ES, título EN, texto EN, título CA, texto CA]
  const TIPS = [
    ['[data-life-tool="pencil"]', "LÁPIZ", "Dibuja células.", "PENCIL", "Draws cells.", "LLAPIS", "Dibuixa cèl·lules."],
    ['[data-life-tool="eraser"]', "GOMA", "Borra células.", "ERASER", "Erases cells.", "GOMA", "Esborra cèl·lules."],
    ["[data-life-color-trigger]", "COLOR", "El color de las células.", "COLOUR", "The colour of the cells.", "COLOR", "El color de les cèl·lules."],
    ['[data-life-action="play"]', "INICIAR", "Lo pone en marcha.", "START", "Sets it going.", "INICIAR", "El posa en marxa."],
    ['[data-life-action="pause"]', "PAUSAR", "Lo para.", "PAUSE", "Stops it.", "PAUSAR", "L'atura."],
    ['[data-life-action="randomize"]', "ALEATORIO", "Llena de células al azar.", "RANDOM", "Fills with random cells.", "ALEATORI", "Omple de cèl·lules a l'atzar."],
    ['[data-life-action="reset"]', "REINICIAR", "Vuelve al principio.", "RESET", "Back to the start.", "REINICIAR", "Torna al principi."],
    ['[data-life-action="clear"]', "VACIAR", "Lo borra todo.", "CLEAR", "Erases everything.", "BUIDAR", "Ho esborra tot."],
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
    const column = columns[document.documentElement.lang] || columns.es;
    tip.replaceChildren();
    add(tip, "span", "life-tip-title", entry[column]);
    add(tip, "p", "", entry[column + 1]);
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
