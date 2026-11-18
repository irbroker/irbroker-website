import { Breadcrumb } from '../components/SiteLayout';
import AnimatedHeading from '../components/AnimatedHeading';
import ProcessDiagram from '../components/ProcessDiagram';
import MethodSteps from '../components/MethodSteps';
import Projeto365 from '../components/Projeto365';
import { media } from '../data/media';
import { verticals } from '../data/content';

// Quem somos: irbroker em cima (suas unidades), empresas do grupo embaixo; listas de produtos do Denys (17/11).
const escopo: Record<string, { texto: string; itens?: string[] }> = {
  corporate: { texto: 'Mercado corporativo: garantias, patrimônio, linhas financeiras e responsabilidade dos gestores.', itens: ['Seguro garantia', 'Patrimonial e property', 'Linhas financeiras: D&O, E&O e cyber', 'Responsabilidade civil', 'Demais produtos'] },
  'real-estate': { texto: 'Mercado imobiliário: garantias, patrimônio e responsabilidades.', itens: ['Garantias contratuais', 'Property e lajes comerciais', 'Responsabilidade civil'] },
  'comex-broker': { texto: 'Seguro de transporte de cargas, internacional e nacional.' },
  wellcare: { texto: 'Saúde, odonto, vida e benefícios para empresas e pessoas.' },
};
const grupos = [
  { rotulo: 'irbroker', slugs: ['corporate', 'real-estate'] },
  { rotulo: 'Empresas do Grupo irbroker', slugs: ['comex-broker', 'wellcare'] },
];

// Diferenciais (Denys, 17/11), adaptados do texto do imobiliário para o grupo todo.
const diferenciais = [
  ['Especialidade por atuação', 'Cada unidade de negócio e cada empresa do grupo tem profundo conhecimento das necessidades do seu setor.'],
  ['Consultoria transparente', 'Nosso foco vai além da venda de apólices: explicamos cada cobertura e comparamos as opções para você decidir com segurança.'],
  ['Presença estratégica', 'Com escritórios em São Bernardo do Campo e na Faria Lima, estamos perto dos principais polos empresariais de São Paulo.'],
  ['Relacionamento de longo prazo', 'A taxa de renovação de 95% reflete o compromisso com o atendimento e a confiança construída com cada cliente.'],
];

// Valores do documento institucional do Denys (17/11), resumidos para caber na página.
const valores = [
  ['Inovação', 'Novas soluções e tecnologias para o que o mercado precisa.'],
  ['Integridade', 'Transparência, honestidade e ética em todas as relações.'],
  ['Excelência', 'Melhoria contínua em produtos, serviços e processos.'],
  ['Colaboração', 'Trabalho em equipe, com respeito e diversidade.'],
  ['Compromisso com o cliente', 'As necessidades do cliente em primeiro lugar.'],
];

const process = [
  ['Empresa', 'A empresa mostra como a operação funciona: atividade, contratos, frota, equipe e patrimônio.'],
  ['irbroker', 'Leva a operação da sua empresa às seguradoras e traduz as propostas para você decidir.'],
  ['Seguradoras', 'Oferecem os próprios produtos, analisam o risco e emitem a apólice.'],
];

