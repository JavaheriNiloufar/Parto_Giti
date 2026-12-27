import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { equipmentIds, serviceIds } from "../data/site.js";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { usePageMeta } from "../hooks/usePageMeta.js";
import { RequestForm, TextField } from "../components/RequestForm.jsx";

function initialTopic(value) {
  if (serviceIds.includes(value)) return `service:${value}`;
  if (equipmentIds.includes(value)) return `equipment:${value}`;
  return "";
}

export function Quote() {
  const { copy } = useLanguage();
  usePageMeta(copy.quote.title, copy.meta.quote);
  const [params] = useSearchParams();
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    topic: initialTopic(params.get("topic") || ""),
    details: "",
    _gotcha: "",
  });

  function set(key) {
    return (event) => setForm((current) => ({ ...current, [key]: event.target.value }));
  }

  return (
    <section className="band page narrow-page">
      <p className="eyebrow">{copy.quote.eyebrow}</p>
      <h1>{copy.quote.title}</h1>
      <p className="lede">{copy.quote.lede}</p>
      <RequestForm
        formType="quote"
        submitLabel={copy.quote.submit}
        canSubmit={() =>
          form.name.trim() &&
          form.email.trim() &&
          form.phone.trim() &&
          form.topic &&
          form.details.trim() &&
          !form._gotcha
        }
        collect={() => ({
          name: form.name.trim(),
          company: form.company.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          topic: form.topic,
          details: form.details.trim(),
          _gotcha: form._gotcha,
        })}
      >
        <TextField id="quote-name" label={copy.form.fullName} value={form.name} onChange={set("name")} required autoComplete="name" />
        <TextField id="quote-company" label={copy.form.companyOptional} value={form.company} onChange={set("company")} autoComplete="organization" />
        <TextField id="quote-email" label={copy.form.email} type="email" value={form.email} onChange={set("email")} required autoComplete="email" />
        <TextField id="quote-phone" label={copy.form.phone} type="tel" value={form.phone} onChange={set("phone")} required autoComplete="tel" />
        <label className="field" htmlFor="quote-topic">
          <span>
            {copy.quote.topic}
            <span className="req"> *</span>
          </span>
          <select id="quote-topic" value={form.topic} onChange={set("topic")} required>
            <option value="">{copy.quote.topicPlaceholder}</option>
            <optgroup label={copy.quote.servicesGroup}>
              {serviceIds.map((id) => (
                <option key={id} value={`service:${id}`}>
                  {copy.serviceItems[id].title}
                </option>
              ))}
            </optgroup>
            <optgroup label={copy.quote.equipmentGroup}>
              {equipmentIds.map((id) => (
                <option key={id} value={`equipment:${id}`}>
                  {copy.equipment.items[id].title}
                </option>
              ))}
            </optgroup>
          </select>
        </label>
        <TextField
          id="quote-details"
          label={copy.quote.details}
          type="textarea"
          value={form.details}
          onChange={set("details")}
          required
          placeholder={copy.quote.detailsPlaceholder}
        />
        <label className="honeypot" aria-hidden="true">
          <span>Leave blank</span>
          <input tabIndex={-1} autoComplete="off" value={form._gotcha} onChange={set("_gotcha")} />
        </label>
      </RequestForm>
    </section>
  );
}