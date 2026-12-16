// Real contact details only. Empty fields are hidden on the site.
export const company = {
  legalName: "Parto Giti International Co.",
  name: "Parto Giti International",
  nameFa: "شرکت بین‌المللی پرتو گیتی",
  short: "Parto Giti",
  shortFa: "پرتو گیتی",
  phone: "",
  email: "",
  address: "",
  hours: "",
  whatsapp: "",
  socials: [],
};

export const serviceIds = [
  "renewable",
  "security",
  "electrical",
  "it",
  "trade",
  "engineering",
  "corporate",
];

export const equipmentIds = [
  "solar",
  "security",
  "electrical",
  "telecom",
  "computing",
  "network",
];

export const serviceIcons = {
  renewable: "sun",
  security: "shield",
  electrical: "bolt",
  it: "network",
  trade: "trade",
  engineering: "plan",
  corporate: "handshake",
};

export const equipmentIcons = {
  solar: "sun",
  security: "shield",
  electrical: "bolt",
  telecom: "signal",
  computing: "device",
  network: "network",
};

// Add a project only after it has been verified. Do not insert sample work.
export const projects = [];

export function publicUrl(path) {
  if (!path || /^https?:\/\//.test(path)) return path || "";
  return `${import.meta.env.BASE_URL}${String(path).replace(/^\//, "")}`;
}

export function localizePath(path, lang) {
  const [pathname, search] = String(path).split("?");
  const bare = pathname.replace(/^\/fa(?=\/|$)/, "") || "/";
  const normalized = bare.startsWith("/") ? bare : `/${bare}`;
  const localized = lang === "fa" ? (normalized === "/" ? "/fa" : `/fa${normalized}`) : normalized;
  return search ? `${localized}?${search}` : localized;
}
