import { useParams } from "react-router-dom";
import { serviceIcons, serviceIds } from "../data/site.js";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { usePageMeta } from "../hooks/usePageMeta.js";
import { Icon } from "../components/Icon.jsx";
import { LocaleLink } from "../components/LocaleLink.jsx";
import { NotFound } from "./NotFound.jsx";

export function ServiceDetail() {
  const { id } = useParams();
  const { copy } = useLanguage();
  const item = serviceIds.includes(id) ? copy.serviceItems[id] : null;
  usePageMeta(item ? item.title : copy.notFound.title, item ? item.summary : copy.meta.services);

  if (!item) return <NotFound />;

  return (
    <article className="band page detail">
      <p className="eyebrow">{copy.services.eyebrow}</p>
      <div className="detail-title">
        <Icon name={serviceIcons[id]} />
        <h1>{item.title}</h1>
      </div>
      <p className="lede">{item.summary}</p>
      <ul className="detail-points">
        {item.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      <div className="actions">
        <LocaleLink className="btn" to={`/quote?topic=${id}`}>
          {copy.services.quote}
        </LocaleLink>
        <LocaleLink className="btn ghost" to="/services">
          {copy.services.back}
        </LocaleLink>
      </div>
    </article>
  );
}
