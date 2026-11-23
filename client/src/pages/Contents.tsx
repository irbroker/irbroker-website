import { useEffect, useState, type MouseEvent } from "react";
import { frontName, verticals } from "../data/content";
import { Breadcrumb } from "../components/SiteLayout";
import { guides } from "../data/guides";
import { orderedRadar } from "../data/radar";
import { RadarList } from "../components/Radar";
import { media } from "../data/media";
import { srcset } from "../data/variantes";
import Newsletter from "../components/Newsletter";

// "09/11/2026" -> 20261109, para ordenar do mais recente ao mais antigo.
const dateKey = (date: string) => Number(date.split("/").reverse().join(""));

function frontFromSearch(search: string) {
  return frontName(new URLSearchParams(search).get("frente"));
}

export default function Contents({ search = "" }: { search?: string }) {
  const [front, setFront] = useState(() => frontFromSearch(search));
  useEffect(() => {
    const sync = () => setFront(frontFromSearch(window.location.search));
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);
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
            items={[{ label: "Conteúdos" }]}
          />
          {/* Item 12 do relatório (22/11): título com propósito editorial claro. */}
          <h1>Inteligência e tendências para decisões mais seguras.</h1>
          <p className="hero-description">
            Guias e notícias do mercado, por especialidade do Grupo irbroker.
          </p>
        </div>
      </section>
      <nav
        className="content-filters wrap"
        aria-label="Filtrar por especialidade"
      >
        {["", ...verticals.map(vertical => vertical.name)].map(name => (
          <a
            href={
              name
                ? `/conteudos?frente=${encodeURIComponent(name)}`
                : "/conteudos"
            }
            key={name}
            aria-current={front === name ? "true" : undefined}
            onClick={event => filter(event, name)}
          >
            {name || "Todas"}
          </a>
        ))}
      </nav>
      <div className="wrap content-feed" aria-live="polite" aria-atomic="false">
        {featured && (
          <article className="guide-featured">
            <a
              className="guide-featured-photo"
              href={featured.slug}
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
              <a className="button button-solid" href={featured.slug}>
                Ler o guia<span className="sr-only">: {featured.titulo}</span>
              </a>
            </div>
          </article>
        )}
        {rest.length > 0 && (
          <section className="contents-guides">
            <h2>{featured ? "Outros guias" : "Guias"}</h2>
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
                    <a href={guide.slug}>{guide.titulo}</a>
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
            <h2>Radar do mercado</h2>
            <p className="contents-radar-intro">
              Notícias do mercado segurador, com fonte e o que muda para a sua
              empresa.
            </p>
            <RadarList notes={notes} />
          </section>
        )}
        {notes.length === 0 && articles.length === 0 && (
          <div className="content-empty">
            <p>Ainda não há conteúdos desta especialidade.</p>
            {selected && (
              <a className="content-text-link" href={`/${selected.slug}`}>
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
