import { useRef, useState } from "react";
import { formsConfigured } from "../config/forms.js";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { submitFormspree } from "../lib/formSubmit.js";

export function RequestForm({
  formType,
  children,
  canSubmit,
  collect,
  submitLabel,
  onAnother,
  resetOnSuccess = false,
}) {
  const { copy, lang } = useLanguage();
  const [error, setError] = useState("");
  const [status, setStatus] = useState("idle");
  const [reference, setReference] = useState("");
  const submitting = useRef(false);

  async function onSubmit(event) {
    event.preventDefault();
    if (submitting.current || status === "loading") return;
    if (!canSubmit()) {
      setError(copy.form.required);
      return;
    }
    if (!formsConfigured) {
      setError(copy.form.notConfigured);
      return;
    }

    const record = collect();
    const referenceId = `PG-${Date.now().toString(36).toUpperCase()}`;
    const payload = {
      ...record,
      form_type: formType,
      reference: referenceId,
      language: lang,
      _subject: `${formType} · ${record.name || "Parto Giti"} · ${referenceId}`,
      _replyto: record.email,
    };

    submitting.current = true;
    setStatus("loading");
    setError("");

    try {
      await submitFormspree(payload);
      setReference(referenceId);
      setStatus("success");
      if (resetOnSuccess) {
        event.target.reset?.();
      }
    } catch (err) {
      setStatus("error");
      if (err.code === "FORMS_NOT_CONFIGURED") setError(copy.form.notConfigured);
      else setError(copy.form.error);
    } finally {
      submitting.current = false;
    }
  }

  if (status === "success") {
    return (
      <div className="form-success" role="status">
        <h2>{copy.form.successTitle}</h2>
        <p>
          {copy.form.successText} <strong>{reference}</strong>
        </p>
        <button
          className="btn ghost"
          type="button"
          onClick={() => {
            setStatus("idle");
            setReference("");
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
      {!formsConfigured && (
        <p className="form-note quiet" role="status">
          {copy.form.setupNote}
        </p>
      )}
      <button className="btn" type="submit" disabled={status === "loading" || !formsConfigured}>
        {status === "loading" ? copy.form.sending : submitLabel}
      </button>
    </form>
  );
}

export function TextField({
  id,
  label,
  value,
  onChange,
  type = "text",
  required = false,
  autoComplete,
  placeholder,
}) {
  return (
    <label className="field" htmlFor={id}>
      <span>
        {label}
        {required && <span className="req"> *</span>}
      </span>
      {type === "textarea" ? (
        <textarea
          id={id}
          value={value}
          onChange={onChange}
          required={required}
          rows={5}
          placeholder={placeholder}
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          required={required}
          autoComplete={autoComplete}
          placeholder={placeholder}
        />
      )}
    </label>
  );
}