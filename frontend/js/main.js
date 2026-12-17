const $ = selector => document.querySelector(selector);
const $$ = selector => document.querySelectorAll(selector);

// WhatsApp numbers must include the country code and contain digits only.
// Example for India: 919876543210 (replace this with your real number).
const getWhatsAppNumber = () =>
  String(CONFIG.whatsapp || "").replace(/\D/g, "");

const isWhatsAppConfigured = () => {
  const number = getWhatsAppNumber();
  return /^\d{10,15}$/.test(number) && number !== "910000000000";
};

const waLink = message =>
  `https://wa.me/${getWhatsAppNumber()}?text=${encodeURIComponent(message)}`;

const openWhatsApp = message => {
  if (!isWhatsAppConfigured()) {
    alert("Please add your real WhatsApp number in frontend/js/config.js. Include the country code, for example 919876543210.");
    return;
  }
  window.open(waLink(message), "_blank", "noopener,noreferrer");
};

// Fill in business details.
$$("[data-name]").forEach(element => {
  element.textContent = CONFIG.name || "";
});

document.title = `${CONFIG.name || "Painting Services"} | Home painting`;

const logo = $("#logo");
if (logo && CONFIG.logo) logo.src = CONFIG.logo;

const phone = $("#phone");
const whatsappNumber = getWhatsAppNumber();
if (phone) {
  phone.textContent = whatsappNumber ? `+${whatsappNumber}` : "Add phone number";
  if (isWhatsAppConfigured()) phone.href = `tel:+${whatsappNumber}`;
}

const email = $("#email");
if (email) {
  email.textContent = CONFIG.email || "";
  if (CONFIG.email && !CONFIG.email.includes("example.com")) {
    email.href = `mailto:${CONFIG.email}`;
  }
}

const address = $("#address");
if (address) address.textContent = CONFIG.address || "";

const year = $("#year");
if (year) year.textContent = new Date().getFullYear();

// Attach WhatsApp links to every enquiry/order link, including the floating icon.
$$("[data-order]").forEach(element => {
  const message = `Hello ${CONFIG.name}, I would like ${element.dataset.order}.`;
  element.href = isWhatsAppConfigured() ? waLink(message) : "#";
  element.target = "_blank";
  element.rel = "noopener noreferrer";
  element.addEventListener("click", event => {
    if (!isWhatsAppConfigured()) {
      event.preventDefault();
      alert("Please add your real WhatsApp number in frontend/js/config.js. Include the country code, for example 919876543210.");
    }
  });
});

// Contact form: open WhatsApp with the visitor's details.
const form = $("#form");
if (form) {
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const fields = form.elements;
    const message =
      `Hello ${CONFIG.name}, I am ${fields.n.value.trim()} from ${fields.a.value.trim()}. ` +
      `${fields.m.value.trim()}`;

    openWhatsApp(message);
  });
}

// Load optional videos only when the corresponding file exists.
$$("video[data-src]").forEach(video => {
  video.addEventListener("loadeddata", () => video.classList.add("ready"));
  video.addEventListener("error", () => video.remove());
  video.src = video.dataset.src;
});

// Mobile navigation.
const menu = $("#menu");
const nav = $("#nav");

const setMenu = open => {
  if (!nav || !menu) return;
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
};

if (menu && nav) {
  menu.addEventListener("click", () => {
    setMenu(!nav.classList.contains("open"));
  });

  $$("nav a").forEach(link => {
    link.addEventListener("click", () => setMenu(false));
  });
}

// Navbar background on scroll.
if (nav) {
  const updateNav = () => nav.classList.toggle("solid", window.scrollY > 40);
  window.addEventListener("scroll", updateNav, { passive: true });
  updateNav();
}
