import { useState } from "react";
import { useLanguage } from "../i18n/LanguageContext.jsx";

function readList(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

export function RequestForm({ storageKey, children, canSubmit, collect, submitLabel }) {
  const { copy } = useLanguage();
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(null);

  function onSubmit(event) {
    event.preventDefault();
    if (!canSubmit()) {
      setError(copy.form.required);
      return;
    }
    const record = {
      id: `PG-${Date.now().toString(36).toUpperCase()}`,
      ...collect(),
      createdAt: new Date().toISOString(),
    };
    localStorage.setItem(storageKey, JSON.stringify([record, ...readList(storageKey)]));
    setSaved(record);
    setError("");
  }

  if (saved) {
    return (
      <div className="form-success" role="status">
        <h2>{copy.form.successTitle}</h2>
        <p>
          {copy.form.successText} <strong>{saved.id}</strong>
        </p>
        <button className="btn ghost" type="button" onClick={() => setSaved(null)}>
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

export function TextField({ id, label, value, onChange, type = "text", required = false, autoComplete, placeholder }) {
  return (
    <label className="field" htmlFor={id}>
      <span>
        {label}
        {required && <span className="req"> *</span>}
      </span>
      {type === "textarea" ? (
        <textarea id={id} value={value} onChange={onChange} required={required} rows={5} placeholder={placeholder} />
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
