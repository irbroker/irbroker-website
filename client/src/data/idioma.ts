// Dados do site no idioma da página (versão em inglês sob /en, 08/12).
import { useContext } from "react";
import { LangContext, type Lang } from "../i18n";
import { acceptanceNote, frontName, pageMeta, verticals } from "./content";
import { acceptanceNoteEn, frontNameEn, mediaAltEn, pageMetaEn, verticalsEn } from "./content.en";
import { guides } from "./guides";
import { guidesEn } from "./guides.en";
import { orderedRadar, radar } from "./radar";
import { radarEn } from "./radar.en";
import { media } from "./media";

// radar.en.ts segue a mesma ordem de radar.ts: a ordenação por data vale para as duas.
const orderedRadarEn = orderedRadar.map(note => radarEn[radar.indexOf(note)]);

export function dados(lang: Lang) {
  return lang === "en"
    ? {
        verticals: verticalsEn,
        guides: guidesEn,
        orderedRadar: orderedRadarEn,
        acceptanceNote: acceptanceNoteEn,
        frontName: frontNameEn,
        pageMeta: pageMetaEn,
        alt: (key: keyof typeof media) => mediaAltEn[key] ?? media[key].alt,
      }
    : {
        verticals,
        guides,
        orderedRadar,
        acceptanceNote,
        frontName,
        pageMeta,
        alt: (key: keyof typeof media) => media[key].alt as string,
      };
}

export function useDados() {
  return dados(useContext(LangContext));
}
