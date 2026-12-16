const phone = (import.meta.env.VITE_WHATSAPP_NUMBER || "919979624404").replace(/\D/g, "");

export const whatsappLink = (message) => `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

export const DEALER_MESSAGE = "Hello Fabnoor, I want to become a dealer. Please share your wholesale details.";
