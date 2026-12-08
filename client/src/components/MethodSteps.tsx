import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
} from "motion/react";
import { Editorial } from "./SiteLayout";
import AnimatedHeading from "./AnimatedHeading";
import { useI18n } from "../i18n";

// Metodologia do grupo nas palavras do Denys (17/11): vale para a Home e para Quem somos.
const method = [
  [
    "Conhecer",
    "Mapeamos a operação do cliente e entendemos as particularidades de cada negócio.",
  ],
  [
    "Estruturar",
    "Mitigamos os riscos identificados e estruturamos a solução junto ao mercado segurador e ressegurador.",
  ],
  // Item 05 do relatório (22/11): gestão contínua, não só renovação; base no texto do Denys.
  [
    "Acompanhar",
    "A proteção não termina na emissão da apólice: acompanhamos as mudanças da operação, atualizamos as coberturas e damos suporte no sinistro e na renovação.",
  ],
];

const methodEn = [
  ["Understand", "We map the client's operation and understand the particulars of each business."],
  [
    "Structure",
    "We mitigate the risks identified and structure the solution with the insurance and reinsurance market.",
  ],
  [
    "Monitor",
    "Protection does not end when the policy is issued: we follow changes in the operation, update coverages and provide support with claims and renewals.",
  ],
];

const DURACAO = 2.4; // segundos para a linha atravessar os três passos (12/11: mais lento, para ser percebido)

// Momento autoral do site: quando a seção entra na tela, a linha do método se desenha uma vez
// e acende cada passo ao alcançar o seu nó. Não fixa a rolagem. Sem JS ou com movimento
// reduzido, os três passos aparecem estáticos e plenos.
export default function MethodSteps({
  titulo,
}: {
  titulo?: string;
}) {
  const { t } = useI18n();
  const line = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const inView = useInView(line, { once: true, amount: 0.5 });
  const drawn = useMotionValue(0);
  // -1 = ainda não começou; 0..2 = passo alcançado; 3 = concluído (todos plenos)
  const [step, setStep] = useState(-1);
  const animated = !reduced;

  useEffect(() => {
    if (!animated || !inView) return;
    const element = line.current;
    const width = element?.offsetWidth || 1;
    const nodes = element
      ? Array.from(element.children)
          .filter(child => child.tagName === "DIV")
          .map(child => (child as HTMLElement).offsetLeft / width)
      : [0, 1 / 3, 2 / 3];
    const controls = animate(drawn, 1, {
      duration: DURACAO,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: value =>
        setStep(nodes.filter(node => value >= node - 0.001).length - 1),
      onComplete: () => setStep(3),
    });
    return () => controls.stop();
  }, [animated, inView, drawn]);

  return (
    <section
      className={`section method-section${animated ? " method-animated" : ""}`}
    >
      <div className="wrap">
        <Editorial>
          <AnimatedHeading>{titulo ?? t("Entender antes de cotar.", "Understand before quoting.")}</AnimatedHeading>
        </Editorial>
        <div ref={line} className="method-line">
          {animated && (
            <motion.span
              className="method-progress"
              aria-hidden="true"
              style={{ scaleX: drawn }}
            />
          )}
          {t(method, methodEn).map(([title, text], index) => (
            <div
              key={title}
              className={
                animated
                  ? step >= 3 || index <= step
                    ? "method-step is-active"
                    : "method-step"
                  : undefined
              }
            >
              <span className="method-node" aria-hidden="true" />
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
