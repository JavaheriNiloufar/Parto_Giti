import { Navigate, Outlet, Route, Routes, useLocation } from "react-router-dom";
import { LanguageProvider } from "./i18n/LanguageContext.jsx";
import { Layout } from "./components/Layout.jsx";
import { Home } from "./pages/Home.jsx";
import { Services } from "./pages/Services.jsx";
import { ServiceDetail } from "./pages/ServiceDetail.jsx";
import { Equipment } from "./pages/Equipment.jsx";
import { Projects } from "./pages/Projects.jsx";
import { About } from "./pages/About.jsx";
import { Contact } from "./pages/Contact.jsx";
import { Quote } from "./pages/Quote.jsx";
import { Inquiry } from "./pages/Inquiry.jsx";
import { NotFound } from "./pages/NotFound.jsx";

function pages() {
  return [
    <Route key="home" index element={<Home />} />,
    <Route key="about" path="about" element={<About />} />,
    <Route key="services" path="services" element={<Services />} />,
    <Route key="service" path="services/:id" element={<ServiceDetail />} />,
    <Route key="equipment" path="equipment" element={<Equipment />} />,
    <Route key="projects" path="projects" element={<Projects />} />,
    <Route key="contact" path="contact" element={<Contact />} />,
    <Route key="quote" path="quote" element={<Quote />} />,
    <Route key="inquiry" path="inquiry" element={<Inquiry />} />,
    <Route key="miss" path="*" element={<NotFound />} />,
  ];
}

function Shell({ lang }) {
  return (
    <LanguageProvider lang={lang}>
      <Layout>
        <Outlet />
      </Layout>
    </LanguageProvider>
  );
}

function LegacyLocaleRedirect() {
  const { pathname, search, hash } = useLocation();
  return <Navigate to={`/fa${pathname}${search}${hash}`} replace />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/fa" replace />} />
      <Route path="/fa" element={<Shell lang="fa" />}>
        {pages()}
      </Route>
      <Route path="/en" element={<Shell lang="en" />}>
        {pages()}
      </Route>
      <Route path="*" element={<LegacyLocaleRedirect />} />
    </Routes>
  );
}