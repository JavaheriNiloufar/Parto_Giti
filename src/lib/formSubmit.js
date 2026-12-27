import { formspreeEndpoint } from "../config/forms.js";

export async function submitFormspree(payload) {
  if (!formspreeEndpoint) {
    const error = new Error("FORMS_NOT_CONFIGURED");
    error.code = "FORMS_NOT_CONFIGURED";
    throw error;
  }

  const response = await fetch(formspreeEndpoint, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.error || "SUBMIT_FAILED");
    error.code = "SUBMIT_FAILED";
    error.details = data;
    throw error;
  }

  return data;
}