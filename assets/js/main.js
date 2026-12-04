/* Progressive enhancement only — every page works without JavaScript. */
(() => {
  const root = document.documentElement;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Theme ----------------------------------------------------------------- */
  const themeColor = $("[data-theme-color]");
  const toggle = $("[data-theme-toggle]");
  const syncTheme = () => {
    const dark = root.dataset.theme === "dark";
    if (themeColor) themeColor.content = dark ? "#08130F" : "#F2F6F1";
    if (toggle) toggle.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  };
  syncTheme();
  toggle?.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    if (!reduceMotion) {
      document.body.classList.add("theme-anim");
      setTimeout(() => document.body.classList.remove("theme-anim"), 450);
    }
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) { /* private mode */ }
    syncTheme();
  });

  /* Mobile menu ------------------------------------------------------------ */
  const menuBtn = $("[data-menu-toggle]");
  const menu = $("#nav-links");
  const setMenu = (open) => {
    if (!menuBtn || !menu) return;
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.classList.toggle("is-open", open);
  };
  menuBtn?.addEventListener("click", () => {
    const open = menuBtn.getAttribute("aria-expanded") !== "true";
    setMenu(open);
    if (open) $("a", menu)?.focus();
  });
  menu?.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menuBtn?.getAttribute("aria-expanded") === "true") { setMenu(false); menuBtn.focus(); }
  });
  document.addEventListener("click", (e) => {
    if (menuBtn?.getAttribute("aria-expanded") === "true" && !e.target.closest(".site-nav")) setMenu(false);
  });

  /* Nav scrolled state + back-to-top -------------------------------------- */
  const nav = $(".site-nav");
  const toTop = $("[data-to-top]");
  let ticking = false;
  const onScroll = () => {
    ticking = false;
    const y = window.scrollY;
    nav?.classList.toggle("is-scrolled", y > 24);
    toTop?.classList.toggle("is-visible", y > window.innerHeight * 1.2);
  };
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();
  toTop?.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    $("#main")?.focus({ preventScroll: true });
  });

  /* Active section indicator (home) / TOC (case study) -------------------- */
  const spy = (links, attr) => {
    if (!links.length || !("IntersectionObserver" in window)) return;
    const map = new Map(links.map((a) => [a.getAttribute(attr), a]));
    const targets = [...map.keys()].map((id) => document.getElementById(id)).filter(Boolean);
    const visible = new Set();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => (en.isIntersecting ? visible.add(en.target.id) : visible.delete(en.target.id)));
        const current = targets.find((t) => visible.has(t.id));
        links.forEach((a) => {
          const on = current && a.getAttribute(attr) === current.id;
          a.classList.toggle("is-active", !!on);
          on ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current");
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    targets.forEach((t) => io.observe(t));
  };
  if (document.body.classList.contains("home")) spy($$("[data-nav]"), "data-nav");
  spy($$("[data-toc]"), "data-toc");

  /* Reveal on scroll ------------------------------------------------------ */
  const reveals = $$(".reveal");
  if (!reduceMotion && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );
    reveals.forEach((el) => io.observe(el));
  } else reveals.forEach((el) => el.classList.add("is-in"));

  /* Project filtering ----------------------------------------------------- */
  const chips = $$("[data-filter]");
  const items = $$("[data-cats]");
  const status = $("[data-filter-status]");
  const empty = $("[data-empty]");
  const restHead = $("[data-rest-head]");
  chips.forEach((chip) =>
    chip.addEventListener("click", () => {
      const key = chip.dataset.filter;
      chips.forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
      let shown = 0;
      items.forEach((it) => {
        const match = key === "all" || it.dataset.cats.split(" ").includes(key);
        it.classList.toggle("is-hidden", !match);
        if (match) { shown++; it.classList.add("is-in"); }
      });
      const restShown = $$(".work-row:not(.is-hidden)").length;
      restHead?.classList.toggle("is-hidden", restShown === 0);
      if (empty) empty.hidden = shown !== 0;
      if (status) status.textContent = `${shown} project${shown === 1 ? "" : "s"} shown${key === "all" ? "" : ` in ${chip.textContent}`}.`;
    })
  );

  /* Copy email ------------------------------------------------------------ */
  $$("[data-copy]").forEach((btn) =>
    btn.addEventListener("click", async () => {
      const out = $("[data-copy-status]");
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        if (out) out.textContent = "Copied";
      } catch (e) {
        if (out) out.textContent = "Copy failed";
      }
      setTimeout(() => out && (out.textContent = ""), 2200);
    })
  );

  /* Print CV -------------------------------------------------------------- */
  $("[data-print]")?.addEventListener("click", () => window.print());
})();
