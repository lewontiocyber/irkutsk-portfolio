// Обычный скрипт без импортов: работает и при открытии index.html с диска.
(() => {
  const menu = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".navigation");
  const mobile = matchMedia("(max-width: 700px)");

  function setMenu(open) {
    navigation.classList.toggle("open", open);
    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
  }

  navigation.classList.add("enhanced");
  menu.hidden = false;
  menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
  mobile.addEventListener("change", () => setMenu(false));
  document.addEventListener("click", event => {
    if (!menu.contains(event.target)) setMenu(false);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && navigation.classList.contains("open")) {
      setMenu(false);
      menu.focus();
    }
  });

  // Базовые ссылки ведут к контактам даже при отключённом JavaScript.
  const booking = document.querySelector("#booking");
  const choice = document.querySelector("#service-choice");
  const chat = document.querySelector("#booking-chat");
  const chatBase = chat.href;
  function updateMessage() {
    const url = new URL(chatBase);
    url.searchParams.set("text", "Здравствуйте! Хочу записаться в АвтоПрактик. Услуга — " + choice.value + ".");
    chat.href = url.href;
  }
  updateMessage();
  choice.addEventListener("change", updateMessage);
  document.querySelectorAll("[data-book]").forEach(link => {
    link.addEventListener("click", event => {
      if (typeof booking.showModal !== "function" || event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      document.body.classList.remove("custom-cursor");
      booking.showModal();
      choice.focus();
    });
  });
  booking.querySelector(".close").addEventListener("click", () => booking.close());
  booking.addEventListener("click", event => {
    if (event.target !== booking) return;
    const rect = booking.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) booking.close();
  });

  const motion = matchMedia("(prefers-reduced-motion: no-preference)");
  if ("IntersectionObserver" in window) {
    const reveal = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        if (motion.matches) entry.target.classList.add("entered");
        reveal.unobserve(entry.target);
      }
    }, { threshold: 0.1 });
    document.querySelectorAll(".reveal").forEach(element => reveal.observe(element));
  }

  const finePointer = matchMedia("(hover: hover) and (pointer: fine)");
  const cursor = document.querySelector(".cursor");
  const hideCursor = () => document.body.classList.remove("custom-cursor");
  document.addEventListener("pointermove", event => {
    if (!motion.matches || !finePointer.matches || booking.open || event.pointerType !== "mouse") {
      hideCursor();
      return;
    }
    cursor.style.transform = "translate3d(" + event.clientX + "px," + event.clientY + "px,0)";
    cursor.classList.toggle("over", Boolean(event.target.closest("a, button")));
    document.body.classList.add("custom-cursor");
  });
  document.documentElement.addEventListener("pointerleave", hideCursor);
  window.addEventListener("blur", hideCursor);
  document.addEventListener("keydown", hideCursor);
  motion.addEventListener("change", hideCursor);
})();

