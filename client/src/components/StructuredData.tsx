// JSON-LD de cada rota. Montado no build (client/src/ssg.tsx) e injetado no <head> por scripts/ssg.mjs,
// para usar a mesma origem do canonical e não depender da hidratação.
import { brand } from "../data/media";
import { routes } from "../data/content";
import { routesEn } from "../data/content.en";
import { dados } from "../data/idioma";
import { localize, splitLang } from "../i18n";

/** "09/11/2026" → "2026-11-09" (data do guia). */
const isoDate = (data: string) => data.split("/").reverse().join("-");

export function structuredData(fullPath: string, origin: string, image: string) {
  // Página em inglês (/en/...): mesmos dados, textos de content.en.ts e guides.en.ts.
  const { lang, path } = splitLang(fullPath);
  const { guides } = dados(lang);
  const en = lang === "en";
  // Home sem barra final, igual ao canonical e ao sitemap (scripts/ssg.mjs).
  const abs = (value: string) =>
    value === "/" ? origin : new URL(value, `${origin}/`).href;
  const orgId = `${origin}/#organizacao`;
  const comexId = `${origin}/#comex-broker`;
  const wellcareId = `${origin}/#wellcare-broker`;
  const organization = {
    "@type": "InsuranceAgency",
    "@id": orgId,
    name: "irbroker",
    url: origin,
    logo: abs(brand.dark),
    image: abs(brand.dark),
    email: "comercial@irbroker.com.br",
    telephone: "+55-11-2149-7244",
    areaServed: { "@type": "Country", name: en ? "Brazil" : "Brasil" },
    sameAs: [
      "https://www.instagram.com/irbroker_/",
      "https://www.linkedin.com/company/irbroker/",
    ],
    subOrganization: [{ "@id": comexId }, { "@id": wellcareId }],
    address: [
      {
        "@type": "PostalAddress",
        streetAddress: "Rua José Versolato, 101, 12º andar, Torre A, Centro",
        addressLocality: "São Bernardo do Campo",
        addressRegion: "SP",
        postalCode: "09750-730",
        addressCountry: "BR",
      },
      {
        "@type": "PostalAddress",
        streetAddress:
          "Av. Presidente Juscelino Kubitschek, 1455, 4º andar, Faria Lima",
        addressLocality: "São Paulo",
        addressRegion: "SP",
        postalCode: "04543-011",
        addressCountry: "BR",
      },
    ],
  };
  // Empresas do grupo irbroker: todo seguro de transporte é da Comex; saúde e benefícios, da WellCare.
  // Sem telefone nem endereço próprios até serem informados.
  const comex = {
    "@type": "InsuranceAgency",
    "@id": comexId,
    name: "Comex Broker",
    url: abs("/comex-broker"),
    logo: abs(brand.comex),
    description: en
      ? "Cargo insurance and risk management, international and domestic. An irbroker group company."
      : "Seguro e gestão de riscos do transporte de cargas, internacional e nacional. Empresa do grupo irbroker.",
    areaServed: { "@type": "Country", name: en ? "Brazil" : "Brasil" },
    parentOrganization: { "@id": orgId },
  };
  const wellcare = {
    "@type": "InsuranceAgency",
    "@id": wellcareId,
    name: "WellCare Broker",
    url: abs("/wellcare"),
    description: en
      ? "Corporate health plans and employee benefits. An irbroker group company."
      : "Plano de saúde e benefícios empresariais. Empresa do grupo irbroker.",
    areaServed: { "@type": "Country", name: en ? "Brazil" : "Brasil" },
    parentOrganization: { "@id": orgId },
  };
  const graph: object[] = [organization, comex, wellcare];
  const companyId: Record<string, string> = {
    "/comex-broker": comexId,
    "/wellcare": wellcareId,
    "Comex Broker": comexId,
    "WellCare Broker": wellcareId,
  };
  if (path === "/comex-broker" || path === "/wellcare")
    graph.push({
      "@type": "WebPage",
      "@id": abs(fullPath),
      url: abs(fullPath),
      inLanguage: en ? "en" : "pt-BR",
      mainEntity: { "@id": companyId[path] },
    });
  if (path === "/")
    return { "@context": "https://schema.org", "@graph": graph };

  const guide = guides.find(item => item.slug === path);
  const trail = [{ name: en ? "Home" : "Início", path: localize(lang, "/") }];
  if (guide)
    trail.push({ name: en ? "News & Insights" : "Notícias e Insights", path: localize(lang, "/conteudos") });
  trail.push({
    name: (en ? routesEn : routes).find(route => route.path === fullPath)?.title ?? fullPath,
    path: fullPath,
  });
  graph.push({
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: abs(item.path),
    })),
  });

  if (guide) {
    // Guia de transporte assina pela Comex Broker; de saúde, pela WellCare; os demais, pela irbroker.
    const publisher = { "@id": companyId[guide.frente] ?? orgId };
    graph.push({
      "@type": "Article",
      headline: guide.titulo,
      description: guide.seoDescription ?? guide.linhaFina,
      datePublished: isoDate(guide.data),
      dateModified: isoDate(guide.data),
      inLanguage: en ? "en" : "pt-BR",
      image: abs(image),
      author: publisher,
      publisher,
      mainEntityOfPage: abs(fullPath),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}
