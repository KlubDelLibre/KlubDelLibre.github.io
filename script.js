const i18nText = (key, spanishFallback) => window.KDLI18n?.t(key, spanishFallback) || spanishFallback;
const activeLanguage = () => window.KDLI18n?.language || "es";
const titleTexts = {
  es: "KLUB DEL LIBRE — Lectura, Investigación y Creación Colectiva —",
  ca: "KLUB DEL LIBRE — Lectura, Recerca i Creació Col·lectiva —",
  en: "KLUB DEL LIBRE — Reading, Research and Collective Creation —",
};
let titleText = titleTexts.es;
let titleTrack = `${titleText}${" ".repeat(24)}`;
let titleOffset = 0;

const setTitleLanguage = () => {
  titleText = titleTexts[activeLanguage()];
  titleTrack = `${titleText}${" ".repeat(24)}`;
  titleOffset = 0;
  document.title = titleText;
};

setTitleLanguage();
window.addEventListener("kdl:languagechange", setTitleLanguage);

window.setInterval(() => {
  titleOffset = (titleOffset + 1) % titleTrack.length;
  document.title = titleTrack.slice(titleOffset) + titleTrack.slice(0, titleOffset);
}, 300);

const neonToggle = document.querySelector("[data-neon-toggle]");
const neonStorageKey = "kdl-neon-theme-v1";
const themeColorMetas = [...document.querySelectorAll('meta[name="theme-color"]')];

themeColorMetas.forEach((meta) => {
  meta.dataset.defaultContent = meta.content;
});

const setNeonTheme = (enabled, remember = true) => {
  if (enabled) document.documentElement.dataset.theme = "neon";
  else document.documentElement.removeAttribute("data-theme");

  if (neonToggle) {
    neonToggle.setAttribute("aria-pressed", String(enabled));
    neonToggle.setAttribute(
      "aria-label",
      enabled
        ? i18nText("neon.disable", "Desactivar modo neón oscuro")
        : i18nText("neon.enable", "Activar modo neón oscuro"),
    );
    neonToggle.setAttribute(
      "title",
      enabled
        ? i18nText("neon.return", "Volver al modo claro")
        : i18nText("neon.enable", "Activar modo neón oscuro"),
    );
  }

  themeColorMetas.forEach((meta) => {
    meta.content = enabled ? "#000000" : meta.dataset.defaultContent;
  });

  if (remember) {
    try {
      window.localStorage.setItem(neonStorageKey, enabled ? "on" : "off");
    } catch (error) {
      // The theme still works when storage is unavailable.
    }
  }

  window.dispatchEvent(new CustomEvent("kdl:themechange", { detail: { neon: enabled } }));
};

let savedNeonTheme = false;
try {
  savedNeonTheme = window.localStorage.getItem(neonStorageKey) === "on";
} catch (error) {
  savedNeonTheme = false;
}

setNeonTheme(savedNeonTheme, false);
neonToggle?.addEventListener("click", () => {
  setNeonTheme(document.documentElement.dataset.theme !== "neon");
});
window.addEventListener("kdl:languagechange", () => {
  setNeonTheme(document.documentElement.dataset.theme === "neon", false);
});

// una sección cada vez: el menú y el logo se quedan quietos y solo cambia la parte derecha, de golpe
const views = [...document.querySelectorAll("main > section[id]")];
const homeView = views[0];
const navLinks = [...document.querySelectorAll(".site-nav a")];

const viewFromHash = (hash) => {
  let id = "";
  try {
    id = decodeURIComponent(hash.slice(1));
  } catch (error) {
    id = "";
  }
  return (id && document.getElementById(id)?.closest("main > section[id]")) || null;
};

const showView = (view, moveFocus = false) => {
  views.forEach((section) => section.classList.toggle("is-view", section === view));
  document.documentElement.dataset.view = view === homeView ? "home" : "section";
  navLinks.forEach((link) => {
    if (link.getAttribute("href") === `#${view.id}`) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });

  view.scrollTop = 0;
  // en móvil el menú va arriba: al elegir una sección se salta a ella; el logo devuelve al principio
  const stacked = window.matchMedia("(max-width: 920px)").matches;
  const top = stacked && view !== homeView ? view.getBoundingClientRect().top + window.scrollY : 0;
  window.scrollTo({ top, behavior: "instant" });

  if (moveFocus && view !== homeView) {
    view.tabIndex = -1;
    view.focus({ preventScroll: true });
  }
};

