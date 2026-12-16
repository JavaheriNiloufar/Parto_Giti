import { publicUrl } from "../data/site.js";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { usePageMeta } from "../hooks/usePageMeta.js";
import { LocaleLink } from "../components/LocaleLink.jsx";

export function About() {
  const { copy } = useLanguage();
  usePageMeta(copy.nav.about, copy.meta.about);

  return (
    <section className="band page about">
      <div>
        <p className="eyebrow">{copy.about.eyebrow}</p>
        <h1>{copy.about.title}</h1>
        {copy.about.paragraphs.map((paragraph) => (
          <p className="story" key={paragraph}>
            {paragraph}
          </p>
        ))}
        <div className="actions">
          <LocaleLink className="btn" to="/contact">
            {copy.nav.contact}
          </LocaleLink>
          <LocaleLink className="btn ghost" to="/services">
            {copy.nav.services}
          </LocaleLink>
        </div>
      </div>
      <aside>
        <figure>
          <img src={publicUrl("/images/infrastructure.jpg")} alt={copy.image.lines} />
        </figure>
        <div className="aside-note">
          <h2>{copy.about.asideTitle}</h2>
          <p>{copy.about.asideText}</p>
        </div>
      </aside>
    </section>
  );
}
