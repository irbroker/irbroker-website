import type { NomeIcone } from "../components/IconeSolucao";
import { guides } from "./guides";

export type VerticalImageKey =
  | "transport"
  | "port"
  | "construction"
  | "corporate"
  | "wellcare";

export type Vertical = {
  slug: string;
  name: string;
  tagline: string;
  title: string;
  intro?: string;
  audience: string[];
  /** [título, uma linha, ícone] (12/11: grade com ícones de traço). */
  solutions: [string, string, NomeIcone, string?, string?][]; // 4º e 5º: público e decisores (Corporate, 23/11)
  signals: string[];
  imageKey: VerticalImageKey;
  bridge?: "comex" | "wellcare";
  /** Perguntas frequentes da página (base: cérebro da Lia, 12/11/2026). */
  faq?: [string, string][];
  /** Nota de aceitação própria (saúde: quem aceita é a operadora). */
  acceptance?: string;
};

export const acceptanceNote =
  "Disponibilidade, aceitação e coberturas dependem da análise de cada seguradora.";

// 08/12 (item 31, opção A): tabela "Principais exposições → Soluções irbroker" dos slides 7–9 da v19, palavra por palavra.
// Chave = título da frente. Cada linha: exposições (Property agrupa 5) → solução. Igual nas páginas Corporate e Real Estate.
export type TabelaFrente = { linhas: [string[], string][]; nota: string };
const NOTA_MODALIDADES = "E outras modalidades estruturadas conforme o contrato e a operação.";
export const exposicoesV19: Record<string, TabelaFrente> = {
  Garantias: {
    linhas: [
      [["Participação em licitações"], "Garantia do Licitante"],
      [["Execução contratual"], "Garantia de Execução"],
      [["Adiantamento de pagamentos"], "Garantia de Antecipação de Pagamento"],
      [["Retenção de pagamentos"], "Garantias Contratuais"],
      [["Manutenção corretiva"], "Garantia de Manutenção"],
      [["Processos judiciais"], "Garantia Judicial"],
      [["Processos tributários"], "Garantia Judicial Fiscal"],
      [["Depósitos recursais"], "Garantia Trabalhista"],
      [["Locações corporativas"], "Seguro Fiança"],
      [["Operações imobiliárias estruturadas"], "Carta Fidejussória e Título de Capitalização"],
    ],
    nota: NOTA_MODALIDADES,
  },
  "Riscos Patrimoniais": {
    linhas: [
      [["Danos físicos aos ativos"], "Programas Patrimoniais"],
      [["Interrupção das operações"], "Lucros Cessantes"],
      [["Equipamentos críticos"], "Seguro de Equipamentos"],
      [["Escritórios corporativos"], "Empresarial"],
      [["Incêndio e eventos naturais", "Lajes comerciais", "Condomínios logísticos", "Centros de distribuição", "Galpões e armazéns"], "Property"],
      [["Data Centers"], "Programas Patrimoniais Especializados"],
    ],
    nota: "E programas patrimoniais especializados para ativos e operações de maior complexidade.",
  },
  "Linhas Financeiras e Responsabilidades": {
    linhas: [
      [["Responsabilidade de administradores e conselheiros"], "D&O"],
      [["Erros profissionais"], "E&O"],
      [["Riscos cibernéticos"], "Cyber"],
      [["Danos causados a terceiros"], "Responsabilidade Civil Geral"],
      [["Responsabilidade por produtos"], "RC Produtos"],
      [["Prestação de serviços"], "RC Profissional"],
      [["Proprietários de imóveis"], "RC Proprietário"],
      [["Locatários de imóvel"], "RC Locatário"],
    ],
    nota: NOTA_MODALIDADES,
  },
};

