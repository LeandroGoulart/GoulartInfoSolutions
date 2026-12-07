const contact = window.GIS_CONTACT || {};
if (/^\d{12,13}$/.test(contact.whatsapp || "")) {
  for (const link of document.querySelectorAll("[data-message]")) {
    link.href = "https://wa.me/" + contact.whatsapp + "?text=" + encodeURIComponent(link.dataset.message);
  }
}
if (contact.email) {
  const email = document.querySelector("[data-email]");
  email.href = "mailto:" + contact.email;
  email.textContent = contact.email;
}
const footerYear = document.querySelector("[data-ano]");
if (footerYear) footerYear.textContent = new Date().getFullYear();
