// ==================== TIMELINE.JS — HIGH PERFORMANCE VERSION ====================
// Timeline-specific logic only (styles live in css/timeline.css)
// Features: Scroll animation + Load more + Skeleton + i18n + RTL + Progress

// ==================== DATA ====================
const timelineData = [
  {
    id: 1,
    icon: "fa-building",
    date: "07/2026",
    dateEnd: "Present",
    titleKey: "timeline_nile_title",
    descKey: "timeline_nile_desc",
    longKey: "timeline_nile_long",
    roleKey: "timeline_nile_role",
    locationKey: "timeline_nile_location",
    achievementKeys: [
      "timeline_nile_achievement_1",
      "timeline_nile_achievement_2",
      "timeline_nile_achievement_3",
    ],
    defaultTitle: "Software Engineer - Nile United",
    defaultDesc:
      "Full-time | Hybrid | 6th of October | Modern Software Solutions",
    defaultLong:
      "Working as a Software Engineer at Nile United (Full-time, Hybrid) based in 6th of October. Contributing to building modern, scalable software solutions and collaborating with cross-functional teams to deliver high-quality products.",
    defaultRole: "Software Engineer",
    defaultLocation: "6th of October, Egypt (Hybrid)",
    defaultAchievements: [
      "Full-time Software Engineer role",
      "Hybrid work environment",
      "Building scalable software solutions",
    ],
    tags: ["Software Engineering", "Full Stack", "Hybrid", "Agile"],
    color: "nile",
    status: "current",
    order: 1,
  },
  {
    id: 2,
    icon: "fa-heartbeat",
    date: "08/2025",
    dateEnd: "07/2026",
    titleKey: "timeline_medical_title",
    descKey: "timeline_medical_desc",
    longKey: "timeline_medical_long",
    roleKey: "timeline_medical_role",
    locationKey: "timeline_medical_location",
    achievementKeys: [
      "timeline_medical_achievement_1",
      "timeline_medical_achievement_2",
      "timeline_medical_achievement_3",
      "timeline_medical_achievement_4",
      "timeline_medical_achievement_5",
    ],
    defaultTitle: "Comprehensive Medical Platform",
    defaultDesc:
      "EHR | Telemedicine | RBAC | Real-time Notifications | Scalable Architecture",
    defaultLong:
      "Developed and maintained a secure medical platform providing appointment scheduling, Electronic Health Records (EHR), telemedicine, and clinic management. Worked on both frontend and backend to deliver scalable, high-performance solutions with strong focus on data security and healthcare compliance.",
    defaultRole: "Full Stack Developer",
    defaultLocation: "Cairo, Egypt",
    defaultAchievements: [
      "Delivered a functional MVP within a short timeline, including appointment booking and EHR modules",
      "Reduced appointment booking time by ~60% through UI/UX and workflow optimization",
      "Implemented role-based access control and encrypted data storage for sensitive medical records",
      "Built real-time notifications and reminders, reducing patient no-show rates by ~40%",
      "Designed a scalable architecture capable of handling thousands of medical records efficiently",
    ],
    tags: [".NET Core", "Angular", "SQL Server", "SignalR", "Azure"],
    color: "medical",
    status: "completed",
    order: 2,
  },
  {
    id: 3,
    icon: "fa-flag",
    date: "03/2025",
    dateEnd: "06/2025",
    titleKey: "timeline_saudi_title",
    descKey: "timeline_saudi_desc",
    longKey: "timeline_saudi_long",
    roleKey: "timeline_saudi_role",
    locationKey: "timeline_saudi_location",
    achievementKeys: [
      "timeline_saudi_achievement_1",
      "timeline_saudi_achievement_2",
      "timeline_saudi_achievement_3",
    ],
    defaultTitle: "Social Media Services - Saudi Company",
    defaultDesc: "Mobile-friendly landing page design and development",
    defaultLong:
      "Designed and developed a mobile-friendly landing page for a Saudi social media services company using HTML5, CSS3, Bootstrap, and Tailwind CSS. Focused on clear content structure, reusable components, and performance optimization to align with the brand and improve user experience.",
    defaultRole: "Front-End Developer",
    defaultLocation: "Gada, Saudi Arabia (Remote)",
    defaultAchievements: [
      "Built fully responsive landing page",
      "Optimized performance for mobile devices",
      "Reusable component architecture",
    ],
    tags: ["HTML5", "CSS3", "Bootstrap", "Tailwind CSS"],
    color: "saudi",
    status: "completed",
    order: 3,
  },
  {
    id: 4,
    icon: "fa-calendar-alt",
    date: "12/2024",
    dateEnd: "03/2025",
    titleKey: "timeline_event_title",
    descKey: "timeline_event_desc",
    longKey: "timeline_event_long",
    roleKey: "timeline_event_role",
    locationKey: "timeline_event_location",
    achievementKeys: [
      "timeline_event_achievement_1",
      "timeline_event_achievement_2",
      "timeline_event_achievement_3",
      "timeline_event_achievement_4",
    ],
    defaultTitle: "Event Management Platform",
    defaultDesc: "Venue Booking | Budget Tracking | Real-time Updates",
    defaultLong:
      "Designed and developed a complete website for event organization with full stack technologies. Implemented booking features, including venue availability management and budget tracking. Built an intuitive and responsive UI, enhancing the user journey for seamless event planning and booking.",
    defaultRole: "Full Stack Developer",
    defaultLocation: "Aswan, Egypt",
    defaultAchievements: [
      "Complete event booking system",
      "Venue availability management",
      "Budget tracking feature",
      "Real-time updates for event operations",
    ],
    tags: [".NET Core", "Angular", "MongoDB", "REST API"],
    color: "event",
    status: "completed",
    order: 4,
  },
  {
    id: 5,
    icon: "fa-coins",
    date: "10/2024",
    dateEnd: "07/2025",
    titleKey: "timeline_pointpay_title",
    descKey: "timeline_pointpay_desc",
    longKey: "timeline_pointpay_long",
    roleKey: "timeline_pointpay_role",
    locationKey: "timeline_pointpay_location",
    achievementKeys: [
      "timeline_pointpay_achievement_1",
      "timeline_pointpay_achievement_2",
      "timeline_pointpay_achievement_3",
      "timeline_pointpay_achievement_4",
    ],
    defaultTitle: "PointPay - E-commerce Rewards Platform",
    defaultDesc:
      "CQRS | Mediator | Clean Architecture | Customer loyalty system",
    defaultLong:
      "Designed and developed a customer loyalty system where users earn points through purchases and recycling initiatives, with the option to donate points to charities. Collaborated with a development team to implement secure, scalable, and user-friendly features using ASP.NET MVC, Web API, and Angular.",
    defaultRole: "Full Stack Developer",
    defaultLocation: "ITI Project",
    defaultAchievements: [
      "Applied CQRS, Mediator, and Unit of Work patterns",
      "Clean Architecture with Entity Framework Core",
      "Optimized database performance",
      "Point donation system for charities",
    ],
    tags: ["CQRS", "Mediator", "Clean Arch", "ASP.NET MVC", "Angular"],
    color: "pointpay",
    status: "completed",
    order: 5,
  },
  {
    id: 6,
    icon: "fa-graduation-cap",
    date: "10/2024",
    dateEnd: "07/2025",
    titleKey: "timeline_iti_title",
    descKey: "timeline_iti_desc",
    longKey: "timeline_iti_long",
    roleKey: "timeline_iti_role",
    locationKey: "timeline_iti_location",
    achievementKeys: [
      "timeline_iti_achievement_1",
      "timeline_iti_achievement_2",
      "timeline_iti_achievement_3",
      "timeline_iti_achievement_4",
    ],
    defaultTitle: "ITI Professional Track",
    defaultDesc: "BI-infused CRM (9 Months) | Professional Certificate",
    defaultLong:
      "Intensive 9-month professional program specializing in BI-infused CRM development. Gained hands-on experience with Microsoft Dynamics 365, Power BI, and modern software development practices.",
    defaultRole: "Trainee",
    defaultLocation: "ITI - Information Technology Institute",
    defaultAchievements: [
      "Completed 9-month intensive program",
      "Mastered Dynamics 365 CRM",
      "Power BI data visualization",
      "Agile development practices",
    ],
    tags: ["CRM", "Power BI", ".NET", "Dynamics 365"],
    color: "iti",
    status: "completed",
    order: 6,
  },
  {
    id: 7,
    icon: "fa-book",
    date: "06/2024",
    dateEnd: "10/2024",
    titleKey: "timeline_study_title",
    descKey: "timeline_study_desc",
    longKey: "timeline_study_long",
    roleKey: "timeline_study_role",
    locationKey: "timeline_study_location",
    achievementKeys: [
      "timeline_study_achievement_1",
      "timeline_study_achievement_2",
      "timeline_study_achievement_3",
      "timeline_study_achievement_4",
    ],
    defaultTitle: "Self Study for ITI Program",
    defaultDesc:
      "Intensive preparation for ITI admission | .NET Core | Angular | DSA",
    defaultLong:
      "Focused self-study period to prepare for ITI admission exams and technical interviews. Covered advanced .NET Core concepts, Angular framework, data structures, and algorithms.",
    defaultRole: "Self Learner",
    defaultLocation: "Cairo, Egypt",
    defaultAchievements: [
      "Mastered .NET Core fundamentals",
      "Angular framework proficiency",
      "Data Structures & Algorithms",
      "Successfully passed ITI admission",
    ],
    tags: [".NET Core", "Angular", "Data Structures", "Algorithms"],
    color: "study",
    status: "completed",
    order: 7,
  },
  {
    id: 8,
    icon: "fa-shield-alt",
    date: "04/2023",
    dateEnd: "06/2024",
    titleKey: "timeline_military_title",
    descKey: "timeline_military_desc",
    longKey: "timeline_military_long",
    roleKey: "timeline_military_role",
    locationKey: "timeline_military_location",
    achievementKeys: [
      "timeline_military_achievement_1",
      "timeline_military_achievement_2",
      "timeline_military_achievement_3",
    ],
    defaultTitle: "Military Service",
    defaultDesc: "National Service - Completed",
    defaultLong:
      "Completed mandatory military service in Egypt. Developed discipline, teamwork, and leadership skills in a structured environment.",
    defaultRole: "Soldier",
    defaultLocation: "Egypt",
    defaultAchievements: [
      "Successfully completed national service",
      "Developed strong discipline and teamwork",
      "Leadership experience",
    ],
    tags: ["Discipline", "Teamwork", "Leadership"],
    color: "military",
    status: "completed",
    order: 8,
  },
  {
    id: 9,
    icon: "fa-code",
    date: "07/2022",
    dateEnd: "04/2023",
    titleKey: "timeline_personal_title",
    descKey: "timeline_personal_desc",
    longKey: "timeline_personal_long",
    roleKey: "timeline_personal_role",
    locationKey: "timeline_personal_location",
    achievementKeys: [
      "timeline_personal_achievement_1",
      "timeline_personal_achievement_2",
      "timeline_personal_achievement_3",
      "timeline_personal_achievement_4",
    ],
    defaultTitle: "Personal Projects & Skill Development",
    defaultDesc: "Enhancing .NET Core, Angular, and Data Structures knowledge",
    defaultLong:
      "Focused on building personal projects to enhance full-stack development skills. Worked on multiple projects including e-commerce platforms, recipe apps, and UI clones to strengthen practical knowledge.",
    defaultRole: "Self Learner",
    defaultLocation: "Egypt",
    defaultAchievements: [
      "Built multiple full-stack projects",
      "Enhanced problem-solving skills",
      "GitHub portfolio development",
      "Continuous learning mindset",
    ],
    tags: [".NET Core", "Angular", "DSA", "Problem Solving"],
    color: "personal",
    status: "completed",
    order: 9,
  },
  {
    id: 10,
    icon: "fa-language",
    date: "09/2021",
    dateEnd: "07/2022",
    titleKey: "timeline_hiero_title",
    descKey: "timeline_hiero_desc",
    longKey: "timeline_hiero_long",
    roleKey: "timeline_hiero_role",
    locationKey: "timeline_hiero_location",
    achievementKeys: [
      "timeline_hiero_achievement_1",
      "timeline_hiero_achievement_2",
      "timeline_hiero_achievement_3",
      "timeline_hiero_achievement_4",
    ],
    defaultTitle: "Hieroglyphic Text Translation Platform",
    defaultDesc:
      "AI-powered translation of Ancient Egyptian Hieroglyphics | Grade: Excellent (A)",
    defaultLong:
      "Built a mobile app that translates hieroglyphic texts into modern languages using Machine Learning and Natural Language Processing. Contributed to both frontend and backend using Flutter, Dart, and Firebase. Implemented and trained ML models to improve translation accuracy.",
    defaultRole: "Mobile Developer",
    defaultLocation: "Luxor University",
    defaultAchievements: [
      "AI-powered translation system",
      "Flutter & Firebase implementation",
      "ML model training and optimization",
      "Grade: Excellent (A)",
    ],
    tags: ["Flutter", "Dart", "Firebase", "ML", "NLP"],
    color: "hiero",
    status: "completed",
    order: 10,
  },
  {
    id: 11,
    icon: "fa-university",
    date: "09/2018",
    dateEnd: "07/2022",
    titleKey: "timeline_university_title",
    descKey: "timeline_university_desc",
    longKey: "timeline_university_long",
    roleKey: "timeline_university_role",
    locationKey: "timeline_university_location",
    achievementKeys: [
      "timeline_university_achievement_1",
      "timeline_university_achievement_2",
      "timeline_university_achievement_3",
      "timeline_university_achievement_4",
    ],
    defaultTitle: "Bachelor's Degree in Computer Science",
    defaultDesc:
      "Luxor University | Graduated with Distinction (GPA: 2.79, B-)",
    defaultLong:
      "Completed Bachelor's degree in Computer Science from Faculty of Computing and Informatics, Luxor University. Graduated with Distinction, specializing in software development and algorithms.",
    defaultRole: "Student",
    defaultLocation: "Luxor, Egypt",
    defaultAchievements: [
      "Graduated with Distinction",
      "GPA: 2.79 (B-)",
      "Specialized in Software Development",
      "Multiple academic projects",
    ],
    tags: ["Computer Science", "Software Engineering", "Algorithms"],
    color: "university",
    status: "completed",
    order: 11,
  },
];

