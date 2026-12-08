import type { NomeIcone } from "../components/IconeSolucao";
import type { Numero } from "../components/ProofBand";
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
  imageKey: VerticalImageKey;
  bridge?: "comex" | "wellcare";
  /** Nota de aceitação própria (saúde: quem aceita é a operadora). */
  acceptance?: string;
};

export const acceptanceNote =
  "Disponibilidade, aceitação e coberturas dependem da análise de cada seguradora.";

// 08/12 (item 31, opção A): tabela "Principais exposições → Soluções irbroker" dos slides 7–9 da v19, palavra por palavra.
// Chave = título da frente. Cada linha: exposições (Property agrupa 5) → solução. Igual nas páginas Corporate e Real Estate.
// Solução em lista (Comex, slide 7): o 1º item é o nome; os seguintes, linhas de detalhe.
export type TabelaFrente = { linhas: [string[], string | string[]][]; nota?: string };
const NOTA_MODALIDADES = "E outras modalidades estruturadas conforme o contrato e a operação.";
// 08/12 (usuário: "separar, quero ver como fica no site"; "os que tiverem em comum, mantém nos dois"): cada página mostra só as
// linhas da tabela v19 que tocam a sua linha de negócio (ver PROPOSTA-DIVISAO-SOLUCOES.md). Por posição, para valer em PT e EN:
// número = linha da tabela; "4.1" = 2º item do grupo da linha 4 (Property). Ordem das frentes: Garantias, Patrimoniais, Financeiras.
// A validar com o Denys: o v19 não separa as soluções por linha.
const DIVISAO_LINHAS: Record<string, (number | string)[][]> = {
  corporate: [[0, 1, 2, 3, 5, 6, 7], [0, 1, 2, 3, "4.0", "4.3"], [0, 1, 2, 3, 4, 5]],
  "real-estate": [[1, 2, 3, 4, 8, 9], [0, 1, "4.0", "4.1", "4.2", "4.4", 5], [0, 3, 5, 6, 7]],
};
export function tabelaDaLinha(tabela: TabelaFrente, slug: string, frente: number): TabelaFrente {
  const manter = DIVISAO_LINHAS[slug]?.[frente];
  if (!manter) return tabela;
  const linhas = tabela.linhas.flatMap(([exposicoes, solucao], i): TabelaFrente["linhas"] => {
    if (manter.includes(i)) return [[exposicoes, solucao]];
    const itens = exposicoes.filter((_, j) => manter.includes(`${i}.${j}`));
    return itens.length ? [[itens, solucao]] : [];
  });
  return { ...tabela, linhas };
}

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

/** Uma aba de soluções (painel com foto, frase, textos, aplicações e tabela). Usada pela irbroker e pela Comex. */
export type AbaSolucao = { titulo: string; frase: string; icone: NomeIcone; foto: string; textos?: string[]; aplicacoes?: [string, string]; tabela: TabelaFrente };

