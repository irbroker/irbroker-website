import { Breadcrumb } from '../components/SiteLayout';
import LinhaTempo from '../components/LinhaTempo';
import { media } from '../data/media';
import { srcset } from '../data/variantes';
import { useI18n } from '../i18n';

// História em etapas, do texto do Denys (17/11); sem datas, que não foram informadas.
const HISTORIA = [
  { nome: 'Real Estate', texto: 'A irbroker nasce para atender o mercado imobiliário, com uma forma consultiva, ética e transparente de fazer negócio.', cor: 'var(--teal)', href: '/real-estate' },
  { nome: 'Riscos Corporativos', texto: 'Identificamos as lacunas do mercado corporativo e constituímos a unidade Riscos Corporativos.', cor: 'var(--teal)', href: '/corporate' },
  { nome: 'Comex Broker', texto: 'Criamos a Comex Broker para atender às necessidades do transporte de cargas, internacional e nacional.', cor: 'var(--comex-gold)', href: '/comex-broker' },
  { nome: 'WellCare Broker', texto: 'Com a WellCare Broker, o grupo passa a cuidar também de saúde e benefícios.', cor: 'var(--wellcare-blue)', href: '/wellcare' },
] as const;

const HISTORIA_EN = [
  { nome: 'Real Estate', texto: 'irbroker was founded to serve the real estate market, with a consultative, ethical and transparent way of doing business.', cor: 'var(--teal)', href: '/real-estate' },
  { nome: 'Corporate Risks', texto: 'We identified the gaps in the corporate market and established the Corporate Risks unit.', cor: 'var(--teal)', href: '/corporate' },
  { nome: 'Comex Broker', texto: 'We created Comex Broker to meet the needs of cargo transportation, international and domestic.', cor: 'var(--comex-gold)', href: '/comex-broker' },
  { nome: 'WellCare Broker', texto: 'With WellCare Broker, the group also covers health and benefits.', cor: 'var(--wellcare-blue)', href: '/wellcare' },
] as const;


export default function About() {
  const { t, l } = useI18n();
  const historia = t<readonly (typeof HISTORIA[number] | typeof HISTORIA_EN[number])[]>(HISTORIA, HISTORIA_EN).map(etapa => ({ ...etapa, href: l(etapa.href) }));
  // 08/12 (revisão da página, usuário: "fazer"): sem o que repete a Home (números, Metodologia, Projeto 365, diferenciais), sem Valores;
  // topo com o 1º parágrafo do Quem somos (v19); crédito da foto na janela "Créditos das imagens" do rodapé.
  return <>
    <section className="photo-hero vertical-hero about-hero photo-about"><img className="hero-photo" src={media.about.src} srcSet={srcset(media.about.src)} sizes="100vw" alt="" aria-hidden="true" width={media.about.width} height={media.about.height} fetchPriority="high" /><div className="hero-shade" aria-hidden="true" /><div className="wrap hero-content"><Breadcrumb className="hero-kicker" items={[{ label: t('Sobre', 'About') }]} /><h1>{t('Proteção para além das apólices.', 'Protection beyond policies.')}</h1><p className="hero-description">{t(<>A irbroker é uma corretora especializada em <strong>Real Estate &amp; Corporate Risk</strong>, dedicada a proteger o patrimônio, as operações, as responsabilidades e os resultados das empresas.</>, <>irbroker is an insurance broker specialized in <strong>Real Estate &amp; Corporate Risk</strong>, dedicated to protecting companies' assets, operations, liabilities and results.</>)}</p></div></section>
    {/* 18/11: Quem somos enxuto + números; história em linha do tempo; especialidades numa seção própria, em cartões. Textos do Denys mantidos. */}
    <section className="section wrap about-intro">
      {/* Rodada 2 de 08/12 (item 28g): slide 2 do institucional v19, palavra por palavra. */}
      <h2 className="about-title">{t('Quem somos', 'Who we are')}</h2>
      <div className="about-intro-body">
        <div className="about-quem-somos-texto">
          <p>{t('Atuamos ao lado de organizações que precisam tomar decisões estratégicas, preservar valor e sustentar seu crescimento em um ambiente de negócios desafiador e complexo.', 'We work alongside organizations that need to make strategic decisions, preserve value and sustain their growth in a challenging and complex business environment.')}</p>
          <p>{t('Para isso, combinamos conhecimento técnico, visão consultiva e forte articulação com o mercado segurador, transformando exposições e incertezas em estratégias de proteção alinhadas aos objetivos de cada negócio.', 'To do so, we combine technical knowledge, a consultative approach and strong ties with the insurance market, turning exposures and uncertainties into protection strategies aligned with the objectives of each business.')}</p>
          <p>{t('Mais do que intermediar apólices, apoiamos nossos clientes na construção de uma estrutura de gestão de riscos que fortalece a continuidade operacional, a governança e a capacidade de crescimento de longo prazo.', 'More than brokering policies, we support our clients in building a risk management structure that strengthens operational continuity, governance and long-term growth capacity.')}</p>
        </div>
      </div>
    </section>
    <section id="historia" className="section wrap about-historia">
      <h2 className="about-title">{t('Nossa história', 'Our history')}</h2>
      <LinhaTempo etapas={historia} />
      <p className="linha-tempo-fecho">{t('Tecnologia e inovação nos movem, sem perder a solidez e a tradição. Isso é o Grupo irbroker.', 'Technology and innovation drive us, without losing solidity and tradition. This is the irbroker Group.')}</p>
    </section>
    {/* Missão e visão em faixa escura, frase grande, sem ícones (12/11). Texto refeito em 12/11 a partir do conteúdo do site, sem citar sinistro (pedido do usuário). */}
    <section id="valores" className="about-values"><div className="wrap about-values-grid">
      <article><h2 className="about-values-label">{t('Missão', 'Mission')}</h2><p className="about-values-text">{t('Proteger o patrimônio e a continuidade dos negócios dos nossos clientes com soluções personalizadas em gestão de riscos e seguros corporativos.', "To protect our clients' assets and business continuity with tailored risk management and corporate insurance solutions.")}</p></article>
      <article><h2 className="about-values-label">{t('Visão', 'Vision')}</h2><p className="about-values-text">{t('Ser referência nacional em corretagem de seguros, reconhecida pela excelência técnica e pelo relacionamento consultivo de longo prazo.', 'To be a national benchmark in insurance brokerage, recognized for technical excellence and long-term consultative relationships.')}</p></article>
    </div></section>
  </>;
}