if (homeView) {
  if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";

  document.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
    const link = event.target.closest?.('a[href^="#"]');
    const target = link && viewFromHash(link.hash);
    if (!target) return;
    // volver a pulsar en el menú la sección abierta la cierra (en móvil solo lleva a ella)
    const closes =
      target.classList.contains("is-view") &&
      navLinks.includes(link) &&
      !window.matchMedia("(max-width: 920px)").matches;
    const view = closes ? homeView : target;

    event.preventDefault();
    const url = view === homeView ? window.location.pathname + window.location.search : link.hash;
    if (!view.classList.contains("is-view")) window.history.pushState(null, "", url);
    showView(view, true);
  });

  window.addEventListener("popstate", () => showView(viewFromHash(window.location.hash) || homeView));
  showView(viewFromHash(window.location.hash) || homeView);
}

document.querySelectorAll("[data-file-download]").forEach((link) => {
  link.addEventListener("click", async (event) => {
    if (!window.fetch || !window.URL?.createObjectURL) return;

    event.preventDefault();
    if (link.getAttribute("aria-busy") === "true") return;

    link.setAttribute("aria-busy", "true");

    try {
      const response = await fetch(link.href, { cache: "no-store" });
      if (!response.ok) throw new Error(`No se pudo descargar el archivo (${response.status})`);

      const file = await response.blob();
      const fileUrl = window.URL.createObjectURL(file);
      const download = document.createElement("a");

      download.href = fileUrl;
      download.download = link.getAttribute("download") || "archivo";
      download.hidden = true;
      document.body.append(download);
      download.click();
      download.remove();
      window.setTimeout(() => window.URL.revokeObjectURL(fileUrl), 1000);
    } catch (error) {
      window.location.assign(link.href);
    } finally {
      link.removeAttribute("aria-busy");
    }
  });
});

// «dibuja» con casillas: cada letra es una rejilla, como en un reloj digital; las curvas son casillas que se tocan por la esquina
const drawHint = document.querySelector("[data-draw-hint]");

if (drawHint) {
  const words = { es: "dibuja", ca: "dibuixa", en: "draw" };
  // ocho filas por letra: dos de palo alto, cuatro de cuerpo y dos de palo bajo
  const glyphs = {
    a: ["....", "....", ".###", "#..#", "#..#", ".###", "....", "...."],
    b: ["#...", "#...", "###.", "#..#", "#..#", "###.", "....", "...."],
    d: ["...#", "...#", ".###", "#..#", "#..#", ".###", "....", "...."],
    i: ["#", ".", "#", "#", "#", "#", ".", "."],
    j: [".#", "..", ".#", ".#", ".#", ".#", ".#", "#."],
    r: ["...", "...", "#.#", "##.", "#..", "#..", "...", "..."],
    u: ["....", "....", "#..#", "#..#", "#..#", ".###", "....", "...."],
    w: [".....", ".....", "#...#", "#.#.#", "#.#.#", ".#.#.", ".....", "....."],
    x: ["....", "....", "#..#", ".##.", ".##.", "#..#", "....", "...."],
  };
  const pitch = 3;
  const cell = 2;

  const currentWord = () => words[window.KDLI18n?.language] || words.es;

  // las casillas de la palabra, en columnas y filas: el juego de la vida las pone en su rejilla
  window.KDLDrawWord = () => {
    const cells = [];
    let column = 0;
    [...currentWord()].forEach((letter) => {
      const grid = glyphs[letter];
      grid.forEach((line, row) => {
        [...line].forEach((mark, index) => {
          if (mark === "#") cells.push([column + index, row]);
        });
      });
      column += grid[0].length + 1;
    });
    return { cells, width: column - 1, height: 8 };
  };

  const paintDrawHint = () => {
    const word = currentWord();
    let column = 0;
    let path = "";

    [...word].forEach((letter) => {
      const grid = glyphs[letter];
      grid.forEach((line, row) => {
        [...line].forEach((mark, index) => {
          if (mark === "#") path += `M${(column + index) * pitch} ${row * pitch}h${cell}v${cell}h-${cell}z`;
        });
      });
      column += grid[0].length + 1;
    });

    const width = (column - 1) * pitch;
    const height = 8 * pitch;
    const shape = document.createElementNS("http://www.w3.org/2000/svg", "path");
    shape.setAttribute("d", path);
    drawHint.setAttribute("viewBox", `0 0 ${width} ${height}`);
    drawHint.setAttribute("width", width);
    drawHint.setAttribute("height", height);
    drawHint.setAttribute("aria-label", word);
    drawHint.replaceChildren(shape);
  };

  paintDrawHint();
  window.addEventListener("kdl:languagechange", paintDrawHint);
}

const arenaStrip = document.querySelector("[data-arena-strip]");

