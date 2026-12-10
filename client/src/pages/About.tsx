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


// Valores sugeridos pela Paula (09/12), palavra por palavra.
const VALORES: [string, string][] = [
  ['Integridade', 'Atuamos com ética, transparência e responsabilidade, fortalecendo relações de confiança com clientes, parceiros e colaboradores.'],
  ['Excelência', 'Buscamos os mais altos padrões de qualidade técnica, serviço e gestão, promovendo a melhoria contínua em tudo o que fazemos.'],
  ['Inovação', 'Transformamos conhecimento, tecnologia e dados em soluções que ampliam a proteção, a eficiência e a competitividade de nossos clientes.'],
  ['Colaboração', 'Valorizamos o trabalho em equipe, a diversidade de perspectivas e a construção conjunta de soluções que geram resultados sustentáveis.'],
  ['Compromisso com o Cliente', 'Colocamos as necessidades e objetivos de nossos clientes no centro de nossas decisões, atuando de forma próxima, consultiva e orientada a resultados.'],
  ['Conhecimento e Desenvolvimento', 'Investimos continuamente na evolução de nossas pessoas, fortalecendo a capacidade técnica, a inovação e a geração de valor para o mercado.'],
];
const VALORES_EN: [string, string][] = [
  ['Integrity', 'We act with ethics, transparency and responsibility, strengthening relationships of trust with clients, partners and employees.'],
  ['Excellence', 'We pursue the highest standards of technical quality, service and management, promoting continuous improvement in everything we do.'],
  ['Innovation', "We turn knowledge, technology and data into solutions that expand our clients' protection, efficiency and competitiveness."],
  ['Collaboration', 'We value teamwork, diverse perspectives and building solutions together that deliver sustainable results.'],
  ['Client commitment', "We put our clients' needs and goals at the center of our decisions, working closely, consultatively and with a focus on results."],
  ['Knowledge and development', 'We continuously invest in our people, strengthening technical capability, innovation and value creation for the market.'],
];

export default function About() {
  const { t, l } = useI18n();
  const historia = t<readonly (typeof HISTORIA[number] | typeof HISTORIA_EN[number])[]>(HISTORIA, HISTORIA_EN).map(etapa => ({ ...etapa, href: l(etapa.href) }));
  // 08/12 (usuário: "sim" para tirar redundâncias): a frase "A irbroker é uma corretora especializada..." fica só na Home; o topo usa
  // "Atuamos ao lado..."; sai "Mais do que intermediar apólices" (repete o título) e a Missão (repete a frase da irbroker).
  // 08/12 (revisão da página, usuário: "fazer"): sem o que repete a Home (números, Metodologia, Projeto 365, diferenciais), sem Valores;
  // topo com o 1º parágrafo do Quem somos (v19); crédito da foto na janela "Créditos das imagens" do rodapé.
  return <>
    <section className="photo-hero vertical-hero about-hero photo-about"><img className="hero-photo" src={media.about.src} srcSet={srcset(media.about.src)} sizes="100vw" alt="" aria-hidden="true" width={media.about.width} height={media.about.height} fetchPriority="high" /><div className="hero-shade" aria-hidden="true" /><div className="wrap hero-content"><Breadcrumb className="hero-kicker" items={[{ label: t('Quem somos', 'About us') }]} /><h1>{t('Proteção para além das apólices.', 'Protection beyond policies.')}</h1><p className="hero-description">{t('Atuamos ao lado de organizações que precisam tomar decisões estratégicas, preservar valor e sustentar seu crescimento em um ambiente de negócios desafiador e complexo.', 'We work alongside organizations that need to make strategic decisions, preserve value and sustain their growth in a challenging and complex business environment.')}</p><p className="hero-description hero-description-2">{t('Para isso, combinamos conhecimento técnico, visão consultiva e forte articulação com o mercado segurador, transformando exposições e incertezas em estratégias de proteção alinhadas aos objetivos de cada negócio.', 'To do so, we combine technical knowledge, a consultative approach and strong ties with the insurance market, turning exposures and uncertainties into protection strategies aligned with the objectives of each business.')}</p></div></section>
    <section id="historia" className="section wrap about-historia">
      <h2 className="about-title">{t('Nossa história', 'Our history')}</h2>
      <LinhaTempo etapas={historia} />
      <p className="linha-tempo-fecho">{t('Tecnologia e inovação nos movem, sem perder a solidez e a tradição. Isso é o grupo irbroker.', 'Technology and innovation drive us, without losing solidity and tradition. This is the irbroker Group.')}</p>
    </section>
    {/* Missão e visão em faixa escura, frase grande, sem ícones (12/11). Texto refeito em 12/11 a partir do conteúdo do site, sem citar sinistro (pedido do usuário). */}
    {/* 09/12: Missão e Valores da Paula ("texto mais corporativo"); Visão do Denys (19:57). Usuário: "a visão mantém a que o Denys pediu, segue a sugestão da Paula". */}
    <section id="valores" className="about-values"><div className="wrap about-values-grid">
      <article><h2 className="about-values-label">{t('Missão', 'Mission')}</h2><p className="about-values-text">{t('Proteger o patrimônio, as operações e a continuidade dos negócios de nossos clientes por meio de soluções estratégicas em gestão de riscos, seguros corporativos e inteligência para tomada de decisão.', "To protect our clients' assets, operations and business continuity through strategic solutions in risk management, corporate insurance and decision-making intelligence.")}</p></article>
      <article><h2 className="about-values-label">{t('Visão', 'Vision')}</h2><p className="about-values-text">{t('Ser a referência em seguros para Real\u00a0Estate\u00a0&\u00a0Riscos\u00a0Corporativos no Brasil: a primeira escolha de investidores imobiliários e de líderes de empresas com operações complexas, reconhecida pela visão estratégica e por relacionamentos duradouros.', 'To be the benchmark in Real\u00a0Estate\u00a0&\u00a0Corporate\u00a0Risk insurance in Brazil: the first choice of real estate investors and leaders of companies with complex operations, recognized for strategic vision and lasting relationships.')}</p></article>
      <article className="about-valores"><h2 className="about-values-label">{t('Valores', 'Values')}</h2><ul>{t(VALORES, VALORES_EN).map(([nome, texto]) => <li key={nome}><strong>{nome}</strong><span>{texto}</span></li>)}</ul></article>
    </div></section>
  </>;
}

