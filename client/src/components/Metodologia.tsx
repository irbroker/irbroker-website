import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactElement,
} from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
} from "motion/react";
import { useI18n } from "../i18n";

// Rodada 2 de 08/12 (itens 27 e 28f): slide 4 do institucional irbroker v19, texto literal, em faixa ouro de largura total.
// Uma só metodologia no site: a Home mostra o slide inteiro; o Sobre (soEtapas), só a Metodologia irbroker.
// Ícones de traço da mesma família do institucional (Lucide, licença ISC): scan-search, ruler, shield-alert, shield-check, refresh-cw.
const ICONES: ReactElement[] = [
  <>
    <path d="M3 7V5a2 2 0 0 1 2-2h2" />
    <path d="M17 3h2a2 2 0 0 1 2 2v2" />
    <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
    <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
    <circle cx="12" cy="12" r="3" />
    <path d="m16 16-1.9-1.9" />
  </>,
  <>
    <path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z" />
    <path d="m14.5 12.5 2-2" />
    <path d="m11.5 9.5 2-2" />
    <path d="m8.5 6.5 2-2" />
    <path d="m17.5 15.5 2-2" />
  </>,
  <>
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
    <path d="M12 8v4" />
    <path d="M12 16h.01" />
  </>,
  <>
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
    <path d="m9 12 2 2 4-4" />
  </>,
  <>
    <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
    <path d="M21 3v5h-5" />
    <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
    <path d="M8 16H3v5" />
  </>,
];

const ETAPAS = [
  ["Identificar", "Mapear exposições e vulnerabilidades."],
  ["Avaliar", "Medir impactos sobre patrimônio, operações e resultados."],
  ["Priorizar", "Definição dos riscos críticos para o negócio."],
  ["Proteger", "Estruturar a transferência e a mitigação dos riscos."],
  ["Monitorar", "Acompanhar continuamente a evolução das exposições."],
];
const ETAPAS_EN = [
  ["Identify", "Map exposures and vulnerabilities."],
  ["Assess", "Measure impacts on assets, operations and results."],
  ["Prioritize", "Defining the risks critical to the business."],
  ["Protect", "Structure risk transfer and mitigation."],
  ["Monitor", "Continuously track how exposures evolve."],
];

const DURACAO = 2.4; // segundos para a linha atravessar as cinco etapas

export default function Metodologia({
  soEtapas = false,
}: {
  soEtapas?: boolean;
}) {
  const { t } = useI18n();
  const lista = useRef<HTMLOListElement>(null);
  const reduzido = useReducedMotion();
  const visivel = useInView(lista, { once: true, amount: 0.4 });
  const linha = useMotionValue(0);
  // Só anima depois de montar e sem movimento reduzido: no HTML gerado e sem JS, tudo aparece pronto.
  const [armado, setArmado] = useState(false);
  const [etapa, setEtapa] = useState(-1);
  useEffect(() => setArmado(!reduzido), [reduzido]);
  useEffect(() => {
    if (!armado || !visivel) return;
    const controle = animate(linha, 1, {
      duration: DURACAO,
      ease: [0.33, 1, 0.68, 1],
      onUpdate: valor => setEtapa(Math.floor(valor * 4 + 0.001)),
    });
    return () => controle.stop();
  }, [armado, visivel, linha]);

  const Titulo = soEtapas ? "h2" : "h3";
  const Etapa = soEtapas ? "h3" : "h4";
  return (
    <section
      className={`metodologia${soEtapas ? " metodologia-so-etapas" : ""}${armado ? " metodologia-animada" : ""}`}
    >
      {!soEtapas && (
        <div className="wrap metodologia-topo">
          <div className="metodologia-intro">
            <p className="metodologia-rotulo">
              {t("O que nos torna diferentes", "What sets us apart")}
            </p>
            <h2>
              {t(
                "Mais do que seguros corporativos:",
                "More than corporate insurance:"
              )}{" "}
              <span className="metodologia-quebra">
                {t(
                  "inteligência para proteger resultados.",
                  "intelligence to protect results."
                )}
              </span>
            </h2>
            <p className="metodologia-texto">
              <strong>
                {t(
                  "Não enxergamos riscos de forma isolada.",
                  "We do not see risks in isolation."
                )}
              </strong>{" "}
              {t(
                "Conectamos exposições patrimoniais, operacionais, financeiras, jurídicas, tecnológicas e reputacionais para construir mecanismos de proteção alinhados aos objetivos do negócio.",
                "We connect property, operational, financial, legal, technological and reputational exposures to build protection mechanisms aligned with business objectives."
              )}
            </p>
          </div>
          {/* Assinatura gráfica do institucional: skyline pontilhado de São Paulo (função skyline() do gerar_v19_APROVADA.py). */}
          <img
            className="metodologia-skyline"
            src="/media/skyline-sp-pontilhado.svg"
            alt=""
            aria-hidden="true"
            width="540"
            height="440"
            loading="lazy"
          />
        </div>
      )}
      <div className="wrap">
        <Titulo className="metodologia-titulo">
          {t("Metodologia irbroker", "irbroker Methodology")}
        </Titulo>
        <ol ref={lista} className="metodologia-etapas">
          {armado && (
            <motion.span
              className="metodologia-linha"
              aria-hidden="true"
              style={{ "--progresso": linha } as unknown as CSSProperties}
            />
          )}
          {t(ETAPAS, ETAPAS_EN).map(([nome, texto], indice) => (
            <li
              key={nome}
              className={!armado || indice <= etapa ? "is-active" : undefined}
            >
              <span className="metodologia-icone" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  width="28"
                  height="28"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  focusable="false"
                >
                  {ICONES[indice]}
                </svg>
              </span>
              <Etapa>{nome}</Etapa>
              <p>{texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
