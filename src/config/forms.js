/**
 * Formspree delivers submissions to javaheriniloufar23@gmail.com once configured.
 * Create a form at https://formspree.io and set the notification email there.
 * Then add the form ID to VITE_FORMSPREE_FORM_ID (local .env or GitHub Actions secret).
 */
const formId = String(import.meta.env.VITE_FORMSPREE_FORM_ID || "").trim();

export const formsConfigured = Boolean(formId);

export const formspreeEndpoint = formId ? `https://formspree.io/f/${formId}` : "";

export const formRecipientEmail = "javaheriniloufar23@gmail.com";