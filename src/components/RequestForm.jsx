import { useRef, useState } from "react";
import { company } from "../data/site.js";
import { useLanguage } from "../i18n/LanguageContext.jsx";

function formatMailBody(formType, record) {
  const lines = Object.entries(record)
    .filter(([key, value]) => key !== "_gotcha" && String(value).trim())
    .map(([key, value]) => `${key}: ${value}`);
  return [`type: ${formType}`, ...lines].join("\n");
}

export function RequestForm({ formType, children, canSubmit, collect, submitLabel, onAnother }) {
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
    if (!company.email) {
      setError(copy.form.error);
      return;
    }

    const record = collect();
    opening.current = true;
    setError("");

    const subject = encodeURIComponent(`${formType} · ${record.name || "Parto Giti"}`);
    const body = encodeURIComponent(formatMailBody(formType, record));
    window.location.href = `mailto:${company.email}?subject=${subject}&body=${body}`;

    setOpened(true);
    opening.current = false;
  }

  if (opened) {
    return (
      <div className="form-success" role="status">
        <p>{copy.form.mailOpened}</p>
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