// ==================== STATE ====================
let currentIndex = 0;
let isLoading = false;
let reachedEnd = false;
let arrowLine = null;
let arrowHead = null;
let scrollObserver = null;
let intersectionObserver = null;
let arrowScrollRAF = null;
let arrowUpdateTimeout = null;
let lastScrollY = 0;

const ITEMS_PER_LOAD = 3;
const LOAD_DELAY_MS = 600;

// ==================== HELPERS ====================
function t(key, fallback, translations) {
  return (translations && translations[key]) || fallback;
}

function getLang() {
  return window.currentLanguage || "en";
}

function getTranslations() {
  return window.translations || {};
}

// ==================== SKELETON ====================
function showSkeletonLoader(count = ITEMS_PER_LOAD) {
  const container = document.getElementById("timeline-container");
  if (!container) return;

  if (currentIndex === 0) {
    const arrowContainer = document.querySelector(".timeline-arrow-container");
    container.innerHTML =
      '<div class="timeline-wrapper" id="timeline-wrapper"></div>';
    if (arrowContainer) {
      const section = document.querySelector(".timeline-section .container");
      if (section && !section.querySelector(".timeline-arrow-container")) {
        section.insertAdjacentElement("beforeend", arrowContainer);
      }
    }
  }

  const wrapper = document.getElementById("timeline-wrapper");
  if (!wrapper) return;

  const frag = document.createDocumentFragment();
  for (let i = 0; i < count; i++) {
    const div = document.createElement("div");
    div.className = "timeline-item skeleton-timeline-card";
    div.innerHTML = `
      <div class="timeline-icon skeleton skeleton-icon"></div>
      <div class="timeline-content">
        <div class="timeline-date">
          <div class="skeleton skeleton-date-start"></div>
          <span class="timeline-arrow">→</span>
          <div class="skeleton skeleton-date-end"></div>
        </div>
        <div class="skeleton skeleton-title" style="width:70%;height:28px;margin-bottom:12px"></div>
        <div class="skeleton skeleton-line" style="width:100%;height:16px;margin-bottom:8px"></div>
        <div class="skeleton skeleton-line" style="width:85%;height:16px;margin-bottom:8px"></div>
        <div class="skeleton skeleton-line" style="width:60%;height:16px;margin-bottom:12px"></div>
        <div class="timeline-tags">
          <div class="skeleton skeleton-tag"></div>
          <div class="skeleton skeleton-tag"></div>
          <div class="skeleton skeleton-tag"></div>
        </div>
      </div>`;
    frag.appendChild(div);
  }
  wrapper.appendChild(frag);
}

