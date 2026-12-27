import { whatsappNumber } from "../config/whatsapp.js";
import { featuredProjectIds, projectCategories, projects as companyProjects } from "./projects.js";

export { featuredProjectIds, projectCategories };

export const company = {
  legalName: "Parto Giti International Co.",
  name: "Parto Giti International Co.",
  nameFa: "پرتوگیتی بین‌الملل",
  short: "Parto Giti",
  shortFa: "پرتوگیتی",
  phone: "",
  email: "javaheriniloufar23@gmail.com",
  address: "",
  hours: "",
  whatsapp: whatsappNumber,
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

export const projects = companyProjects;

export function publicUrl(path) {
  if (!path || /^https?:\/\//.test(path)) return path || "";
  return `${import.meta.env.BASE_URL}${String(path).replace(/^\//, "")}`;
}

export function localizePath(path, lang) {
  const [pathname, search] = String(path).split("?");
  const bare = pathname.replace(/^\/(fa|en)(?=\/|$)/, "") || "/";
  const normalized = bare.startsWith("/") ? bare : `/${bare}`;
  const prefix = lang === "fa" ? "/fa" : "/en";
  const localized = normalized === "/" ? prefix : `${prefix}${normalized}`;
  return search ? `${localized}?${search}` : localized;
}

export function formatCapacity(mw, lang) {
  const value = Number.isInteger(mw) ? String(mw) : String(mw);
  if (lang === "fa") {
    const persian = value.replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]).replace(".", "٫");
    return `${persian} مگاوات`;
  }
  return `${value} MW`;
}