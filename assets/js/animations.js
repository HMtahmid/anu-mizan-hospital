/* ==========================================================================
   ANU MIZAN MANAGED CARE HOSPITAL SYSTEMS
   Purposeful Motion System (prefers-reduced-motion compliant)
   ========================================================================== */

window.AMH_MOTION = {
  initReveals() {
    const nodes = document.querySelectorAll(".reveal");
    if (!nodes.length) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || typeof IntersectionObserver === "undefined") {
      nodes.forEach((n) => n.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    nodes.forEach((el) => observer.observe(el));
  },

  initSubtleParallax() {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;
    const targets = document.querySelectorAll("[data-parallax]");
    if (!targets.length) return;

    let ticking = false;
    window.addEventListener(
      "scroll",
      () => {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(() => {
          const y = window.scrollY;
          targets.forEach((el) => {
            const speed = parseFloat(el.getAttribute("data-parallax") || "0.06");
            const offset = Math.min(28, y * speed);
            el.style.transform = `translate3d(0, ${offset}px, 0)`;
          });
          ticking = false;
        });
      },
      { passive: true }
    );
  }
};

document.addEventListener("DOMContentLoaded", () => {
  window.AMH_MOTION.initReveals();
  window.AMH_MOTION.initSubtleParallax();
});
