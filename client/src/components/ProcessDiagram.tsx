import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "motion/react";
import { brand } from "../data/media";
import AnimatedHeading from "./AnimatedHeading";
import { useI18n } from "../i18n";

// Peças do símbolo oficial separadas pela cor (mesma tela 598x698): sobrepostas formam o símbolo idêntico.
const PECA_TEAL = "/media/simbolo-peca-teal_840b51db.webp";
const PECA_AMARELA = "/media/simbolo-peca-amarela_875f178e.webp";

// 12/11 (v2, pedido "mais perceptível"): a animação acompanha a rolagem. Conforme o diagrama sobe até o meio
// da tela, Empresa aparece, a linha se desenha, as peças vêm de longe e se encaixam, a segunda linha se desenha
// e Seguradoras aparece; rolando para cima, tudo volta. Sem JS ou com movimento reduzido, aparece pronto.
function Linha({ progresso }: { progresso: MotionValue<number> }) {
  return (
    <div className="process-connector" aria-hidden="true">
      <span className="process-pulso" />
      <svg
        className="process-line-horizontal"
        viewBox="0 0 100 2"
        preserveAspectRatio="none"
      >
        <motion.path
          d="M0 1H100"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          style={{ pathLength: progresso }}
        />
      </svg>
      <svg
        className="process-line-vertical"
        viewBox="0 0 2 100"
        preserveAspectRatio="none"
      >
        <motion.path
          d="M1 0V100"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          style={{ pathLength: progresso }}
        />
      </svg>
    </div>
  );
}

export default function ProcessDiagram({ steps }: { steps: string[][] }) {
  const { t } = useI18n();
  const diagram = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [montado, setMontado] = useState(false);
  useEffect(() => setMounted(true), []);
  const anima = mounted && !reduced;
  // 08/12: a sequência toca inteira quando o diagrama aparece (antes acompanhava a rolagem e ficava pela metade
  // quando a pessoa parava de rolar). Depois de montado, um pulso ouro percorre as linhas: a irbroker conecta os dois lados.
  const visivel = useInView(diagram, { once: true, amount: 0.5 });
  const scrollYProgress = useMotionValue(0);
  useEffect(() => {
    if (!anima || !visivel) return;
    const controle = animate(scrollYProgress, 1, {
      duration: 1.8,
      ease: [0.33, 1, 0.68, 1],
      onComplete: () => setMontado(true),
    });
    return () => controle.stop();
  }, [anima, visivel, scrollYProgress]);
  const faixa = (a: number, b: number) =>
    useTransform(scrollYProgress, [a, b], [0, 1], { clamp: true });
  const pEmpresa = faixa(0, 0.18),
    pLinha1 = faixa(0.12, 0.38),
    pPecas = faixa(0.3, 0.72),
    pLinha2 = faixa(0.64, 0.86),
    pFim = faixa(0.8, 1);
  // 08/12, item 39 (usuário: "quando rolar ela conectar e desconectar"): depois de montado, as peças se afastam conforme o
  // símbolo sai do meio da tela e se encaixam de novo quando ele volta ao meio (até 60% do afastamento inicial).
  const simbolo = useRef<HTMLDivElement>(null);
  const afastamentoRolagem = useMotionValue(0);
  const [encaixado, setEncaixado] = useState(true);
  useEffect(() => {
    if (!anima || !montado) return;
    function medir() {
      const caixa = simbolo.current?.getBoundingClientRect();
      if (!caixa) return;
      const distancia = Math.abs((caixa.top + caixa.height / 2) / window.innerHeight - 0.5); // 0 = meio da tela
      afastamentoRolagem.set(Math.min(1, Math.max(0, (distancia - 0.12) / 0.3)));
    }
    medir();
    document.addEventListener("scroll", medir, { capture: true, passive: true });
    window.addEventListener("resize", medir);
    return () => {
      document.removeEventListener("scroll", medir, true);
      window.removeEventListener("resize", medir);
    };
  }, [anima, montado, afastamentoRolagem]);
  const afastamento = useTransform<number, number>(
    [pPecas, afastamentoRolagem],
    ([p, r]) => Math.max(1 - p, 0.6 * r)
  );
  useMotionValueEvent(afastamento, "change", v => setEncaixado(v < 0.04));
  const tealX = useTransform(afastamento, [0, 1], [0, -140]),
    tealY = useTransform(afastamento, [0, 1], [0, -60]),
    tealR = useTransform(afastamento, [0, 1], [0, -25]);
  const amarX = useTransform(afastamento, [0, 1], [0, 140]),
    amarY = useTransform(afastamento, [0, 1], [0, 60]),
    amarR = useTransform(afastamento, [0, 1], [0, 25]);
  const subida = (p: MotionValue<number>) => ({
    opacity: p,
    y: useTransform(p, [0, 1], [16, 0]),
  });
  const sEmpresa = subida(pEmpresa),
    sFim = subida(pFim);
  const um = useTransform(scrollYProgress, () => 1);
  // No celular, .process-flow intercala nome e texto (CSS order); no desktop, diagrama e textos ficam em faixas.
  return (
    <div ref={diagram} className={`process-flow${montado ? " is-montado" : ""}${montado && !encaixado ? " is-desconectado" : ""}`}>
      <div
        className="process-diagram"
        role="group"
        aria-label={t("Empresa, irbroker e seguradoras", "Company, irbroker and insurers")}
      >
        <motion.div
          className="process-node"
          style={anima ? sEmpresa : undefined}
        >
          <h3>{t("Empresa", "Company")}</h3>
        </motion.div>
        <Linha progresso={anima ? pLinha1 : um} />
        <div ref={simbolo} className="process-node process-symbol">
          {anima ? (
            <span
              className="process-symbol-pecas"
              role="img"
              aria-label="irbroker"
            >
              <motion.img
                src={PECA_TEAL}
                alt=""
                width="598"
                height="698"
                style={{ x: tealX, y: tealY, rotate: tealR, opacity: pPecas }}
              />
              <motion.img
                src={PECA_AMARELA}
                alt=""
                width="598"
                height="698"
                style={{ x: amarX, y: amarY, rotate: amarR, opacity: pPecas }}
              />
            </span>
          ) : (
            <img
              src={brand.symbol}
              alt="irbroker"
              width="598"
              height="698"
              loading="lazy"
            />
          )}
        </div>
        <Linha progresso={anima ? pLinha2 : um} />
        <motion.div className="process-node" style={anima ? sFim : undefined}>
          <h3>{t("Seguradoras", "Insurers")}</h3>
        </motion.div>
      </div>
      <motion.p
        className="process-resumo"
        style={anima ? { opacity: pFim } : undefined}
      >
        {steps[0][1].split("\n\n").map((paragrafo, i) => (
          <span
            key={i}
            className={i ? "process-resumo-par" : "process-resumo-lead"}
          >
            {paragrafo}
          </span>
        ))}
      </motion.p>
    </div>
  );
}

