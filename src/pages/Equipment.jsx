import { useMemo, useState } from "react";
import { equipmentCatalogGroups, equipmentCatalogIds } from "../data/equipmentCatalog.js";
import { equipmentIcons, equipmentIds } from "../data/site.js";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { usePageMeta } from "../hooks/usePageMeta.js";
import { Icon } from "../components/Icon.jsx";
import { LocaleLink } from "../components/LocaleLink.jsx";
import { ProformaModal } from "../components/ProformaModal.jsx";

const groupFilters = ["all", ...equipmentIds];

export function Equipment() {
  const { copy } = useLanguage();
  usePageMeta(copy.nav.equipment, copy.meta.equipment);
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState(null);

  const items = useMemo(() => {
    return equipmentCatalogIds.map((id) => ({
      id,
      groupId: equipmentCatalogGroups[id],
    }));
  }, []);

  const visible = filter === "all" ? items : items.filter((item) => item.groupId === filter);

  return (
    <section className="band page">
      <header className="page-intro">
        <p className="eyebrow">{copy.equipment.eyebrow}</p>
        <h1>{copy.equipment.title}</h1>
        <p className="lede">{copy.equipment.lede}</p>
      </header>

      <div className="filters" role="toolbar" aria-label={copy.equipment.filterLabel}>
        {groupFilters.map((id) => (
          <button
            key={id}
            type="button"
            className={filter === id ? "chip on" : "chip"}
            aria-pressed={filter === id}
            onClick={() => setFilter(id)}
          >
            {id === "all" ? copy.equipment.filterAll : copy.equipment.items[id].title}
          </button>
        ))}
      </div>

      <div className="card-grid">
        {visible.map((item) => {
          const entry = copy.equipment.catalog[item.id];
          return (
            <article className="info-card static equipment-card" key={item.id}>
              <Icon name={equipmentIcons[item.groupId]} />
              <p className="eyebrow card-group">{copy.equipment.items[item.groupId].title}</p>
              <h2>{entry.title}</h2>
              <p>{entry.summary}</p>
              <button
                className="btn btn-small"
                type="button"
                onClick={() => setSelected(item)}
              >
                {copy.equipment.proformaCta}
              </button>
            </article>
          );
        })}
      </div>

      <div className="equipment-footer">
        <p className="quiet">{copy.equipment.footnote}</p>
        <LocaleLink className="text-link" to="/inquiry">
          {copy.nav.inquiry}
        </LocaleLink>
      </div>

      <ProformaModal
        open={Boolean(selected)}
        product={selected}
        onClose={() => setSelected(null)}
      />
    </section>
  );
}