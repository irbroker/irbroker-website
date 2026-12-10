// Versão em inglês de content.ts (08/12): mesmos slugs, ícones e fotos; só o texto muda.
// Ao mudar um texto em content.ts, atualize aqui também.
import {
  verticals,
  type PageMeta,
  type SiteRoute,
  type Vertical,
  type TabelaFrente,
  type ComexV29,
  type WellcareV33,
} from "./content";
import { guidesEn } from "./guides.en";

export const acceptanceNoteEn =
  "Availability, acceptance and coverage are subject to each insurer's underwriting.";

// Inglês da tabela dos slides 7–9 (ver exposicoesV19 em content.ts; mesma ordem). Soluções = nomes já usados nas páginas EN.
const NOTE_TYPES_EN = "And other structured types depending on the contract and the operation.";
export const exposicoesV19En: Record<string, TabelaFrente> = {
  Guarantees: {
    linhas: [
      [["Bid participation"], "Bid Bond"],
      [["Contract performance"], "Performance Bond"],
      [["Advance payments"], "Advance Payment Bond"],
      [["Payment retention"], "Contract Guarantees"],
      [["Corrective maintenance"], "Maintenance Bond"],
      [["Court proceedings"], "Judicial Guarantee"],
      [["Tax proceedings"], "Tax Judicial Guarantee"],
      [["Appeal deposits"], "Labor Appeal Guarantee"],
      [["Corporate leases"], "Rent Guarantee Insurance"],
      [["Structured real estate transactions"], "Letter of Guarantee and Capitalization Bond"],
    ],
    nota: NOTE_TYPES_EN,
  },
  "Property Risks": {
    linhas: [
      [["Physical damage to assets"], "Property Programs"],
      [["Business interruption"], "Business Interruption"],
      [["Critical equipment"], "Equipment Insurance"],
      [["Corporate offices"], "Commercial Package"],
      [["Fire and natural events", "Commercial office floors", "Logistics parks", "Distribution centers", "Warehouses and storage facilities"], "Property"],
      [["Data Centers"], "Specialized Property Programs"],
    ],
    nota: "And specialized property programs for more complex assets and operations.",
  },
  "Financial Lines and Liability": {
    linhas: [
      [["Directors' and officers' liability"], "D&O"],
      [["Professional errors"], "E&O"],
      [["Cyber risks"], "Cyber"],
      [["Damage caused to third parties"], "General Liability"],
      [["Product liability"], "Product Liability"],
      [["Service provision"], "Professional Liability"],
      [["Property owners"], "Property Owner's Liability"],
      [["Tenants"], "Tenant's Liability"],
    ],
    nota: NOTE_TYPES_EN,
  },
};

