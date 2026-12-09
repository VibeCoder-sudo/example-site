// Тема: запоминаем выбор, по умолчанию — системная
const root = document.documentElement;
const toggle = document.getElementById("themeToggle");
const metaTheme = document.querySelector('meta[name="theme-color"]');

const stored = localStorage.getItem("theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
const initial = stored || (prefersDark ? "dark" : "light");
applyTheme(initial);

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  metaTheme.setAttribute("content", theme === "dark" ? "#0f100e" : "#f6f4ef");
  toggle.setAttribute("aria-label", theme === "dark" ? "Включить светлую тему" : "Включить тёмную тему");
}

toggle.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  localStorage.setItem("theme", next);
  applyTheme(next);
});

// Плавное появление секций
const items = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  items.forEach((item) => observer.observe(item));
} else {
  items.forEach((item) => item.classList.add("in"));
}

// Текущий год в подвале
document.getElementById("year").textContent = new Date().getFullYear();
