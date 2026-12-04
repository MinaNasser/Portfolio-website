// ==================== CONTACT.JS — HIGH PERFORMANCE ====================

document.addEventListener("DOMContentLoaded", function () {
  initContactForm();
  initCardSpotlight();
});

// ==================== SPOTLIGHT ====================
function initCardSpotlight() {
  const cards = document.querySelectorAll(".contact-info-card");
  if (!cards.length) return;

  const isTouch = window.matchMedia("(hover: none)").matches;
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  if (isTouch || reduceMotion) return;

  cards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--mx", `${(x / rect.width) * 100}%`);
      card.style.setProperty("--my", `${(y / rect.height) * 100}%`);
    });
  });
}

// ==================== CONTACT FORM ====================
function initContactForm() {
  const contactForm = document.getElementById("contactForm");
  if (!contactForm) return;

  if (typeof emailjs === "undefined") {
    console.error("EmailJS not loaded");
    showEmailJSError();
    return;
  }

  const PUBLIC_KEY = "Icwqm4AkrLqkEP2O3";

  try {
    emailjs.init(PUBLIC_KEY);
  } catch (error) {
    console.error("❌ Failed to initialize EmailJS:", error);
  }

  contactForm.addEventListener("submit", handleFormSubmit);

  contactForm.querySelectorAll("input, textarea").forEach((input) => {
    input.addEventListener("blur", () => validateField(input));
  });
}

function showEmailJSError() {
  const formStatus = document.getElementById("formStatus");
  if (!formStatus) return;
  const msg =
    (window.translations && window.translations["form_error_service"]) ||
    "Email service not loaded. Please contact me directly at";
  formStatus.innerHTML = `
    <i class="fas fa-exclamation-triangle"></i>
    ${msg}
    <a href="mailto:minanasser82018@gmail.com">minanasser82018@gmail.com</a>
  `;
  formStatus.className = "form-status error";
  formStatus.style.display = "flex";
}

async function handleFormSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const submitBtn = form.querySelector('button[type="submit"]');
  const formStatus = document.getElementById("formStatus");

  const translations = window.translations || {};

  if (!validateForm(form)) {
    showFormStatus(
      formStatus,
      translations["form_error_fields"] ||
        "❌ Please fill all fields correctly",
      "error",
    );
    return;
  }

  const formData = {
    name: document.getElementById("name")?.value.trim() || "",
    email: document.getElementById("email")?.value.trim() || "",
    subject: document.getElementById("subject")?.value.trim() || "",
    message: document.getElementById("message")?.value.trim() || "",
    time: getCurrentTime(),
    date: getCurrentDate(),
  };

  if (!isValidEmail(formData.email)) {
    showFormStatus(
      formStatus,
      translations["form_error_email"] ||
        "❌ Please enter a valid email address",
      "error",
    );
    return;
  }

  submitBtn.classList.add("loading");
  submitBtn.disabled = true;
  formStatus.style.display = "none";

  try {
    const SERVICE_ID = "service_dchjwzn";
    const TEMPLATE_ID = "template_om5mtdp";

    const response = await emailjs.send(SERVICE_ID, TEMPLATE_ID, {
      name: formData.name,
      email: formData.email,
      subject: formData.subject,
      message: formData.message,
      time: formData.time,
      date: formData.date,
      to_email: "minanasser82018@gmail.com",
    });

    if (response && response.status === 200) {
      showFormStatus(
        formStatus,
        translations["form_success"] || "✅ Message sent successfully!",
        "success",
      );
      form.reset();

      // شيل classes valid/error
      form.querySelectorAll("input, textarea").forEach((i) => {
        i.classList.remove("valid", "error");
      });
    } else {
      throw new Error("Failed to send email");
    }
  } catch (error) {
    console.error("❌ EmailJS Error:", error);
    showFormStatus(
      formStatus,
      translations["form_error_general"] ||
        "❌ Failed to send. Please try again.",
      "error",
    );
  } finally {
    submitBtn.classList.remove("loading");
    submitBtn.disabled = false;
  }
}

function showFormStatus(element, message, type) {
  if (!element) return;
  element.className = `form-status ${type}`;
  element.innerHTML = message;
  element.style.display = "flex";

  setTimeout(() => {
    element.style.display = "none";
  }, 7000);
}

function isValidEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function validateForm(form) {
  const inputs = form.querySelectorAll("input[required], textarea[required]");
  let isValid = true;
  inputs.forEach((input) => {
    if (!validateField(input)) isValid = false;
  });
  return isValid;
}

function validateField(field) {
  const value = field.value.trim();
  let isValid = true;
  removeFieldError(field);

  const translations = window.translations || {};

  if (!value) {
    isValid = false;
    showFieldError(
      field,
      translations["form_error_required"] || "This field is required",
    );
  } else if (field.type === "email" && !isValidEmail(value)) {
    isValid = false;
    showFieldError(
      field,
      translations["form_error_email"] || "Please enter a valid email address",
    );
  }

  field.classList.toggle("error", !isValid);
  field.classList.toggle("valid", isValid && value.length > 0);
  return isValid;
}

function showFieldError(field, message) {
  const formGroup = field.closest(".form-group");
  if (!formGroup) return;
  const error = document.createElement("span");
  error.className = "field-error";
  error.textContent = message;
  formGroup.appendChild(error);
}

function removeFieldError(field) {
  const formGroup = field.closest(".form-group");
  if (formGroup) {
    const existingError = formGroup.querySelector(".field-error");
    if (existingError) existingError.remove();
  }
}

function getCurrentTime() {
  const now = new Date();
  return now.toLocaleTimeString("en-US", {
    timeZone: "Africa/Cairo",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

function getCurrentDate() {
  const now = new Date();
  return now.toLocaleDateString("en-US", {
    timeZone: "Africa/Cairo",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
