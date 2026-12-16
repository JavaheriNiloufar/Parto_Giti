import { createContext, useContext, useEffect, useMemo } from "react";
import en from "./en.js";
import fa from "./fa.js";
import { localizePath } from "../data/site.js";

const LanguageContext = createContext(null);

export function LanguageProvider({ lang, children }) {
  const copy = lang === "fa" ? fa : en;

  useEffect(() => {
    document.documentElement.lang = lang === "fa" ? "fa" : "en";
    document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";
  }, [lang]);

  const value = useMemo(
    () => ({
      lang,
      copy,
      href(to) {
        return localizePath(to, lang);
      },
    }),
    [lang, copy],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("useLanguage must be used within LanguageProvider");
  return value;
}
