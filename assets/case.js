// Case-study pages: searchlight follow, walk-through steps that light the diagram, contents rail.
const root = document.documentElement;
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduce) {
  let raf = 0;
  window.addEventListener("pointermove", (e) => {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      root.style.setProperty("--spot-x", e.clientX + "px");
      root.style.setProperty("--spot-y", e.clientY + "px");
      raf = 0;
    });
  }, { passive: true });
}

// Each step button lists the diagram parts it explains in data-lights="id id".
// Hover and focus preview a step; a click pins it (aria-pressed reflects the pin only).
document.querySelectorAll("[data-arch]").forEach((fig) => {
  const buttons = [...fig.querySelectorAll(".arch-steps button")];
  const parts = fig.querySelectorAll("[data-part]");
  let pinned = null;

  const light = (btn) => {
    const ids = btn ? btn.dataset.lights.split(" ") : [];
    parts.forEach((p) => p.classList.toggle("is-lit", ids.includes(p.dataset.part)));
    fig.classList.toggle("has-focus", ids.length > 0);
  };
  const restore = () => light(pinned);

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      pinned = pinned === btn ? null : btn;
      buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === pinned)));
      restore();
    });
    btn.addEventListener("mouseenter", () => light(btn));
    btn.addEventListener("focus", () => light(btn));
    btn.addEventListener("blur", restore);
  });
  fig.addEventListener("mouseleave", restore);
});

// Mark the contents link for the section in view.
const links = new Map([...document.querySelectorAll(".case-toc a")].map((a) => [a.getAttribute("href").slice(1), a]));
if (links.size && "IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      links.forEach((a) => a.removeAttribute("aria-current"));
      const a = links.get(en.target.id);
      if (a) a.setAttribute("aria-current", "true");
    });
  }, { rootMargin: "-30% 0px -60% 0px" });
  links.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
}
