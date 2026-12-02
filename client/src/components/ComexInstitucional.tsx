import { Button, Editorial } from './SiteLayout';
import PartnerLogos from './PartnerLogos';
import Projeto365 from './Projeto365';

// 02/12 (usuário: "pegar o conteúdo da comex do institucional e colocar no site alterando tudo"):
// textos literais do institucional Comex v29 APROVADO pelo Denys em 30/11
// (04-Marca-e-Materiais/Apresentacoes/2026-11-16-Institucional-Comex-Broker-v5/*APROVADA-DENYS*). Não reescrever.

const TECNOLOGIA = [
  'Averbação integrada',
  'Emissão automática de certificados',
  'Cotação automática para embarques avulsos',
  'Painéis de controle gerencial',
  'Indicadores de custos e operações',
  'Acompanhamento de processos e conformidade',
  'Redução de erros e retrabalho operacional',
  'Mais governança, rastreabilidade e controle',
];

const CADEIA: [string, string][] = [
  ['Origem', 'Embarcadores, Exportadores e Tradings'],
  ['Trânsito internacional', 'Agentes de Carga (Freight Forwarders), NVOCCs e Operadores Multimodais (OTM)'],
  ['Desembaraço aduaneiro', 'Despachantes Aduaneiros e Consultorias de Comércio Exterior'],
  ['Transporte nacional', 'Transportadores rodoviários de carga e operadores logísticos'],
  ['Destino', 'Importadores, Compradores e Destinatários'],
];

// [exposição, solução (em destaque), complemento]. Complemento que começa com vírgula ou espaço continua a frase;
// os demais são linhas de detalhe (como no slide 7).
type Linha = [string, string, string];
type Perfil = { rotulo: string; titulo: string; textos: string[]; linhas: Linha[] };

const PERFIS: Perfil[] = [
  {
    rotulo: 'Embarcadores e proprietários da carga',
    titulo: 'A proteção da carga começa antes do embarque.',
    textos: [
      'Entender responsabilidades, coberturas e exposições é tão importante quanto garantir a movimentação da mercadoria.',
      'Embarcadores estão expostos a riscos que podem gerar perdas financeiras significativas e impactar a continuidade das operações. A proteção efetiva resulta da combinação entre cobertura adequada, responsabilidades bem definidas e gestão contínua dos riscos.',
    ],
    linhas: [
      ['Danos, avarias e perdas de mercadorias em trânsito', 'Seguro de Transporte Nacional e Internacional', ', por meio de apólices abertas ou embarques avulsos, estruturado de acordo com o perfil da carga e da operação.'],
      ['Riscos de crédito nas operações comerciais', 'Seguro de Crédito', ' e apoio na avaliação das exposições financeiras da cadeia comercial.'],
      ['Falhas operacionais, embarques sem cobertura e inconsistências de informações', 'Averbação eletrônica integrada', ', validações operacionais e monitoramento contínuo das movimentações seguradas.'],
      ['Baixa visibilidade sobre riscos, custos e desempenho das operações', 'Painéis gerenciais', ' com indicadores de embarques, custos, exposições, processos e utilização das apólices.'],
      ['Processos manuais, retrabalho e risco de erros administrativos', 'Tecnologia proprietária', ' para emissão automática de certificados, gestão de cartas-protesto, controles operacionais e automação dos processos de seguro.'],
    ],
  },
  {
    rotulo: 'Agentes da cadeia logística',
    titulo: 'Agentes de Carga, NVOCCs e Despachantes Aduaneiros.',
    textos: [
      'A coordenação de operações internacionais envolve responsabilidades profissionais, contratuais e operacionais. A Comex Broker combina soluções para proteger a atividade desses prestadores de serviços e oferecer segurança adicional às operações de seus clientes.',
    ],
    linhas: [
      ['Erros, omissões e falhas na prestação dos serviços logísticos', 'Seguro de Responsabilidade Civil Profissional (E&O)', ', com coberturas para prejuízos decorrentes de falhas operacionais e documentais.'],
      ['Danos, avarias e perdas de mercadorias sob sua gestão ou contratação', 'Seguro de Responsabilidade Civil do Agente de Carga', ' e coberturas complementares para operações logísticas.'],
      ['Perdas e danos às mercadorias em operações de importação e exportação', 'Seguro de Transporte Internacional', ', com apólices abertas ou avulsas, conforme a frequência e o perfil das operações.'],
      ['Exigências e obrigações perante autoridades aduaneiras', 'Garantia Aduaneira', ' para atendimento às exigências e compromissos assumidos nas operações de comércio exterior.'],
      ['Baixa visibilidade sobre riscos, processos e operações seguradas', 'Painéis gerenciais', ' com indicadores de exposições, movimentações e performance operacional.'],
      ['Processos manuais sujeitos a retrabalho e erros operacionais', 'Tecnologia proprietária', ' para automação de certificados, gestão documental, cartas-protesto e controles operacionais.'],
    ],
  },
  {
    rotulo: 'Transportadores',
    titulo: 'Transportadores rodoviários de cargas e operadores logísticos.',
    textos: [
      'Transportadores rodoviários e operadores logísticos estão expostos a riscos que podem comprometer suas cargas e operações. A Comex Broker estrutura soluções integradas de seguros para proteger as responsabilidades das empresas, as mercadorias transportadas e a continuidade dos negócios ao longo de toda a cadeia logística.',
    ],
    linhas: [
      ['Acidentes, tombamentos, colisões e danos às cargas durante o transporte', 'Seguro de Responsabilidade Civil do Transportador (RCTR-C)', 'Coberturas adequadas aos riscos da operação'],
      ['Roubo, furto e desaparecimento de mercadorias durante o transporte', 'Seguro de Responsabilidade Civil por Desaparecimento de Carga (RC-DC)', 'Conforme o perfil operacional e as condições contratadas'],
      ['Danos a terceiros, falhas operacionais e responsabilidades nas atividades logísticas', 'RC-V, RC Operações e E&O', 'Circulação dos veículos e prestação dos serviços logísticos'],
      ['Vazamentos, derramamentos e contaminação no transporte ou nas operações logísticas', 'Responsabilidade Civil Ambiental (RCA)', 'Reclamações por danos ambientais de eventos cobertos|Custos de contenção e remediação, quando contratados'],
      ['Danos, perdas ou avarias em mercadorias armazenadas, movimentadas ou distribuídas', 'Seguro de transporte e coberturas de responsabilidade civil', 'Armazenagem, movimentação e distribuição, conforme os riscos'],
    ],
  },
];

