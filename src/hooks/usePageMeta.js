import { useEffect } from "react";
import { useLanguage } from "../i18n/LanguageContext.jsx";

export function usePageMeta(title, description) {
  const { copy } = useLanguage();

  useEffect(() => {
    document.title = title ? `${title} · ${copy.brand.short}` : copy.brand.name;
    const meta = document.querySelector('meta[name="description"]');
    if (meta && description) meta.setAttribute("content", description);
  }, [title, description, copy]);
}
