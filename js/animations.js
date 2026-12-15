/* Scroll reveals. Hidden state is applied only when motion is allowed and JS is present. */

(function (site) {
  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  function markReduced() {
    site.motion.reduced = motionQuery.matches;
    document.documentElement.classList.toggle("reduced-motion", motionQuery.matches);
  }

  function reveal(root) {
    const scope = root || document;
    const nodes = scope.querySelectorAll("[data-reveal]");
    if (!nodes.length) return;

    if (motionQuery.matches || !("IntersectionObserver" in window)) {
      nodes.forEach(function (node) {
        node.classList.add("is-visible");
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" }
    );

    nodes.forEach(function (node) {
      observer.observe(node);
    });
  }

  site.motion = {
    reduced: motionQuery.matches,
    reveal: reveal
  };

  markReduced();

  if (typeof motionQuery.addEventListener === "function") {
    motionQuery.addEventListener("change", markReduced);
  }
})(window.Site = window.Site || {});