// Seção do diagrama Empresa > irbroker > Seguradoras, título do usuário em 18/11 (antes "A seguradora emite a apólice. A irbroker trabalha do seu lado."; 18/11: o Denys pediu na Home, acima das quatro especialidades; saiu do Sobre para não repetir).
// Rodada Denys 09/12 (D1): "Real Estate & Corporate Risk" com espaços não separáveis, nunca quebra no meio.
// Rodada 2 de 08/12 (itens 25 e 26): o texto de abertura do slide 2 do institucional v19; o 2º parágrafo saiu.
const PAPEIS = [
  [
    "irbroker",
    "A irbroker é uma corretora especializada em Real\u00a0Estate\u00a0&\u00a0Riscos\u00a0Corporativos, dedicada a proteger o patrimônio, as operações, as responsabilidades e os resultados de investidores imobiliários e empresas.", // N10 Denys 10/12
  ],
];
const PAPEIS_EN = [
  [
    "irbroker",
    "irbroker is an insurance broker specialized in Real\u00a0Estate\u00a0&\u00a0Corporate\u00a0Risk, dedicated to protecting the assets, operations, liabilities and results of real estate investors and companies.",
  ],
];
export function ProcessSection() {
  const { t } = useI18n();
  return (
    <section className="section process-section">
      <div className="wrap">
        <div className="process-heading">
          <AnimatedHeading>
            {t("Transformamos a complexidade dos riscos em proteção estratégica.", "We turn complex risks into strategic protection.")}
          </AnimatedHeading>
        </div>
        <ProcessDiagram steps={t(PAPEIS, PAPEIS_EN)} />
      </div>
    </section>
  );
}
