import { useEffect, useState, type MouseEvent } from "react";
import { Breadcrumb } from "../components/SiteLayout";
import { dados } from "../data/idioma";
import { useI18n, type Lang } from "../i18n";
import { RadarList } from "../components/Radar";
import { media } from "../data/media";
import { srcset } from "../data/variantes";
import Newsletter from "../components/Newsletter";

// "09/11/2026" -> 20261109, para ordenar do mais recente ao mais antigo.
const dateKey = (date: string) => Number(date.split("/").reverse().join(""));

function frontFromSearch(lang: Lang, search: string) {
  return dados(lang).frontName(new URLSearchParams(search).get("frente"));
}

export default function Contents({ search = "" }: { search?: string }) {
  const { lang, t, l } = useI18n();
  const { verticals, guides, orderedRadar } = dados(lang);
  const [front, setFront] = useState(() => frontFromSearch(lang, search));
  useEffect(() => {
    const sync = () => setFront(frontFromSearch(lang, window.location.search));
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, [lang]);
  // Link da home para uma nota (#radar-...): abre a nota correspondente.
  useEffect(() => {
    const openNote = () => {
      const note = document.getElementById(
        decodeURIComponent(window.location.hash.slice(1))
      );
      if (note instanceof HTMLDetailsElement) {
        note.open = true;
        note.scrollIntoView({ block: "start" });
      }
    };
    openNote();
    window.addEventListener("hashchange", openNote);
    return () => window.removeEventListener("hashchange", openNote);
  }, []);
  const notes = orderedRadar.filter(note => !front || note.frente === front);
  const articles = guides.filter(guide => !front || guide.frente === front);
  // Destaque: o guia mais recente da seleção (empate fica com o primeiro da lista); sai da lista abaixo.
  const featured = [...articles].sort(
    (a, b) => dateKey(b.data) - dateKey(a.data)
  )[0];
  const rest = articles.filter(guide => guide !== featured);
  const selected = verticals.find(vertical => vertical.name === front);

  function filter(event: MouseEvent<HTMLAnchorElement>, next: string) {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    event.preventDefault();
    const url = new URL(window.location.href);
    if (next) url.searchParams.set("frente", next);
    else url.searchParams.delete("frente");
    window.history.pushState(
      null,
      "",
      `${url.pathname}${url.search}${url.hash}`
    );
    setFront(next);
  }

  return (
    <div className="contents-page content-surface">
      <section className="photo-hero contents-hero">
        <img
          className="hero-photo"
          src={media.contents.src}
          srcSet={srcset(media.contents.src)}
          sizes="100vw"
          alt=""
          aria-hidden="true"
          width={media.contents.width}
          height={media.contents.height}
          fetchPriority="high"
        />
        <div className="hero-shade" aria-hidden="true" />
        <div className="wrap hero-content">
          <Breadcrumb
            className="hero-kicker"
            items={[{ label: t("Notícias e Insights", "News & Insights") }]}
          />
          {/* Item 12 do relatório (22/11): título com propósito editorial claro. */}
          <h1>{t("Inteligência e tendências para decisões mais seguras.", "Intelligence and trends for safer decisions.")}</h1>
          <p className="hero-description">
            {t(
              "Guias e notícias do mercado, por especialidade do Grupo irbroker.",
              "Market guides and news, by irbroker Group specialty."
            )}
          </p>
        </div>
      </section>
      <nav
        className="content-filters wrap"
        aria-label={t("Filtrar por especialidade", "Filter by specialty")}
      >
        {["", ...verticals.map(vertical => vertical.name)].map(name => (
          <a
            href={
              l(
                name
                  ? `/conteudos?frente=${encodeURIComponent(name)}`
                  : "/conteudos"
              )
            }
            key={name}
            aria-current={front === name ? "true" : undefined}
            onClick={event => filter(event, name)}
          >
            {name || t("Todas", "All")}
          </a>
        ))}
      </nav>
      <div className="wrap content-feed" aria-live="polite" aria-atomic="false">
        {featured && (
          <article className="guide-featured">
            <a
              className="guide-featured-photo"
              href={l(featured.slug)}
              tabIndex={-1}
              aria-hidden="true"
            >
              <img
                src={featured.imagem.src}
                srcSet={srcset(featured.imagem.src, 1280)}
                sizes="(max-width: 767px) 100vw, 60vw"
                alt=""
                width="1280"
                height="800"
              />
            </a>
            <div className="guide-featured-copy">
              <p className="content-meta">
                {featured.frente} · {featured.tempoLeitura}
              </p>
              <h2>{featured.titulo}</h2>
              <p>{featured.linhaFina}</p>
              <a className="button button-solid" href={l(featured.slug)}>
                {t("Ler o guia", "Read the guide")}<span className="sr-only">: {featured.titulo}</span>
              </a>
            </div>
          </article>
        )}
        {rest.length > 0 && (
          <section className="contents-guides">
            <h2>{featured ? t("Outros guias", "Other guides") : t("Guias", "Guides")}</h2>
            <div className="guide-list">
              {rest.map(guide => (
                <article
                  className="guide-list-item guide-card"
                  key={guide.slug}
                >
                  <div className="guide-card-photo">
                    <img
                      src={guide.imagem.src}
                      srcSet={srcset(guide.imagem.src, 1280)}
                      sizes="(max-width: 767px) 100vw, 33vw"
                      alt=""
                      width="1280"
                      height="800"
                      loading="lazy"
                    />
                  </div>
                  <p className="content-meta">{guide.frente}</p>
                  <h3>
                    <a href={l(guide.slug)}>{guide.titulo}</a>
                  </h3>
                  <p>{guide.linhaFina}</p>
                  <p className="guide-read-time">{guide.tempoLeitura}</p>
                </article>
              ))}
            </div>
          </section>
        )}
        {notes.length > 0 && (
          <section id="radar" className="contents-radar">
            <h2>{t("Radar do mercado", "Market Radar")}</h2>
            <p className="contents-radar-intro">
              {t(
                "Notícias do mercado segurador, com fonte e o que muda para a sua empresa.",
                "Insurance market news, with sources and what changes for your company."
              )}
            </p>
            <RadarList notes={notes} />
          </section>
        )}
        {notes.length === 0 && articles.length === 0 && (
          <div className="content-empty">
            <p>{t("Ainda não há conteúdos desta especialidade.", "There is no content for this specialty yet.")}</p>
            {selected && (
              <a className="content-text-link" href={l(`/${selected.slug}`)}>
                {selected.name}
              </a>
            )}
          </div>
        )}
      </div>
      {/* Newsletter na página das notícias (18/11: saiu do rodapé, que estava poluído). */}
      <section className="newsletter-faixa">
        <div className="wrap">
          <Newsletter origem="conteúdos" />
        </div>
      </section>
    </div>
  );
}
