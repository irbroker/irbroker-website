// Versão em inglês de content.ts (08/12): mesmos slugs, ícones e fotos; só o texto muda.
// Ao mudar um texto em content.ts, atualize aqui também.
import {
  verticals,
  type PageMeta,
  type SiteRoute,
  type Vertical,
  type TabelaFrente,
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

const verticalDataEn: Vertical[] = [
  {
    slug: "corporate",
    name: "Corporate Risks",
    tagline: "Corporate risk and operations management.",
    title: "Protection for companies, operations and corporate assets.",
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
    signals: [
      "Board, investor or new partner requiring D&O",
      "Tender or major client requiring a surety bond, liability or cyber insurance",
      "Court deposit tying up cash",
    ],
    faq: [
      [
        "What is D&O insurance?",
        "Directors and officers liability insurance covers executives for management decisions. It protects their personal assets, with defense costs and indemnities as set out in the policy.",
      ],
      [
        "What is the difference between general liability and D&O?",
        "General liability responds to third-party damage caused by the company's activities. D&O protects executives against claims arising from management decisions. They are different risks, and one does not replace the other.",
      ],
      [
        "What does cyber insurance usually cover?",
        "Typically, the consequences of incidents such as data breaches or attacks: response and recovery costs and third-party claims, as set out in the policy. The structure varies considerably from one company to another.",
      ],
      [
        "What is the difference between a bid bond and a performance bond?",
        "A bid bond supports participation in a tender. A performance bond guarantees that the contract will be fulfilled once signed. The tender or the contract states which one is required and on what terms.",
      ],
      [
        "Can a surety bond replace a court deposit?",
        "Judicial surety exists to be used in legal proceedings in place of a cash deposit or attachment, as accepted by the court. Whether it applies to your case depends on its analysis.",
      ],
      [
        "Does irbroker serve small and mid-sized companies?",
        "Yes. We place commercial and property insurance for small, mid-sized and large companies, as well as liability lines and surety bonds.",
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
    audience: [
      "Real estate funds and investors",
      "Developers and builders",
      "Property owners and managers",
      "Logistics parks and office towers",
      "Property management companies",
    ],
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
    signals: [
      "Construction or lease contract requiring a guarantee",
      "Contract amendment that increased the contract value",
      "A guarantor who withdrew, or a cash deposit tying up cash flow",
    ],
    faq: [
      [
        "Does irbroker place surety bonds for construction and real estate contracts?",
        "Yes. We work with contract surety for construction, development and lease agreements, as well as rent guarantee insurance and capitalization bonds. Acceptance and terms depend on the insurer's analysis of the company and the contract.",
      ],
      [
        "What is a capitalization bond used in leases?",
        "It is a financial instrument with its own rules that can be used as the guarantee in a lease agreement. The amount generally remains invested for the term of the lease and can be redeemed at the end, according to the bond's rules. It is not insurance, and it is worth comparing with the other guarantees.",
      ],
      [
        "Can insurance replace a guarantor in a lease?",
        "Yes. Rent guarantee insurance replaces the personal guarantor or the cash deposit and guarantees the landlord the rent and charges set out in the contract. Approval depends on the analysis of the tenant.",
      ],
      [
        "Does a surety bond cover damage to the construction works?",
        "No, these are different protections. A performance bond covers fulfillment of the contract; damage to the works themselves falls under engineering (construction all risks) insurance, and damage to neighbors and third parties under construction liability insurance.",
      ],
      [
        "Does irbroker serve real estate funds and logistics parks?",
        "Yes. Funds and investors, developers, builders, logistics parks and office towers are among the profiles we serve, with guarantees, property insurance and liability lines.",
      ],
    ],
    imageKey: "construction",
  },
  {
    slug: "comex-broker",
    name: "Comex Broker",
    tagline: "Risk management for foreign trade and logistics.",
    title: "Insurance and risk management for companies that operate globally.",
    intro:
      "Comex Broker, an irbroker Group company, is an insurance broker specialized in foreign trade risk management, structuring protection for companies that operate across borders.",
    audience: [
      "Shippers, Exporters and Trading Companies",
      "Freight Forwarders, NVOCCs and Multimodal Transport Operators (MTO)",
      "Customs Brokers and Foreign Trade Consultancies",
      "Road carriers and logistics operators",
      "Importers, Buyers and Consignees",
    ],
    solutions: [
      [
        "International and Domestic Cargo Insurance",
        "Through open covers or single-shipment policies, structured according to the cargo and operation profile.",
        "navio",
      ],
      [
        "RCTR-C, RC-DC and RC-V",
        "The three mandatory insurance coverages for road cargo carriers in Brazil.",
        "caminhao",
      ],
      [
        "Proprietary technology",
        "For automatic certificate issuance, letter of protest management, operational controls and automation of insurance processes.",
        "certificado",
      ],
    ],
    signals: [
      "New route, origin, destination or commodity",
      "Larger fleet or new type of cargo",
      "Buying on CIF terms without knowing what the supplier's insurance covers",
      "Uncertainty about whether every shipment is declared, with a limit above the most valuable cargo",
    ],
    faq: [
      [
        "Does Comex Broker handle freight or customs clearance?",
        "No. Comex Broker is an insurance broker, an irbroker Group company, focused on cargo insurance, international and domestic. Freight and customs clearance are handled by carriers, freight forwarders and customs brokers.",
      ],
      [
        "I bought on CIF terms. Is my cargo already protected?",
        "Under CIF, the seller buys the insurance, and the rule only requires minimum, more restricted cover. Whether the shipment is protected, and on what terms, depends on the policy that was placed.",
      ],
      [
        "I bought on FOB terms. Do I need to buy insurance?",
        "Under FOB, insurance is not among the seller's obligations, and the risk passes to the buyer at a point in the voyage. Buying cover is the buyer's decision, and many importers prefer to have their own policy.",
      ],
      [
        "What insurance does a road carrier need to have?",
        "Since Law 14.599/2023, RCTR-C, RC-DC and RC-V are the three mandatory insurance coverages for road cargo carriers in Brazil, each for a different risk.",
      ],
      [
        "Does RCTR-C cover cargo theft?",
        "No. RCTR-C responds to damage to the cargo in accidents involving the vehicle, such as collision, rollover or fire. Robbery and theft fall under RC-DC.",
      ],
      [
        "What is a shipment declaration?",
        "It is the notice of each shipment to the insurer, with the cargo details. A shipment that is not declared, or declared late, may be left without cover.",
      ],
    ],
    imageKey: "port",
    bridge: "comex",
  },
  {
    slug: "wellcare",
    name: "WellCare Broker",
    tagline: "Health, life and corporate benefits management.",
    title: "Solutions that protect people and strengthen organizations.",
    intro:
      "Specialized in protecting organizations' human capital, integrating insurance, benefits and health intelligence to promote well-being, productivity and the sustainability of corporate programs.",
    audience: [
      "Companies of all sizes",
      "HR and benefits management",
      "Senior management and finance",
      "Individuals and families",
    ],
    solutions: [
      [
        "Corporate and individual health plans",
        "Plans for the company's team and for individuals and families.",
        "saude",
      ],
      ["Dental", "Dental plans for employees and dependents.", "dente"],
      [
        "Group life and personal accident",
        "Financial protection for employees' families.",
        "familia",
      ],
      ["Pension plans", "Plans for the team's future.", "previdencia"],
      [
        "Meal and food vouchers and well-being",
        "Everyday benefits for the team.",
        "refeicao",
      ],
    ],
    signals: [
      "Premium adjustment notice or contract anniversary",
      "New team in another city",
      "Requests for dental, dependents or group life",
    ],
    faq: [
      [
        "Is WellCare Broker a health plan operator?",
        "No. WellCare Broker is a broker, the irbroker Group's benefits company. It understands the team's profile, seeks alternatives with health plan operators and insurers, and supports the company after placement.",
      ],
      [
        "What is a waiting period?",
        "It is the period after enrollment during which some procedures are not yet available. The length varies by procedure and by contract.",
      ],
      [
        "What is co-payment?",
        "It is when the employee pays part of the consultation or test at the time of use. Many companies adopt it to balance the cost of the plan.",
      ],
      [
        "Is life insurance the same as a health plan?",
        "No. A health plan covers medical care expenses; life insurance is financial protection for the family in the event of death or disability, as set out in the policy.",
      ],
      [
        "Can dependents be included in the company plan?",
        "Corporate plans generally allow dependents, but eligibility depends on the rules of each contract.",
      ],
    ],
    imageKey: "wellcare",
    bridge: "wellcare",
    acceptance:
      "Availability, acceptance and coverage are subject to the analysis of each insurer or health plan operator.",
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
  { path: "/en/sobre", title: "About" },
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
    title: "Real Estate & Corporate Risk in São Paulo | irbroker",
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
    title: `${guide.seoTitle ?? guide.titulo} | irbroker`,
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
