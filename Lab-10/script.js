// 1. Перемикач темної/світлої теми
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeToggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});

// 2. Мобільне бургер-меню
const burgerBtn = document.getElementById("burgerBtn");
const navMenu = document.getElementById("navMenu");
burgerBtn.addEventListener("click", () => {
  navMenu.classList.toggle("open");
});

// Закриття меню при кліку на посилання
navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
  });
});

// 3. FAQ-акордеон
document.querySelectorAll(".faq-question").forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.parentElement;
    const isActive = item.classList.toggle("active");
    const sign = btn.querySelector("span");
    sign.textContent = isActive ? "−" : "+";
  });
});

// 4. Обробка форми зворотного зв'язку
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("userName").value.trim();
  formStatus.textContent = `Дякуємо, ${name}! Ваше повідомлення успішно надіслано.`;
  contactForm.reset();
});