function removeSkeletonLoader() {
  document
    .querySelectorAll(".skeleton-timeline-card")
    .forEach((el) => el.remove());
}

// ==================== RENDER ITEM ====================
function renderTimelineItem(item, translations, lang) {
  const title = t(item.titleKey, item.defaultTitle, translations);
  const longDescription = t(item.longKey, item.defaultLong, translations);
  const role = t(item.roleKey, item.defaultRole, translations);
  const location = t(item.locationKey, item.defaultLocation, translations);
  const achievementsTitle = t(
    "timeline_achievements",
    lang === "ar" ? "الإنجازات الرئيسية" : "Key Achievements",
    translations,
  );
  const currentLabel = t(
    "timeline_current",
    lang === "ar" ? "حالي" : "Current",
    translations,
  );
  const upcomingLabel = t(
    "timeline_upcoming",
    lang === "ar" ? "قادم" : "Upcoming",
    translations,
  );

  const achievements = item.achievementKeys
    .map(
      (k, i) =>
        `<li><i class="fas fa-check-circle"></i> ${t(k, item.defaultAchievements[i], translations)}</li>`,
    )
    .join("");

  return `
    <div class="timeline-item ${item.status} timeline-hidden" data-id="${item.id}">
      <div class="timeline-icon ${item.color}"><i class="fas ${item.icon}"></i></div>
      <div class="timeline-content">
        <div class="timeline-date">
          <span class="date-start">${item.date}</span>
          <span class="timeline-arrow">→</span>
          <span class="date-end ${item.status === "current" ? "pulse-date" : ""}">${item.dateEnd}</span>
          ${item.status === "current" ? `<span class="current-badge">● ${currentLabel}</span>` : ""}
          ${item.status === "upcoming" ? `<span class="upcoming-badge">● ${upcomingLabel}</span>` : ""}
        </div>
        <h3 class="timeline-title">${title}</h3>
        ${role ? `<div class="timeline-role"><div class="role-title"><i class="fas fa-briefcase"></i> ${role}</div></div>` : ""}
        <p class="timeline-description">${longDescription}</p>
        ${achievements ? `<div class="timeline-achievements"><div class="achievements-title"><i class="fas fa-trophy"></i> ${achievementsTitle}</div><ul class="achievements-list">${achievements}</ul></div>` : ""}
        ${location ? `<div class="timeline-location"><i class="fas fa-map-marker-alt"></i> ${location}</div>` : ""}
        <div class="timeline-tags">${item.tags.map((tag) => `<span class="timeline-tag">${tag}</span>`).join("")}</div>
      </div>
    </div>`;
}

