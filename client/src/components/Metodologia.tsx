import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { useI18n } from "../i18n";

// 08/12: o ciclo "Identificar, Avaliar, Priorizar, Proteger, Monitorar" soava clichê (usuário). A metodologia passou a ser
// apresentada pelas perguntas que o cliente faz e o que a irbroker faz em cada uma (opção A, recomendada e aprovada).
// ATENÇÃO: diverge do institucional v19 (slide 4); para voltar a bater, o institucional precisa de uma v20 aprovada.
// Home: seção inteira; Sobre (soEtapas): só a Metodologia irbroker.

const PERGUNTAS = [
  ["O que pode parar a minha operação?", "Mapeamos contratos, ativos, operações e responsabilidades."],
  ["Quanto custa se acontecer?", "Medimos o impacto sobre patrimônio, operações e resultados."],
  ["O que transferir e o que reter?", "Definimos os riscos críticos e o que vai para o seguro."],
  ["Quem consegue as melhores condições?", "Negociamos com mais de 20 seguradoras e resseguradoras."],
  ["E depois de contratado?", "Acompanhamos renovações e a evolução das exposições."],
];
const PERGUNTAS_EN = [
  ["What could stop my operation?", "We map contracts, assets, operations and liabilities."],
  ["What would it cost if it happened?", "We measure the impact on assets, operations and results."],
  ["What should we transfer and what should we retain?", "We define the critical risks and what goes to insurance."],
  ["Who can secure the best terms?", "We negotiate with more than 20 insurers and reinsurers."],
  ["And after the policy is placed?", "We follow renewals and how exposures evolve."],
];

// Cada linha entra quando chega à tela: o fio ouro se desenha, depois a pergunta e a resposta.
// O HTML gerado já vem visível; a animação só é armada no navegador e não roda com movimento reduzido.
function Linha({ pergunta, resposta }: { pergunta: string; resposta: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduzido = useReducedMotion();
  const visivel = useInView(ref, { once: true, amount: 0.6 });
  const [armado, setArmado] = useState(false);
  useEffect(() => setArmado(!reduzido), [reduzido]);
  const classe = armado ? (visivel ? "metodologia-linha-q is-visivel" : "metodologia-linha-q is-armada") : "metodologia-linha-q";
  return (
    <div ref={ref} className={classe}>
      <dt>{pergunta}</dt>
      <dd>{resposta}</dd>
    </div>
  );
}

export default function Metodologia({ soEtapas = false }: { soEtapas?: boolean }) {
  const { t } = useI18n();
  const Titulo = soEtapas ? "h2" : "h3";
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
        </div>
        <dl className="metodologia-perguntas">
          {t(PERGUNTAS, PERGUNTAS_EN).map(([pergunta, resposta]) => (
            <Linha key={pergunta} pergunta={pergunta} resposta={resposta} />
          ))}
        </dl>
      </div>
      {!soEtapas && <span className="metodologia-skyline" aria-hidden="true" />}
    </section>
  );
}
