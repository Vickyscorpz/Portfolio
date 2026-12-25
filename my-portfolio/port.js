// Mobile Menu Toggle & Active Nav Link Highlighting
const showMenu = (toggleId, navId) => {
  const toggle = document.getElementById(toggleId);
  const nav = document.getElementById(navId);

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      nav.classList.toggle("show");
    });
  }
};

showMenu("nav_toggle", "nav_menu");

const navLinks = document.querySelectorAll(".nav_link");
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.forEach((n) => n.classList.remove("active"));
    link.classList.add("active");
    const navMenu = document.getElementById("nav_menu");
    if (navMenu) navMenu.classList.remove("show");
  });
});

// Scrollspy + Scroll Progress Bar
const sections = document.querySelectorAll("section[id]");
const progressEl = document.getElementById("scroll_progress");

window.addEventListener(
  "scroll",
  () => {
    const scrollY = window.scrollY;
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    if (progressEl && docHeight > 0) {
      progressEl.style.width = `${Math.min(100, (scrollY / docHeight) * 100)}%`;
    }

    sections.forEach((sec) => {
      const top = sec.offsetTop - 130;
      const height = sec.offsetHeight;
      const id = sec.getAttribute("id");
      const activeLink = document.querySelector(`.nav_link[href="#${id}"]`);
      if (activeLink) {
        if (scrollY >= top && scrollY < top + height) {
          navLinks.forEach((n) => n.classList.remove("active"));
          activeLink.classList.add("active");
        }
      }
    });
  },
  { passive: true }
);

// Theme Toggle (Dark / Light)
const themeBtn = document.getElementById("theme_toggle");
const themeIcon = document.getElementById("theme_icon");
const savedTheme = localStorage.getItem("vk_theme") || "dark";
document.documentElement.setAttribute("data-theme", savedTheme);

const updateThemeIcon = (theme) => {
  if (!themeIcon) return;
  themeIcon.className = theme === "dark" ? "bx bx-sun" : "bx bx-moon";
};
updateThemeIcon(savedTheme);

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("vk_theme", next);
    updateThemeIcon(next);
  });
}

// Intersection Observer for Reveal Animations
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// Ambient Cursor Glow (Desktop)
const cursorGlow = document.getElementById("cursor_glow");
if (cursorGlow && window.matchMedia("(pointer: fine)").matches) {
  window.addEventListener(
    "mousemove",
    (e) => {
      cursorGlow.style.left = `${e.clientX}px`;
      cursorGlow.style.top = `${e.clientY}px`;
    },
    { passive: true }
  );
}