// ==================== LOAD NEXT BATCH ====================
function loadNextBatch() {
  if (isLoading || currentIndex >= timelineData.length) return;
  isLoading = true;
  showSkeletonLoader(ITEMS_PER_LOAD);

  setTimeout(() => {
    const wrapper = document.getElementById("timeline-wrapper");
    if (!wrapper) {
      isLoading = false;
      return;
    }

    removeSkeletonLoader();

    const endIndex = Math.min(
      currentIndex + ITEMS_PER_LOAD,
      timelineData.length,
    );
    const newItems = timelineData.slice(currentIndex, endIndex);
    const lang = getLang();
    const translations = getTranslations();

    const frag = document.createDocumentFragment();
    const temp = document.createElement("div");
    newItems.forEach((item) => {
      temp.innerHTML = renderTimelineItem(item, translations, lang);
      frag.appendChild(temp.firstElementChild);
    });
    wrapper.appendChild(frag);

    currentIndex = endIndex;
    isLoading = false;

    if (typeof AOS !== "undefined") AOS.refresh();
    initScrollAnimation();
    updateProgress();

    if (currentIndex >= timelineData.length) {
      const btn = document.getElementById("load-more-btn");
      if (btn) btn.style.display = "none";
    }

    if (window.verticalArrow) {
      requestAnimationFrame(() => window.verticalArrow.updateArrowPosition());
    }
  }, LOAD_DELAY_MS);
}

