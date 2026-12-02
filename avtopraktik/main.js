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

  /* ---------- Смета ---------- */
  const priceList = document.getElementById("price-list");
  const estimateLines = document.getElementById("estimate-lines");
  const estimateEmpty = document.getElementById("estimate-empty");
  const estimateSum = document.getElementById("estimate-sum");
  const bookEstimate = document.getElementById("book-estimate");

  const rub = (n) => n.toLocaleString("ru-RU") + " ₽";

  const selectedServices = () => {
    if (!priceList) return [];
    return [...priceList.querySelectorAll("input:checked")].map((input) => ({
      name: input.dataset.name,
      price: Number(input.dataset.price) || 0,
      from: input.dataset.from === "1",
    }));
  };

  const estimateText = () => {
    const items = selectedServices();
    const sum = items.reduce((acc, item) => acc + item.price, 0);
    const from = items.some((item) => item.from);
    return { items, sum, label: items.length ? (from ? "от " : "") + rub(sum) : "0 ₽" };
  };

  const renderEstimate = () => {
    if (!estimateLines) return;
    const { items, label } = estimateText();
    estimateLines.innerHTML = items
      .map((item) => `<li><span>${item.name}</span><b>${item.from ? "от " : ""}${rub(item.price)}</b></li>`)
      .join("");
    if (estimateEmpty) estimateEmpty.hidden = items.length > 0;
    if (estimateSum) estimateSum.textContent = label;
    if (bookEstimate) {
      bookEstimate.textContent = items.length
        ? "В сообщение попадёт смета: " + items.map((item) => item.name).join(", ") + " — " + label + "."
        : "Смета пока не выбрана — можно отметить услуги выше.";
    }
    syncBookingLinks();
  };

  if (priceList) priceList.addEventListener("change", renderEstimate);

  /* ---------- До / после ---------- */
  const compare = document.getElementById("compare");
  const compareRange = document.getElementById("compare-range");
  if (compare && compareRange) {
    const before = compare.querySelector(".compare__before");
    const sync = () => {
      const right = 100 - Number(compareRange.value);
      before.style.clipPath = `inset(0 ${right}% 0 0)`;
    };
    compareRange.addEventListener("input", sync);
    sync();
  }

  /* ---------- Запись в мессенджер ---------- */
  const book = document.getElementById("book");
  const bookWa = document.getElementById("book-wa");
  const bookTg = document.getElementById("book-tg");
  const bookNeed = document.getElementById("book-need");

  const bookingMessage = () => {
    if (!book) return "Здравствуйте! Хочу записаться в АвтоПрактик.";
    const data = new FormData(book);
    const pick = (key) => String(data.get(key) || "").trim();
    const { items, label } = estimateText();
    const lines = [
      "Здравствуйте! Хочу записаться в АвтоПрактик.",
      "Имя: " + (pick("name") || "—"),
      "Телефон: " + (pick("phone") || "—"),
      "Авто: " + (pick("car") || "—"),
      "Когда: " + (pick("when") || "—"),
      items.length
        ? "Услуги: " + items.map((item) => item.name + (item.from ? " (от)" : "")).join(", ")
        : "Услуги: подберём на месте",
      "Смета: " + label,
    ];
    if (pick("note")) lines.push("Комментарий: " + pick("note"));
    return lines.join("\n");
  };

  function syncBookingLinks() {
    if (!bookWa || !bookTg) return;
    const text = encodeURIComponent(bookingMessage());
    bookWa.href = "https://wa.me/79000000000?text=" + text;
    bookTg.href =
      "https://t.me/share/url?url=" +
      encodeURIComponent("https://t.me/avtopraktik_irk") +
      "&text=" +
      text;
  }

  const bookingReady = () => {
    if (!book) return false;
    return book.name.value.trim().length > 0 && book.phone.value.trim().length > 0;
  };

  if (book && bookWa && bookTg) {
    book.addEventListener("input", syncBookingLinks);
    const guard = (event) => {
      if (bookingReady()) {
        if (bookNeed) bookNeed.hidden = true;
        book.classList.remove("book--need");
        return;
      }
      event.preventDefault();
      book.classList.add("book--need");
      if (bookNeed) bookNeed.hidden = false;
      (book.name.value.trim() ? book.phone : book.name).focus();
    };
    bookWa.addEventListener("click", guard);
    bookTg.addEventListener("click", guard);
    book.addEventListener("submit", (event) => {
      event.preventDefault();
      bookWa.click();
    });
  }
  renderEstimate();
})();
