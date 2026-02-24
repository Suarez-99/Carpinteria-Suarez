const WHATSAPP_NUMBER = "5493512278458";
const WHATSAPP_MESSAGE = "Hola! Quiero solicitar un presupuesto sin cargo para muebles a medida.";

function buildWhatsAppUrl(phone, message) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

const waUrl = buildWhatsAppUrl(WHATSAPP_NUMBER, WHATSAPP_MESSAGE);

["top-whatsapp", "hero-whatsapp", "contact-whatsapp", "float-whatsapp"].forEach((id) => {
  const element = document.getElementById(id);
  if (element) {
    element.href = waUrl;
  }
});
