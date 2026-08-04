/* ============================================================
   LOADING ANIMATION
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  body.classList.add("is-loading");

  const loader = document.getElementById("loader");
  const barFill = document.getElementById("loaderBarFill");
  const percentText = document.getElementById("loaderPercent");
  const statusText = document.getElementById("loader-status");

  const statuses = [
    "Establishing connection",
    "Pinging network nodes",
    "Loading technical skills",
    "Syncing portfolio data",
    "Ready to connect"
  ];

  let progress = 0;
  let statusIndex = 0;
  statusText.textContent = statuses[0];

  const interval = setInterval(() => {
    // Uneven increments feel more like a real load than a linear bar
    progress += Math.random() * 18 + 6;
    if (progress >= 100) {
      progress = 100;
    }

    barFill.style.width = progress + "%";
    percentText.textContent = Math.floor(progress) + "%";

    const nextStatusIndex = Math.min(
      Math.floor((progress / 100) * (statuses.length - 1)),
      statuses.length - 1
    );
    if (nextStatusIndex !== statusIndex) {
      statusIndex = nextStatusIndex;
      statusText.textContent = statuses[statusIndex];
    }

    if (progress >= 100) {
      clearInterval(interval);
      statusText.textContent = statuses[statuses.length - 1];
      setTimeout(() => {
        loader.classList.add("is-hidden");
        body.classList.remove("is-loading");
      }, 450);
    }
  }, 220);

  // Safety net: never let the loader trap the user for more than ~4s
  setTimeout(() => {
    if (!loader.classList.contains("is-hidden")) {
      clearInterval(interval);
      barFill.style.width = "100%";
      percentText.textContent = "100%";
      loader.classList.add("is-hidden");
      body.classList.remove("is-loading");
    }
  }, 4000);
});

/* ============================================================
   MOBILE NAV TOGGLE
   ============================================================ */
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("is-open");
    navToggle.classList.toggle("is-active");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("is-open");
      navToggle.classList.remove("is-active");
    });
  });
}

/* ============================================================
   NAVBAR BACKGROUND ON SCROLL
   ============================================================ */
const nav = document.getElementById("nav");
window.addEventListener("scroll", () => {
  if (window.scrollY > 12) {
    nav.style.boxShadow = "0 8px 24px -12px rgba(0,0,0,0.5)";
  } else {
    nav.style.boxShadow = "none";
  }
});

/* ============================================================
   SCROLL-REVEAL FOR SECTIONS
   ============================================================ */
const revealTargets = document.querySelectorAll(
  ".feature-card, .experience-inner, .stat, .quote-card, .edu-card, .cta-card"
);

revealTargets.forEach((el) => {
  el.style.opacity = "0";
  el.style.transform = "translateY(24px)";
  el.style.transition = "opacity 0.7s ease, transform 0.7s ease";
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealTargets.forEach((el) => revealObserver.observe(el));