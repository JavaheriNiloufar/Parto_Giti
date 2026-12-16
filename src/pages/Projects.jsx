import { projects, publicUrl } from "../data/site.js";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { usePageMeta } from "../hooks/usePageMeta.js";
import { LocaleLink } from "../components/LocaleLink.jsx";

function text(value, lang) {
  if (!value) return "";
  if (typeof value === "string") return value;
  return value[lang] || value.en || value.fa || "";
}

export function Projects() {
  const { copy, lang } = useLanguage();
  usePageMeta(copy.nav.projects, copy.meta.projects);

  return (
    <section className="band page">
      <header className="page-intro">
        <p className="eyebrow">{copy.projects.eyebrow}</p>
        <h1>{copy.projects.title}</h1>
        <p className="lede">{copy.projects.lede}</p>
      </header>
      {projects.length === 0 ? (
        <div className="empty-panel">
          <h2>{copy.projects.emptyTitle}</h2>
          <p>{copy.projects.emptyText}</p>
          <LocaleLink className="btn" to="/inquiry?purpose=project">
            {copy.projects.action}
          </LocaleLink>
        </div>
      ) : (
        <div className="card-grid">
          {projects.map((project) => (
            <article className="info-card static" key={project.id}>
              {project.image && <img src={publicUrl(project.image)} alt="" />}
              <p className="eyebrow">{[project.year, text(project.location, lang)].filter(Boolean).join(" · ")}</p>
              <h2>{text(project.title, lang)}</h2>
              <p>{text(project.summary, lang)}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