// ==================== SCROLL ANIMATION ====================
function initScrollAnimation() {
  if (intersectionObserver) intersectionObserver.disconnect();

  intersectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("timeline-visible");
          entry.target.classList.remove("timeline-hidden");
          intersectionObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
  );

  document
    .querySelectorAll(".timeline-hidden")
    .forEach((el) => intersectionObserver.observe(el));
}

// ==================== LOAD MORE BUTTON ====================
function addLoadMoreButton() {
  const container = document.getElementById("timeline-container");
  if (!container || document.getElementById("load-more-container")) return;

  const lang = getLang();
  const translations = getTranslations();
  const loadMoreText = t(
    "timeline_load_more",
    lang === "ar" ? "تحميل المزيد" : "Load More",
    translations,
  );
  const loadingText = t(
    "timeline_loading",
    lang === "ar" ? "جاري التحميل..." : "Loading...",
    translations,
  );

  const html = `
    <div class="load-more-container" id="load-more-container">
      <button class="load-more-btn" id="load-more-btn">
        <span class="btn-text" data-i18n="timeline_load_more">${loadMoreText}</span>
        <span class="btn-loader" style="display:none">
          <i class="fas fa-spinner fa-spin"></i>
          <span data-i18n="timeline_loading">${loadingText}</span>
        </span>
      </button>
    </div>`;
  container.insertAdjacentHTML("beforeend", html);

  const btn = document.getElementById("load-more-btn");
  if (!btn) return;

  btn.addEventListener("click", () => {
    const btnText = btn.querySelector(".btn-text");
    const btnLoader = btn.querySelector(".btn-loader");
    btnText.style.display = "none";
    btnLoader.style.display = "inline-flex";
    btn.disabled = true;
    loadNextBatch();
    setTimeout(() => {
      btnText.style.display = "inline-flex";
      btnLoader.style.display = "none";
      btn.disabled = false;
    }, LOAD_DELAY_MS + 200);
  });
}

