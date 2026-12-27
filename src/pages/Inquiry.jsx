import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { usePageMeta } from "../hooks/usePageMeta.js";
import { RequestForm, TextField } from "../components/RequestForm.jsx";

const purposes = ["partnership", "tender", "office", "exhibition", "project", "other"];

export function Inquiry() {
  const { copy } = useLanguage();
  usePageMeta(copy.inquiry.title, copy.meta.inquiry);
  const [params] = useSearchParams();
  const requested = params.get("purpose") || "";
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    purpose: purposes.includes(requested) ? requested : "",
    message: "",
    _gotcha: "",
  });

  function set(key) {
    return (event) => setForm((current) => ({ ...current, [key]: event.target.value }));
  }

  return (
    <section className="band page narrow-page">
      <p className="eyebrow">{copy.inquiry.eyebrow}</p>
      <h1>{copy.inquiry.title}</h1>
      <p className="lede">{copy.inquiry.lede}</p>
      <RequestForm
        formType="inquiry"
        submitLabel={copy.inquiry.submit}
        canSubmit={() =>
          form.name.trim() && form.email.trim() && form.purpose && form.message.trim() && !form._gotcha
        }
        collect={() => ({
          name: form.name.trim(),
          company: form.company.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          purpose: form.purpose,
          message: form.message.trim(),
          _gotcha: form._gotcha,
        })}
      >
        <TextField id="inquiry-name" label={copy.form.fullName} value={form.name} onChange={set("name")} required autoComplete="name" />
        <TextField id="inquiry-company" label={copy.form.companyOptional} value={form.company} onChange={set("company")} autoComplete="organization" />
        <TextField id="inquiry-email" label={copy.form.email} type="email" value={form.email} onChange={set("email")} required autoComplete="email" />
        <TextField id="inquiry-phone" label={copy.form.phone} type="tel" value={form.phone} onChange={set("phone")} autoComplete="tel" />
        <label className="field" htmlFor="inquiry-purpose">
          <span>
            {copy.inquiry.purpose}
            <span className="req"> *</span>
          </span>
          <select id="inquiry-purpose" value={form.purpose} onChange={set("purpose")} required>
            <option value="">{copy.inquiry.purposePlaceholder}</option>
            {purposes.map((id) => (
              <option key={id} value={id}>
                {copy.inquiry.purposes[id]}
              </option>
            ))}
          </select>
        </label>
        <TextField id="inquiry-message" label={copy.form.message} type="textarea" value={form.message} onChange={set("message")} required />
        <label className="honeypot" aria-hidden="true">
          <span>Leave blank</span>
          <input tabIndex={-1} autoComplete="off" value={form._gotcha} onChange={set("_gotcha")} />
        </label>
      </RequestForm>
    </section>
  );
}