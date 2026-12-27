const emptyLabel = { fa: "—", en: "—" };

export function buildProformaQuotationMessage(lang, fields) {
  const company = fields.company?.trim() || emptyLabel[lang] || "—";
  const description = fields.description?.trim() || emptyLabel[lang] || "—";

  if (lang === "fa") {
    return [
      "درخواست پیش‌فاکتور جدید",
      "شرکت: پرتوگیتی بین‌الملل",
      "",
      `نام و نام خانوادگی: ${fields.name}`,
      `نام شرکت: ${company}`,
      `ایمیل: ${fields.email}`,
      `شماره تماس: ${fields.phone}`,
      `محصول موردنظر: ${fields.product}`,
      `تعداد: ${fields.quantity}`,
      `توضیحات: ${description}`,
    ].join("\n");
  }

  return [
    "New Quotation Request",
    "Company: Parto Giti International Co.",
    "",
    `Full Name: ${fields.name}`,
    `Company Name: ${company}`,
    `Email: ${fields.email}`,
    `Phone: ${fields.phone}`,
    `Selected Product: ${fields.product}`,
    `Quantity: ${fields.quantity}`,
    `Additional Details: ${description}`,
  ].join("\n");
}

export const buildTopicQuotationMessage = buildProformaQuotationMessage;