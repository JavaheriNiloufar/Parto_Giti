import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { company, localizePath } from "../data/site.js";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { LocaleLink, LocaleNavLink } from "./LocaleLink.jsx";

const links = [
  ["services", "/services"],
  ["equipment", "/equipment"],
  ["projects", "/projects"],
  ["about", "/about"],
  ["contact", "/contact"],
];

export function Layout({ children }) {
  const { copy, lang } = useLanguage();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const other = lang === "fa" ? "en" : "fa";
  const switchTo = `${localizePath(location.pathname, other)}${location.search}`;

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    const data = {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: company.legalName,
      alternateName: [company.nameFa, company.short],
      description: copy.meta.home,
    };
    if (company.email) data.email = company.email;
    if (company.phone) data.telephone = company.phone;
    if (company.address) {
      data.address = { "@type": "PostalAddress", streetAddress: company.address };
    }
    let script = document.getElementById("org-jsonld");
    if (!script) {
      script = document.createElement("script");
      script.id = "org-jsonld";
      script.type = "application/ld+json";
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(data);
  }, [copy]);

  const details = [
    company.phone && { label: copy.contact.phone, value: company.phone, href: `tel:${company.phone}` },
    company.email && { label: copy.contact.email, value: company.email, href: `mailto:${company.email}` },
    company.address && { label: copy.contact.address, value: company.address },
  ].filter(Boolean);

  return (
    <div className="shell">
      <a className="skip" href="#content">
        {lang === "fa" ? "رفتن به محتوا" : "Skip to content"}
      </a>
      <header className="site-header">
        <LocaleLink to="/" className="brand">
          <span className="brand-mark" aria-hidden="true" />
          <span>
            <span className="brand-name">{lang === "fa" ? company.shortFa : company.short}</span>
            <span className="brand-legal">{lang === "fa" ? "اینترنشنال" : "International"}</span>
          </span>
        </LocaleLink>
        <button
          className="menu-btn"
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? copy.nav.close : copy.nav.menu}
        </button>
        <nav id="site-nav" className={open ? "site-nav open" : "site-nav"} aria-label={lang === "fa" ? "اصلی" : "Primary"}>
          {links.map(([key, path]) => (
            <LocaleNavLink key={key} to={path}>
              {copy.nav[key]}
            </LocaleNavLink>
          ))}
          <Link className="lang-switch" to={switchTo} hrefLang={other} lang={other}>
            <span className="visually-hidden">{copy.lang.switchTo}</span>
            {copy.lang[other]}
          </Link>
          <LocaleLink className="btn btn-small" to="/quote">
            {copy.nav.quote}
          </LocaleLink>
        </nav>
      </header>
      <main id="content">{children}</main>
      <footer className="site-footer">
        <div>
          <p className="brand-name">{lang === "fa" ? company.nameFa : company.legalName}</p>
          <p className="quiet">{copy.brand.tagline}</p>
        </div>
        <nav className="footer-nav" aria-label={lang === "fa" ? "پاورقی" : "Footer"}>
          {links.map(([key, path]) => (
            <LocaleLink key={key} to={path}>
              {copy.nav[key]}
            </LocaleLink>
          ))}
          <LocaleLink to="/inquiry">{copy.nav.inquiry}</LocaleLink>
        </nav>
        <div className="footer-contact">
          {details.map((item) =>
            item.href ? (
              <a key={item.label} href={item.href}>
                {item.value}
              </a>
            ) : (
              <p key={item.label}>{item.value}</p>
            ),
          )}
          {company.socials.length > 0 && (
            <div className="socials">
              {company.socials.map((item) => (
                <a key={item.href} href={item.href} rel="noreferrer">
                  {item.label}
                </a>
              ))}
            </div>
          )}
          <p className="quiet">© {new Date().getFullYear()} {company.legalName}</p>
        </div>
      </footer>
      {company.whatsapp && (
        <a
          className="whatsapp"
          href={`https://wa.me/${company.whatsapp}`}
          target="_blank"
          rel="noreferrer"
        >
          {copy.contact.whatsapp}
        </a>
      )}
    </div>
  );
}