if (arenaStrip) {
  const arenaKind = (type) =>
    type === "Attachment"
      ? i18nText("arena.file", "Archivo")
      : type === "Link"
        ? i18nText("arena.link", "Enlace")
        : type || i18nText("arena.block", "Bloque");

  const createArenaCard = (block) => {
    const card = document.createElement("a");
    const media = document.createElement("span");
    const copy = document.createElement("span");
    const title = document.createElement("span");
    const blockTitle = block.title || block.source?.title || i18nText("arena.untitled", "Archivo sin título");
    const imageSource = block.image?.small?.src || block.image?.src;

    card.className = "arena-card";
    card.href = `https://www.are.na/block/${encodeURIComponent(block.id)}`;
    card.target = "_blank";
    card.rel = "noopener noreferrer";
    card.draggable = false;
    card.title = blockTitle;
    card.dataset.arenaBlockTitle = blockTitle;
    card.setAttribute("aria-label", `${blockTitle}. ${i18nText("arena.open", "Abrir en Are.na")}`);

    media.className = "arena-card-media";
    if (imageSource) {
      const image = document.createElement("img");
      image.src = imageSource;
      image.alt = "";
      image.loading = "lazy";
      image.decoding = "async";
      image.draggable = false;
      media.append(image);
    } else {
      media.textContent = arenaKind(block.type);
      media.dataset.arenaKind = block.type || "";
    }

    copy.className = "arena-card-copy";
    title.className = "arena-card-title";
    title.textContent = blockTitle;
    copy.append(title);
    card.append(media, copy);

    return card;
  };

  // reparte los bloques de cada canal a lo largo de toda la tira, para que los cinco queden mezclados
  const interleave = (channels) =>
    channels
      .flatMap((blocks, channelIndex) =>
        blocks.map((block, index) => ({ block, channelIndex, place: (index + 0.5) / blocks.length })),
      )
      .sort((a, b) => a.place - b.place || a.channelIndex - b.channelIndex)
      .map(({ block }) => block);

  // dos filas que van solas, la de arriba hacia la derecha y la de abajo hacia la izquierda;
  // al agarrarlas se mueven las dos a la vez, sin fin
  const enableDragStrip = (strip, rows) => {
    const driftSpeed = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 30;
    const dragThreshold = 5;
    let velocity = 0;
    let lastTime = 0;
    let frame = 0;
    let visible = false;
    let pointer = null;
    let suppressClick = false;

    const render = () => {
      rows.forEach((row) => {
        if (row.loop > 0) row.offset = ((row.offset % row.loop) + row.loop) % row.loop;
        row.track.style.transform = `translate3d(${-row.offset}px, 0, 0)`;
      });
    };

    const shift = (distance) => {
      rows.forEach((row) => {
        row.offset += distance;
      });
      render();
    };

    const appendSet = (row) => {
      const clones = row.cards.map((card) => {
        const clone = card.cloneNode(true);
        clone.dataset.arenaClone = "";
        clone.setAttribute("aria-hidden", "true");
        clone.tabIndex = -1;
        return clone;
      });
      row.track.append(...clones);
      return clones[0];
    };

    const configure = () => {
      // con la sección escondida no hay medidas: se recoloca al mostrarla
      if (!strip.clientWidth) return;
      rows.forEach((row) => {
        row.track.querySelectorAll("[data-arena-clone]").forEach((clone) => clone.remove());
        row.loop = appendSet(row).offsetLeft - row.cards[0].offsetLeft;
        if (row.loop <= 0) return;
        const extraSets = Math.ceil(strip.clientWidth / row.loop) - 1;
        for (let set = 0; set < extraSets; set += 1) appendSet(row);
      });
      render();
    };

    const tick = (time) => {
      const elapsed = Math.max(0, Math.min((time - lastTime) / 1000, 0.05));
      lastTime = time;

      if (!pointer) {
        if (Math.abs(velocity) > 8) {
          shift(velocity * elapsed);
          velocity *= Math.exp(-elapsed * 3.2);
        } else {
          velocity = 0;
          if (!strip.matches(":focus-visible, :has(:focus-visible)")) {
            rows.forEach((row) => {
              row.offset += row.direction * driftSpeed * elapsed;
            });
            render();
          }
        }
      }

      frame = visible ? window.requestAnimationFrame(tick) : 0;
    };

    strip.addEventListener("pointerdown", (event) => {
      if (event.button !== 0 || pointer) return;
      velocity = 0;
      suppressClick = false;
      pointer = {
        id: event.pointerId,
        startX: event.clientX,
        lastX: event.clientX,
        lastTime: event.timeStamp,
        dragging: false,
      };
    });

    window.addEventListener("pointermove", (event) => {
      if (!pointer || event.pointerId !== pointer.id) return;

      if (!pointer.dragging) {
        if (Math.abs(event.clientX - pointer.startX) < dragThreshold) return;
        pointer.dragging = true;
        suppressClick = true;
        strip.classList.add("is-dragging");
        strip.setPointerCapture(event.pointerId);
      }

      const moved = pointer.lastX - event.clientX;
      const elapsed = Math.max((event.timeStamp - pointer.lastTime) / 1000, 0.001);
      velocity = velocity * 0.6 + (moved / elapsed) * 0.4;
      pointer.lastX = event.clientX;
      pointer.lastTime = event.timeStamp;
      shift(moved);
    });

    const release = (event) => {
      if (!pointer || event.pointerId !== pointer.id) return;
      if (!pointer.dragging || event.timeStamp - pointer.lastTime > 90) velocity = 0;
      velocity = Math.max(-2600, Math.min(2600, velocity));
      pointer = null;
      strip.classList.remove("is-dragging");
    };
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);

    // si se ha arrastrado, soltar encima de un bloque no lo abre
    strip.addEventListener(
      "click",
      (event) => {
        if (!suppressClick) return;
        event.preventDefault();
        event.stopPropagation();
        suppressClick = false;
      },
      true,
    );
    strip.addEventListener("dragstart", (event) => event.preventDefault());

    strip.addEventListener(
      "wheel",
      (event) => {
        if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
        event.preventDefault();
        velocity = 0;
        shift(event.deltaX);
      },
      { passive: false },
    );

    strip.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      velocity = event.key === "ArrowRight" ? 700 : -700;
    });

    // al recorrer los bloques con el tabulador, la tira los va trayendo a la vista
    strip.addEventListener("focusin", (event) => {
      const card = event.target.closest(".arena-card");
      if (!card || !card.matches(":focus-visible")) return;
      strip.scrollLeft = 0;
      const stripRect = strip.getBoundingClientRect();
      const cardRect = card.getBoundingClientRect();
      if (cardRect.left >= stripRect.left && cardRect.right <= stripRect.right) return;
      velocity = 0;
      shift(cardRect.left - stripRect.left);
    });

    let lastWidth = 0;
    new ResizeObserver(() => {
      if (!strip.clientWidth || strip.clientWidth === lastWidth) return;
      lastWidth = strip.clientWidth;
      configure();
    }).observe(strip);

    new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (!visible || frame) return;
        // ya en pantalla: se cargan todas las miniaturas para que al arrastrar no salgan huecos
        strip.querySelectorAll('img[loading="lazy"]').forEach((image) => {
          image.loading = "eager";
        });
        lastTime = performance.now();
        frame = window.requestAnimationFrame(tick);
      },
      { rootMargin: "400px 0px" },
    ).observe(strip);
  };

  const loadArenaChannel = (channelId) =>
    fetch(`https://api.are.na/v3/channels/${encodeURIComponent(channelId)}/contents?per=24&sort=position_desc`, {
      headers: { Accept: "application/json" },
      cache: "force-cache",
    })
      .then((response) => {
        if (!response.ok) throw new Error(`Are.na respondió con ${response.status}`);
        return response.json();
      })
      .then(({ data }) => (Array.isArray(data) ? data : []));

  Promise.allSettled(arenaStrip.dataset.arenaStrip.split(/\s+/).map(loadArenaChannel)).then((results) => {
    // si un canal falla, se muestran los demás
    const blocks = interleave(results.map(({ value }) => value || []));
    arenaStrip.setAttribute("aria-busy", "false");

    if (!blocks.length) {
      const status = arenaStrip.querySelector("[data-arena-status]");
      status.dataset.arenaState = "unavailable";
      status.textContent = i18nText(
        "arena.unavailable",
        "Are.na no está disponible ahora. Puedes abrirlo desde el botón de arriba.",
      );
      return;
    }

    const cards = blocks.map(createArenaCard);
    const rows = [-1, 1].map((direction, rowIndex) => {
      const track = document.createElement("div");
      const rowCards = cards.filter((card, index) => index % 2 === rowIndex);
      track.className = "arena-strip-track";
      track.append(...rowCards);
      return { track, cards: rowCards, direction, offset: 0, loop: 0 };
    }).filter((row) => row.cards.length);
    arenaStrip.replaceChildren(...rows.map((row) => row.track));
    arenaStrip.classList.add("is-ready");
    enableDragStrip(arenaStrip, rows);
  });

  window.addEventListener("kdl:languagechange", () => {
    document.querySelectorAll(".arena-card[data-arena-block-title]").forEach((card) => {
      card.setAttribute(
        "aria-label",
        `${card.dataset.arenaBlockTitle}. ${i18nText("arena.open", "Abrir en Are.na")}`,
      );
    });

    document.querySelectorAll("[data-arena-kind]").forEach((media) => {
      media.textContent = arenaKind(media.dataset.arenaKind);
    });

    document.querySelectorAll('[data-arena-status][data-arena-state="unavailable"]').forEach((status) => {
      status.textContent = i18nText(
        "arena.unavailable",
        "Are.na no está disponible ahora. Puedes abrirlo desde el botón de arriba.",
      );
    });
  });
}
