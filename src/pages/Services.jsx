import { serviceIcons, serviceIds } from "../data/site.js";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { usePageMeta } from "../hooks/usePageMeta.js";
import { Icon } from "../components/Icon.jsx";
import { LocaleLink } from "../components/LocaleLink.jsx";

export function Services() {
  const { copy } = useLanguage();
  usePageMeta(copy.nav.services, copy.meta.services);
  const [lead, ...rest] = serviceIds;

  return (
    <section className="band page">
      <header className="page-intro">
        <p className="eyebrow">{copy.services.eyebrow}</p>
        <h1>{copy.services.title}</h1>
        <p className="lede">{copy.services.lede}</p>
      </header>

      <LocaleLink className="feature-card" to={`/services/${lead}`}>
        <div>
          <Icon name={serviceIcons[lead]} />
          <h2>{copy.serviceItems[lead].title}</h2>
          <p>{copy.serviceItems[lead].summary}</p>
          <span className="text-link">{copy.services.view}</span>
        </div>
        <ul>
          {copy.serviceItems[lead].points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </LocaleLink>

      <div className="card-grid">
        {rest.map((id) => (
          <LocaleLink className="info-card" key={id} to={`/services/${id}`}>
            <Icon name={serviceIcons[id]} />
            <h2>{copy.serviceItems[id].title}</h2>
            <p>{copy.serviceItems[id].summary}</p>
            <span className="text-link">{copy.services.view}</span>
          </LocaleLink>
        ))}
      </div>
    </section>
  );
}
