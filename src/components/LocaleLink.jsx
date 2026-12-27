import { Link, NavLink } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext.jsx";

export function LocaleLink({ to = "/", ...rest }) {
  const { href } = useLanguage();
  return <Link to={href(to)} {...rest} />;
}

export function LocaleNavLink({ to = "/", end, ...rest }) {
  const { href } = useLanguage();
  return <NavLink to={href(to)} end={end ?? to === "/"} {...rest} />;
}
