import { publicUrl, serviceIcons, serviceIds } from "../data/site.js";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { usePageMeta } from "../hooks/usePageMeta.js";
import { Icon } from "../components/Icon.jsx";
import { LocaleLink } from "../components/LocaleLink.jsx";

export function Home() {
  const { copy } = useLanguage();
  usePageMeta(copy.brand.name, copy.meta.home);
  const others = serviceIds.filter((id) => id !== "renewable");

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">{copy.brand.legal}</p>
          <h1>{copy.brand.tagline}</h1>
          <p className="lede">{copy.home.lede}</p>
          <div className="actions">
            <LocaleLink className="btn" to="/services">
              {copy.home.primary}
            </LocaleLink>
            <LocaleLink className="btn ghost" to="/quote">
              {copy.home.secondary}
            </LocaleLink>
          </div>
        </div>
        <figure className="hero-figure">
          <img src={publicUrl("/images/solar-field.jpg")} alt={copy.image.field} />
          <figcaption>{copy.image.fieldLabel}</figcaption>
        </figure>
      </section>

      <ul className="focus-row">
        {copy.home.focus.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <section className="solar-band">
        <div className="solar-copy">
          <p className="eyebrow light">{copy.home.renewableEyebrow}</p>
          <h2>{copy.home.renewableTitle}</h2>
          <p>{copy.home.renewableText}</p>
          <ul className="points">
            {copy.serviceItems.renewable.points.slice(0, 4).map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <LocaleLink className="btn light" to="/services/renewable">
            {copy.home.renewableAction}
          </LocaleLink>
        </div>
        <figure className="solar-figure">
          <img src={publicUrl("/images/solar-detail.jpg")} alt={copy.image.detail} />
        </figure>
      </section>

      <section className="band">
        <div className="section-head">
          <div>
            <h2>{copy.home.capabilitiesTitle}</h2>
            <p className="quiet">{copy.home.capabilitiesText}</p>
          </div>
          <LocaleLink to="/services">{copy.home.allServices}</LocaleLink>
        </div>
        <ul className="cap-list">
          {others.map((id) => (
            <li key={id}>
              <LocaleLink to={`/services/${id}`}>
                <Icon name={serviceIcons[id]} />
                <span>
                  <strong>{copy.serviceItems[id].title}</strong>
                  <em>{copy.serviceItems[id].summary}</em>
                </span>
              </LocaleLink>
            </li>
          ))}
        </ul>
      </section>

      <section className="band tight">
        <h2>{copy.home.workTitle}</h2>
        <ol className="steps">
          {copy.home.work.map((step, index) => (
            <li key={step.title}>
              <span>0{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="close-band">
        <div>
          <h2>{copy.home.closeTitle}</h2>
          <p>{copy.home.closeText}</p>
        </div>
        <div className="actions">
          <LocaleLink className="btn light" to="/quote">
            {copy.nav.quote}
          </LocaleLink>
          <LocaleLink className="btn ghost light" to="/inquiry">
            {copy.nav.inquiry}
          </LocaleLink>
        </div>
      </section>
    </>
  );
}
