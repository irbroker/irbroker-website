import IconeSolucao, { type NomeIcone } from "./IconeSolucao";
import { useI18n } from "../i18n";

// 09/12 (Denys: "isso está muito ruim, vamos usar o mesmo modelo da Comex: texto na parte de cima e as caixas abaixo;
// as perguntas não têm conexão com o todo, talvez trazer diferenciais"): faixa ouro no modelo do slide 3 da Comex v29.
// Em cima, o slide 4 do institucional irbroker v19 palavra por palavra; embaixo, 8 diferenciais tirados só de textos
// aprovados (v19 e diferenciais do Denys de 17/11). RASCUNHO para a Paula refinar.
const ITENS: [NomeIcone, string, string][] = [
  ["certificado", "Conhecimento técnico", "Technical knowledge"],
  ["balanca", "Visão consultiva", "Consultative approach"],
  [
    "maleta",
    "Forte articulação com o mercado segurador",
    "Strong ties with the insurance market",
  ],
  [
    "predio",
    "Acesso às principais seguradoras do mercado",
    "Access to the market's leading insurers",
  ],
  [
    "garantia",
    "Duas linhas de negócio: Real Estate e Corporate",
    "Two business lines: Real Estate and Corporate",
  ],
  [
    "financeiro",
    "Acompanhamento contínuo das exposições",
    "Ongoing monitoring of exposures",
  ],
  ["chave", "Consultoria transparente", "Transparent advice"],
  [
    "familia",
    "Integração com Comex Broker e WellCare Broker",
    "Integration with Comex Broker and WellCare Broker",
  ],
];

export default function Diferenciais() {
  const { t } = useI18n();
  return (
    <section
      className="metodologia diferenciais"
      aria-labelledby="diferenciais-titulo"
    >
      <div className="wrap">
        <p className="diferenciais-rotulo">
          {t("O que nos torna diferentes", "What sets us apart")}
        </p>
        <h2 id="diferenciais-titulo">
          {t(
            "Mais do que seguros corporativos: inteligência para proteger resultados.",
            "More than corporate insurance: intelligence to protect results."
          )}
        </h2>
        <p className="diferenciais-texto">
          {t(
            "Não enxergamos riscos de forma isolada. Conectamos exposições patrimoniais, operacionais, financeiras, jurídicas, tecnológicas e reputacionais para construir mecanismos de proteção alinhados aos objetivos do negócio.",
            "We do not see risks in isolation. We connect property, operational, financial, legal, technological and reputational exposures to build protection mechanisms aligned with business objectives."
          )}
        </p>
        <h3 className="diferenciais-subtitulo">
          {t("Nossos diferenciais", "Our differentiators")}
        </h3>
        <ul className="diferenciais-itens">
          {ITENS.map(([icone, pt, en]) => (
            <li key={pt}>
              <span className="diferenciais-icone">
                <IconeSolucao nome={icone} />
              </span>
              <span>{t(pt, en)}</span>
            </li>
          ))}
        </ul>
      </div>
      <span className="metodologia-skyline" aria-hidden="true" />
    </section>
  );
}
