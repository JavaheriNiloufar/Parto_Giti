import { useMemo, useState } from "react";
import { formatCapacity, projectCategories, projects, publicUrl } from "../data/site.js";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { usePageMeta } from "../hooks/usePageMeta.js";
import { LocaleLink } from "../components/LocaleLink.jsx";

function text(value, lang) {
  if (!value) return "";
  if (typeof value === "string") return value;
  return value[lang] || value.en || value.fa || "";
}

const filters = ["all", ...projectCategories];

export function Projects() {
  const { copy, lang } = useLanguage();
  usePageMeta(copy.nav.projects, copy.meta.projects);
  const [filter, setFilter] = useState("all");

  const visible = useMemo(
    () => (filter === "all" ? projects : projects.filter((project) => project.category === filter)),
    [filter],
  );

  const solarCount = projects.filter((p) => p.category === "solar").length;
  const windCount = projects.filter((p) => p.category === "wind").length;

  return (
    <section className="band page">
      <header className="page-intro">
        <p className="eyebrow">{copy.projects.eyebrow}</p>
        <h1>{copy.projects.title}</h1>
        <p className="lede">{copy.projects.lede}</p>
        <p className="project-stats quiet">
          {copy.projects.totalCount.replace("{count}", String(projects.length))}
          {" · "}
          {copy.projects.solarCount.replace("{count}", String(solarCount))}
          {" · "}
          {copy.projects.windCount.replace("{count}", String(windCount))}
        </p>
      </header>

      <div className="filters" role="toolbar" aria-label={copy.projects.filterLabel}>
        {filters.map((id) => (
          <button
            key={id}
            type="button"
            className={filter === id ? "chip on" : "chip"}
            aria-pressed={filter === id}
            onClick={() => setFilter(id)}
          >
            {id === "all"
              ? copy.projects.filterAll
              : id === "solar"
                ? copy.projects.categories.solar
                : copy.projects.categories.wind}
          </button>
        ))}
      </div>

      <div className="project-grid">
        {visible.map((project) => (
          <article className="project-card" key={project.id}>
            <img
              src={publicUrl(project.category === "wind" ? "/images/wind-turbine.svg" : "/images/solar-farm.svg")}
              alt=""
            />
            <div className="project-card-body">
              <p className="eyebrow">
                {project.category === "solar" ? copy.projects.categories.solar : copy.projects.categories.wind}
              </p>
              <h2>{text(project.title, lang)}</h2>
              <p className="capacity-badge">{formatCapacity(project.capacityMw, lang)}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="projects-note">
        <p className="quiet">{copy.projects.disclaimer}</p>
        <LocaleLink className="text-link" to="/inquiry?purpose=project">
          {copy.projects.action}
        </LocaleLink>
      </div>
    </section>
  );
}