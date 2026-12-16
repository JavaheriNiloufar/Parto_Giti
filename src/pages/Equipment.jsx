import { equipmentIcons, equipmentIds } from "../data/site.js";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { usePageMeta } from "../hooks/usePageMeta.js";
import { Icon } from "../components/Icon.jsx";
import { LocaleLink } from "../components/LocaleLink.jsx";

export function Equipment() {
  const { copy } = useLanguage();
  usePageMeta(copy.nav.equipment, copy.meta.equipment);

  return (
    <section className="band page">
      <header className="page-intro">
        <p className="eyebrow">{copy.equipment.eyebrow}</p>
        <h1>{copy.equipment.title}</h1>
        <p className="lede">{copy.equipment.lede}</p>
      </header>
      <div className="card-grid">
        {equipmentIds.map((id) => (
          <article className="info-card static" key={id}>
            <Icon name={equipmentIcons[id]} />
            <h2>{copy.equipment.items[id].title}</h2>
            <p>{copy.equipment.items[id].summary}</p>
            <LocaleLink className="text-link" to={`/quote?topic=${id}`}>
              {copy.equipment.quote}
            </LocaleLink>
          </article>
        ))}
      </div>
    </section>
  );
}
