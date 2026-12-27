import { useRef, useState } from "react";
import { whatsappUrl } from "../config/whatsapp.js";
import { useLanguage } from "../i18n/LanguageContext.jsx";

export function WhatsAppQuotationForm({ children, canSubmit, buildMessage, submitLabel, onAnother }) {
  const { copy } = useLanguage();
  const [error, setError] = useState("");
  const [opened, setOpened] = useState(false);
  const opening = useRef(false);

  function onSubmit(event) {
    event.preventDefault();
    if (opening.current) return;
    if (!canSubmit()) {
      setError(copy.form.required);
      return;
    }

    opening.current = true;
    setError("");

    const message = buildMessage();
    const url = whatsappUrl(message);
    window.open(url, "_blank", "noopener,noreferrer");

    setOpened(true);
    opening.current = false;
  }

  if (opened) {
    return (
      <div className="form-success" role="status">
        <p>{copy.form.whatsappOpened}</p>
        <button
          className="btn ghost"
          type="button"
          onClick={() => {
            setOpened(false);
            onAnother?.();
          }}
        >
          {copy.form.another}
        </button>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      {children}
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <button className="btn" type="submit">
        {submitLabel}
      </button>
    </form>
  );
}