// ==================== PROGRESS BAR ====================
function addProgressBar() {
  const container = document.getElementById("timeline-container");
  if (!container || document.querySelector(".timeline-progress")) return;

  const lang = getLang();
  const translations = getTranslations();
  const progressText = t(
    "timeline_progress",
    lang === "ar" ? "تقدمك في الرحلة" : "Your Journey Progress",
    translations,
  );

  container.insertAdjacentHTML(
    "afterbegin",
    `
    <div class="timeline-progress">
      <span data-i18n="timeline_progress">${progressText}</span>
      <div class="progress-bar"><div class="progress-fill" id="progress-fill" style="width:0%"></div></div>
    </div>`,
  );
}

function updateProgress() {
  const fill = document.getElementById("progress-fill");
  if (fill) fill.style.width = `${(currentIndex / timelineData.length) * 100}%`;
}

// ==================== VERTICAL ARROW ====================
function initVerticalArrow() {
  arrowLine = document.querySelector(".timeline-arrow-line");
  arrowHead = document.querySelector(".timeline-arrow-head");
  if (!arrowLine || !arrowHead) return;

  requestAnimationFrame(() => updateArrowPosition());

  window.addEventListener(
    "scroll",
    () => {
      if (!arrowScrollRAF) {
        arrowScrollRAF = requestAnimationFrame(() => {
          updateArrowPosition();
          arrowScrollRAF = null;
        });
      }
    },
    { passive: true },
  );

  window.addEventListener(
    "resize",
    () => {
      clearTimeout(arrowUpdateTimeout);
      arrowUpdateTimeout = setTimeout(updateArrowPosition, 100);
    },
    { passive: true },
  );

  const wrapper = document.getElementById("timeline-wrapper");
  if (wrapper && "MutationObserver" in window) {
    const obs = new MutationObserver(() => {
      clearTimeout(arrowUpdateTimeout);
      arrowUpdateTimeout = setTimeout(updateArrowPosition, 150);
    });
    obs.observe(wrapper, { childList: true, subtree: true });
  }

  arrowHead.addEventListener("click", (e) => {
    e.preventDefault();
    scrollToNextSection();
  });
}

function updateArrowPosition() {
  if (!arrowLine || !arrowHead) return;
  const wrapper = document.getElementById("timeline-wrapper");
  if (!wrapper) return;

  const items = wrapper.querySelectorAll(
    ".timeline-item:not(.skeleton-timeline-card)",
  );
  if (items.length === 0) {
    arrowLine.style.display = "none";
    arrowHead.style.display = "none";
    return;
  }

  const isRTL = document.documentElement.dir === "rtl";
  const container = document.querySelector(".timeline-container");
  if (!container) return;

  const first = items[0].getBoundingClientRect();
  const last = items[items.length - 1].getBoundingClientRect();
  const containerTop = container.getBoundingClientRect().top + window.scrollY;

  let startY, endY;
  if (isRTL) {
    startY = last.top + window.scrollY - containerTop;
    endY = first.bottom + window.scrollY - containerTop;
  } else {
    startY = first.top + window.scrollY - containerTop;
    endY = last.bottom + window.scrollY - containerTop;
  }
  if (endY < startY) [startY, endY] = [endY, startY];

  arrowLine.style.height = `${Math.max(0, endY - startY)}px`;
  arrowLine.style.top = `${startY}px`;
  arrowHead.style.top = `${endY + (isRTL ? -15 : -10)}px`;

  const scrollPos = window.scrollY + window.innerHeight;
  const docHeight = document.documentElement.scrollHeight;
  const isAtEnd = scrollPos >= docHeight - 150;

  if (isAtEnd !== reachedEnd) {
    reachedEnd = isAtEnd;
    arrowLine.classList.toggle("reached-end", reachedEnd);
    arrowHead.classList.toggle("reached-end", reachedEnd);
  }

  const show = items.length > 2;
  const arrowContainer = document.querySelector(".timeline-arrow-container");
  if (arrowContainer) arrowContainer.style.display = show ? "block" : "none";
}