// Inglês de comexV29 (content.ts; mesma ordem). Tradução sóbria; a v29 só tem em inglês o slogan.
// Tradução das abas da WellCare (v33, slides 4–7); mesmas fotos e ícones.
export const wellcareV33En: WellcareV33 = {
  rotulo: "Our solutions",
  cabecalho: "How WellCare acts",
  abas: [
    {
      titulo: "Corporate Health",
      frase: "Evidence-based health management.",
      textos: ["Corporate health today influences productivity, absenteeism, retention and financial sustainability."],
      aplicacoes: ["Solutions", "Corporate Health Plans · Dental Plans · Claims Ratio Management · Strategic Benefits Consulting"],
      icone: "saude",
      foto: "wellcare-aba-saude-corporativa",
      tabela: {
        colunas: ["Main challenges", "How WellCare acts"],
        linhas: [
          [["Rising healthcare costs"], "Indicator management and monitoring"],
          [["High claims ratio"], "Ongoing follow-up and action plans"],
          [["Low preventive engagement"], "Awareness and prevention programs"],
          [["Little visibility into utilization"], "Management dashboards and analytics"],
          [["Complex renewals"], "Market strategy and technical negotiation"],
        ],
      },
    },
    {
      titulo: "Protection and Benefits",
      frase: "Security for people. Sustainability for the organization.",
      textos: ["We structure programs that strengthen companies' value proposition to their employees, supporting talent attraction, retention and engagement."],
      icone: "familia",
      foto: "wellcare-aba-protecao-beneficios",
      tabela: [
        { colunas: ["Protection"], linhas: [[[], "Group Life"], [[], "Personal Accident"], [[], "Corporate Pension Plans"]] },
        { colunas: ["Benefits"], linhas: [[[], "Meal Vouchers"], [[], "Food Vouchers"], [[], "Well-Being Programs"]] },
      ],
    },
    {
      titulo: "Mental Health and Psychosocial Risks",
      frase: "From care to prevention.",
      textos: ["Brazil's NR-1 regulation has heightened attention to psychosocial risks. Beyond complying with the standard, companies need to understand what affects their teams' health and performance."],
      icone: "mente",
      foto: "wellcare-aba-saude-mental",
      tabela: {
        colunas: ["How WellCare supports this agenda"],
        linhas: [
          [[], ["Population assessment", "Mapping of indicators and points of attention."]],
          [[], ["Education and awareness", "Initiatives focused on mental health, well-being and prevention."]],
          [[], ["Ongoing monitoring", "Tracking how the population's indicators evolve."]],
          [[], ["Integration with corporate programs", "Support for health, quality-of-life and people management initiatives."]],
          [[], ["Decision intelligence", "Structured information for HR, leadership and senior management."]],
        ],
      },
    },
    {
      titulo: "Day Health",
      frase: "Care is an ongoing process.",
      textos: ["Day Health runs permanent awareness, prevention and health promotion initiatives in companies."],
      icone: "ciclo",
      foto: "wellcare-aba-day-health",
      tabela: {
        colunas: [],
        linhas: [
          [[], "Health Education"],
          [[], "Conscious Use of Benefits"],
          [[], "Healthy Habits"],
          [[], "Risk Anticipation"],
          [[], "Well-Being Promotion"],
          [[], "Indicator Monitoring"],
          [[], "Continuous Program Improvement"],
        ],
      },
    },
  ],
};

export const comexV29En: ComexV29 = {
  // 08/12 (usuário: "remover"): saíram as seções de tecnologia (slide 3) e da rota (slide 4) da página Comex.
  perfis: {
    rotulo: "Solutions by operation profile",
    cabecalho: "Comex Broker protection strategy",
    abas: [
      {
        titulo: "Shippers and Cargo Owners",
        frase: "Cargo protection starts before shipment.",
        textos: [
          "Understanding responsibilities, coverage and exposures is as important as ensuring the movement of the goods.",
          "Shippers are exposed to risks that can cause significant financial losses and affect business continuity. Effective protection comes from combining adequate coverage, well-defined responsibilities and ongoing risk management.",
        ],
        icone: "navio",
        foto: "comex-perfil-embarcadores",
        tabela: {
          linhas: [
            [["Damage to and loss of goods in transit"], "International and Domestic Cargo Insurance, through open covers or single-shipment policies, structured according to the cargo and operation profile."],
            [["Credit risk in commercial transactions"], "Credit Insurance and support in assessing the financial exposures of the commercial chain."],
            [["Operational failures, uninsured shipments and inconsistent information"], "Integrated electronic shipment declarations, operational validations and ongoing monitoring of insured movements."],
            [["Low visibility of risks, costs and operational performance"], "Management dashboards with indicators on shipments, costs, exposures, processes and policy use."],
            [["Manual processes, rework and risk of administrative errors"], "Proprietary technology for automatic certificate issuance, letter of protest management, operational controls and automation of insurance processes."],
          ],
        },
      },
      {
        titulo: "Logistics chain agents",
        frase: "Freight Forwarders, NVOCCs and Customs Brokers.",
        textos: [
          "Coordinating international operations involves professional, contractual and operational responsibilities. Comex Broker combines solutions to protect the business of these service providers and to provide additional security to their clients' operations.",
        ],
        icone: "maleta",
        foto: "comex-perfil-agentes",
        tabela: {
          linhas: [
            [["Errors, omissions and failures in providing logistics services"], "Professional Liability Insurance (E&O), covering losses arising from operational and documentation failures."],
            [["Damage to and loss of goods under their management or contracting"], "Freight Forwarder Liability Insurance and complementary coverage for logistics operations."],
            [["Loss of and damage to goods in import and export operations"], "International Cargo Insurance, with open covers or single-shipment policies, according to the frequency and profile of the operations."],
            [["Requirements and obligations before customs authorities"], "Customs Bonds to meet the requirements and commitments undertaken in foreign trade operations."],
            [["Low visibility of risks, processes and insured operations"], "Management dashboards with indicators on exposures, movements and operational performance."],
            [["Manual processes prone to rework and operational errors"], "Proprietary technology for certificate automation, document management, letters of protest and operational controls."],
          ],
        },
      },
      {
        titulo: "Carriers",
        frase: "Road cargo carriers and logistics operators.",
        textos: [
          "Road carriers and logistics operators are exposed to risks that can compromise their cargo and operations. Comex Broker structures integrated insurance solutions to protect companies' liabilities, the goods transported and business continuity along the entire logistics chain.",
        ],
        icone: "caminhao",
        foto: "comex-perfil-transportadores",
        tabela: {
          linhas: [
            [["Accidents, overturns, collisions and damage to cargo during transport"], ["Road Carrier Liability Insurance (RCTR-C)", "Coverage suited to the risks of the operation"]],
            [["Theft and disappearance of goods during transport"], ["Cargo Disappearance Liability Insurance (RC-DC)", "According to the operational profile and the contracted terms"]],
            [["Third-party damage, operational failures and liabilities in logistics activities"], ["RC-V, Operations Liability and E&O", "Vehicle use and provision of logistics services"]],
            [["Leaks, spills and contamination in transport or logistics operations"], ["Environmental Liability (RCA)", "Claims for environmental damage from covered events", "Containment and remediation costs, when contracted"]],
            [["Damage to or loss of goods stored, handled or distributed"], ["Cargo insurance and liability coverage", "Storage, handling and distribution, according to the risks"]],
          ],
        },
      },
    ],
  },
  // 08/12 (usuário: "remover, pois já tem no início"): sem a faixa de números na página Comex (estão na Home).
  // 08/12 (usuário: "remover"): sem o bloco de diagnóstico; o fechamento "Vamos conversar" já convida para o contato.
};

