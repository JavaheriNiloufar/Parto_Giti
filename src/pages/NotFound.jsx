import { useLanguage } from "../i18n/LanguageContext.jsx";
import { usePageMeta } from "../hooks/usePageMeta.js";
import { LocaleLink } from "../components/LocaleLink.jsx";

export function NotFound() {
  const { copy } = useLanguage();
  usePageMeta(copy.notFound.title, copy.meta.home);

  return (
    <section className="band page narrow-page">
      <h1>{copy.notFound.title}</h1>
      <div className="actions">
        <LocaleLink className="btn" to="/">
          {copy.notFound.action}
        </LocaleLink>
      </div>
    </section>
  );
}
