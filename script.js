const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const faqItems = document.querySelectorAll(".faq-item");

if (menuToggle && header) {
  menuToggle.addEventListener("click", () => {
    const isOpen = header.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

faqItems.forEach((item) => {
  const button = item.querySelector(".faq-question");

  if (!button) {
    return;
  }

  button.addEventListener("click", () => {
    item.classList.toggle("is-open");
  });
});
