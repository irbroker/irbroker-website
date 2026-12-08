import { Fragment } from 'react';
import { Hero } from '../components/Photography';
import { Button, Editorial } from '../components/SiteLayout';
import { exposicoesV19, type TabelaFrente, type Vertical } from '../data/content';
import { exposicoesV19En } from '../data/content.en';
import { useDados } from '../data/idioma';
import { useI18n } from '../i18n';
import { FrontRadar } from '../components/Radar';
import IconeSolucao from '../components/IconeSolucao';
import { media } from '../data/media';
import { srcset } from '../data/variantes';

export default function VerticalPage({ vertical }: { vertical: Vertical }) {
  const { t, l } = useI18n();
  const { guides, acceptanceNote, alt } = useDados();
  const bridge = vertical.bridge;
  // 08/12 (item 31): nas páginas da irbroker cada frente traz a tabela exposição → solução da v19; a linha de aplicação é a da página.
  const tabelas = bridge ? undefined : t(exposicoesV19, exposicoesV19En);
  const linha = vertical.slug === 'real-estate' ? 'Real Estate' : 'Corporate';
  const cta = bridge ? t(`Falar com a ${vertical.name}`, `Talk to ${vertical.name}`) : t(`Falar sobre ${vertical.name}`, `Talk about ${vertical.name}`); // mesmo rótulo do convite no fim da página (18/11)
  return <div className={`vertical-page ${bridge ? `theme-${bridge}` : ''}`}>
    <Hero image={vertical.imageKey} title={vertical.title} label={vertical.name} description={vertical.intro} className="vertical-hero" brand={bridge}><Button href={`/contato?frente=${encodeURIComponent(vertical.name)}`}>{cta}</Button></Hero>
    {vertical.audience.length > 0 && <section className="section wrap audience-section"><Editorial label={t("Para quem é", "Who it is for")}><ul className="audience-list">{vertical.audience.map(item => <li key={item}>{item}</li>)}</ul></Editorial></section>}
    {vertical.solutions.length > 0 && <section id="solucoes" className="section solutions-section"><div className="wrap"><Editorial label={t("Soluções", "Solutions")}><ul className={`solution-grid${tabelas ? ' solution-grid-v19' : ''}`}>{vertical.solutions.map(([titulo, texto, icone, publico, decisores]) => { const tabela = tabelas?.[titulo]; return <li key={titulo}>{tabela ? <><div className="solucao-v19-cabeca"><IconeSolucao nome={icone} /><h3>{titulo}</h3><p>{texto}</p>{publico && <p className="solucao-publico"><span className="solucao-rotulo">{t("Aplicações", "Applications")} · {linha}</span>{itensSolucao(publico)}</p>}</div><TabelaExposicoes tabela={tabela} /></> : <><IconeSolucao nome={icone} /><h3>{titulo}</h3><p>{texto}</p>{publico && <p className="solucao-publico"><span className="solucao-rotulo">{t("Aplicações", "Applications")}</span>{itensSolucao(publico)}</p>}{decisores && <p className="solucao-decisores"><span className="solucao-rotulo">{t("Soluções irbroker", "irbroker solutions")}</span>{itensSolucao(decisores)}</p>}</>}</li>; })}</ul></Editorial></div></section>}
    <section className="section wrap signals-section"><div className="signals-grid"><div><Editorial label={t("Sinais de que é hora de revisar", "Signs it is time to review")}><ul className="signals-list">{vertical.signals.map(signal => <li key={signal}>{signal}</li>)}</ul></Editorial><p className="acceptance-note">{vertical.acceptance ?? acceptanceNote}</p></div><img className="signals-foto" src={media[vertical.imageKey].src} srcSet={srcset(media[vertical.imageKey].src)} sizes="(max-width: 767px) 100vw, 40vw" alt={alt(vertical.imageKey)} width={media[vertical.imageKey].width} height={media[vertical.imageKey].height} loading="lazy" /></div></section>
    {vertical.faq && <section className="section wrap faq-section"><Editorial label={t("Perguntas frequentes", "Frequently asked questions")}><div className="faq-list">{vertical.faq.map(([pergunta, resposta]) => <details key={pergunta}><summary>{pergunta}</summary><p>{resposta}</p></details>)}</div></Editorial></section>}
    {guides.some(guia => guia.frente === vertical.name) && <section className="section wrap guias-tema"><Editorial label={t("Guias sobre o tema", "Guides on this topic")}><ul>{guides.filter(guia => guia.frente === vertical.name).map(guia => <li key={guia.slug}><a href={l(guia.slug)}><img className="guia-tema-foto" src={guia.imagem.src} srcSet={srcset(guia.imagem.src, 1280)} sizes="(max-width: 767px) 100vw, 320px" alt={guia.imagem.alt} width="1280" height="800" loading="lazy" /><strong>{guia.titulo}</strong><span>{guia.linhaFina}</span></a></li>)}</ul></Editorial></section>}
    <FrontRadar front={vertical.name} />
  </div>;
}

// Lista "A · B · C": cada item fica inteiro na quebra de linha (08/12).
function itensSolucao(lista: string) {
  return lista.split(" · ").map((item, i) => <Fragment key={item}>{i > 0 && " · "}<span className="solucao-item">{item}</span></Fragment>);
}

// Tabela dos slides 7–9: exposições à esquerda, solução irbroker à direita; um grupo (Property) ocupa várias linhas.
function TabelaExposicoes({ tabela }: { tabela: TabelaFrente }) {
  const { t } = useI18n();
  return <div className="exposicoes">
    <table>
      <thead><tr><th scope="col">{t("Principais exposições", "Main exposures")}</th><th scope="col">{t("Soluções irbroker", "irbroker solutions")}</th></tr></thead>
      <tbody>{tabela.linhas.map(([exposicoes, solucao]) => <tr key={solucao} className={exposicoes.length > 1 ? 'exposicoes-grupo' : undefined}><td>{exposicoes.length > 1 ? <ul>{exposicoes.map(item => <li key={item}>{item}</li>)}</ul> : exposicoes[0]}</td><td>{solucao}</td></tr>)}</tbody>
    </table>
    <p className="exposicoes-nota">{tabela.nota}</p>
  </div>;
}