const verticalDataEn: Vertical[] = [
  {
    slug: "corporate",
    name: "Corporate Risks",
    tagline: "Corporate risk and operations management.",
    title: "Structured solutions for different risk profiles.",
    intro:
      "Every organization is exposed to risks of different kinds that can affect its results, its continuity and its capacity to grow.",
    audience: [],
    solutions: [
      [
        "Guarantees",
        "Security for contracts, obligations and business commitments.",
        "garantia",
        "Service Provision · Supply · Business Contracts · Litigation",
        "Bid Bond · Performance Bond · Advance Payment Bond · Contract Guarantees · Maintenance Bond · Judicial Guarantee · Tax Judicial Guarantee · Labor Appeal Guarantee · Rent Guarantee Insurance · Letter of Guarantee and Capitalization Bond",
      ],
      [
        "Property Risks",
        "Protection for the assets that sustain the business.",
        "predio",
        "Industries · Distribution Centers · Offices · Commercial Operations",
        "Property Programs · Business Interruption · Equipment Insurance · Commercial Package · Property · Specialized Property Programs",
      ],
      [
        "Financial Lines and Liability",
        "Protection for decisions, liabilities and business continuity.",
        "financeiro",
        "Service Companies · Industries · Retail · Corporate Operations",
        "D&O · E&O · Cyber · General Liability · Product Liability · Professional Liability · Property Owner's Liability · Tenant's Liability",
      ],
    ],
    imageKey: "corporate",
  },
  {
    slug: "real-estate",
    name: "Real Estate",
    tagline: "Risk management for real estate assets and operations.",
    title: "Protection for those who build value in real estate.",
    intro:
      "Throughout the real estate cycle, a single asset goes through different phases, involves multiple parties and is exposed to risks that can affect investments, operations, revenue and asset value.",
    // 08/12 (usuário: "remover esse aqui"): sem "Para quem é"; os perfis já estão em "Aplicações" das Soluções.
    audience: [],
    solutions: [
      [
        "Guarantees",
        "Security for contracts, obligations and business commitments.",
        "chave",
        "Development · Construction · Land Swaps · Built to Suit · Sale & Leaseback · Leases",
        "Bid Bond · Performance Bond · Advance Payment Bond · Contract Guarantees · Maintenance Bond · Judicial Guarantee · Tax Judicial Guarantee · Labor Appeal Guarantee · Rent Guarantee Insurance · Letter of Guarantee and Capitalization Bond",
      ],
      [
        "Property Risks",
        "Protection for the assets that sustain the business.",
        "predio",
        "Corporate Office Floors · Logistics Parks · Warehouses · Data Centers · Income-Generating Assets",
        "Property Programs · Business Interruption · Equipment Insurance · Commercial Package · Property · Specialized Property Programs",
      ],
      [
        "Financial Lines and Liability",
        "Protection for decisions, liabilities and business continuity.",
        "balanca",
        "Owners · Investors · Developers · Property Managers · Landlords",
        "D&O · E&O · Cyber · General Liability · Product Liability · Professional Liability · Property Owner's Liability · Tenant's Liability",
      ],
    ],
    imageKey: "construction",
  },
  {
    slug: "comex-broker",
    name: "Comex Broker",
    tagline: "Insurance solutions for the foreign trade supply chain.",
    title: "Insurance and risk management for companies that operate globally",
    // 09/12: Paula's wording.
    intro:
      "Comex Broker, an irbroker group company, specializes in insurance and risk management for foreign trade and international logistics operations.",
    introMais:
      "We structure solutions to protect goods, liabilities and operational flows across the entire supply chain, connecting shippers, importers, exporters, carriers and logistics operators from origin to final destination.",
    audience: [
      "Shippers, Exporters and Trading Companies",
      "Freight Forwarders, NVOCCs and Multimodal Transport Operators (MTO)",
      "Customs Brokers and Foreign Trade Consultancies",
      "Road carriers and logistics operators",
      "Importers, Buyers and Consignees",
    ],
    solutions: [
      [
        "International cargo insurance",
        "With open covers or single-shipment policies, according to the frequency and profile of the operations.",
        "navio",
      ],
      [
        "Domestic cargo insurance",
        "Through open covers or single-shipment policies, structured according to the cargo and operation profile.",
        "caminhao",
      ],
      [
        "RCTR-C, RC-DC and RC-V",
        "Road Carrier Liability Insurance (RCTR-C), Cargo Disappearance Liability Insurance (RC-DC) and RC-V, according to the operational profile and the contracted terms.",
        "balanca",
      ],
    ],
    imageKey: "port",
    bridge: "comex",
    acceptance: "Coverage and acceptance are subject to each insurer's analysis.",
  },
  {
    slug: "wellcare",
    name: "WellCare Broker",
    tagline: "Health, life, pension and corporate benefits insurance.",
    title: "Intelligence to care for people. Strategy to sustain results.",
    intro: "WellCare Broker is a consultancy specialized in corporate health, benefits and people protection.",
    audience: [],
    solutions: [
      ["Health", "Corporate Health Plans", "saude"],
      ["Dental", "Dental Plans", "dente"],
      ["Group Life", "Group Life · Personal Accident", "familia"],
      ["Pension", "Corporate Pension Plans", "previdencia"],
      ["Benefits", "Meal Vouchers · Food Vouchers · Well-Being Programs", "refeicao"],
    ],
    imageKey: "wellcare",
    bridge: "wellcare",
    acceptance: "Coverage and acceptance are subject to each health plan operator's and insurer's analysis.",
  },
];

