import { useMemo, useState } from "react";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { buildProformaQuotationMessage } from "../lib/quotationWhatsApp.js";
import { Modal } from "./Modal.jsx";
import { TextField } from "./RequestForm.jsx";
import { WhatsAppQuotationForm } from "./WhatsAppQuotationForm.jsx";

const empty = {
  name: "",
  company: "",
  email: "",
  phone: "",
  quantity: "",
  details: "",
  _gotcha: "",
};

export function ProformaModal({ open, product, onClose }) {
  const { copy, lang } = useLanguage();
  const [form, setForm] = useState(empty);

  const productLabel = useMemo(() => {
    if (!product) return "";
    return copy.equipment.catalog[product.id]?.title || product.id;
  }, [copy, product]);

  function set(key) {
    return (event) => setForm((current) => ({ ...current, [key]: event.target.value }));
  }

  function handleClose() {
    setForm(empty);
    onClose();
  }

  if (!product) return null;

  return (
    <Modal open={open} onClose={handleClose} title={copy.equipment.proformaTitle} closeLabel={copy.nav.close}>
      <p className="quiet">{copy.equipment.proformaIntro}</p>
      <div className="selected-product">
        <span>{copy.equipment.selectedProduct}</span>
        <strong>{productLabel}</strong>
      </div>
      <WhatsAppQuotationForm
        submitLabel={copy.equipment.proformaSubmit}
        onAnother={() => setForm(empty)}
        canSubmit={() =>
          form.name.trim() &&
          form.email.trim() &&
          form.phone.trim() &&
          form.quantity.trim() &&
          !form._gotcha
        }
        buildMessage={() =>
          buildProformaQuotationMessage(lang, {
            name: form.name.trim(),
            company: form.company,
            email: form.email.trim(),
            phone: form.phone.trim(),
            product: productLabel,
            quantity: form.quantity.trim(),
            description: form.details,
          })
        }
      >
        <TextField
          id="proforma-name"
          label={copy.form.fullName}
          value={form.name}
          onChange={set("name")}
          required
          autoComplete="name"
        />
        <TextField
          id="proforma-company"
          label={copy.form.companyOptional}
          value={form.company}
          onChange={set("company")}
          autoComplete="organization"
        />
        <TextField
          id="proforma-email"
          label={copy.form.email}
          type="email"
          value={form.email}
          onChange={set("email")}
          required
          autoComplete="email"
        />
        <TextField
          id="proforma-phone"
          label={copy.form.phone}
          type="tel"
          value={form.phone}
          onChange={set("phone")}
          required
          autoComplete="tel"
        />
        <TextField
          id="proforma-qty"
          label={copy.form.quantity}
          value={form.quantity}
          onChange={set("quantity")}
          required
          placeholder={copy.form.quantityPlaceholder}
        />
        <TextField
          id="proforma-details"
          label={copy.form.additionalDetails}
          type="textarea"
          value={form.details}
          onChange={set("details")}
          placeholder={copy.form.additionalPlaceholder}
        />
        <label className="honeypot" aria-hidden="true">
          <span>Leave blank</span>
          <input tabIndex={-1} autoComplete="off" value={form._gotcha} onChange={set("_gotcha")} />
        </label>
      </WhatsAppQuotationForm>
    </Modal>
  );
}