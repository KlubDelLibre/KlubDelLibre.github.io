const i18nText = (key, spanishFallback) => window.KDLI18n?.t(key, spanishFallback) || spanishFallback;
const englishActive = () => window.KDLI18n?.language === "en";
const titleTexts = {
  es: "KLUB DEL LIBRE — Lectura, Investigación y Creación Colectiva —",
  en: "KLUB DEL LIBRE — Reading, Research and Collective Creation —",
};
let titleText = titleTexts.es;
let titleTrack = `${titleText}${" ".repeat(24)}`;
let titleOffset = 0;

const setTitleLanguage = () => {
  titleText = englishActive() ? titleTexts.en : titleTexts.es;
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

const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...document.querySelectorAll(".site-nav a")];
let navFrame = 0;

const updateActiveSection = () => {
  navFrame = 0;
  if (!sections.length) return;

  const readingLine = window.innerHeight * 0.5;
  let activeSection = sections[0];

  sections.forEach((section) => {
    if (section.getBoundingClientRect().top <= readingLine) {
      activeSection = section;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle("is-active", link.getAttribute("href") === `#${activeSection.id}`);
  });
};

const requestActiveSectionUpdate = () => {
  if (navFrame) return;
  navFrame = window.requestAnimationFrame(updateActiveSection);
};

window.addEventListener("scroll", requestActiveSectionUpdate, { passive: true });
window.addEventListener("resize", requestActiveSectionUpdate);
window.addEventListener("hashchange", requestActiveSectionUpdate);
updateActiveSection();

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

const arenaStrip = document.querySelector("[data-arena-strip]");

if (arenaStrip) {
  const createArenaCard = (block) => {
    const card = document.createElement("a");
    const media = document.createElement("span");
    const copy = document.createElement("span");
    const title = document.createElement("span");
    const blockTitle = block.title || block.source?.title || i18nText("arena.untitled", "Archivo sin título");
    const imageSource = block.image?.small?.src || block.image?.src;
    const blockKind =
      block.type === "Attachment"
        ? i18nText("arena.file", "Archivo")
        : block.type === "Link"
          ? i18nText("arena.link", "Enlace")
          : block.type || i18nText("arena.block", "Bloque");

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
      media.textContent = blockKind;
      media.dataset.arenaKindEs =
        block.type === "Attachment" ? "Archivo" : block.type === "Link" ? "Enlace" : block.type || "Bloque";
      media.dataset.arenaKindEn =
        block.type === "Attachment" ? "File" : block.type === "Link" ? "Link" : block.type || "Block";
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

  // dos filas en una sola pista: se arrastra con la mano (o el dedo) y las dos se mueven a la vez, sin fin
  const enableDragStrip = (strip, track, cards) => {
    const driftSpeed = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 30;
    const dragThreshold = 5;
    let loopWidth = 0;
    let offset = 0;
    let velocity = 0;
    let lastTime = 0;
    let frame = 0;
    let visible = false;
    let hovering = false;
    let pointer = null;
    let suppressClick = false;

    const cloneSet = () =>
      cards.map((card) => {
        const clone = card.cloneNode(true);
        clone.dataset.arenaClone = "";
        clone.setAttribute("aria-hidden", "true");
        clone.tabIndex = -1;
        return clone;
      });

    const render = () => {
      if (loopWidth > 0) offset = ((offset % loopWidth) + loopWidth) % loopWidth;
      track.style.transform = `translate3d(${-offset}px, 0, 0)`;
    };

    const configure = () => {
      track.querySelectorAll("[data-arena-clone]").forEach((clone) => clone.remove());
      // con un número impar de bloques la vuelta solo encaja al cabo de dos series
      const setsPerLoop = cards.length % 2 ? 2 : 1;
      for (let set = 1; set < setsPerLoop; set += 1) track.append(...cloneSet());
      const firstOfNextLoop = cloneSet();
      track.append(...firstOfNextLoop);
      loopWidth = firstOfNextLoop[0].offsetLeft - cards[0].offsetLeft;
      if (loopWidth <= 0) return;
      const setsNeeded = setsPerLoop + Math.ceil((strip.clientWidth / loopWidth) * setsPerLoop);
      for (let set = setsPerLoop + 1; set < setsNeeded; set += 1) track.append(...cloneSet());
      render();
    };

    const tick = (time) => {
      const elapsed = Math.max(0, Math.min((time - lastTime) / 1000, 0.05));
      lastTime = time;

      if (!pointer) {
        if (Math.abs(velocity) > 8) {
          offset += velocity * elapsed;
          velocity *= Math.exp(-elapsed * 3.2);
        } else {
          velocity = 0;
          if (!hovering && !strip.matches(":focus-visible, :has(:focus-visible)")) offset += driftSpeed * elapsed;
        }
        render();
      }

      frame = visible ? window.requestAnimationFrame(tick) : 0;
    };

    strip.addEventListener("pointerenter", (event) => {
      if (event.pointerType === "mouse") hovering = true;
    });
    strip.addEventListener("pointerleave", () => {
      hovering = false;
    });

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
      offset += moved;
      pointer.lastX = event.clientX;
      pointer.lastTime = event.timeStamp;
      render();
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
        offset += event.deltaX;
        render();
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
      offset += cardRect.left - stripRect.left;
      render();
    });

    let resizeFrame = 0;
    window.addEventListener("resize", () => {
      window.cancelAnimationFrame(resizeFrame);
      resizeFrame = window.requestAnimationFrame(configure);
    });

    configure();

    new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (!visible || frame) return;
        // ya cerca de la pantalla: se cargan todas las miniaturas para que al arrastrar no salgan huecos
        track.querySelectorAll('img[loading="lazy"]').forEach((image) => {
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
    const track = document.createElement("div");
    track.className = "arena-strip-track";
    track.append(...cards);
    arenaStrip.replaceChildren(track);
    arenaStrip.classList.add("is-ready");
    enableDragStrip(arenaStrip, track, cards);
  });

  window.addEventListener("kdl:languagechange", () => {
    document.querySelectorAll(".arena-card[data-arena-block-title]").forEach((card) => {
      card.setAttribute(
        "aria-label",
        `${card.dataset.arenaBlockTitle}. ${i18nText("arena.open", "Abrir en Are.na")}`,
      );
    });

    document.querySelectorAll("[data-arena-kind-es]").forEach((media) => {
      media.textContent = englishActive() ? media.dataset.arenaKindEn : media.dataset.arenaKindEs;
    });

    document.querySelectorAll('[data-arena-status][data-arena-state="unavailable"]').forEach((status) => {
      status.textContent = i18nText(
        "arena.unavailable",
        "Are.na no está disponible ahora. Puedes abrirlo desde el botón de arriba.",
      );
    });
  });
}