/** Mesma ordem de exibição de `verticals` (por slug). */
export const verticalsEn: Vertical[] = verticals.map(
  pt => verticalDataEn.find(item => item.slug === pt.slug)!
);

/** Nome em português da frente (o que vai ao n8n e à Lia), a partir do nome em qualquer idioma. */
export function ptFrontName(name: string) {
  const slug = verticalsEn.find(item => item.name === name)?.slug;
  return verticals.find(item => item.slug === slug)?.name ?? name;
}

/** Nome em inglês da frente vinda de ?frente= (aceita o nome em português); "" se não for uma frente. */
export function frontNameEn(value: string | null) {
  if (!value) return "";
  const pt = verticals.find(item => item.name === value);
  const name = pt
    ? verticalsEn.find(item => item.slug === pt.slug)!.name
    : value;
  return verticalsEn.some(item => item.name === name) ? name : "";
}

export const routesEn: SiteRoute[] = [
  { path: "/en", title: "Home" },
  ...verticalsEn.map(vertical => ({
    path: `/en/${vertical.slug}`,
    title: vertical.name,
  })),
  { path: "/en/sobre", title: "About us" },
  { path: "/en/conteudos", title: "News & Insights" },
  ...guidesEn
    .map(guide => ({
      path: `/en${guide.slug}`,
      title: guide.titulo,
      front: guide.frente,
    }))
    .sort(
      (a, b) =>
        verticalsEn.findIndex(item => item.name === a.front) -
        verticalsEn.findIndex(item => item.name === b.front)
    )
    .map(({ path, title }) => ({ path, title })),
  { path: "/en/contato", title: "Contact" },
];

