function initReveal() {
  const els = document.querySelectorAll("[data-reveal]:not(.is-visible)");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16, rootMargin: "0px 0px -6% 0px" }
  );
  els.forEach((el) => io.observe(el));
}

function initStaggers() {
  document.querySelectorAll("[data-stagger]").forEach((group) => {
    const children = Array.from(group.children);
    const step = parseFloat(group.dataset.staggerStep || "0.08");
    children.forEach((child, i) => {
      if (child instanceof HTMLElement) {
        child.style.setProperty("--reveal-delay", `${i * step}s`);
        if (!child.hasAttribute("data-reveal")) child.setAttribute("data-reveal", "up");
      }
    });
  });
}

function initCounters() {
  const els = document.querySelectorAll("[data-counter]");
  if (!els.length) return;
  const animate = (el) => {
    const target = parseFloat(el.dataset.counter || "0");
    const decimals = el.dataset.counter?.includes(".") ? el.dataset.counter.split(".")[1].length : 0;
    const dur = 1400;
    const start = performance.now();
    const from = 0;
    function tick(now) {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = from + (target - from) * eased;
      el.textContent = val.toFixed(decimals);
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = target.toFixed(decimals);
    }
    requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate(entry.target);
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.6 }
  );
  els.forEach((el) => io.observe(el));
}

/**
 * Window and document persist across Astro view-transition navigations
 * (only the body content is swapped), so listeners attached to them must
 * be registered exactly once per page session — never per-navigation —
 * and should look up "current" elements live inside the handler rather
 * than closing over a reference captured at a particular navigation.
 */
let windowListenersWired = false;

function wireWindowLevelListeners() {
  if (windowListenersWired) return;
  windowListenersWired = true;

  // header scroll state
  const onHeaderScroll = () => {
    const header = document.querySelector("[data-site-header]");
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 24);
  };
  window.addEventListener("scroll", onHeaderScroll, { passive: true });

  // parallax
  let ticking = false;
  const updateParallax = () => {
    const vh = window.innerHeight;
    document.querySelectorAll("[data-parallax]").forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      const speed = parseFloat(el.dataset.parallax || "0.15");
      const center = r.top + r.height / 2 - vh / 2;
      el.style.transform = `translate3d(0, ${center * -speed}px, 0)`;
    });
    ticking = false;
  };
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        requestAnimationFrame(updateParallax);
        ticking = true;
      }
    },
    { passive: true }
  );

  // lightbox escape key (overlay is re-created per navigation inside the
  // swapped body, so it's looked up live on each keypress)
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const overlay = document.querySelector("[data-lightbox-overlay]");
    overlay?.classList.remove("is-open");
    document.body.classList.remove("lightbox-open");
  });
}

function initHeaderState() {
  const header = document.querySelector("[data-site-header]");
  if (header) header.classList.toggle("is-scrolled", window.scrollY > 24);
}

function initMenu() {
  const toggle = document.querySelector("[data-menu-toggle]");
  const panel = document.querySelector("[data-menu-panel]");
  if (!toggle || !panel) return;
  toggle.addEventListener("click", () => {
    const open = panel.classList.toggle("is-open");
    toggle.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("menu-open", open);
  });
  panel.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      panel.classList.remove("is-open");
      toggle.classList.remove("is-open");
      document.body.classList.remove("menu-open");
    })
  );
}

function initMagnetic() {
  document.querySelectorAll("[data-magnetic]").forEach((el) => {
    if (!(el instanceof HTMLElement)) return;
    const strength = parseFloat(el.dataset.magnetic || "14");
    const reset = () => (el.style.transform = "");
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) / r.width;
      const y = (e.clientY - r.top - r.height / 2) / r.height;
      el.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
    });
    el.addEventListener("mouseleave", reset);
  });
}

function initAccordion() {
  document.querySelectorAll("[data-accordion-trigger]").forEach((btn) => {
    if (btn.dataset.wired) return;
    btn.dataset.wired = "1";
    btn.addEventListener("click", () => {
      const panel = document.getElementById(btn.getAttribute("aria-controls") || "");
      const open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      if (panel) panel.classList.toggle("is-open", !open);
    });
  });
}

function initLightbox() {
  const overlay = document.querySelector("[data-lightbox-overlay]");
  const imgEl = overlay?.querySelector("img");
  const captionEl = overlay?.querySelector("[data-lightbox-caption]");
  if (!overlay || !imgEl) return;

  const open = (src, alt) => {
    imgEl.setAttribute("src", src);
    imgEl.setAttribute("alt", alt || "");
    if (captionEl) captionEl.textContent = alt || "";
    overlay.classList.add("is-open");
    document.body.classList.add("lightbox-open");
  };
  const close = () => {
    overlay.classList.remove("is-open");
    document.body.classList.remove("lightbox-open");
  };

  document.querySelectorAll("[data-lightbox]").forEach((trigger) => {
    if (trigger.dataset.wired) return;
    trigger.dataset.wired = "1";
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      const img = trigger.querySelector("img");
      const full = trigger.getAttribute("data-lightbox") || img?.getAttribute("src") || "";
      open(full, img?.getAttribute("alt") || "");
    });
  });

  if (!overlay.dataset.wired) {
    overlay.dataset.wired = "1";
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay || e.target.hasAttribute("data-lightbox-close")) close();
    });
  }
}

function initAll() {
  initReveal();
  initStaggers();
  initReveal(); // re-run after stagger delays assigned
  initCounters();
  initHeaderState();
  initMenu();
  initMagnetic();
  initAccordion();
  initLightbox();
  wireWindowLevelListeners();
}

document.addEventListener("astro:page-load", initAll);
document.addEventListener("astro:after-swap", () => {
  document.body.classList.remove("menu-open");
  document.body.classList.remove("lightbox-open");
});
