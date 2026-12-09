import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import VerticalPage from "./pages/VerticalPage";
import { Header, Footer } from "./components/SiteLayout";
import Contents from "./pages/Contents";
import NotFound from "./pages/NotFound";
import GuidePage from "./pages/GuidePage";
import { LangContext, splitLang } from "./i18n";
import { dados } from "./data/idioma";

export default function App({ path: fullPath = "/" }: { path?: string }) {
  // Versão em inglês sob /en: o resto do caminho é o mesmo do português.
  const { lang, path } = splitLang(fullPath);
  const { verticals, guides } = dados(lang);
  const [pathname, search = ""] = path.split("?", 2);
  const normalized = pathname.replace(/\/$/, "") || "/";
  const vertical = verticals.find(item => `/${item.slug}` === normalized);
  const contact = normalized === "/contato";
  const contents = normalized === "/conteudos";
  const guide = guides.find(item => item.slug === normalized);
  const notFound = !(
    normalized === "/" ||
    normalized === "/sobre" ||
    contact ||
    contents ||
    guide ||
    vertical
  );
  return (
    <LangContext.Provider value={lang}>
      <div
        className={`site ${contact ? "contact-site" : ""} ${vertical?.bridge ? `site-${vertical.bridge}` : ""}`}
      >
        <a className="skip-link" href="#conteudo">
          {lang === "en" ? "Skip to content" : "Pular para o conteúdo"}
        </a>
        {/* 404: seletor PT/EN leva à home de cada idioma, não a /404. */}
        <Header path={notFound ? "/" : normalized} light={!guide && !notFound} />
        <main id="conteudo" tabIndex={-1}>
          {normalized === "/" ? (
            <Home />
          ) : normalized === "/sobre" ? (
            <About />
          ) : contact ? (
            <Contact />
          ) : contents ? (
            <Contents search={search} />
          ) : guide ? (
            <GuidePage guide={guide} />
          ) : vertical ? (
            <VerticalPage vertical={vertical} />
          ) : (
            <NotFound />
          )}
        </main>
        <Footer path={normalized} />
      </div>
    </LangContext.Provider>
  );
}