// 08/12, item 50 (usuário: "pode seguir"): seções da página Comex com o texto literal do institucional v29 aprovado pelo Denys
// (slides 3, 4, 5–7, 9 e 13). Única troca: "Nacional e Internacional" do slide 5 vira "Internacional e Nacional" (regra de 12/11).
export const comexV29 = {
  tecnologia: {
    rotulo: "O que nos torna diferentes",
    titulo: "Mais do que seguro de Transporte: Conhecimento e tecnologia para a sua operação",
    texto: "Integramos conhecimento e tecnologia para proteger operações logísticas e cadeias de suprimento de ponta a ponta.",
    subtitulo: "Tecnologia Proprietária Aplicada à Gestão de Riscos",
    itens: [
      "Averbação integrada",
      "Emissão automática de certificados",
      "Cotação automática para embarques avulsos",
      "Painéis de controle gerencial",
      "Indicadores de custos e operações",
      "Acompanhamento de processos e conformidade",
      "Redução de erros e retrabalho operacional",
      "Mais governança, rastreabilidade e controle",
    ],
  },
  rota: {
    rotulo: "Para quem entregamos valor",
    titulo: "Uma única operação. Diferentes agentes. Múltiplos riscos.",
    textos: [
      "Uma única operação pode envolver múltiplos agentes, diferentes responsabilidades e riscos distribuídos ao longo de toda a cadeia logística.",
      "A Comex Broker entende e apoia empresas na identificação, avaliação, tratamento e gestão dos riscos que acompanham a movimentação de mercadorias da origem ao destino, construindo soluções securitárias sob medida.",
    ],
    // Uma etapa por público de `audience`, na mesma ordem.
    etapas: ["Origem", "Trânsito internacional", "Desembaraço aduaneiro", "Transporte nacional", "Destino"],
  },
  perfis: {
    rotulo: "Soluções por perfil de operação",
    cabecalho: "Estratégia de proteção Comex Broker",
    abas: [
      {
        titulo: "Embarcadores e Proprietários da Carga",
        frase: "A proteção da carga começa antes do embarque.",
        textos: [
          "Entender responsabilidades, coberturas e exposições é tão importante quanto garantir a movimentação da mercadoria.",
          "Embarcadores estão expostos a riscos que podem gerar perdas financeiras significativas e impactar a continuidade das operações. A proteção efetiva resulta da combinação entre cobertura adequada, responsabilidades bem definidas e gestão contínua dos riscos.",
        ],
        icone: "navio",
        foto: "comex-perfil-embarcadores",
        tabela: {
          linhas: [
            [["Danos, avarias e perdas de mercadorias em trânsito"], "Seguro de Transporte Internacional e Nacional, por meio de apólices abertas ou embarques avulsos, estruturado de acordo com o perfil da carga e da operação."],
            [["Riscos de crédito nas operações comerciais"], "Seguro de Crédito e apoio na avaliação das exposições financeiras da cadeia comercial."],
            [["Falhas operacionais, embarques sem cobertura e inconsistências de informações"], "Averbação eletrônica integrada, validações operacionais e monitoramento contínuo das movimentações seguradas."],
            [["Baixa visibilidade sobre riscos, custos e desempenho das operações"], "Painéis gerenciais com indicadores de embarques, custos, exposições, processos e utilização das apólices."],
            [["Processos manuais, retrabalho e risco de erros administrativos"], "Tecnologia proprietária para emissão automática de certificados, gestão de cartas-protesto, controles operacionais e automação dos processos de seguro."],
          ],
        },
      },
      {
        titulo: "Agentes da cadeia logística",
        frase: "Agentes de Carga, NVOCCs e Despachantes Aduaneiros.",
        textos: [
          "A coordenação de operações internacionais envolve responsabilidades profissionais, contratuais e operacionais. A Comex Broker combina soluções para proteger a atividade desses prestadores de serviços e oferecer segurança adicional às operações de seus clientes.",
        ],
        icone: "maleta",
        foto: "comex-perfil-agentes",
        tabela: {
          linhas: [
            [["Erros, omissões e falhas na prestação dos serviços logísticos"], "Seguro de Responsabilidade Civil Profissional (E&O), com coberturas para prejuízos decorrentes de falhas operacionais e documentais."],
            [["Danos, avarias e perdas de mercadorias sob sua gestão ou contratação"], "Seguro de Responsabilidade Civil do Agente de Carga e coberturas complementares para operações logísticas."],
            [["Perdas e danos às mercadorias em operações de importação e exportação"], "Seguro de Transporte Internacional, com apólices abertas ou avulsas, conforme a frequência e o perfil das operações."],
            [["Exigências e obrigações perante autoridades aduaneiras"], "Garantia Aduaneira para atendimento às exigências e compromissos assumidos nas operações de comércio exterior."],
            [["Baixa visibilidade sobre riscos, processos e operações seguradas"], "Painéis gerenciais com indicadores de exposições, movimentações e performance operacional."],
            [["Processos manuais sujeitos a retrabalho e erros operacionais"], "Tecnologia proprietária para automação de certificados, gestão documental, cartas-protesto e controles operacionais."],
          ],
        },
      },
      {
        titulo: "Transportadores",
        frase: "Transportadores rodoviários de cargas e operadores logísticos.",
        textos: [
          "Transportadores rodoviários e operadores logísticos estão expostos a riscos que podem comprometer suas cargas e operações. A Comex Broker estrutura soluções integradas de seguros para proteger as responsabilidades das empresas, as mercadorias transportadas e a continuidade dos negócios ao longo de toda a cadeia logística.",
        ],
        icone: "caminhao",
        foto: "comex-perfil-transportadores",
        tabela: {
          linhas: [
            [["Acidentes, tombamentos, colisões e danos às cargas durante o transporte"], ["Seguro de Responsabilidade Civil do Transportador (RCTR-C)", "Coberturas adequadas aos riscos da operação"]],
            [["Roubo, furto e desaparecimento de mercadorias durante o transporte"], ["Seguro de Responsabilidade Civil por Desaparecimento de Carga (RC-DC)", "Conforme o perfil operacional e as condições contratadas"]],
            [["Danos a terceiros, falhas operacionais e responsabilidades nas atividades logísticas"], ["RC-V, RC Operações e E&O", "Circulação dos veículos e prestação dos serviços logísticos"]],
            [["Vazamentos, derramamentos e contaminação no transporte ou nas operações logísticas"], ["Responsabilidade Civil Ambiental (RCA)", "Reclamações por danos ambientais de eventos cobertos", "Custos de contenção e remediação, quando contratados"]],
            [["Danos, perdas ou avarias em mercadorias armazenadas, movimentadas ou distribuídas"], ["Seguro de transporte e coberturas de responsabilidade civil", "Armazenagem, movimentação e distribuição, conforme os riscos"]],
          ],
        },
      },
    ] as AbaSolucao[],
  },
  numeros: {
    rotulo: "Nossa estrutura · Números",
    titulo: "O Grupo irbroker em números.",
    texto: "A Comex Broker conta com a estrutura, o relacionamento com o mercado segurador e a experiência do Grupo irbroker.",
    itens: [
      ["+", "R$", 15, "bi", "em patrimônio segurado", ""],
      ["+", "R$", 700, "mi", "em garantias", ""],
      ["+", "", 20, "", "seguradoras e resseguradoras parceiras", ""],
      ["+", "", 20, "anos", "de mercado dos profissionais", ""],
    ] as Numero[],
  },
  diagnostico: {
    rotulo: "Contato",
    titulo: "Diagnóstico de riscos para o seu negócio.",
    texto: "Uma análise especializada para avaliar exposições, responsabilidades, coberturas e processos que impactam a segurança da sua operação.",
    itens: ["Exposições", "Responsabilidades", "Coberturas", "Processos"],
    convite: "Convidamos você para uma reunião de diagnóstico para discutir os riscos que realmente importam para o seu negócio.",
  },
};
export type ComexV29 = typeof comexV29;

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
    imageKey: "construction",
  },
  {
    slug: "corporate",
    name: "Riscos Corporativos",
    // Textos do usuário (18/11).
    // 02/12: textos do institucional irbroker v10 (Corporate + Real Estate, slides 4, 6–9). Só texto; layout e fotos iguais.
    tagline: "Gestão de riscos corporativos e operações.",
    // 08/12, item 46 (usuário; slide 6 da v19). A frase antiga segue nas linhas de negócio da Home.
    title: "Soluções estruturadas para diferentes perfis de risco.",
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
    imageKey: "corporate",
  },
  {
    slug: "comex-broker",
    name: "Comex Broker",
    // Textos do usuário (18/11); "internacional e nacional" na ordem da regra de 12/11.
    tagline: "Gestão de riscos para comércio exterior e logística.",
    // 02/12: slogan, apresentação e públicos do institucional Comex v29 aprovado pelo Denys (slides 1, 2 e 4).
    // 08/12, item 50: título sem ponto final, como no slide 1.
    title: "Seguros e gestão de riscos para quem opera globalmente",
    intro:
      "A Comex Broker, empresa do Grupo irbroker, é uma corretora de seguros especializada na gestão de riscos do comércio exterior que estrutura soluções de proteção para empresas que operam além das fronteiras.",
    audience: [
      "Embarcadores, Exportadores e Tradings",
      "Agentes de Carga (Freight Forwarders), NVOCCs e Operadores Multimodais (OTM)",
      "Despachantes Aduaneiros e Consultorias de Comércio Exterior",
      "Transportadores rodoviários de carga e operadores logísticos",
      "Importadores, Compradores e Destinatários",
    ],
    // 08/12, item 50: nomes e ordem do cartão Comex do slide 8 (painel do menu); textos dos slides 6, 5 e 7.
    // Na página, Soluções são as abas por perfil (comexV29.perfis).
    solutions: [
      [
        "Seguro internacional de cargas",
        "Com apólices abertas ou avulsas, conforme a frequência e o perfil das operações.",
        "navio",
      ],
      [
        "Seguro de transporte nacional",
        "Por meio de apólices abertas ou embarques avulsos, estruturado de acordo com o perfil da carga e da operação.",
        "caminhao",
      ],
      [
        "RCTR-C, RC-DC e RC-V",
        "Seguro de Responsabilidade Civil do Transportador (RCTR-C), Seguro de Responsabilidade Civil por Desaparecimento de Carga (RC-DC) e RC-V, conforme o perfil operacional e as condições contratadas.",
        "balanca",
      ],
    ],
    imageKey: "port",
    bridge: "comex",
    acceptance: "Coberturas e aceitação dependem da análise de cada seguradora.", // slide 13 da v29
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