function scrollToNextSection() {
  const items = document.querySelectorAll(
    ".timeline-item:not(.skeleton-timeline-card)",
  );
  if (!items.length) return;

  const isRTL = document.documentElement.dir === "rtl";
  const wh = window.innerHeight;
  let target = null;

  if (isRTL) {
    for (let i = 0; i < items.length; i++) {
      if (items[i].getBoundingClientRect().top > wh / 3) {
        target = items[i];
        break;
      }
    }
    if (!target) target = items[items.length - 1];
  } else {
    for (let i = 0; i < items.length; i++) {
      if (items[i].getBoundingClientRect().bottom > wh - 100) {
        target = items[i + 1];
        break;
      }
    }
    if (!target) target = items[0];
  }

  if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
}

function reinitVerticalArrow() {
  clearTimeout(arrowUpdateTimeout);
  arrowUpdateTimeout = setTimeout(updateArrowPosition, 150);
}

// ==================== LANGUAGE CHANGE ====================
function watchLanguageChange() {
  const dirObserver = new MutationObserver(() => {
    reinitVerticalArrow();
    reRenderTimeline();
  });
  dirObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["dir"],
  });

  window.addEventListener("languageChanged", () => {
    reinitVerticalArrow();
    reRenderTimeline();
  });
}

function reRenderTimeline() {
  const wrapper = document.getElementById("timeline-wrapper");
  if (!wrapper) return;

  const rendered = wrapper.querySelectorAll(
    ".timeline-item:not(.skeleton-timeline-card)",
  );
  const count = rendered.length;
  if (count === 0) return;

  const visibleStates = Array.from(rendered).map((el) =>
    el.classList.contains("timeline-visible"),
  );
  const lang = getLang();
  const translations = getTranslations();

  const frag = document.createDocumentFragment();
  const temp = document.createElement("div");
  timelineData.slice(0, count).forEach((item, i) => {
    temp.innerHTML = renderTimelineItem(item, translations, lang);
    const el = temp.firstElementChild;
    if (visibleStates[i]) {
      el.classList.remove("timeline-hidden");
      el.classList.add("timeline-visible");
    }
    frag.appendChild(el);
  });

  wrapper.innerHTML = "";
  wrapper.appendChild(frag);

  if (typeof AOS !== "undefined") AOS.refresh();
  requestAnimationFrame(() => updateArrowPosition());

  // تحديث أزرار Load More لو ظاهرة
  const btn = document.getElementById("load-more-btn");
  if (btn) {
    const loadText = t(
      "timeline_load_more",
      lang === "ar" ? "تحميل المزيد" : "Load More",
      translations,
    );
    const loadSpan = btn.querySelector(".btn-text");
    if (loadSpan) loadSpan.textContent = loadText;
  }
}

// ==================== EXPORTS ====================
window.verticalArrow = {
  initVerticalArrow,
  updateArrowPosition,
  reinitVerticalArrow,
};
window.timelineFunctions = {
  loadNextBatch,
  initScrollAnimation,
  updateProgress,
  reRenderTimeline,
  reinitVerticalArrow,
};

// ==================== INIT ====================
document.addEventListener("DOMContentLoaded", function () {
  addProgressBar();
  loadNextBatch();
  setTimeout(addLoadMoreButton, 100);

  if (typeof AOS !== "undefined") {
    AOS.init({ duration: 800, once: true, offset: 50, easing: "ease-in-out" });
  }

  setTimeout(() => {
    initVerticalArrow();
    watchLanguageChange();
  }, 400);
});
