// ==================== INDEX.JS — ADVANCED ====================
// Home page: featured projects + typing animation + CV dropdown + 3D cards

// ==================== FEATURED PROJECTS DATA ====================
const featuredProjects = [
  {
    name: "DMS Medical Platform",
    description:
      "Scalable architecture for medical system supporting 500k users with microservices, RabbitMQ, and Kubernetes.",
    image: "dms.png",
    tags: [".NET Core", "RabbitMQ", "K8s", "Microservices"],
    url: "https://github.com/MinaNasser/DMS-Medical",
    category: "web",
  },
  {
    name: "PointPay - Rewards Platform",
    description:
      "E-commerce loyalty system with CQRS, Mediator pattern, and Clean Architecture.",
    image: "pointpay.jpg",
    tags: ["CQRS", "Mediator", "Clean Arch", "Angular"],
    url: "https://github.com/MinaNasser/PointPay",
    category: "web",
  },
];

// ==================== INIT ====================
document.addEventListener("DOMContentLoaded", function () {
  loadFeaturedProjects();
  initCvDropdown();

  requestAnimationFrame(() => {
    setTimeout(initTypingAnimation, 200);
  });
});

// ==================== CV DROPDOWN ====================
function initCvDropdown() {
  const dropdownBtn = document.getElementById("cvDropdownBtn");
  const dropdownContainer = document.querySelector(".dropdown-container");
  if (!dropdownBtn || !dropdownContainer) return;

  const menu = document.getElementById("cvDropdownMenu");

  dropdownBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    dropdownContainer.classList.toggle("active");
  });

  document.addEventListener("click", (e) => {
    if (!dropdownContainer.contains(e.target)) {
      dropdownContainer.classList.remove("active");
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      dropdownContainer.classList.remove("active");
    }
  });

  if (menu) {
    menu.addEventListener("click", (e) => e.stopPropagation());
  }
}

// ==================== FEATURED PROJECTS ====================
function loadFeaturedProjects() {
  const grid = document.getElementById("featured-projects");
  if (!grid) return;

  const lang = window.currentLanguage || "en";
  const translations = window.translations || {};
  const viewLabel =
    translations["portfolio_view"] ||
    (lang === "ar" ? "عرض المشروع" : "View Project");

  const frag = document.createDocumentFragment();
  const temp = document.createElement("div");

  featuredProjects.forEach((project, index) => {
    temp.innerHTML = `
      <div class="portfolio-item" data-aos="fade-up" data-aos-delay="${index * 100}">
        <div class="portfolio-image">
          <img src="img/portfolio/${project.image}" alt="${project.name}"
               loading="lazy" decoding="async"
               onerror="this.src='img/portfolio/placeholder.jpg'">
          <div class="portfolio-overlay">
            <i class="fas fa-external-link-alt"></i>
          </div>
        </div>
        <div class="portfolio-content">
          <h3>${project.name}</h3>
          <p>${project.description}</p>
          <div class="portfolio-tags">
            ${project.tags
              .slice(0, 3)
              .map((t) => `<span class="tag">${t}</span>`)
              .join("")}
          </div>
          <a href="${project.url}" class="project-link" target="_blank" rel="noopener noreferrer">
            <span>${viewLabel}</span>
            <i class="fas fa-arrow-right"></i>
          </a>
        </div>
      </div>`;
    frag.appendChild(temp.firstElementChild);
  });

  grid.appendChild(frag);

  // 3D tilt للكروت
  initCard3D();

  if (typeof AOS !== "undefined") AOS.refresh();
}

// ==================== 3D TILT ====================
function initCard3D() {
  const cards = document.querySelectorAll(".portfolio-preview .portfolio-item");
  if (!cards.length) return;

  const isTouch = window.matchMedia("(hover: none)").matches;
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  if (isTouch || reduceMotion) return;

  cards.forEach((card) => {
    card.style.transition =
      "transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.4s ease";

    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;

      const rotateX = ((y - cy) / cy) * -8;
      const rotateY = ((x - cx) / cx) * 8;

      card.style.setProperty(
        "transform",
        `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px) scale(1.02)`,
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

// ==================== TYPING ANIMATION ====================
function initTypingAnimation() {
  if (typeof Typed === "undefined") return;

  const translations = window.translations || {};
  const currentLang = window.currentLanguage || "en";

  if (window.typed1) window.typed1.destroy();
  if (window.typed2) window.typed2.destroy();

  const getText = (key, enDefault, arDefault) =>
    translations[key] || (currentLang === "en" ? enDefault : arDefault);

  const greeting1 = getText(
    "typing_greeting",
    "HI, I'm Mina Nasser Enjilizy",
    "مرحباً، أنا مينا ناصر إنجليزي",
  );
  const greeting2 = getText(
    "typing_welcome",
    "Welcome to my Portfolio",
    "أهلاً بك في موقعي",
  );

  const devStrings = [
    getText("typing_dev", ".NET Full Stack Developer", "مطور .NET متكامل"),
    getText("typing_architect", "Software Architect", "مهندس برمجيات"),
    getText(
      "typing_microservices",
      "Microservices Specialist",
      "خبير خدمات مصغرة",
    ),
    getText(
      "typing_cqrs",
      "CQRS Clean Architecture",
      "CQRS و Clean Architecture",
    ),
    getText("typing_rabbitmq", "RabbitMQ Expert", "خبير RabbitMQ"),
    getText(
      "typing_testing",
      "Unit Testing Advocate",
      "مدافع عن اختبارات الوحدة",
    ),
    getText("typing_devops", "DevOps Enthusiast", "مهتم بـ DevOps"),
    getText("typing_signalr", "SignalR Enthusiast", "مهتم بـ SignalR"),
    getText("typing_angular", "Angular Enthusiast", "مهتم بـ Angular"),
  ];

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  if (reduceMotion) {
    const el1 = document.getElementById("typing1");
    const el2 = document.getElementById("typing2");
    if (el1) el1.textContent = greeting1;
    if (el2) el2.textContent = devStrings[0];
    return;
  }

  window.typed1 = new Typed("#typing1", {
    strings: [greeting1, greeting2],
    typeSpeed: 50,
    backSpeed: 30,
    loop: true,
    backDelay: 5000,
    showCursor: false,
  });

  window.typed2 = new Typed("#typing2", {
    strings: devStrings,
    typeSpeed: 50,
    backSpeed: 30,
    loop: true,
    backDelay: 2000,
    showCursor: false,
  });
}

// ==================== EXPORTS ====================
window.initTypingAnimation = initTypingAnimation;
window.initCard3D = initCard3D;
