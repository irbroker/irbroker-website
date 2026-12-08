import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { useI18n } from "../i18n";

// Slide 4 do institucional irbroker v19, texto literal. 08/12: a metodologia virou um CICLO (escolha do usuário,
// "ícones em círculo ligados por linha" estava com cara de IA): anel em 5 arcos, porque Monitorar volta a Identificar.
// Home: o slide inteiro; Sobre (soEtapas): só a Metodologia irbroker. No celular, lista vertical com fio ouro.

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

const PASSO_MS = 2800; // tempo de cada etapa acesa no ciclo automático
const CENTRO = 200;
const RAIO = 150;
const VAO = 5; // graus de folga entre os arcos

function ponto(angulo: number, raio = RAIO) {
  const rad = ((angulo - 90) * Math.PI) / 180;
  return [CENTRO + raio * Math.cos(rad), CENTRO + raio * Math.sin(rad)];
}
function arco(indice: number) {
  const inicio = indice * 72 + VAO / 2;
  const fim = (indice + 1) * 72 - VAO / 2;
  const [x1, y1] = ponto(inicio);
  const [x2, y2] = ponto(fim);
  return `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${RAIO} ${RAIO} 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`;
}
// Ponta de seta no fim de cada arco: o sentido do ciclo.
function seta(indice: number) {
  const fim = (indice + 1) * 72 - VAO / 2;
  const [x, y] = ponto(fim);
  const rad = ((fim - 90) * Math.PI) / 180;
  const tx = -Math.sin(rad); // tangente (sentido horário)
  const ty = Math.cos(rad);
  const nx = Math.cos(rad); // normal
  const ny = Math.sin(rad);
  const a = [x + tx * 7, y + ty * 7];
  const b = [x - tx * 3 + nx * 6, y - ty * 3 + ny * 6];
  const c = [x - tx * 3 - nx * 6, y - ty * 3 - ny * 6];
  return [a, b, c].map(p => p.map(v => v.toFixed(2)).join(",")).join(" ");
}
// Posição do rótulo de cada etapa (meio do arco, por fora do anel), em % do quadro.
function rotulo(indice: number) {
  const [x, y] = ponto(indice * 72 + 36, RAIO + 44);
  return { left: `${(x / 400) * 100}%`, top: `${(y / 400) * 100}%` };
}

export default function Metodologia({ soEtapas = false }: { soEtapas?: boolean }) {
  const { t } = useI18n();
  const etapas = t(ETAPAS, ETAPAS_EN);
  const anel = useRef<HTMLDivElement>(null);
  const reduzido = useReducedMotion();
  const visivel = useInView(anel, { amount: 0.5 });
  const [ativa, setAtiva] = useState(0);
  const [pausado, setPausado] = useState(false);

  // Ciclo automático enquanto o anel está na tela; pausa com o mouse sobre ele. Sem animação com movimento reduzido.
  useEffect(() => {
    if (reduzido || !visivel || pausado) return;
    const timer = window.setInterval(() => setAtiva(a => (a + 1) % 5), PASSO_MS);
    return () => window.clearInterval(timer);
  }, [reduzido, visivel, pausado]);

  const Titulo = soEtapas ? "h2" : "h3";
  const [nome, texto] = etapas[ativa];

  return (
    <section className={`metodologia${soEtapas ? " metodologia-so-etapas" : ""}`}>
      <div className="wrap metodologia-grade">
        <div className="metodologia-intro">
          {!soEtapas && (
            <>
              <p className="metodologia-rotulo">{t("O que nos torna diferentes", "What sets us apart")}</p>
              <h2>
                {t("Mais do que seguros corporativos:", "More than corporate insurance:")}{" "}
                <span className="metodologia-quebra">
                  {t("inteligência para proteger resultados.", "intelligence to protect results.")}
                </span>
              </h2>
              <p className="metodologia-texto">
                <strong>{t("Não enxergamos riscos de forma isolada.", "We do not see risks in isolation.")}</strong>{" "}
                {t(
                  "Conectamos exposições patrimoniais, operacionais, financeiras, jurídicas, tecnológicas e reputacionais para construir mecanismos de proteção alinhados aos objetivos do negócio.",
                  "We connect property, operational, financial, legal, technological and reputational exposures to build protection mechanisms aligned with business objectives."
                )}
              </p>
            </>
          )}
          <Titulo className="metodologia-titulo">{t("Metodologia irbroker", "irbroker Methodology")}</Titulo>
          {/* Lista com todas as etapas: conteúdo para leitores de tela, sem JS e no celular (no computador o anel a substitui). */}
          <ol className="metodologia-lista">
            {etapas.map(([etapaNome, etapaTexto]) => (
              <li key={etapaNome}>
                <strong>{etapaNome}</strong>
                <span>{etapaTexto}</span>
              </li>
            ))}
          </ol>
        </div>

        <div
          ref={anel}
          className="metodologia-anel"
          aria-hidden="true"
          onMouseEnter={() => setPausado(true)}
          onMouseLeave={() => setPausado(false)}
        >
          <svg viewBox="0 0 400 400" focusable="false">
            {etapas.map((_, i) => (
              <g key={i} className={i === ativa ? "arco is-ativo" : "arco"}>
                <path d={arco(i)} />
                <polygon points={seta(i)} />
              </g>
            ))}
          </svg>
          <div className="metodologia-centro">
            <p className="metodologia-centro-nome">{nome}</p>
            <p className="metodologia-centro-texto">{texto}</p>
          </div>
          {etapas.map(([etapaNome], i) => (
            <span
              key={etapaNome}
              className={i === ativa ? "metodologia-rotulo-etapa is-ativo" : "metodologia-rotulo-etapa"}
              style={rotulo(i)}
              onMouseEnter={() => setAtiva(i)}
            >
              {etapaNome}
            </span>
          ))}
        </div>
      </div>
      {!soEtapas && <span className="metodologia-skyline" aria-hidden="true" />}
    </section>
  );
}
