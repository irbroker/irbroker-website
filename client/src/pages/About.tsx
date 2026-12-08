import { Breadcrumb } from '../components/SiteLayout';
import AnimatedHeading from '../components/AnimatedHeading';
import MethodSteps from '../components/MethodSteps';
import Projeto365 from '../components/Projeto365';
import LinhaTempo from '../components/LinhaTempo';
import Revelar from '../components/Revelar';
import IconeSolucao from '../components/IconeSolucao';
import { media } from '../data/media';
import { srcset } from '../data/variantes';
import { useI18n } from '../i18n';

// Números já aprovados no site (Denys, 16/11; usuário, 11/11).
// 18/11: cada número aparece uma vez na página (os 95% ficam em Diferenciais; seguradoras e anos saíram do texto).
const NUMEROS = [
  ['+R$ 15 bi', 'em patrimônio segurado'],
  ['+R$ 700 mi', 'em garantias'],
  ['+20', 'seguradoras e resseguradoras parceiras'],
  ['+20 anos', 'de mercado dos profissionais'],
];

// História em etapas, do texto do Denys (17/11); sem datas, que não foram informadas.
const HISTORIA = [
  { nome: 'Real Estate', texto: 'A irbroker nasce para atender o mercado imobiliário, com uma forma consultiva, ética e transparente de fazer negócio.', icone: 'predio', cor: 'var(--teal)', href: '/real-estate', itens: ['Garantias contratuais e financeiras', 'Property e lajes comerciais', 'Responsabilidade civil'] },
  { nome: 'Riscos Corporativos', texto: 'Identificamos as lacunas do mercado corporativo e constituímos a unidade Riscos Corporativos.', icone: 'balanca', cor: 'var(--teal)', href: '/corporate', itens: ['Seguro Garantia', 'Patrimonial e Property', 'D&O, E&O e Cyber', 'Responsabilidade Civil', 'Demais Produtos'] },
  { nome: 'Comex Broker', texto: 'Criamos a Comex Broker para atender às necessidades do transporte de cargas, internacional e nacional.', icone: 'navio', cor: 'var(--comex-gold)', href: '/comex-broker' },
  { nome: 'WellCare Broker', texto: 'Com a WellCare Broker, o grupo passa a cuidar também de saúde e benefícios.', icone: 'saude', cor: 'var(--wellcare-blue)', href: '/wellcare' },
] as const;

// Diferenciais (Denys, 17/11), cada um com um elemento visual ligado ao que diz (18/11).
const diferenciais = [
  { titulo: 'Consultoria transparente', texto: 'Nosso foco vai além da venda de apólices: explicamos cada cobertura e comparamos as opções para você decidir com segurança.', icone: 'certificado' },
  { titulo: 'Presença estratégica', texto: 'Com escritórios em São Bernardo do Campo e na Faria Lima, estamos perto dos principais polos empresariais de São Paulo.', icone: 'predio', locais: ['São Bernardo do Campo', 'Faria Lima, São Paulo'] },
  { titulo: 'Relacionamento de longo prazo', texto: 'A taxa de renovação reflete o compromisso com o atendimento e a confiança construída com cada cliente.', destaque: '95%', legenda: 'de renovação' },
] as const;

// Valores do documento institucional do Denys (17/11), resumidos para caber na página.
const NUMEROS_EN = [
  ['+R$ 15 bn', 'in insured assets'],
  ['+R$ 700 m', 'in guarantees'],
  ['+20', 'partner insurers and reinsurers'],
  ['+20 years', "of our professionals' market experience"],
];

