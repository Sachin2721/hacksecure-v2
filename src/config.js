/**
 * Centralized runtime configuration loaded from Vite environment variables.
 * Define values in `.env` (see `.env.example`).
 */

const normalizePhone = (value) => (value || "").replace(/\D/g, "");

export const ENV = {
  ADMIN_PASSWORD: import.meta.env.VITE_ADMIN_PASSWORD || "",
  ADMIN_ROUTE_HASH: (import.meta.env.VITE_ADMIN_ROUTE_HASH || "").trim().toLowerCase(),
  ADMIN_EMAIL: import.meta.env.VITE_ADMIN_EMAIL || "",
  WHATSAPP_NUMBER: normalizePhone(import.meta.env.VITE_WHATSAPP_NUMBER),
  PAYMENT_WHATSAPP_NUMBER: normalizePhone(
    import.meta.env.VITE_PAYMENT_WHATSAPP_NUMBER || import.meta.env.VITE_WHATSAPP_NUMBER
  ),
  WEB3FORMS_KEY: import.meta.env.VITE_WEB3FORMS_KEY || "",
  MAIN_SITE_URL: (import.meta.env.VITE_MAIN_SITE_URL || "").replace(/\/$/, ""),
};

/**
 * Open a WhatsApp chat window with a prefilled message.
 */
export function openWhatsAppChat(
  message,
  { number = ENV.WHATSAPP_NUMBER, trackContact = false } = {}
) {
  if (trackContact && typeof window !== "undefined" && typeof window.fbq === "function") {
    window.fbq("track", "Contact");
  }
  const cleanNumber = normalizePhone(number);
  if (!cleanNumber) {
    console.warn("WhatsApp number is not configured in environment variables.");
    return;
  }
  window.open(`https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`, "_blank");
}
