/* АвтоПрактик — UI-логика: reveal-анимации, счётчики, карусель, шапка */
(() => {
  "use strict";

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGsap = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";

  if (hasGsap) gsap.registerPlugin(ScrollTrigger);
  if (prefersReduced || !hasGsap) document.body.classList.add("no-anim");

  /* ---------- Шапка ---------- */
  const header = document.getElementById("header");
  const onScrollHeader = () => header.classList.toggle("header--scrolled", window.scrollY > 40);
  window.addEventListener("scroll", onScrollHeader, { passive: true });
  onScrollHeader();

  /* ---------- Reveal ---------- */
  if (!prefersReduced && hasGsap) {
    const heroReveals = gsap.utils.toArray(".reveal").filter((el) => el.closest(".hero"));
    gsap.fromTo(
      heroReveals,
      { opacity: 0, y: 34 },
      { opacity: 1, y: 0, duration: 1.1, stagger: 0.13, ease: "power3.out", delay: 0.5 }
    );

    gsap.utils.toArray(".reveal")
      .filter((el) => !el.closest(".hero"))
      .forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 56 },
          {
            opacity: 1,
            y: 0,
            duration: 1.1,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 87%", once: true },
          }
        );
      });

    // Hero: контент растворяется, гигантское слово уезжает с параллаксом
    gsap.to("#hero-content", {
      opacity: 0,
      y: -110,
      ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "40% top", scrub: true },
    });
    gsap.to("#hero-meta", {
      opacity: 0,
      ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "18% top", scrub: true },
    });
    gsap.fromTo(
      "#hero-word",
      { yPercent: -50, xPercent: -50, opacity: 1 },
      {
        yPercent: -78,
        xPercent: -50,
        opacity: 0.25,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "70% bottom", scrub: true },
      }
    );

    // Прогресс скролла hero для 3D-камеры
    ScrollTrigger.create({
      trigger: ".hero",
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => window.dispatchEvent(new CustomEvent("hero-scroll", { detail: self.progress })),
    });
  }

  /* ---------- Счётчики ---------- */
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        counterObserver.unobserve(entry.target);
        const el = entry.target;
        const target = +el.dataset.count;
        if (prefersReduced) { el.textContent = target; return; }
        const start = performance.now();
        const duration = 1800;
        const tick = (now) => {
          const p = Math.min((now - start) / duration, 1);
          el.textContent = Math.round(target * (1 - Math.pow(1 - p, 4)));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    },
    { threshold: 0.6 }
  );
  document.querySelectorAll("[data-count]").forEach((el) => counterObserver.observe(el));

  /* ---------- Карусель отзывов ---------- */
  const track = document.getElementById("carousel-track");
  if (track) {
    const slides = track.children.length;
    const dotsBox = document.getElementById("dots");
    let index = 0;
    let timer;

    for (let i = 0; i < slides; i++) {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("aria-label", `Отзыв ${i + 1}`);
      dot.addEventListener("click", () => go(i, true));
      dotsBox.appendChild(dot);
    }
    const dots = dotsBox.children;

    const go = (i, manual) => {
      index = (i + slides) % slides;
      track.style.transform = `translateX(-${index * 100}%)`;
      [...dots].forEach((d, j) => d.classList.toggle("active", j === index));
      if (manual) restart();
    };
    const restart = () => {
      clearInterval(timer);
      if (!prefersReduced) timer = setInterval(() => go(index + 1), 6500);
    };

    document.getElementById("prev").addEventListener("click", () => go(index - 1, true));
    document.getElementById("next").addEventListener("click", () => go(index + 1, true));
    document.getElementById("carousel").addEventListener("mouseenter", () => clearInterval(timer));
    document.getElementById("carousel").addEventListener("mouseleave", restart);

    go(0);
    restart();
  }
})();