const HISTORIA_EN = [
  { nome: 'Real Estate', texto: 'irbroker was founded to serve the real estate market, with a consultative, ethical and transparent way of doing business.', icone: 'predio', cor: 'var(--teal)', href: '/real-estate', itens: ['Contract and financial guarantees', 'Property and commercial office floors', 'Liability'] },
  { nome: 'Corporate Risks', texto: 'We identified the gaps in the corporate market and established the Corporate Risks unit.', icone: 'balanca', cor: 'var(--teal)', href: '/corporate', itens: ['Surety Bonds', 'Property', 'D&O, E&O and Cyber', 'Liability', 'Other Lines'] },
  { nome: 'Comex Broker', texto: 'We created Comex Broker to meet the needs of cargo transportation, international and domestic.', icone: 'navio', cor: 'var(--comex-gold)', href: '/comex-broker' },
  { nome: 'WellCare Broker', texto: 'With WellCare Broker, the group also covers health and benefits.', icone: 'saude', cor: 'var(--wellcare-blue)', href: '/wellcare' },
] as const;

const diferenciaisEn = [
  { titulo: 'Transparent advice', texto: 'Our focus goes beyond selling policies: we explain every coverage and compare the options so you can decide with confidence.', icone: 'certificado' },
  { titulo: 'Strategic presence', texto: "With offices in São Bernardo do Campo and Faria Lima, we are close to São Paulo's main business hubs.", icone: 'predio', locais: ['São Bernardo do Campo', 'Faria Lima, São Paulo'] },
  { titulo: 'Long-term relationships', texto: 'Our renewal rate reflects our commitment to service and the trust built with each client.', destaque: '95%', legenda: 'renewal rate' },
] as const;

const valoresEn = [
  ['Innovation', 'New solutions and technologies for what the market needs.'],
  ['Integrity', 'Transparency, honesty and ethics in every relationship.'],
  ['Excellence', 'Continuous improvement in products, services and processes.'],
  ['Collaboration', 'Teamwork, with respect and diversity.'],
  ['Client commitment', "The client's needs come first."],
];

const valores = [
  ['Inovação', 'Novas soluções e tecnologias para o que o mercado precisa.'],
  ['Integridade', 'Transparência, honestidade e ética em todas as relações.'],
  ['Excelência', 'Melhoria contínua em produtos, serviços e processos.'],
  ['Colaboração', 'Trabalho em equipe, com respeito e diversidade.'],
  ['Compromisso com o cliente', 'As necessidades do cliente em primeiro lugar.'],
];