const verticalData: Vertical[] = [
  {
    slug: "real-estate",
    name: "Real Estate",
    // Textos do usuário (18/11).
    // Relatório 22/11 (item 03), aplicado a pedido do usuário em 26/11.
    // 02/12: textos do institucional irbroker v10 (Corporate + Real Estate, slides 4, 6–9). Só texto; layout e fotos iguais.
    tagline: "Gestão de riscos para ativos e operações imobiliárias.",
    title: "Proteção para quem constrói valor no mercado imobiliário.",
    intro:
      // Relatório 22/11 (item 27): tipos de ativo citados explicitamente.
      "Ao longo do ciclo imobiliário, um mesmo ativo passa por diferentes fases, envolve múltiplos participantes e está sujeito a riscos capazes de impactar investimentos, operações, receitas e valorização patrimonial.",
    // Relatório 22/11 (item 28): sai "escritórios de advocacia" (serviços profissionais já estão em Riscos Corporativos).
    audience: [
      "Fundos imobiliários e investidores",
      "Incorporadoras e construtoras",
      "Proprietários e gestores de imóveis",
      "Condomínios logísticos e torres de escritórios",
      "Administradoras de condomínios",
    ],
    solutions: [
      // 08/12: as 3 frentes do institucional v19 (slides 7–9): título, frase, aplicações Real Estate e soluções irbroker.
      [
        "Garantias",
        "Segurança para contratos, obrigações e compromissos empresariais.",
        "chave",
        "Incorporação · Construção · Permuta · Built to Suit · Sale & Leaseback · Locações",
        "Garantia do Licitante · Garantia de Execução · Garantia de Antecipação de Pagamento · Garantias Contratuais · Garantia de Manutenção · Garantia Judicial · Garantia Judicial Fiscal · Garantia Trabalhista · Seguro Fiança · Carta Fidejussória e Título de Capitalização",
      ],
      [
        "Riscos Patrimoniais",
        "Proteção para os ativos que sustentam o negócio.",
        "predio",
        "Lajes Corporativas · Condomínios Logísticos · Galpões · Data Centers · Ativos Geradores de Renda",
        "Programas Patrimoniais · Lucros Cessantes · Seguro de Equipamentos · Empresarial · Property · Programas Patrimoniais Especializados",
      ],
      [
        "Linhas Financeiras e Responsabilidades",
        "Proteção para decisões, responsabilidades e continuidade dos negócios.",
        "balanca",
        "Proprietários · Investidores · Incorporadoras · Administradoras · Locadores",
        "D&O · E&O · Cyber · Responsabilidade Civil Geral · RC Produtos · RC Profissional · RC Proprietário · RC Locatário",
      ],
    ],
    signals: [
      "Contrato de obra ou de locação exigindo garantia",
      "Aditivo que aumentou o valor do contrato",
      "Fiador que desistiu ou caução travando o caixa",
    ],
    faq: [
      [
        "A irbroker faz seguro garantia para obras e contratos imobiliários?",
        "Sim. Trabalhamos com garantias contratuais para obras, incorporações e contratos de locação, além de fiança locatícia e título de capitalização. A aceitação e as condições dependem da análise da seguradora sobre a empresa e o contrato.",
      ],
      [
        "O que é o título de capitalização usado no aluguel?",
        "É um título com regras próprias que pode ser usado como garantia no contrato de locação. Em geral o valor fica aplicado durante o contrato e pode ser resgatado no final, conforme as regras do título. Não é seguro, e vale comparar com as outras garantias.",
      ],
      [
        "Dá para usar seguro no lugar do fiador na locação?",
        "Sim. A fiança locatícia substitui o fiador ou o depósito caução e garante ao proprietário o aluguel e os encargos previstos no contrato. A aprovação depende da análise de quem aluga.",
      ],
      [
        "O seguro garantia cobre danos à obra?",
        "Não, são proteções diferentes. A garantia de execução cobre o cumprimento do contrato; danos à própria obra são tema do seguro de riscos de engenharia, e danos a vizinhos e terceiros, da responsabilidade civil de obras.",
      ],
      [
        "A irbroker atende fundos imobiliários e condomínios logísticos?",
        "Sim. Fundos e investidores, incorporadoras, construtoras, condomínios logísticos e torres de escritórios estão entre os perfis que atendemos, com garantias, seguro patrimonial e responsabilidades.",
      ],
    ],
    imageKey: "construction",
  },
  {
    slug: "corporate",
    name: "Riscos Corporativos",
    // Textos do usuário (18/11).
    // 02/12: textos do institucional irbroker v10 (Corporate + Real Estate, slides 4, 6–9). Só texto; layout e fotos iguais.
    tagline: "Gestão de riscos corporativos e operações.",
    title: "Proteção para empresas, operações e ativos corporativos.",
    intro:
      "Uma organização está sujeita a riscos de diferentes naturezas que podem impactar seus resultados, sua continuidade e sua capacidade de crescimento.",
    // 23/11: "Para quem é" unificado em Soluções (texto do usuário); cada cartão traz público e decisores, sem rótulos.
    audience: [],
    solutions: [
      // 08/12: as 3 frentes do institucional v19 (slides 7–9): título, frase, aplicações Corporate e soluções irbroker.
      [
        "Garantias",
        "Segurança para contratos, obrigações e compromissos empresariais.",
        "garantia",
        "Prestação de Serviços · Fornecimento · Contratos Empresariais · Demandas Judiciais",
        "Garantia do Licitante · Garantia de Execução · Garantia de Antecipação de Pagamento · Garantias Contratuais · Garantia de Manutenção · Garantia Judicial · Garantia Judicial Fiscal · Garantia Trabalhista · Seguro Fiança · Carta Fidejussória e Título de Capitalização",
      ],
      [
        "Riscos Patrimoniais",
        "Proteção para os ativos que sustentam o negócio.",
        "predio",
        "Indústrias · Centros de Distribuição · Escritórios · Operações Comerciais",
        "Programas Patrimoniais · Lucros Cessantes · Seguro de Equipamentos · Empresarial · Property · Programas Patrimoniais Especializados",
      ],
      [
        "Linhas Financeiras e Responsabilidades",
        "Proteção para decisões, responsabilidades e continuidade dos negócios.",
        "financeiro",
        "Empresas de Serviços · Indústrias · Comércio · Operações Corporativas",
        "D&O · E&O · Cyber · Responsabilidade Civil Geral · RC Produtos · RC Profissional · RC Proprietário · RC Locatário",
      ],
    ],
    signals: [
      "Conselho, investidor ou novo sócio pedindo D&O",
      "Edital ou cliente grande exigindo garantia, RC ou seguro de riscos cibernéticos",
      "Depósito judicial travando o caixa",
    ],
    faq: [
      [
        "O que é o seguro D&O?",
        "É o seguro de responsabilidade de diretores e administradores por atos de gestão. Protege o patrimônio pessoal dos gestores, com custos de defesa e indenizações conforme a apólice.",
      ],
      [
        "Qual a diferença entre RC geral e D&O?",
        "O RC geral responde por danos a terceiros causados pela atividade da empresa. O D&O protege os gestores por reclamações ligadas a decisões de gestão. São riscos diferentes, e um não substitui o outro.",
      ],
      [
        "O que o seguro de riscos cibernéticos costuma cobrir?",
        "Em geral, as consequências de incidentes como vazamento de dados ou ataque: custos de resposta e recuperação e reclamações de terceiros, conforme a apólice. O desenho muda bastante de uma empresa para outra.",
      ],
      [
        "Qual a diferença entre garantia de proposta e garantia de execução?",
        "A de proposta acompanha a participação na licitação. A de execução garante que o contrato será cumprido depois de assinado. O edital ou o contrato diz qual é exigida e em que condições.",
      ],
      [
        "O seguro garantia pode substituir um depósito judicial?",
        "A garantia judicial existe para ser usada no processo no lugar de depósito ou penhora, conforme o que o juízo aceitar. Se cabe no seu processo depende da análise do caso.",
      ],
      [
        "A irbroker atende pequenas e médias empresas?",
        "Sim. Trabalhamos com seguro empresarial e patrimonial para pequenas, médias e grandes empresas, além das linhas de responsabilidade e garantias.",
      ],
    ],
    imageKey: "corporate",
  },
  {
    slug: "comex-broker",
    name: "Comex Broker",
    // Textos do usuário (18/11); "internacional e nacional" na ordem da regra de 12/11.
    tagline: "Gestão de riscos para comércio exterior e logística.",
    // 02/12: slogan, apresentação e públicos do institucional Comex v29 aprovado pelo Denys (slides 1, 2 e 4). Só texto; layout e fotos iguais.
    title: "Seguros e gestão de riscos para quem opera globalmente.",
    intro:
      "A Comex Broker, empresa do Grupo irbroker, é uma corretora de seguros especializada na gestão de riscos do comércio exterior que estrutura soluções de proteção para empresas que operam além das fronteiras.",
    audience: [
      "Embarcadores, Exportadores e Tradings",
      "Agentes de Carga (Freight Forwarders), NVOCCs e Operadores Multimodais (OTM)",
      "Despachantes Aduaneiros e Consultorias de Comércio Exterior",
      "Transportadores rodoviários de carga e operadores logísticos",
      "Importadores, Compradores e Destinatários",
    ],
    solutions: [
      [
        "Seguro de Transporte Nacional e Internacional",
        "Por meio de apólices abertas ou embarques avulsos, estruturado de acordo com o perfil da carga e da operação.",
        "navio",
      ],
      [
        "RCTR-C, RC-DC e RC-V",
        "Os três seguros obrigatórios do transportador rodoviário de cargas.",
        "caminhao",
      ],
      [
        "Tecnologia proprietária",
        "Para emissão automática de certificados, gestão de cartas-protesto, controles operacionais e automação dos processos de seguro.",
        "certificado",
      ],
    ],
    signals: [
      "Nova rota, origem, destino ou mercadoria",
      "Frota maior ou novo tipo de carga",
      "Compra em CIF sem saber o que o seguro do fornecedor cobre",
      "Dúvida se toda carga está averbada, com limite acima da carga mais cara",
    ],
    faq: [
      [
        "A Comex Broker faz frete ou despacho aduaneiro?",
        "Não. A Comex Broker é corretora de seguros, empresa do Grupo irbroker, e cuida do seguro de transporte de cargas, internacional e nacional. Frete e despacho ficam com transportadoras, agentes de carga e despachantes.",
      ],
      [
        "Comprei em CIF. Minha carga já está protegida?",
        "No CIF quem contrata o seguro é o vendedor, e a regra pede apenas uma cobertura mínima, mais restrita. Se o embarque está protegido, e em que condições, depende da apólice que foi feita.",
      ],
      [
        "Comprei em FOB. Preciso contratar seguro?",
        "No FOB o seguro não está entre as obrigações do vendedor, e o risco passa ao comprador em um ponto da viagem. Contratar é decisão de quem compra, e muitos importadores preferem ter apólice própria.",
      ],
      [
        "Quais seguros a transportadora rodoviária precisa ter?",
        "Desde a Lei 14.599/2023, o RCTR-C, o RC-DC e o RC-V são os três seguros obrigatórios do transportador rodoviário de cargas, cada um para um risco diferente.",
      ],
      [
        "O RCTR-C cobre roubo de carga?",
        "Não. O RCTR-C responde por danos à carga em acidentes com o veículo, como colisão, tombamento ou incêndio. Roubo e furto são assunto do RC-DC.",
      ],
      [
        "O que é averbação?",
        "É a comunicação de cada embarque à seguradora, com os dados da carga. Embarque não averbado, ou averbado fora do prazo, pode ficar sem proteção.",
      ],
    ],
    imageKey: "port",
    bridge: "comex",
  },
  {
    slug: "wellcare",
    name: "WellCare Broker",
    // Textos do usuário (18/11).
    tagline: "Gestão de saúde, vida e benefícios corporativos.",
    title: "Soluções para proteger pessoas e fortalecer organizações.",
    intro:
      "Especializada na proteção do capital humano das organizações, integrando seguros, benefícios e inteligência em saúde para promover bem-estar, produtividade e sustentabilidade dos programas corporativos.",
    audience: [
      "Empresas de todos os portes",
      "RH e gestão de benefícios",
      "Diretoria e financeiro",
      "Pessoas e famílias",
    ],
    // Direção de 11/11 (seção 4). Previdência e o nome do benefício de bem-estar seguem "a confirmar" e ficam de fora.
    solutions: [
      [
        "Saúde corporativa e individual",
        "Planos para a equipe da empresa e para pessoas e famílias.",
        "saude",
      ],
      [
        "Odontologia",
        "Planos odontológicos para colaboradores e dependentes.",
        "dente",
      ],
      [
        "Vida em grupo e acidentes pessoais",
        "Proteção financeira para a família do colaborador.",
        "familia",
      ],
      ["Previdência", "Planos para o futuro da equipe.", "previdencia"],
      [
        "Vale-refeição, vale-alimentação e bem-estar",
        "Benefícios do dia a dia da equipe.",
        "refeicao",
      ],
    ],
    signals: [
      "Aviso de reajuste ou aniversário do contrato",
      "Equipe nova em outra cidade",
      "Pedido de odonto, dependentes ou vida em grupo",
    ],
    faq: [
      [
        "A WellCare Broker é uma operadora de plano de saúde?",
        "Não. A WellCare Broker é corretora, empresa de benefícios do Grupo irbroker. Entende o perfil da equipe, busca alternativas junto às operadoras e seguradoras e acompanha a empresa depois da contratação.",
      ],
      [
        "O que é carência?",
        "É o período depois da contratação em que alguns procedimentos ainda não podem ser usados. O prazo muda conforme o procedimento e o contrato.",
      ],
      [
        "O que é coparticipação?",
        "É quando o colaborador paga uma parte da consulta ou do exame no momento em que usa. Muitas empresas adotam para equilibrar o custo do plano.",
      ],
      [
        "Seguro de vida é a mesma coisa que plano de saúde?",
        "Não. O plano de saúde cuida das despesas com atendimento médico; o seguro de vida é uma proteção financeira para a família em caso de morte ou invalidez, conforme a apólice.",
      ],
      [
        "Dá para incluir dependentes no plano da empresa?",
        "Em geral os planos empresariais permitem dependentes, mas quem pode entrar depende das regras de cada contrato.",
      ],
    ],
    imageKey: "wellcare",
    bridge: "wellcare",
    acceptance:
      "Disponibilidade, aceitação e coberturas dependem da análise de cada seguradora ou operadora.",
  },
];

