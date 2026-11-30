(function () {
  var KEY = "siteMode";
  function read() {
    try {
      return localStorage.getItem(KEY) === "2d" ? "2d" : "3d";
    } catch (e) {
      return "3d";
    }
  }
  function apply(mode) {
    var on = mode === "2d" ? "mode-2d" : "mode-3d";
    var off = mode === "2d" ? "mode-3d" : "mode-2d";
    document.documentElement.classList.remove(off);
    document.documentElement.classList.add(on);
    if (document.body) {
      document.body.classList.remove(off);
      document.body.classList.add(on);
    }
    document.querySelectorAll("[data-mode-toggle]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-mode") === mode ? "true" : "false");
    });
    document.dispatchEvent(new CustomEvent("sitemode", { detail: mode }));
  }
  var mode = read();
  apply(mode);

  document.addEventListener("DOMContentLoaded", function () {
    document.documentElement.classList.add("js");
    apply(read());
    document.querySelectorAll("[data-mode-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        mode = btn.getAttribute("data-mode") === "2d" ? "2d" : "3d";
        try { localStorage.setItem(KEY, mode); } catch (e) {}
        apply(mode);
      });
    });

    var rises = document.querySelectorAll(".rise");
    if (rises.length && "IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.16 });
      rises.forEach(function (el) { io.observe(el); });
    } else {
      rises.forEach(function (el) { el.classList.add("is-in"); });
    }

    var light = window.matchMedia("(pointer: coarse)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.querySelectorAll("[data-tilt]").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        if (light || !document.body.classList.contains("mode-3d")) {
          card.style.transform = "";
          return;
        }
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        var rx = (-py * 14).toFixed(2);
        var ry = (px * 18).toFixed(2);
        var lift = (8 + Math.abs(px) * 10).toFixed(0);
        card.style.transform = "perspective(700px) rotateX(" + rx + "deg) rotateY(" + ry + "deg) translateZ(18px)";
        card.style.boxShadow = "0 " + lift + "px 18px rgba(0,0,0,.2), 0 " + (lift * 2) + "px 40px rgba(0,0,0,.22), " + (px * 24).toFixed(0) + "px " + (py * 18).toFixed(0) + "px 0 rgba(0,0,0,.05)";
      });
      card.addEventListener("pointerleave", function () {
        card.style.transform = "";
        card.style.boxShadow = "";
      });
    });

    document.querySelectorAll("[data-vitrine]").forEach(function (box) {
      var stage = box.querySelector(".vitrine__stage");
      if (!stage) return;
      box.addEventListener("pointermove", function (e) {
        if (light || !document.body.classList.contains("mode-3d")) return;
        var r = box.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        stage.style.transform = "rotateX(" + (14 - py * 16).toFixed(2) + "deg) rotateY(" + (-18 + px * 28).toFixed(2) + "deg)";
      });
      box.addEventListener("pointerleave", function () { stage.style.transform = ""; });
    });

    var depth = document.querySelectorAll("[data-depth]");
    var ticking = false;
    function paintDepth() {
      ticking = false;
      if (light || !document.body.classList.contains("mode-3d")) {
        depth.forEach(function (el) { el.style.transform = ""; });
        return;
      }
      depth.forEach(function (el) {
        var r = el.getBoundingClientRect();
        var mid = (r.top + r.height / 2) / window.innerHeight;
        var shift = (0.5 - mid) * 22;
        el.style.transform = "translate3d(0," + shift.toFixed(1) + "px,0)";
      });
    }
    if (depth.length) {
      window.addEventListener("scroll", function () {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(paintDepth);
      }, { passive: true });
      document.addEventListener("sitemode", paintDepth);
      paintDepth();
    }
  });
})();
