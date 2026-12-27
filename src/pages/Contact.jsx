import { useState } from "react";
import { company } from "../data/site.js";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { usePageMeta } from "../hooks/usePageMeta.js";
import { LocaleLink } from "../components/LocaleLink.jsx";
import { RequestForm, TextField } from "../components/RequestForm.jsx";

export function Contact() {
  const { copy } = useLanguage();
  usePageMeta(copy.nav.contact, copy.meta.contact);
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "", _gotcha: "" });

  function set(key) {
    return (event) => setForm((current) => ({ ...current, [key]: event.target.value }));
  }

  const details = [
    company.phone && { label: copy.contact.phone, value: company.phone, href: `tel:${company.phone}` },
    company.email && { label: copy.contact.email, value: company.email, href: `mailto:${company.email}` },
    company.address && { label: copy.contact.address, value: company.address },
    company.hours && { label: copy.contact.hours, value: company.hours },
  ].filter(Boolean);

  return (
    <section className="band page split">
      <div>
        <p className="eyebrow">{copy.contact.eyebrow}</p>
        <h1>{copy.contact.title}</h1>
        <p className="lede">{copy.contact.lede}</p>
        <div className="actions">
          <LocaleLink className="btn ghost" to="/quote">
            {copy.nav.quote}
          </LocaleLink>
          <LocaleLink className="btn ghost" to="/inquiry">
            {copy.nav.inquiry}
          </LocaleLink>
        </div>
        <div className="detail-panel">
          <h2>{copy.contact.detailsTitle}</h2>
          {details.length === 0 ? (
            <p>{copy.contact.detailsPending}</p>
          ) : (
            <dl>
              {details.map((item) => (
                <div key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>{item.href ? <a href={item.href}>{item.value}</a> : item.value}</dd>
                </div>
              ))}
            </dl>
          )}
          {company.socials.length > 0 && (
            <div className="socials">
              {company.socials.map((item) => (
                <a key={item.href} href={item.href} target="_blank" rel="noreferrer">
                  {item.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
      <RequestForm
        formType="contact"
        submitLabel={copy.form.submit}
        canSubmit={() => form.name.trim() && form.email.trim() && form.message.trim() && !form._gotcha}
        collect={() => ({
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          message: form.message.trim(),
          _gotcha: form._gotcha,
        })}
      >
        <h2>{copy.contact.formTitle}</h2>
        <TextField id="contact-name" label={copy.form.fullName} value={form.name} onChange={set("name")} required autoComplete="name" />
        <TextField id="contact-email" label={copy.form.email} type="email" value={form.email} onChange={set("email")} required autoComplete="email" />
        <TextField id="contact-phone" label={copy.form.phone} type="tel" value={form.phone} onChange={set("phone")} autoComplete="tel" />
        <TextField id="contact-message" label={copy.form.message} type="textarea" value={form.message} onChange={set("message")} required />
        <label className="honeypot" aria-hidden="true">
          <span>Leave blank</span>
          <input tabIndex={-1} autoComplete="off" value={form._gotcha} onChange={set("_gotcha")} />
        </label>
      </RequestForm>
    </section>
  );
}