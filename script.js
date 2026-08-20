document.getElementById("year").textContent = new Date().getFullYear();

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");
if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  // close menu saat klik salah satu link (mobile)
  navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("open")));
}

// Setup WhatsApp links centrally using data-wa on <body>
const body = document.body;
const waNumberRaw = body.getAttribute("data-wa") || "";
// sanitize number: remove non-digit and leading +
const waNumber = waNumberRaw.replace(/[^\d+]/g, "");
document.querySelectorAll(".wa-link").forEach(el => {
  const text = el.getAttribute("data-text") || "";
  const encoded = encodeURIComponent(text);
  if (waNumber) {
    el.setAttribute("href", `https://wa.me/${waNumber.replace(/^\+/, "")}?text=${encoded}`);
  } else {
    // fallback: disable link and warn in console
    el.setAttribute("href", "#");
    el.setAttribute("aria-disabled", "true");
    console.warn("WhatsApp number not set on <body data-wa=>. Set data-wa=\"628...\" to enable links.");
  }
});
