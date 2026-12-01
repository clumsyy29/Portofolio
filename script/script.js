const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("menu");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navMenu.classList.toggle("active");
});

const header = document.querySelector("header");

window.addEventListener("scroll", () => {
  header.classList.toggle("border-b", window.scrollY > header.offsetTop);
});

// Theme: follow the OS setting until the visitor picks one with the toggle.
const root = document.documentElement;
const darkModeToggle = document.getElementById("darkModeToggle");
const systemDark = window.matchMedia("(prefers-color-scheme: dark)");

const savedTheme = () => {
  try {
    return localStorage.getItem("theme");
  } catch (e) {
    return null;
  }
};

const syncToggleState = () => {
  darkModeToggle.setAttribute("aria-pressed", root.classList.contains("dark"));
};

syncToggleState();

darkModeToggle.addEventListener("click", () => {
  const isDark = root.classList.toggle("dark");
  syncToggleState();

  try {
    localStorage.setItem("theme", isDark ? "dark-mode" : "light");
  } catch (e) {}
});

systemDark.addEventListener("change", (event) => {
  if (savedTheme()) return;
  root.classList.toggle("dark", event.matches);
  syncToggleState();
});
