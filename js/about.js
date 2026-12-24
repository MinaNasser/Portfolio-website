// ==================== ABOUT.JS — ADVANCED ====================
// About page: 3D tilt + spotlight + stats animation

document.addEventListener("DOMContentLoaded", function () {
  if (typeof AOS !== "undefined") AOS.refresh();
  initStatsAnimation();
  initCardTilt();
});

// ==================== 3D TILT + SPOTLIGHT ====================
function initCardTilt() {
  const cards = document.querySelectorAll(".info-card");
  if (!cards.length) return;

  const isTouch = window.matchMedia("(hover: none)").matches;
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  if (isTouch || reduceMotion) return;

  cards.forEach((card) => {
    card.style.transition =
      "transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.4s ease, border-color 0.4s ease";

    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;

      const rotateX = ((y - cy) / cy) * -10;
      const rotateY = ((x - cx) / cx) * 10;

      card.style.setProperty(
        "transform",
        `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px) scale(1.02)`,
        "important",
      );

      card.style.setProperty("--mx", `${(x / rect.width) * 100}%`);
      card.style.setProperty("--my", `${(y / rect.height) * 100}%`);
    });

    card.addEventListener("mouseleave", () => {
      card.style.setProperty("transform", "", "important");
      card.style.setProperty("--mx", "50%");
      card.style.setProperty("--my", "50%");
    });
  });
}

// ==================== STATS ANIMATION ====================
function initStatsAnimation() {
  const statsContainer = document.querySelector(".stats-container");
  if (!statsContainer) return;

  if (!("IntersectionObserver" in window)) {
    animateStats();
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateStats();
          obs.disconnect();
        }
      });
    },
    { threshold: 0.3 },
  );

  observer.observe(statsContainer);
}

function animateStats() {
  const statNumbers = document.querySelectorAll(".stat-number");
  if (!statNumbers.length) return;

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  statNumbers.forEach((stat, index) => {
    const raw = stat.textContent.replace(/[^0-9]/g, "");
    const target = parseInt(raw, 10);
    if (isNaN(target) || target === 0) return;

    if (reduceMotion) {
      stat.textContent = target + (raw.includes("+") ? "+" : "");
      return;
    }

    const duration = 1400;
    const delay = index * 120;
    const start = performance.now() + delay;

    function tick(now) {
      const elapsed = now - start;
      if (elapsed < 0) {
        requestAnimationFrame(tick);
        return;
      }
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * target);

      if (progress < 1) {
        stat.textContent = current + "+";
        requestAnimationFrame(tick);
      } else {
        stat.textContent = target + "+";
      }
    }
    requestAnimationFrame(tick);
  });
}
// ==================== END OF ABOUT.JS ====================
// ==================== EXPORTS ====================
window.aboutFunctions = {
  initStatsAnimation,
  animateStats,
  initCardTilt,
};
