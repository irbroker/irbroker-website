// Versão em inglês sob /en (usuário, 08/12: "site inteiro"). Sem biblioteca: contexto com o idioma,
// t(pt, en) para textos da interface e l(href) para levar links internos ao /en.
import { createContext, useContext } from "react";

export type Lang = "pt" | "en";

export const LangContext = createContext<Lang>("pt");

/** "/en/corporate?x" → { lang: "en", path: "/corporate?x" }. */
export function splitLang(path: string): { lang: Lang; path: string } {
  const match = /^\/en(?=$|[/?#])/.exec(path);
  return match
    ? { lang: "en", path: path.slice(3).replace(/^(?=[?#]|$)/, "/") }
    : { lang: "pt", path };
}

/** Link interno no idioma da página; externos, wa.me, mailto e âncoras locais ficam iguais. */
export function localize(lang: Lang, href: string) {
  if (lang === "pt" || !href.startsWith("/") || href.startsWith("//"))
    return href;
  return href === "/"
    ? "/en"
    : /^\/[?#]/.test(href)
      ? `/en${href.slice(1)}`
      : `/en${href}`;
}

export function useI18n() {
  const lang = useContext(LangContext);
  return {
    lang,
    t: <T,>(pt: T, en: T) => (lang === "en" ? en : pt),
    l: (href: string) => localize(lang, href),
  };
}

/** "05/10/2026" → "Oct 5, 2026" em inglês; em português fica como está. */
export function formatDate(lang: Lang, data: string) {
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(data);
  if (lang === "pt" || !m) return data;
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  return `${months[Number(m[2]) - 1]} ${Number(m[1])}, ${m[3]}`;
}