const GRUPO: [string, string, string, string[]][] = [
  ['irbroker', 'Riscos Corporativos', 'Patrimônio, governança e continuidade dos negócios.', ['Seguro garantia', 'Patrimonial e property', 'D&O, E&O e cyber']],
  ['irbroker', 'Real Estate', 'Gestão de riscos para o mercado imobiliário.', ['Garantias contratuais', 'Property e lajes comerciais', 'Responsabilidade civil']],
  ['', 'Comex Broker', 'Gestão de riscos para comércio exterior e logística.', ['Seguro internacional de cargas', 'Seguro de transporte nacional', 'RCTR-C, RC-DC e RC-V']],
  ['', 'WellCare Broker', 'Saúde, vida e benefícios corporativos.', ['Saúde e odontologia', 'Vida em grupo', 'Benefícios corporativos']],
];

const NUMEROS: [string, string][] = [
  ['+ R$ 15 bi', 'em patrimônio segurado'],
  ['+ R$ 700 mi', 'em garantias'],
  ['+ 20', 'seguradoras e resseguradoras parceiras'],
  ['+ 20 anos', 'de mercado dos profissionais'],
];

function estrategia([, solucao, complemento]: Linha) {
  if (/^[,\s]/.test(complemento)) return <><strong>{solucao}</strong>{complemento}</>;
  return <><strong>{solucao}</strong>{complemento.split('|').map(l => <span className="cx-detalhe" key={l}>{l}</span>)}</>;
}

