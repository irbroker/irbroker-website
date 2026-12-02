import { Hero } from '../components/Photography';
import { guides } from '../data/guides';
import { Button, Editorial } from '../components/SiteLayout';
import { acceptanceNote, type Vertical } from '../data/content';
import { FrontRadar } from '../components/Radar';
import IconeSolucao from '../components/IconeSolucao';
import ComexInstitucional from '../components/ComexInstitucional';
import { media } from '../data/media';
import { srcset } from '../data/variantes';

export default function VerticalPage({ vertical }: { vertical: Vertical }) {
  const bridge = vertical.bridge;
  const cta = bridge ? `Falar com a ${vertical.name}` : `Falar sobre ${vertical.name}`; // mesmo rótulo do convite no fim da página (18/11)
  return <div className={`vertical-page ${bridge ? `theme-${bridge}` : ''}`}>
    <Hero image={vertical.imageKey} title={vertical.title} label={vertical.name} description={vertical.intro} className="vertical-hero" brand={bridge}><Button href={`/contato?frente=${encodeURIComponent(vertical.name)}`}>{cta}</Button></Hero>
    {/* 02/12: a página Comex usa o conteúdo do institucional aprovado no lugar de Para quem é, Soluções e Sinais. */}
    {vertical.slug === 'comex-broker' ? <ComexInstitucional /> : <>
    {vertical.audience.length > 0 && <section className="section wrap audience-section"><Editorial label="Para quem é"><ul className="audience-list">{vertical.audience.map(item => <li key={item}>{item}</li>)}</ul></Editorial></section>}
    {vertical.solutions.length > 0 && <section className="section solutions-section"><div className="wrap"><Editorial label="Soluções"><ul className="solution-grid">{vertical.solutions.map(([titulo, texto, icone, publico, decisores]) => <li key={titulo}><IconeSolucao nome={icone} /><h3>{titulo}</h3><p>{texto}</p>{publico && <p className="solucao-publico">{publico}</p>}{decisores && <p className="solucao-decisores">{decisores}</p>}</li>)}</ul></Editorial></div></section>}
    <section className="section wrap signals-section"><div className="signals-grid"><div><Editorial label="Sinais de que é hora de revisar"><ul className="signals-list">{vertical.signals.map(signal => <li key={signal}>{signal}</li>)}</ul></Editorial><p className="acceptance-note">{vertical.acceptance ?? acceptanceNote}</p></div><img className="signals-foto" src={media[vertical.imageKey].src} srcSet={srcset(media[vertical.imageKey].src)} sizes="(max-width: 767px) 100vw, 40vw" alt={media[vertical.imageKey].alt} width={media[vertical.imageKey].width} height={media[vertical.imageKey].height} loading="lazy" /></div></section>
    </>}
    {vertical.faq && <section className="section wrap faq-section"><Editorial label="Perguntas frequentes"><div className="faq-list">{vertical.faq.map(([pergunta, resposta]) => <details key={pergunta}><summary>{pergunta}</summary><p>{resposta}</p></details>)}</div></Editorial></section>}
    {guides.some(guia => guia.frente === vertical.name) && <section className="section wrap guias-tema"><Editorial label="Guias sobre o tema"><ul>{guides.filter(guia => guia.frente === vertical.name).map(guia => <li key={guia.slug}><a href={guia.slug}><img className="guia-tema-foto" src={guia.imagem.src} srcSet={srcset(guia.imagem.src, 1280)} sizes="(max-width: 767px) 100vw, 320px" alt={guia.imagem.alt} width="1280" height="800" loading="lazy" /><strong>{guia.titulo}</strong><span>{guia.linhaFina}</span></a></li>)}</ul></Editorial></section>}
    <FrontRadar front={vertical.name} />
  </div>;
}