export default function About() {
  const { t, l } = useI18n();
  const numeros = t(NUMEROS, NUMEROS_EN);
  const historia = t<readonly (typeof HISTORIA[number] | typeof HISTORIA_EN[number])[]>(HISTORIA, HISTORIA_EN).map(etapa => ({ ...etapa, href: l(etapa.href) }));
  const difs = t<readonly (typeof diferenciais[number] | typeof diferenciaisEn[number])[]>(diferenciais, diferenciaisEn);
  return <>
    <section className="photo-hero vertical-hero about-hero photo-about"><img className="hero-photo" src={media.about.src} srcSet={srcset(media.about.src)} sizes="100vw" alt="" aria-hidden="true" width={media.about.width} height={media.about.height} fetchPriority="high" /><div className="hero-shade" aria-hidden="true" /><p className="photo-credit">{t('Foto: ', 'Photo: ')}<a href="https://commons.wikimedia.org/wiki/File:Avenida_Brigadeiro_Faria_Lima6.jpg" target="_blank" rel="noopener noreferrer">Agent010</a>, <a href={t('https://creativecommons.org/licenses/by-sa/4.0/deed.pt-br', 'https://creativecommons.org/licenses/by-sa/4.0/deed.en')} target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a></p><div className="wrap hero-content"><Breadcrumb className="hero-kicker" items={[{ label: t('Sobre', 'About') }]} /><h1>{t('Corretora consultiva de seguros e benefícios para empresas.', 'Consultative insurance and benefits broker for companies.')}</h1></div></section>
    {/* 18/11: Quem somos enxuto + números; história em linha do tempo; especialidades numa seção própria, em cartões. Textos do Denys mantidos. */}
    <section className="section wrap about-intro">
      <h2 className="about-title">{t('Quem somos', 'Who we are')}</h2>
      <div className="about-intro-body">
        <p className="large-body">{t('A irbroker é uma corretora de seguros para empresas. Nossa estrutura técnica é formada por profissionais com vivência no mercado segurador, e cada unidade e empresa do grupo conta com especialistas para estruturar a solução no seu campo de atuação.', 'irbroker is an insurance broker for companies. Our technical team is made up of professionals with deep experience in the insurance market, and each unit and group company has specialists to structure the solution in its field.')}</p>
        <dl className="about-numeros">{numeros.map(([valor, legenda]) => <div key={legenda}><dt>{valor}</dt><dd>{legenda}</dd></div>)}</dl>
      </div>
    </section>
    <section id="historia" className="section wrap about-historia">
      <h2 className="about-title">{t('Nossa história', 'Our history')}</h2>
      <LinhaTempo etapas={historia} />
      <p className="linha-tempo-fecho">{t('Tecnologia e inovação nos movem, sem perder a solidez e a tradição. Isso é o Grupo irbroker.', 'Technology and innovation drive us, without losing solidity and tradition. This is the irbroker Group.')}</p>
    </section>
    <MethodSteps titulo={t('Nossa metodologia.', 'Our methodology.')} />
    <section className="section wrap about-diferenciais">
      <AnimatedHeading>{t('Nossos diferenciais.', 'What sets us apart.')}</AnimatedHeading>
      <Revelar className="about-diferenciais-grid">{difs.map(d => <article key={d.titulo} className="diferencial">
        <div className="diferencial-visual" aria-hidden={'destaque' in d ? undefined : true}>
          {'destaque' in d ? <p className="diferencial-numero"><strong>{d.destaque}</strong><span>{d.legenda}</span></p> : <IconeSolucao nome={d.icone} />}
        </div>
        <h3>{d.titulo}</h3>
        <p>{d.texto}</p>
        {'locais' in d && <ul className="diferencial-locais">{d.locais.map(local => <li key={local}><PinoIcone />{local}</li>)}</ul>}
      </article>)}</Revelar>
    </section>
    {/* Missão e visão em faixa escura, frase grande, sem ícones (12/11). Texto refeito em 12/11 a partir do conteúdo do site, sem citar sinistro (pedido do usuário). */}
    <section id="valores" className="about-values"><div className="wrap about-values-grid">
      <article><h2 className="about-values-label">{t('Missão', 'Mission')}</h2><p className="about-values-text">{t('Proteger o patrimônio e a continuidade dos negócios dos nossos clientes com soluções personalizadas em gestão de riscos e seguros corporativos.', "To protect our clients' assets and business continuity with tailored risk management and corporate insurance solutions.")}</p></article>
      <article><h2 className="about-values-label">{t('Visão', 'Vision')}</h2><p className="about-values-text">{t('Ser referência nacional em corretagem de seguros corporativos e de saúde e benefícios, reconhecida pela excelência técnica e pelo relacionamento consultivo de longo prazo.', 'To be a national benchmark in corporate insurance and health and benefits brokerage, recognized for technical excellence and long-term consultative relationships.')}</p></article>
      <article className="about-valores"><h2 className="about-values-label">{t('Valores', 'Values')}</h2><ul>{t(valores, valoresEn).map(([nome, texto]) => <li key={nome}><strong>{nome}</strong><span>{texto}</span></li>)}</ul></article>
    </div></section>
    <div id="sustentabilidade"><Projeto365 /></div>
  </>;
}

function PinoIcone() {
  return <svg className="diferencial-pino" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" focusable="false"><path d="M12 21.5s7-6.7 7-12.2a7 7 0 0 0-14 0c0 5.5 7 12.2 7 12.2Z" /><circle cx="12" cy="9.3" r="2.4" /></svg>;
}
