const contact = window.GIS_CONTACT || {};
if (/^\d{12,13}$/.test(contact.whatsapp || "")) {
  for (const link of document.querySelectorAll("[data-message]")) {
    link.href = "https://wa.me/" + contact.whatsapp + "?text=" + encodeURIComponent(link.dataset.message);
  }
}
const email = document.querySelector("[data-email]");
if (contact.email && email) {
  email.href = "mailto:" + contact.email;
  email.textContent = contact.email;
}
const footerYear = document.querySelector("[data-ano]");
if (footerYear) footerYear.textContent = new Date().getFullYear();

const header = document.querySelector("body > header");
function updateHeaderSize() {
  if (window.scrollY > 64) header.classList.add("compact");
  else if (window.scrollY < 12) header.classList.remove("compact");
}
window.addEventListener("scroll", updateHeaderSize, { passive: true });
window.addEventListener("pageshow", updateHeaderSize);
updateHeaderSize();
