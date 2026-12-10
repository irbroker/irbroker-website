import { Fragment, useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Hero } from '../components/Photography';
import { Button, Editorial } from '../components/SiteLayout';
import { comexV29, exposicoesV19, tabelaDaLinha, wellcareV33, type AbaSolucao, type TabelaFrente, type Vertical } from '../data/content';
import { comexV29En, exposicoesV19En, wellcareV33En } from '../data/content.en';
import { useDados } from '../data/idioma';
import { useI18n } from '../i18n';
import { FrontRadar } from '../components/Radar';
import IconeSolucao from '../components/IconeSolucao';
import { srcset } from '../data/variantes';

export default function VerticalPage({ vertical }: { vertical: Vertical }) {
  const { t, l } = useI18n();
  const { guides } = useDados();
  const bridge = vertical.bridge;
  // 08/12 (item 31): nas páginas da irbroker cada frente traz a tabela exposição → solução da v19; a linha de aplicação é a da página.
  const tabelas = bridge ? undefined : t(exposicoesV19, exposicoesV19En);
  const linha = vertical.slug === 'real-estate' ? 'Real Estate' : 'Corporate';
  // 08/12, item 50: a página Comex segue o institucional v29 (tecnologia, rota, perfis em abas, números e diagnóstico).
  // 08/12, item 56: a WellCare segue o institucional v33 (soluções dos slides 4–7 em abas).
  const ponte = bridge === 'comex' ? t(comexV29, comexV29En).perfis : bridge === 'wellcare' ? t(wellcareV33, wellcareV33En) : undefined;
  const abas: AbaSolucao[] | undefined = ponte ? ponte.abas : tabelas && vertical.solutions.filter(([titulo]) => tabelas[titulo]).map(([titulo, frase, icone, publico], i) => ({
    titulo, frase: TITULOS_FRENTES[vertical.slug]?.[i] ? t(...TITULOS_FRENTES[vertical.slug][i]) : frase, textos: TITULOS_FRENTES[vertical.slug]?.[i] ? [frase] : undefined, icone, foto: vertical.slug === 'corporate' && i === 0 ? 'frente-garantias-corporate' : FOTOS_FRENTES[i], tabela: tabelaDaLinha(tabelas[titulo], vertical.slug, i),
    aplicacoes: publico ? [`${t('Aplicações', 'Applications')} · ${linha}`, publico] : undefined,
  }));
  const cta = bridge ? t(`Falar com a ${vertical.name}`, `Talk to ${vertical.name}`) : t(`Falar sobre ${vertical.name}`, `Talk about ${vertical.name}`); // mesmo rótulo do convite no fim da página (18/11)
  const guiasTema = <section className="section wrap guias-tema"><Editorial label={t("Guias sobre o tema", "Guides on this topic")}><ul>{guides.filter(guia => guia.frente === vertical.name).map(guia => <li key={guia.slug}><a href={l(guia.slug)}><img className="guia-tema-foto" src={guia.imagem.src} srcSet={srcset(guia.imagem.src, 1280)} sizes="(max-width: 767px) 100vw, 320px" alt={guia.imagem.alt} width="1280" height="800" loading="lazy" /><strong>{guia.titulo}</strong><span>{guia.linhaFina}</span></a></li>)}</ul></Editorial></section>;
  return <div className={`vertical-page ${bridge ? `theme-${bridge}` : ''}`}>
    <Hero image={vertical.imageKey} title={vertical.title} label={vertical.name} description={vertical.intro} className="vertical-hero" brand={bridge}><Button href={`/contato?frente=${encodeURIComponent(vertical.name)}`}>{cta}</Button></Hero>
    {vertical.introMais && <div className="wrap vertical-intro-mais"><p>{vertical.introMais}</p></div>}
    {!ponte && vertical.audience.length > 0 && <section className="section wrap audience-section"><Editorial label={t("Para quem é", "Who it is for")}><ul className="audience-list">{vertical.audience.map(item => <li key={item}>{item}</li>)}</ul></Editorial></section>}
    {vertical.solutions.length > 0 && (abas
      ? <SolucoesAbas abas={abas} rotulo={ponte ? ponte.rotulo : t('Nossas soluções', 'Our solutions')} cabecalho={ponte ? ponte.cabecalho : t('Soluções irbroker', 'irbroker solutions')} />
      : <section id="solucoes" className="section solutions-section"><div className="wrap"><Editorial label={t("Soluções", "Solutions")}><ul className="solution-grid">{vertical.solutions.map(([titulo, texto, icone, publico, decisores]) => <li key={titulo}><IconeSolucao nome={icone} /><h3>{titulo}</h3><p>{texto}</p>{publico && <p className="solucao-publico"><span className="solucao-rotulo">{t("Aplicações", "Applications")}</span>{itensSolucao(publico)}</p>}{decisores && <p className="solucao-decisores"><span className="solucao-rotulo">{t("Soluções irbroker", "irbroker solutions")}</span>{itensSolucao(decisores)}</p>}</li>)}</ul></Editorial></div></section>)}
    {/* 08/12, item 42 (usuário: "remover", "de onde estiver"): saiu a seção "Sinais de que é hora de revisar"; o aviso de aceitação foi para o fim de Soluções. */}
    {/* 08/12, item 49 (usuário: "remover de vez, olhar onde estiver e remover"): sem Perguntas frequentes. */}
    {guides.some(guia => guia.frente === vertical.name) && guiasTema}
    <FrontRadar front={vertical.name} />
  </div>;
}

