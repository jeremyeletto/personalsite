const navLinks = document.querySelectorAll(".side-nav .nav-link");
const yearEl = document.getElementById("year");

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Theme toggle functionality
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const heroVideo = document.getElementById("heroVideo");
const html = document.documentElement;

// Get saved theme or default to light
const savedTheme = localStorage.getItem("theme") || "light";
html.setAttribute("data-theme", savedTheme);
updateThemeIcon(savedTheme);
updateVideoSource(savedTheme);

// Toggle theme
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const currentTheme = html.getAttribute("data-theme");
    const newTheme = currentTheme === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
    updateThemeIcon(newTheme);
    updateVideoSource(newTheme);
  });
}

function updateThemeIcon(theme) {
  if (themeIcon) {
    if (theme === "light") {
      themeIcon.className = "ph ph-moon";
    } else {
      themeIcon.className = "ph ph-sun";
    }
  }
}

function updateVideoSource(theme) {
  if (heroVideo) {
    const source = heroVideo.querySelector("source");
    if (source) {
      if (theme === "light") {
        source.src = "Untitled design.mp4";
      } else {
        source.src = "backgroundmatch.mp4";
      }
      heroVideo.load(); // Reload the video with the new source
    }
  }
}

const sections = Array.prototype.slice.call(
  document.querySelectorAll("main section, main header, footer")
);

if ("IntersectionObserver" in window) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
          });
        }
      });
    },
    { threshold: 0.4 }
  );

  sections.forEach((section) => {
    if (section.id) {
      navObserver.observe(section);
    }
  });

  // Scroll-triggered animations for cards and sections
  const animationObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add("is-visible");
          }, index * 100);
          animationObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
  );

  // Observe all cards and hero section
  const cards = document.querySelectorAll(".card, .hero");
  cards.forEach((card) => {
    animationObserver.observe(card);
  });
} else {
  // Fallback so the nav state at least reflects the top section.
  navLinks.forEach((link, index) => {
    link.classList.toggle("is-active", index === 0);
  });
  // Show all cards immediately if no IntersectionObserver
  document.querySelectorAll(".card, .hero").forEach((card) => {
    card.classList.add("is-visible");
  });
}