export default function ComexInstitucional() {
  return <>
    <section className="section wrap cx-bloco">
      <Editorial label="Quem somos">
        <h3 className="cx-titulo">Proteção para além das fronteiras.</h3>
        <p className="cx-texto">A Comex Broker, empresa do Grupo irbroker, é uma corretora de seguros especializada na gestão de riscos do comércio exterior que estrutura soluções de proteção para empresas que operam além das fronteiras.</p>
      </Editorial>
    </section>

    <section className="section wrap cx-bloco">
      <Editorial label="O que nos torna diferentes">
        <h3 className="cx-titulo">Mais do que seguro de Transporte: conhecimento e tecnologia para a sua operação</h3>
        <p className="cx-texto">Integramos conhecimento e tecnologia para proteger operações logísticas e cadeias de suprimento de ponta a ponta.</p>
        <h4 className="cx-subtitulo">Tecnologia Proprietária Aplicada à Gestão de Riscos</h4>
        <ul className="cx-tecnologia">{TECNOLOGIA.map(item => <li key={item}>{item}</li>)}</ul>
      </Editorial>
    </section>

    <section className="section wrap cx-bloco">
      <Editorial label="Para quem entregamos valor">
        <h3 className="cx-titulo">Uma única operação. Diferentes agentes. Múltiplos riscos.</h3>
        <p className="cx-texto">Uma única operação pode envolver múltiplos agentes, diferentes responsabilidades e riscos distribuídos ao longo de toda a cadeia logística.</p>
        <p className="cx-texto">A Comex Broker entende e apoia empresas na identificação, avaliação, tratamento e gestão dos riscos que acompanham a movimentação de mercadorias da origem ao destino, construindo soluções securitárias sob medida.</p>
        <ol className="cx-cadeia">{CADEIA.map(([etapa, quem]) => <li key={etapa}><strong>{etapa}</strong><span>{quem}</span></li>)}</ol>
      </Editorial>
    </section>

    {/* No slide o rótulo se repete; no site aparece uma vez, sobre o primeiro perfil. */}
    {PERFIS.map((perfil, i) => <section className={`section wrap cx-bloco${i ? ' cx-perfil-seguinte' : ''}`} key={perfil.rotulo}>
      <Editorial label={i ? undefined : 'Soluções por perfil de operação'}>
        <p className="cx-kicker">{perfil.rotulo}</p>
        <h3 className="cx-titulo">{perfil.titulo}</h3>
        {perfil.textos.map(texto => <p className="cx-texto" key={texto}>{texto}</p>)}
        <table className="cx-tabela">
          <thead><tr><th scope="col">Principais exposições</th><th scope="col">Estratégia de proteção Comex Broker</th></tr></thead>
          <tbody>{perfil.linhas.map(linha => <tr key={linha[0]}><td>{linha[0]}</td><td>{estrategia(linha)}</td></tr>)}</tbody>
        </table>
      </Editorial>
    </section>)}

    <section className="section wrap cx-bloco">
      <Editorial label="Nossa estrutura · Grupo irbroker">
        <h3 className="cx-titulo">Especialização onde o risco exige profundidade.<br />Integração onde o negócio exige estratégia.</h3>
        <p className="cx-texto">A irbroker é formada por profissionais com profunda vivência no mercado segurador, e cada empresa do grupo conta com especialistas para estruturar a solução no seu campo de atuação.</p>
        <ul className="cx-grupo">{GRUPO.map(([marca, nome, linha, itens]) => <li key={nome}>
          {marca && <span className="cx-marca">{marca}</span>}
          <strong>{nome}</strong><p>{linha}</p>
          <ul>{itens.map(item => <li key={item}>{item}</li>)}</ul>
        </li>)}</ul>
      </Editorial>
    </section>

    <section className="section wrap cx-bloco">
      <Editorial label="Nossa estrutura · Números">
        <h3 className="cx-titulo">O Grupo irbroker em números.</h3>
        <p className="cx-texto">A Comex Broker conta com a estrutura, o relacionamento com o mercado segurador e a experiência do Grupo irbroker.</p>
        <ul className="cx-numeros">{NUMEROS.map(([valor, rotulo]) => <li key={rotulo}><strong>{valor}</strong><span>{rotulo}</span></li>)}</ul>
      </Editorial>
    </section>

    <PartnerLogos rotulos={['Nosso mercado · Clientes', 'Nossos parceiros · Seguradoras e operadoras']} clientes="Empresas que confiam no Grupo irbroker." seguradoras="Acesso às principais seguradoras do mercado." />

    <Projeto365 rotulo="Nossos compromissos · Projeto 365" titulo="Cada apólice, uma árvore." texto="Para cada apólice emitida, o Grupo irbroker planta uma árvore em nome do cliente." />

    <section className="section wrap cx-bloco cx-contato">
      <Editorial label="Contato">
        <h3 className="cx-titulo">Diagnóstico de riscos para o seu negócio.</h3>
        <p className="cx-texto">Uma análise especializada para avaliar exposições, responsabilidades, coberturas e processos que impactam a segurança da sua operação.</p>
        <ul className="cx-diagnostico">{['Exposições', 'Responsabilidades', 'Coberturas', 'Processos'].map(item => <li key={item}>{item}</li>)}</ul>
        <p className="cx-texto">Convidamos você para uma reunião de diagnóstico para discutir os riscos que realmente importam para o seu negócio.</p>
        <Button href="/contato?frente=Comex%20Broker">Falar com a Comex Broker</Button>
        <div className="cx-enderecos">
          <p><strong>São Bernardo do Campo</strong>Rua José Versolato, 101, Torre A, 12º andar<br />CEP 09750-730</p>
          <p><strong>São Paulo</strong>Av. Pres. Juscelino Kubitschek, 1455, 4º andar<br />CEP 04543-011</p>
          <p><strong>LinkedIn</strong><a href="https://www.linkedin.com/company/comexbroker">linkedin.com/company/comexbroker</a></p>
          <p><strong>Instagram</strong><a href="https://www.instagram.com/comexbroker_">@comexbroker_</a></p>
        </div>
        <p className="acceptance-note">Coberturas e aceitação dependem da análise de cada seguradora.</p>
      </Editorial>
    </section>
  </>;
}