// Lista "A · B · C": cada item fica inteiro na quebra de linha (08/12).
function itensSolucao(lista: string) {
  return lista.split(" · ").map((item, i) => <Fragment key={item}>{i > 0 && " · "}<span className="solucao-item">{item}</span></Fragment>);
}

// Tabela dos slides 7–9: exposições à esquerda, solução irbroker à direita; um grupo (Property) ocupa várias linhas.
// Comex (slide 7): a solução pode vir em lista, nome + linhas de detalhe.
function TabelaExposicoes({ tabela, cabecalho }: { tabela: TabelaFrente; cabecalho: string }) {
  const { t } = useI18n();
  // WellCare v33: cabeçalhos próprios; com uma coluna (ou nenhuma), só a coluna da solução.
  const colunas = tabela.colunas ?? [t("Principais exposições", "Main exposures"), cabecalho];
  const uma = colunas.length < 2;
  return <div className={`exposicoes${uma ? ' exposicoes-uma' : ''}`}>
    <table>
      {colunas.length > 0 && <thead><tr>{colunas.map(coluna => <th key={coluna} scope="col">{coluna}</th>)}</tr></thead>}
      <tbody>{tabela.linhas.map(([exposicoes, solucao]) => { const [nome, ...detalhes] = typeof solucao === 'string' ? [solucao] : solucao; return <tr key={nome} className={exposicoes.length > 1 ? 'exposicoes-grupo' : undefined}>{!uma && <td>{exposicoes.length > 1 ? <ul>{exposicoes.map(item => <li key={item}>{item}</li>)}</ul> : exposicoes[0]}</td>}<td>{nome}{detalhes.map(detalhe => <span key={detalhe} className="exposicoes-detalhe">{detalhe}</span>)}</td></tr>; })}</tbody>
    </table>
    {tabela.nota && <p className="exposicoes-nota">{tabela.nota}</p>}
  </div>;
}

// 08/12, item 43 (usuário: "precisamos melhorar", "podemos colocar as imagens da apresentação, mas quero algo bem profissional"):
// as 3 frentes dos slides 7–9 em abas; cada painel como o slide: foto alta, rótulo, frase-título, aplicações da página e tabela.
// Os 3 painéis ficam no HTML (só os inativos escondidos), para busca e leitores de tela.
// 09/12 (usuário: "aplicar"): título de cada aba próprio da página, só com os termos da linha "Aplicações" do v19;
// a frase geral do slide fica logo abaixo, menor. Ordem: Garantias, Patrimoniais, Financeiras. A validar com o Denys.
const TITULOS_FRENTES: Record<string, [string, string][]> = {
  corporate: [
    ['Garantias para contratos, fornecimento e demandas judiciais.', 'Guarantees for contracts, supply and litigation.'],
    ['Proteção para indústrias, centros de distribuição e escritórios.', 'Protection for industries, distribution centers and offices.'],
    ['Responsabilidades de quem presta serviços, produz e comercializa.', 'Liabilities for those who provide services, manufacture and sell.'],
  ],
  'real-estate': [
    ['Garantias para incorporação, construção e locação.', 'Guarantees for development, construction and leasing.'],
    ['Proteção para edifícios corporativos, condomínios logísticos e data centers.', 'Protection for corporate buildings, logistics parks and data centers.'], // N7 Denys 10/12
    ['Responsabilidades de proprietários, investidores e locadores.', 'Liabilities of owners, investors and landlords.'],
  ],
};

// 08/12 (A10): na página Corporate a aba Garantias usa 'frente-garantias-corporate' (contrato), para não repetir o guindaste do Real Estate.
const FOTOS_FRENTES = ['frente-garantias', 'frente-patrimoniais', 'frente-financeiras'];

