/* Navigation, active section, and scroll reveals. */

(function (site) {
  function initNav() {
    var header = document.querySelector(".site-header");
    var toggle = document.querySelector(".nav__toggle");
    var menu = document.getElementById("nav-menu");
    if (!header || !toggle || !menu) return;

    function setOpen(open) {
      header.classList.toggle("is-open", open);
      document.documentElement.classList.toggle("nav-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    }

    toggle.addEventListener("click", function () {
      setOpen(!header.classList.contains("is-open"));
    });

    menu.addEventListener("click", function (event) {
      if (event.target.closest("a")) setOpen(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setOpen(false);
    });

    var links = Array.prototype.slice.call(menu.querySelectorAll("[data-nav]"));
    var sections = links.map(function (link) {
      return document.querySelector(link.getAttribute("href"));
    }).filter(Boolean);

    if (!sections.length || !("IntersectionObserver" in window)) return;

    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = "#" + entry.target.id;
        links.forEach(function (link) {
          var active = link.getAttribute("href") === id;
          link.classList.toggle("is-active", active);
          if (active) link.setAttribute("aria-current", "true");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -45% 0px", threshold: 0 });

    sections.forEach(function (section) {
      spy.observe(section);
    });
  }

  function initCoverVideos() {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    Array.prototype.forEach.call(document.querySelectorAll(".cover-video"), function (video) {
      video.removeAttribute("autoplay");
      video.pause();
    });
  }

  function initWorkMasonry() {
    var grid = document.querySelector(".work__grid");
    if (!grid) return;

    var cards = Array.prototype.slice.call(grid.querySelectorAll(".work-card"));
    if (!cards.length) return;

    var frame = 0;

    function layout() {
      frame = 0;
      grid.classList.add("is-masonry");
      var rowHeight = parseFloat(getComputedStyle(grid).gridAutoRows);
      if (!rowHeight) return;

      cards.forEach(function (card) {
        var span = Math.ceil(card.getBoundingClientRect().height / rowHeight);
        var next = "span " + span;
        if (card.style.gridRowEnd !== next) card.style.gridRowEnd = next;
      });
    }

    function schedule() {
      if (frame) return;
      frame = requestAnimationFrame(layout);
    }

    if ("ResizeObserver" in window) {
      var observer = new ResizeObserver(schedule);
      cards.forEach(function (card) {
        observer.observe(card);
      });
    } else {
      window.addEventListener("resize", schedule);
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(schedule);
    }

    schedule();
  }

  function init() {
    initNav();
    initCoverVideos();
    initWorkMasonry();
    if (site.motion) site.motion.reveal(document);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})(window.Site = window.Site || {});