// Chave = caminho sem o /en.
const metadataEn: Record<string, PageMeta> = {
  "/": {
    title: "Corporate & real estate insurance broker in São Paulo | irbroker",
    description:
      "Broker specialized in Real Estate & Corporate Risk: guarantees, property risks, financial lines and liability for companies.",
    imageKey: "hero",
  },
  "/comex-broker": {
    title: "International and domestic cargo insurance | Comex Broker",
    description:
      "Insurance and risk management for international and domestic cargo, from importers and exporters to road carriers. RCTR-C, RC-DC and RC-V.",
    imageKey: "comexHero",
  },
  "/wellcare": {
    title: "Corporate health plans and benefits | WellCare Broker",
    description:
      "Corporate health, dental, group life and pension plans, from selection to renewal. WellCare Broker, the irbroker Group's benefits company.",
    imageKey: "wellcare",
  },
  "/real-estate": {
    title: "Insurance for the real estate market | irbroker",
    description:
      "Protection for those who build value in real estate: guarantees, property risks, financial lines and liability.",
    imageKey: "construction",
  },
  "/corporate": {
    title: "Surety, property and D&O insurance for companies | irbroker",
    description:
      "Protection for companies, operations and corporate assets: guarantees, property risks, financial lines and liability.",
    imageKey: "corporate",
  },
  "/sobre": {
    title: "About us: Real Estate & Corporate Risk | irbroker",
    description:
      "Broker specialized in Real Estate & Corporate Risk, dedicated to protecting companies' assets, operations, liabilities and results.",
    imageKey: "about",
  },
  "/conteudos": {
    title: "Market news and insurance guides for companies | irbroker",
    description:
      "Insurance guides and news for companies: corporate risks, real estate, cargo insurance and benefits, by irbroker Group specialty.",
    imageKey: "contents",
  },
  "/contato": {
    title: "Contact our offices in São Bernardo and Faria Lima | irbroker",
    description:
      "Talk to irbroker about your company's insurance. Offices in São Bernardo do Campo and Faria Lima (São Paulo). WhatsApp and comercial@irbroker.com.br.",
    imageKey: "hero",
  },
};

export const notFoundMetaEn: PageMeta = {
  title: "Page not found | irbroker",
  description:
    "The page you are looking for does not exist or has moved. Visit the home page or one of the irbroker Group's specialties.",
  imageKey: "hero",
  noindex: true,
};

const guideImageKeys: Record<string, PageMeta["imageKey"]> = {
  "Comex Broker": "port",
  "Real Estate": "construction",
  "WellCare Broker": "wellcare",
};
for (const guide of guidesEn) {
  metadataEn[guide.slug] = {
    title: `${guide.seoTitle ?? guide.titulo} | ${guide.frente === "Real Estate" ? "irbroker" : guide.frente}`,
    description: guide.seoDescription ?? guide.linhaFina,
    imageKey: guideImageKeys[guide.frente] ?? "hero",
    ogType: "article",
  };
}

/** Recebe o caminho sem o /en. */
export function pageMetaEn(path: string): PageMeta {
  const pathname = path.split(/[?#]/, 1)[0] || "/";
  const normalized =
    pathname === "/" ? "/" : `/${pathname.replace(/^\/+|\/+$/g, "")}`;
  return metadataEn[normalized] ?? notFoundMetaEn;
}

/** Texto alternativo das fotos de media.ts em inglês. */
export const mediaAltEn: Record<string, string> = {
  hero: "Aerial view of Ibirapuera Park and the Obelisk in São Paulo.",
  comexHero: "Container ship at sea, seen from above.",
  transport: "White semi-trailer truck parked in a carrier's yard.",
  port: "Container ship arriving at a port city, seen from above.",
  construction: "Mirrored office towers seen from below against a blue sky.",
  corporate: "Executives in suits talking in a boardroom.",
  wellcare: "Healthcare professional talking with an employee by the window.",
  forest: "Tree canopies seen from below against the sky.",
  about:
    "The whale sculpture in front of the mirrored towers of Avenida Faria Lima, São Paulo, by day.",
  contents: "City buildings at dusk.",
};