/** Ordem de exibição (Denys, 17/11/2026): as unidades da irbroker primeiro (Riscos Corporativos, Real Estate), depois Comex Broker e WellCare Broker.
 *  Vale para os cards da Home, o menu, o rodapé, o formulário de contato e os filtros de Conteúdos. */
const ORDEM = ["corporate", "real-estate", "comex-broker", "wellcare"];
export const verticals: Vertical[] = ORDEM.map(slug => {
  const vertical = verticalData.find(item => item.slug === slug);
  if (!vertical) throw new Error(`Especialidade sem dados: ${slug}`);
  return vertical;
});

/** Endereços e nomes antigos (antes de 11/11/2026), mantidos para links já distribuídos. */
export const redirects: Record<string, string> = {
  "/transporte-de-cargas": "/comex-broker",
  "/construcao-e-imoveis": "/real-estate",
};
const frontAliases: Record<string, string> = {
  "Transporte de cargas": "Comex Broker",
  "Construção e imóveis": "Real Estate",
  WellCare: "WellCare Broker",
};
/** Nome da frente vindo de ?frente= (aceita os nomes antigos); "" se não for uma frente. */
export function frontName(value: string | null): string {
  const name = value ? (frontAliases[value] ?? value) : "";
  return verticals.some(vertical => vertical.name === name) ? name : "";
}