export default function About() {
  return <>
    <section className="photo-hero vertical-hero about-hero photo-about"><img className="hero-photo" src={media.about.src} alt="" aria-hidden="true" width={media.about.width} height={media.about.height} fetchPriority="high" /><div className="hero-shade" aria-hidden="true" /><p className="photo-credit">Foto: <a href="https://commons.wikimedia.org/wiki/File:Avenida_Brigadeiro_Faria_Lima6.jpg" target="_blank" rel="noopener noreferrer">Agent010</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.pt-br" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a></p><div className="wrap hero-content"><Breadcrumb className="hero-kicker" items={[{ label: 'Sobre' }]} /><h1>Corretora consultiva de seguros e benefícios para empresas.</h1></div></section>
    <section className="section wrap about-intro">
      <h2 className="about-title">Quem somos</h2>
      <div className="about-intro-body">
        <p className="large-body">A irbroker é uma corretora de seguros para empresas, com mais de 20 seguradoras e resseguradoras parceiras. Nossa estrutura técnica é formada por profissionais com mais de 20 anos de vivência no mercado segurador, e cada unidade e empresa do grupo conta com especialistas para estruturar a solução no seu campo de atuação.</p>
        <p className="large-body">Cada operação tem o seu endereço no nosso ecossistema. O Grupo irbroker reúne a irbroker, com as unidades Riscos Corporativos e Real Estate, e as empresas Comex Broker e WellCare Broker:</p>
        {grupos.map(grupo => <div key={grupo.rotulo} className="about-grupo">
          <p className="about-grupo-rotulo">{grupo.rotulo}</p>
          <ul className="about-areas" aria-label={grupo.rotulo}>
            {verticals.filter(v => grupo.slugs.includes(v.slug)).map(v => <li key={v.slug}><a href={`/${v.slug}`}><strong>{v.name}</strong><span>{escopo[v.slug].texto}</span></a>
              {escopo[v.slug].itens && <ul className="about-itens">{escopo[v.slug].itens!.map(item => <li key={item}>{item}</li>)}</ul>}</li>)}
          </ul>
        </div>)}
        <ul className="about-offices" aria-label="Escritórios">
          <li><PinIcon /><span><strong>São Bernardo do Campo</strong>Matriz</span></li>
          <li><PinIcon /><span><strong>São Paulo</strong>Faria Lima</span></li>
        </ul>
      </div>
    </section>
    {/* História do grupo, nas palavras do Denys (17/11). */}
    <section id="historia" className="section wrap about-intro about-historia">
      <h2 className="about-title">Nossa história</h2>
      <div className="about-intro-body">
        <p className="large-body">A irbroker nasceu para atender o mercado imobiliário. Com a nossa forma consultiva, ética e transparente de fazer negócio, identificamos lacunas que o mercado corporativo, o transporte internacional e o mercado de saúde e benefícios tinham.</p>
        <p className="large-body">Assim, tradição e solidez se uniram à tecnologia: a irbroker constituiu as unidades Real Estate e Riscos Corporativos, criou a Comex Broker para atender às necessidades do transporte internacional e, depois, a WellCare Broker.</p>
        <p className="large-body">Tecnologia e inovação nos movem, sem perder a solidez e a tradição. Isso é o Grupo irbroker.</p>
      </div>
    </section>
    {/* Missão e visão em faixa escura, frase grande, sem ícones (12/11). Texto refeito em 12/11 a partir do conteúdo do site, sem citar sinistro (pedido do usuário). */}
    <section id="valores" className="about-values"><div className="wrap about-values-grid">
      <article><h2 className="about-values-label">Missão</h2><p className="about-values-text">Proteger o patrimônio e a continuidade dos negócios dos nossos clientes com soluções personalizadas em gestão de riscos e seguros corporativos.</p></article>
      <article><h2 className="about-values-label">Visão</h2><p className="about-values-text">Ser referência nacional em corretagem de seguros corporativos e de saúde e benefícios, reconhecida pela excelência técnica e pelo relacionamento consultivo de longo prazo.</p></article>
      <article className="about-valores"><h2 className="about-values-label">Valores</h2><ul>{valores.map(([nome, texto]) => <li key={nome}><strong>{nome}</strong><span>{texto}</span></li>)}</ul></article>
    </div></section>
    <div id="sustentabilidade"><Projeto365 /></div>
    <section className="section wrap about-diferenciais">
      <AnimatedHeading>Nossos diferenciais.</AnimatedHeading>
      <div className="about-diferenciais-grid">{diferenciais.map(([titulo, texto]) => <article key={titulo}><h3>{titulo}</h3><p>{texto}</p></article>)}</div>
    </section>
    <section className="section process-section">
      <div className="wrap"><div className="process-heading"><AnimatedHeading>A seguradora emite a apólice.<br />A irbroker trabalha do seu lado.</AnimatedHeading></div>
        <ProcessDiagram steps={process} />
      </div>
    </section>
    <MethodSteps titulo="Nossa metodologia." />
  </>;
}

const iconProps = { className: 'about-icon', viewBox: '0 0 48 48', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, 'aria-hidden': true, focusable: false } as const;
function PinIcon() {
  return <svg {...iconProps}><path d="M24 43s13-12.4 13-23a13 13 0 0 0-26 0c0 10.6 13 23 13 23Z" /><circle cx="24" cy="20" r="4.5" /></svg>;
}
