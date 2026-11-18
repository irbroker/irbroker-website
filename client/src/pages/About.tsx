import { Breadcrumb } from '../components/SiteLayout';
import AnimatedHeading from '../components/AnimatedHeading';
import MethodSteps from '../components/MethodSteps';
import Projeto365 from '../components/Projeto365';
import LinhaTempo from '../components/LinhaTempo';
import Revelar from '../components/Revelar';
import IconeSolucao from '../components/IconeSolucao';
import { media } from '../data/media';
import { srcset } from '../data/variantes';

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
  { quando: 'O começo', nome: 'Real Estate', texto: 'A irbroker nasce para atender o mercado imobiliário, com uma forma consultiva, ética e transparente de fazer negócio.', icone: 'predio', cor: 'var(--teal)', tipo: 'irbroker', href: '/real-estate', itens: ['Garantias contratuais', 'Property e lajes comerciais', 'Responsabilidade civil'] },
  { quando: 'Depois', nome: 'Riscos Corporativos', texto: 'Identificamos as lacunas do mercado corporativo e constituímos a unidade Riscos Corporativos.', icone: 'balanca', cor: 'var(--teal)', tipo: 'irbroker', href: '/corporate', itens: ['Seguro garantia', 'Patrimonial e property', 'Linhas financeiras: D&O, E&O e cyber', 'Responsabilidade civil', 'Demais produtos'] },
  { quando: 'Depois', nome: 'Comex Broker', texto: 'Criamos a Comex Broker para atender às necessidades do transporte de cargas, internacional e nacional.', icone: 'navio', cor: 'var(--comex-gold)', tipo: 'Empresa do grupo', href: '/comex-broker' },
  { quando: 'Hoje', nome: 'WellCare Broker', texto: 'Com a WellCare Broker, o grupo passa a cuidar também de saúde e benefícios.', icone: 'saude', cor: 'var(--wellcare-blue)', tipo: 'Empresa do grupo', href: '/wellcare' },
] as const;

// Diferenciais (Denys, 17/11), cada um com um elemento visual ligado ao que diz (18/11).
const diferenciais = [
  { titulo: 'Consultoria transparente', texto: 'Nosso foco vai além da venda de apólices: explicamos cada cobertura e comparamos as opções para você decidir com segurança.', icone: 'certificado' },
  { titulo: 'Presença estratégica', texto: 'Com escritórios em São Bernardo do Campo e na Faria Lima, estamos perto dos principais polos empresariais de São Paulo.', icone: 'predio', locais: ['São Bernardo do Campo', 'Faria Lima, São Paulo'] },
  { titulo: 'Relacionamento de longo prazo', texto: 'A taxa de renovação reflete o compromisso com o atendimento e a confiança construída com cada cliente.', destaque: '95%', legenda: 'de renovação' },
] as const;

// Valores do documento institucional do Denys (17/11), resumidos para caber na página.
const valores = [
  ['Inovação', 'Novas soluções e tecnologias para o que o mercado precisa.'],
  ['Integridade', 'Transparência, honestidade e ética em todas as relações.'],
  ['Excelência', 'Melhoria contínua em produtos, serviços e processos.'],
  ['Colaboração', 'Trabalho em equipe, com respeito e diversidade.'],
  ['Compromisso com o cliente', 'As necessidades do cliente em primeiro lugar.'],
];


export default function About() {
  return <>
    <section className="photo-hero vertical-hero about-hero photo-about"><img className="hero-photo" src={media.about.src} srcSet={srcset(media.about.src)} sizes="100vw" alt="" aria-hidden="true" width={media.about.width} height={media.about.height} fetchPriority="high" /><div className="hero-shade" aria-hidden="true" /><p className="photo-credit">Foto: <a href="https://commons.wikimedia.org/wiki/File:Avenida_Brigadeiro_Faria_Lima6.jpg" target="_blank" rel="noopener noreferrer">Agent010</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.pt-br" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a></p><div className="wrap hero-content"><Breadcrumb className="hero-kicker" items={[{ label: 'Sobre' }]} /><h1>Corretora consultiva de seguros e benefícios para empresas.</h1></div></section>
    {/* 18/11: Quem somos enxuto + números; história em linha do tempo; especialidades numa seção própria, em cartões. Textos do Denys mantidos. */}
    <section className="section wrap about-intro">
      <h2 className="about-title">Quem somos</h2>
      <div className="about-intro-body">
        <p className="large-body">A irbroker é uma corretora de seguros para empresas. Nossa estrutura técnica é formada por profissionais com vivência no mercado segurador, e cada unidade e empresa do grupo conta com especialistas para estruturar a solução no seu campo de atuação.</p>
        <dl className="about-numeros">{NUMEROS.map(([valor, legenda]) => <div key={legenda}><dt>{valor}</dt><dd>{legenda}</dd></div>)}</dl>
      </div>
    </section>
    <section id="historia" className="section wrap about-historia">
      <h2 className="about-title">Nossa história</h2>
      <LinhaTempo etapas={[...HISTORIA]} />
      <p className="linha-tempo-fecho">Tecnologia e inovação nos movem, sem perder a solidez e a tradição. Isso é o Grupo irbroker.</p>
    </section>
    <MethodSteps titulo="Nossa metodologia." />
    <section className="section wrap about-diferenciais">
      <AnimatedHeading>Nossos diferenciais.</AnimatedHeading>
      <Revelar className="about-diferenciais-grid">{diferenciais.map(d => <article key={d.titulo} className="diferencial">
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
      <article><h2 className="about-values-label">Missão</h2><p className="about-values-text">Proteger o patrimônio e a continuidade dos negócios dos nossos clientes com soluções personalizadas em gestão de riscos e seguros corporativos.</p></article>
      <article><h2 className="about-values-label">Visão</h2><p className="about-values-text">Ser referência nacional em corretagem de seguros corporativos e de saúde e benefícios, reconhecida pela excelência técnica e pelo relacionamento consultivo de longo prazo.</p></article>
      <article className="about-valores"><h2 className="about-values-label">Valores</h2><ul>{valores.map(([nome, texto]) => <li key={nome}><strong>{nome}</strong><span>{texto}</span></li>)}</ul></article>
    </div></section>
    <div id="sustentabilidade"><Projeto365 /></div>
  </>;
}

function PinoIcone() {
  return <svg className="diferencial-pino" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" focusable="false"><path d="M12 21.5s7-6.7 7-12.2a7 7 0 0 0-14 0c0 5.5 7 12.2 7 12.2Z" /><circle cx="12" cy="9.3" r="2.4" /></svg>;
}