export type SiteRoute = {
  path: string;
  title: string;
};

export const routes: SiteRoute[] = [
  { path: "/", title: "Home" },
  ...verticals.map(vertical => ({
    path: `/${vertical.slug}`,
    title: vertical.name,
  })),
  { path: "/sobre", title: "Sobre" },
  { path: "/conteudos", title: "Notícias e Insights" },
  ...guides
    .map(guide => ({
      path: guide.slug,
      title: guide.titulo,
      front: guide.frente,
    }))
    .sort(
      (a, b) =>
        verticals.findIndex(item => item.name === a.front) -
        verticals.findIndex(item => item.name === b.front)
    )
    .map(({ path, title }) => ({ path, title })),
  { path: "/contato", title: "Contato" },
];

type PageImageKey =
  | VerticalImageKey
  | "hero"
  | "about"
  | "comexHero"
  | "contents";

export type PageMeta = {
  title: string;
  description: string;
  imageKey: PageImageKey;
  ogType?: "article" | "website";
  noindex?: boolean;
};

const metadata: Record<string, PageMeta> = {
  "/": {
    title: "Real Estate & Corporate Risk em São Paulo | irbroker",
    description:
      "Corretora especializada em Real Estate & Corporate Risk: garantias, riscos patrimoniais, linhas financeiras e responsabilidades para empresas.",
    imageKey: "hero",
  },
  "/comex-broker": {
    title: "Seguro de carga internacional e nacional | Comex Broker",
    description:
      "Seguro e gestão de riscos para o transporte de cargas, internacional e nacional, de importadores e exportadores a transportadoras. RCTR-C, RC-DC e RC-V.",
    imageKey: "comexHero",
  },
  "/wellcare": {
    title: "Plano de saúde e benefícios empresariais | WellCare Broker",
    description:
      "Plano de saúde empresarial, odonto, vida em grupo e previdência, da escolha à renovação. WellCare Broker, empresa de benefícios do Grupo irbroker.",
    imageKey: "wellcare",
  },
  "/real-estate": {
    title: "Seguros para o mercado imobiliário | irbroker",
    description:
      "Proteção para quem constrói valor no mercado imobiliário: garantias, riscos patrimoniais, linhas financeiras e responsabilidades.",
    imageKey: "construction",
  },
  "/corporate": {
    title: "Seguro garantia, patrimonial e D&O para empresas | irbroker",
    description:
      "Proteção para empresas, operações e ativos corporativos: garantias, riscos patrimoniais, linhas financeiras e responsabilidades.",
    imageKey: "corporate",
  },
  "/sobre": {
    title: "Quem somos: Real Estate & Corporate Risk | irbroker",
    description:
      "Corretora especializada em Real Estate & Corporate Risk, dedicada a proteger o patrimônio, as operações, as responsabilidades e os resultados das empresas.",
    imageKey: "about",
  },
  "/conteudos": {
    title: "Radar do mercado e guias de seguros para empresas | irbroker",
    description:
      "Guias e notícias de seguros para empresas: riscos corporativos, mercado imobiliário, transporte de cargas e benefícios, por especialidade do Grupo irbroker.",
    imageKey: "contents",
  },
  "/contato": {
    title: "Fale com a corretora em São Bernardo e Faria Lima | irbroker",
    description:
      "Fale com a irbroker sobre o seguro da sua empresa. Escritórios em São Bernardo do Campo e na Faria Lima (SP). WhatsApp e comercial@irbroker.com.br.",
    imageKey: "hero",
  },
};

/** Rota desconhecida: gerada como 404.html, com noindex e sem canonical. */
export const notFoundMeta: PageMeta = {
  title: "Página não encontrada | irbroker",
  description:
    "A página procurada não existe ou mudou de endereço. Acesse a home ou uma das especialidades do Grupo irbroker.",
  imageKey: "hero",
  noindex: true,
};

const guideImageKeys: Record<string, PageImageKey> = {
  "Comex Broker": "port",
  "Real Estate": "construction",
  "WellCare Broker": "wellcare",
};

for (const guide of guides) {
  metadata[guide.slug] = {
    title: `${guide.seoTitle ?? guide.titulo} | irbroker`,
    description: guide.seoDescription ?? guide.linhaFina,
    imageKey: guideImageKeys[guide.frente] ?? "hero",
    ogType: "article",
  };
}

function normalizePath(path: string): string {
  const pathname = path.split(/[?#]/, 1)[0] || "/";
  if (pathname === "/") return "/";
  return `/${pathname.replace(/^\/+|\/+$/g, "")}`;
}

export function pageMeta(path: string): PageMeta {
  return metadata[normalizePath(path)] ?? notFoundMeta;
}
