// ===== Theme toggle (remembers the visitor's choice) =====
// The saved theme is already applied by the small script in index.html's <head>,
// so the page never flashes the wrong colours. Here we just sync the button.
const root = document.documentElement;
const toggle = document.querySelector("#theme-toggle");

function setTheme(isLight) {
  root.classList.toggle("light", isLight);
  toggle.textContent = isLight ? "Dark mode" : "Light mode";
}

setTheme(root.classList.contains("light"));

toggle.addEventListener("click", () => {
  const isLight = !root.classList.contains("light");
  setTheme(isLight);
  try {
    localStorage.setItem("theme", isLight ? "light" : "dark");
  } catch (e) {}
});

// ===== Back to top =====
const backToTop = document.querySelector("#back-to-top");

backToTop.addEventListener("click", (event) => {
  event.preventDefault();
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
});

// ===== Breakdown pop-ups =====
// Any button with data-open="some-id" opens the <dialog id="some-id">
document.querySelectorAll("[data-open]").forEach((button) => {
  button.addEventListener("click", () => {
    document.getElementById(button.dataset.open).showModal();
  });
});

document.querySelectorAll(".close-btn").forEach((button) => {
  button.addEventListener("click", () => {
    button.closest("dialog").close();
  });
});

// Clicking the dark area outside a pop-up also closes it
document.querySelectorAll("dialog").forEach((dialog) => {
  dialog.addEventListener("click", (event) => {
    const box = dialog.getBoundingClientRect();
    const outside = event.clientX < box.left || event.clientX > box.right ||
                    event.clientY < box.top  || event.clientY > box.bottom;
    if (outside) dialog.close();
  });
});

// ===== Scroll reveal =====
// Elements with class="reveal" get class="visible" when they scroll into view
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target); // animate only once
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// ===== Footer year (updates itself every year) =====
document.querySelector("#year").textContent = new Date().getFullYear();
