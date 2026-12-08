import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { useI18n } from "../i18n";

// 08/12: slide 5 do institucional irbroker v19 ("Para quem entregamos valor"), texto literal, abaixo da Metodologia.
// Sem ícones em círculo ligados por linha (o usuário achou esse padrão "cara de IA"): Corporate vira um índice de
// dimensões (não têm ordem) e Real Estate uma régua do ciclo imobiliário (têm sequência), que se desenha ao aparecer.

const CORPORATE = [
  "Governança",
  "Patrimônio",
  "Continuidade",
  "Responsabilidades",
  "Tecnologia",
  "Finanças",
];
const CORPORATE_EN = [
  "Governance",
  "Assets",
  "Continuity",
  "Liabilities",
  "Technology",
  "Finance",
];
const REAL_ESTATE = [
  "Terreno",
  "Desenvolvimento",
  "Construção",
  "Locação",
  "Operação",
  "Investimento",
];
const REAL_ESTATE_EN = [
  "Land",
  "Development",
  "Construction",
  "Leasing",
  "Operation",
  "Investment",
];

export default function LinhasNegocio() {
  const { t } = useI18n();
  const indice = useRef<HTMLUListElement>(null);
  const regua = useRef<HTMLOListElement>(null);
  const reduzido = useReducedMotion();
  // Cada lista tem o próprio gatilho: no celular as duas ficam empilhadas, longe uma da outra.
  const indiceVisivel = useInView(indice, { once: true, amount: 0.6 });
  const reguaVisivel = useInView(regua, { once: true, amount: 0.6 });
  const [armado, setArmado] = useState(false);
  useEffect(() => setArmado(!reduzido), [reduzido]);
  const estado = (visivel: boolean) => armado ? (visivel ? " is-visivel" : " is-armada") : "";

  return (
    <section className="section linhas-negocio" aria-labelledby="linhas-titulo">
      <div className="wrap">
        <div className="linhas-cabeca">
          <h2 id="linhas-titulo">
            {t(
              "Especialização onde o mercado exige profundidade.",
              "Specialization where the market demands depth."
            )}
          </h2>
          <p>
            {t(
              "A gestão de riscos corporativos exige conhecimento especializado sobre as características e exposições de cada segmento. Por isso estruturamos nossa atuação em ",
              "Corporate risk management requires specialized knowledge of each segment's characteristics and exposures. That is why we organized our work into "
            )}
            <strong>{t("duas linhas de negócio", "two business lines")}</strong>
            {t(
              " que compartilham a mesma visão consultiva e metodologia de gestão de riscos.",
              " that share the same advisory approach and risk management methodology."
            )}
          </p>
        </div>

        <div className="linhas-grade">
          <article className="linha-negocio">
            {/* Foto do institucional irbroker (Pexels 68432), licença Pexels. */}
            <div className="linha-foto"><img src="/media/linha-corporate.webp" srcSet="/media/linha-corporate-640.webp 640w, /media/linha-corporate.webp 1280w" sizes="(max-width: 1023px) 100vw, 50vw" alt={t("Torre corporativa iluminada à noite.", "Corporate tower lit at night.")} width="1280" height="800" loading="lazy" /></div>
            <p className="linha-rotulo">Corporate</p>
            <h3>
              {t(
                "Proteção para empresas, operações e ativos corporativos.",
                "Protection for companies, operations and corporate assets."
              )}
            </h3>
            <p className="linha-texto">
              {t(
                "Uma organização está sujeita a riscos de diferentes naturezas que podem impactar seus resultados, sua continuidade e sua capacidade de crescimento.",
                "An organization is exposed to risks of different natures that can affect its results, its continuity and its capacity to grow."
              )}
            </p>
            <ul ref={indice} className={`linha-indice${estado(indiceVisivel)}`}>
              {t(CORPORATE, CORPORATE_EN).map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>

          <article className="linha-negocio">
            {/* 08/12 (usuário: "quero esta imagem aqui"): foto do painel Real Estate do slide 10 da v19. Commons, Mauro Cateb, CC BY-SA 4.0: crédito obrigatório abaixo da régua. */}
            <div className="linha-foto"><img src="/media/linha-realestate-faria.webp" srcSet="/media/linha-realestate-faria-640.webp 640w, /media/linha-realestate-faria.webp 1280w" sizes="(max-width: 1023px) 100vw, 50vw" alt={t("Torres espelhadas da Avenida Faria Lima, em São Paulo.", "Glass towers on Avenida Faria Lima, São Paulo.")} width="1280" height="800" loading="lazy" /></div>
            <p className="linha-rotulo">Real Estate</p>
            <h3>
              {t(
                "Proteção para quem constrói valor no mercado imobiliário.",
                "Protection for those who build value in real estate."
              )}
            </h3>
            <p className="linha-texto">
              {t(
                "Ao longo do ciclo imobiliário, um mesmo ativo passa por diferentes fases, envolve múltiplos participantes e está sujeito a riscos capazes de impactar investimentos, operações, receitas e valorização patrimonial.",
                "Throughout the real estate cycle, the same asset goes through different phases, involves multiple participants and is exposed to risks that can affect investments, operations, revenue and asset appreciation."
              )}
            </p>
            <ol ref={regua} className={`linha-regua${estado(reguaVisivel)}`}>
              {t(REAL_ESTATE, REAL_ESTATE_EN).map(fase => (
                <li key={fase}>{fase}</li>
              ))}
            </ol>
            <p className="linha-credito">{t("Foto: ", "Photo: ")}<a href="https://commons.wikimedia.org/wiki/File:Avenida_Faria_Lima_-_S%C3%A3o_Paulo_01.jpg" target="_blank" rel="noopener noreferrer">Mauro Cateb</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a></p>
          </article>
        </div>
      </div>
    </section>
  );
}