// 08/12, item 50: genérico; a Comex passa os 3 perfis dos slides 5–7 (com textos de abertura e sem aplicações).
function SolucoesAbas({ abas: frentes, rotulo, cabecalho }: { abas: AbaSolucao[]; rotulo: string; cabecalho: string }) {
  const { t } = useI18n();
  const [ativa, setAtiva] = useState(0);
  const abas = useRef<(HTMLButtonElement | null)[]>([]);
  // 09/12 (usuário escolheu a opção 2: "quem entra no site não sabe que tem que clicar"): no computador as abas trocam
  // sozinhas, com uma barra de tempo na aba ativa (o fim da animação avança). Pausa com o mouse ou o foco na seção, para
  // de vez no primeiro clique/tecla, tem botão de pausa (WCAG 2.2.2) e não roda com movimento reduzido nem no celular.
  const lista = useRef<HTMLDivElement>(null);
  const [auto, setAuto] = useState(false);
  const [emTela, setEmTela] = useState(false);
  const [pausado, setPausado] = useState(false);
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 768px) and (prefers-reduced-motion: no-preference)').matches) return;
    setAuto(true);
    // Observa a fileira de abas (não a seção, que passa de 1.100px e raramente fica 40% visível): roda com as abas inteiras na tela.
    const el = lista.current;
    if (!el) return;
    const observador = new IntersectionObserver(([e]) => setEmTela(e.intersectionRatio >= 0.99), { threshold: [0, 0.99] });
    observador.observe(el);
    return () => observador.disconnect();
  }, []);
  const rodando = auto && emTela && !pausado;
  function escolher(i: number) {
    setAuto(false);
    setAtiva(i);
  }
  function teclas(evento: KeyboardEvent<HTMLDivElement>) {
    const destino = { ArrowRight: ativa + 1, ArrowLeft: ativa - 1, Home: 0, End: frentes.length - 1 }[evento.key];
    if (destino === undefined) return;
    evento.preventDefault();
    const nova = (destino + frentes.length) % frentes.length;
    escolher(nova);
    abas.current[nova]?.focus();
  }
  return <section id="solucoes" className={`section solutions-section solucoes-abas${auto ? ' is-auto' : ''}`} onMouseEnter={() => setPausado(true)} onMouseLeave={() => setPausado(false)} onFocus={() => setPausado(true)} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setPausado(false); }}>
    <div className="wrap">
      <div ref={lista} className="abas-frentes" role="tablist" aria-label={rotulo} onKeyDown={teclas}>
        {frentes.map(({ titulo, icone }, i) => <button key={titulo} ref={el => { abas.current[i] = el; }} type="button" role="tab" id={`aba-frente-${i}`} aria-selected={i === ativa} aria-controls={`painel-frente-${i}`} tabIndex={i === ativa ? 0 : -1} onClick={() => escolher(i)}><span className="aba-numero">{String(i + 1).padStart(2, '0')}</span><IconeSolucao nome={icone} /><span className="aba-nome">{titulo}</span>
          {auto && i === ativa && emTela && <span key={ativa} className="aba-tempo" aria-hidden="true" style={{ animationPlayState: rodando ? 'running' : 'paused' }} onAnimationEnd={() => setAtiva(a => (a + 1) % frentes.length)} />}
        </button>)}
      </div>
      {auto && <button type="button" className="abas-auto" onClick={() => setAuto(false)}>{t('Pausar troca automática', 'Pause auto-rotation')}</button>}
      {frentes.map(({ titulo, frase, foto, textos, aplicacoes, tabela }, i) => <div key={titulo} className="painel-frente" role="tabpanel" id={`painel-frente-${i}`} aria-labelledby={`aba-frente-${i}`} hidden={i !== ativa}>
        <div className="painel-foto"><img src={`/media/${foto}.webp`} srcSet={`/media/${foto}-480.webp 480w, /media/${foto}.webp 880w`} sizes="(max-width: 1023px) 100vw, 36vw" alt="" width="880" height="1100" loading="lazy" /></div>
        <div className="painel-texto">
          {/* 09/12 (usuário: "dá para melhorar?"): rótulo só com o nome da frente; "Nossas soluções" já está na aba. */}<p className="painel-rotulo">{titulo}</p>
          <h2>{frase}</h2>
          {textos?.map(texto => <p key={texto} className="painel-intro">{texto}</p>)}
          {aplicacoes && <p className="painel-aplicacoes"><span>{aplicacoes[0]}</span>{itensSolucao(aplicacoes[1])}</p>}
          {[tabela].flat().map((item, j) => <TabelaExposicoes key={j} tabela={item} cabecalho={cabecalho} />)}
        </div>
      </div>)}
    </div>
  </section>;
}
