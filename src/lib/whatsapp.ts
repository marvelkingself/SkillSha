/**
 * WhatsApp click-to-chat helpers for site-wide CTA buttons (frontend only).
 * Each intent produces its own pre-filled message so the inquiry type is identifiable.
 */
export const WHATSAPP_NUMBER = "918090725049";

export const WHATSAPP_MESSAGES = {
  bookDemo: "Hello Skillsha Team, I’m interested in exploring your services and would like to schedule a demo. Please share the available slots.",
  apply: "Hello Skillsha Team, I’m interested in applying for your program. Please guide me through the application process and next steps.",
  contact: "Hello Skillsha Team, I would like to get in touch with your team regarding your programs and services. Could you please assist me?",
  enroll: "Hello Skillsha Team, I’m interested in enrolling in your program. Kindly share the enrollment details, course information, and fee structure.",
  getStarted: "Hello Skillsha Team, I’m interested in getting started with Skillsha. Please guide me on the next steps.",
} as const;

export type WhatsAppIntent = keyof typeof WHATSAPP_MESSAGES;

export function whatsappUrl(intent: WhatsAppIntent): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGES[intent])}`;
}

export function openWhatsApp(intent: WhatsAppIntent): void {
  if (typeof window === "undefined") return;
  window.open(whatsappUrl(intent), "_blank", "noopener,noreferrer");
}
