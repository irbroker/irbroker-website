import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicDirectory = path.join(projectRoot, "dist", "public");
const templatePath = path.join(publicDirectory, "index.html");
const { renderPage, paths, redirects, SITE_ORIGIN } = await import("../dist/ssr/ssg.js");
// lastmod do sitemap: data do build (guias usam a própria data, lida do JSON-LD do artigo).
const BUILD_DATE = new Date().toLocaleDateString("sv-SE"); // AAAA-MM-DD no fuso local (toISOString seria UTC)

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function replaceOrAppendMeta(html, attribute, key, content) {
  const escapedContent = escapeHtml(content);
  const tag = `<meta ${attribute}="${key}" content="${escapedContent}" />`;
  const pattern = new RegExp(
    `<meta\\b(?=[^>]*\\b${attribute}\\s*=\\s*["']${key}["'])[^>]*>`,
    "i",
  );
  if (pattern.test(html)) return html.replace(pattern, tag);
  return html.replace(/<\/head>/i, `    ${tag}\n  </head>`);
}

function replaceOrAppendCanonical(html, url) {
  const tag = `<link rel="canonical" href="${escapeHtml(url)}" />`;
  const pattern = /<link\b(?=[^>]*\brel\s*=\s*["']canonical["'])[^>]*>/i;
  if (pattern.test(html)) return html.replace(pattern, tag);
  return html.replace(/<\/head>/i, `    ${tag}\n  </head>`);
}

function replaceTitle(html, title) {
  const tag = `<title>${escapeHtml(title)}</title>`;
  const pattern = /<title\b[^>]*>[\s\S]*?<\/title>/i;
  if (pattern.test(html)) return html.replace(pattern, tag);
  return html.replace(/<\/head>/i, `    ${tag}\n  </head>`);
}

function injectMetadata(html, page, origin, routePath) {
  const image = new URL(page.image, `${origin}/`).toString();
  // Idempotente: se dist/public/index.html já foi processado (SSG rodado de novo), remove o que é por rota.
  let next = html
    .replace(/\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/gi, "")
    .replace(/\s*<link\b(?=[^>]*\brel\s*=\s*["'](?:canonical|alternate)["'])[^>]*>/gi, "")
    .replace(/\s*<meta\b(?=[^>]*\b(?:property="og:url"|property="og:locale:alternate"|name="robots"))[^>]*>/gi, "")
    .replace(/<html\b[^>]*>/i, `<html lang="${page.lang}">`);
  next = replaceTitle(next, page.title);
  next = replaceOrAppendMeta(next, "name", "description", page.description);
  if (page.noindex) next = replaceOrAppendMeta(next, "name", "robots", "noindex");
  next = replaceOrAppendMeta(next, "property", "og:locale", page.lang === "en" ? "en_US" : "pt_BR");
  next = replaceOrAppendMeta(next, "property", "og:site_name", "irbroker");
  next = replaceOrAppendMeta(next, "property", "og:type", page.ogType ?? "website");
  next = replaceOrAppendMeta(next, "property", "og:title", page.title);
  next = replaceOrAppendMeta(next, "property", "og:description", page.description);
  next = replaceOrAppendMeta(next, "property", "og:image", image);
  next = replaceOrAppendMeta(next, "property", "og:image:width", "1200");
  next = replaceOrAppendMeta(next, "property", "og:image:height", "630");
  next = replaceOrAppendMeta(next, "property", "og:image:alt", page.imageAlt);
  next = replaceOrAppendMeta(next, "name", "twitter:card", "summary_large_image");
  next = replaceOrAppendMeta(next, "name", "twitter:title", page.title);
  next = replaceOrAppendMeta(next, "name", "twitter:description", page.description);
  next = replaceOrAppendMeta(next, "name", "twitter:image", image);
  next = replaceOrAppendMeta(next, "name", "twitter:image:alt", page.imageAlt);
  if (!page.noindex) {
    // Home = origem sem barra final; demais rotas = origem + caminho.
    const canonicalUrl = routePath === "/" ? origin : new URL(routePath, `${origin}/`).toString();
    next = replaceOrAppendMeta(next, "property", "og:url", canonicalUrl);
    next = replaceOrAppendCanonical(next, canonicalUrl);
    // Versão em inglês sob /en (08/12): par pt-BR ↔ en, x-default no português.
    const absolute = (p) => (p === "/" ? origin : new URL(p, `${origin}/`).toString());
    const alternates = [
      ["pt-BR", page.alternates.pt],
      ["en", page.alternates.en],
      ["x-default", page.alternates.pt],
    ]
      .map(([lang, p]) => `<link rel="alternate" hreflang="${lang}" href="${escapeHtml(absolute(p))}" />`)
      .join("\n    ");
    next = next.replace(/<\/head>/i, () => `    ${alternates}\n  </head>`);
    next = replaceOrAppendMeta(next, "property", "og:locale:alternate", page.lang === "en" ? "pt_BR" : "en_US");
  }
  if (page.jsonLd) {
    const json = JSON.stringify(page.jsonLd).replace(/</g, "\\u003c");
    next = next.replace(/<\/head>/i, () => `    <script type="application/ld+json">${json}</script>\n  </head>`);
  }
  return next;
}

function injectBody(html, body) {
  const root = /<div\b[^>]*\bid=["']root["'][^>]*>[\s\S]*?<\/div>/i;
  const replacement = `<div id="root">${body}</div>`;
  if (root.test(html)) return html.replace(root, replacement);
  return html.replace(/<body\b[^>]*>/i, (match) => `${match}\n    ${replacement}`);
}

// O script `build` passa --default-origin (domínio de shared/site-origin.ts), o que funciona no Windows sem cross-env.
// Sem PUBLIC_SITE_URL e sem essa flag o SSG falha, para nunca gerar robots com Disallow nem página sem canonical.
function publicSiteUrl() {
  const value =
    process.env.PUBLIC_SITE_URL?.trim() ||
    (process.argv.includes("--default-origin") ? SITE_ORIGIN : "");
  if (!value) {
    throw new Error(
      "PUBLIC_SITE_URL não definida. Rode `corepack pnpm build` (usa o domínio de shared/site-origin.ts) " +
        "ou defina PUBLIC_SITE_URL=https://www.irbroker.com.br antes de scripts/ssg.mjs.",
    );
  }
  let url;
  try {
    url = new URL(value);
  } catch {
    throw new Error(`PUBLIC_SITE_URL inválida: "${value}".`);
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") {
    throw new Error(`PUBLIC_SITE_URL precisa ser http(s): "${value}".`);
  }
  return url.origin;
}

function xmlEscape(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

// Home = origem sem barra final (mesma forma do canonical e do JSON-LD); demais rotas = origem + caminho.
const absoluteUrl = (origin, p) => (p === "/" ? origin : new URL(p, `${origin}/`).toString());

function buildSitemap(origin) {
  const header = '<?xml version="1.0" encoding="UTF-8"?>';
  const entries = paths
    .filter((routePath) => !routePath.includes("?"))
    .map((routePath) => [routePath, renderPage(routePath, origin)])
    .filter(([, page]) => !page.noindex)
    .map(([routePath, page]) => {
      const article = page.jsonLd?.["@graph"]?.find((node) => node["@type"] === "Article");
      const lastmod = article?.dateModified ?? BUILD_DATE;
      const alternates = [
        ["pt-BR", page.alternates.pt],
        ["en", page.alternates.en],
        ["x-default", page.alternates.pt],
      ]
        .map(([lang, p]) => `\n    <xhtml:link rel="alternate" hreflang="${lang}" href="${xmlEscape(absoluteUrl(origin, p))}" />`)
        .join("");
      return `  <url>\n    <loc>${xmlEscape(absoluteUrl(origin, routePath))}</loc>\n    <lastmod>${lastmod}</lastmod>${alternates}\n  </url>`;
    })
    .join("\n");
  return `${header}\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries}\n</urlset>\n`;
}

function buildRobots(origin) {
  return `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`;
}

const origin = publicSiteUrl();
const template = await fs.readFile(templatePath, "utf8");
for (const routePath of paths) {
  const page = renderPage(routePath, origin);
  const html = injectMetadata(injectBody(template, page.body), page, origin, routePath);
  const relativeDirectory = routePath === "/" ? "" : routePath.replace(/^\/+|\/+$/g, "");
  const outputDirectory = path.join(publicDirectory, relativeDirectory);
  await fs.mkdir(outputDirectory, { recursive: true });
  await fs.writeFile(path.join(outputDirectory, "index.html"), html, "utf8");
}

// Endereços antigos (antes das 4 frentes, 11/11/2026): página estática que leva ao novo, com noindex e canonical no destino.
// shortcut: redireciona no navegador; quando a hospedagem estiver definida, trocar por 301 no servidor (ex.: redirects do vercel.json).
for (const [from, to] of Object.entries(redirects)) {
  const target = new URL(to, `${origin}/`).toString();
  const html = `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8" />
<title>Página movida | irbroker</title>
<meta name="robots" content="noindex" />
<link rel="canonical" href="${escapeHtml(target)}" />
<script>location.replace(${JSON.stringify(to)} + location.search + location.hash);</script>
<meta http-equiv="refresh" content="0; url=${escapeHtml(to)}" />
</head><body><p>Esta página mudou de endereço: <a href="${escapeHtml(to)}">${escapeHtml(target)}</a>.</p></body></html>
`;
  const outputDirectory = path.join(publicDirectory, from.replace(/^\/+|\/+$/g, ""));
  await fs.mkdir(outputDirectory, { recursive: true });
  await fs.writeFile(path.join(outputDirectory, "index.html"), html, "utf8");
}

// 404.html: rota desconhecida, com noindex e sem canonical (a hospedagem deve servi-lo com status 404).
const notFound = renderPage("/404", origin);
await fs.writeFile(
  path.join(publicDirectory, "404.html"),
  injectMetadata(injectBody(template, notFound.body), notFound, origin, "/404"),
  "utf8",
);
// 404 em inglês (en/404.html). shortcut: a Vercel serve só o 404.html da raiz; para usar este nas rotas /en, configurar na hospedagem.
const notFoundEn = renderPage("/en/404", origin);
await fs.mkdir(path.join(publicDirectory, "en"), { recursive: true });
await fs.writeFile(
  path.join(publicDirectory, "en", "404.html"),
  injectMetadata(injectBody(template, notFoundEn.body), notFoundEn, origin, "/en/404"),
  "utf8",
);

const sitemap = buildSitemap(origin);
await fs.writeFile(path.join(publicDirectory, "sitemap.xml"), sitemap, "utf8");
await fs.writeFile(path.join(projectRoot, "client", "public", "sitemap.xml"), sitemap, "utf8");
const robots = buildRobots(origin);
await fs.writeFile(path.join(publicDirectory, "robots.txt"), robots, "utf8");
await fs.writeFile(path.join(projectRoot, "client", "public", "robots.txt"), robots, "utf8");

console.log(`SSG gerado para ${paths.length} rotas + ${Object.keys(redirects).length} redirecionamentos + 404.html em ${publicDirectory} (origem ${origin}).`);
