import IconeSolucao, { type NomeIcone } from "./IconeSolucao";
import { useI18n } from "../i18n";

// 09/12 (Denys: "isso está muito ruim, vamos usar o mesmo modelo da Comex: texto na parte de cima e as caixas abaixo;
// as perguntas não têm conexão com o todo, talvez trazer diferenciais... a Paula pode nos apoiar"): faixa ouro no modelo
// do slide 3 da Comex v29. Texto da Paula (09/12, usuário: "fazer já"), com "patrimoniais" mantido e só o 1º parágrafo
// da metodologia; as caixas são as 5 etapas da Metodologia irbroker (as do slide 4 do v19, com a descrição da Paula).
const ETAPAS: [NomeIcone, string, string, string, string][] = [
  ["mente", "Identificação de exposições", "Mapeamento dos riscos que podem impactar operações, patrimônio, pessoas, contratos, tecnologia e continuidade dos negócios.", "Identifying exposures", "Mapping the risks that may affect operations, assets, people, contracts, technology and business continuity."],
  ["balanca", "Avaliação de impactos", "Análise das possíveis consequências financeiras, operacionais, jurídicas e reputacionais para a empresa.", "Assessing impacts", "Analysis of the possible financial, operational, legal and reputational consequences for the company."],
  ["financeiro", "Priorização de riscos", "Definição das exposições com maior potencial de comprometer resultados, estratégia e capacidade de crescimento.", "Prioritizing risks", "Defining the exposures most likely to compromise results, strategy and growth capacity."],
  ["garantia", "Estruturação de proteção", "Desenvolvimento de soluções que combinam prevenção, mitigação, retenção e transferência de riscos para o mercado segurador.", "Structuring protection", "Developing solutions that combine prevention, mitigation, retention and risk transfer to the insurance market."],
  ["ciclo", "Monitoramento contínuo", "Acompanhamento da evolução das exposições, das mudanças no negócio e da aderência dos programas de proteção.", "Ongoing monitoring", "Tracking how exposures evolve, changes in the business and the fit of protection programs."],
];

export default function Diferenciais() {
  const { t } = useI18n();
  return (
    <section
      className="metodologia diferenciais"
      aria-labelledby="diferenciais-titulo"
    >
      <div className="wrap">
        <div className="diferenciais-cabeca">
        <div>
        <p className="diferenciais-rotulo">
          {t("O que nos torna diferentes", "What sets us apart")}
        </p>
        <h2 id="diferenciais-titulo">
          {/* Duas linhas, uma frase em cada, como a Paula mandou. */}
          {t(
            <>Mais do que seguros corporativos.<br />Inteligência para proteger resultados.</>,
            <>More than corporate insurance.<br />Intelligence to protect results.</>
          )}
        </h2>
        </div>
        <p className="diferenciais-texto">
          {t(
            "Não enxergamos riscos de forma isolada. Conectamos exposições estratégicas, patrimoniais, operacionais, financeiras, jurídicas, tecnológicas e reputacionais para desenvolver estruturas de proteção alinhadas aos objetivos do negócio, à realidade operacional e às decisões que sustentam seu crescimento.",
            "We do not see risks in isolation. We connect strategic, property, operational, financial, legal, technological and reputational exposures to develop protection structures aligned with business objectives, operational reality and the decisions that sustain growth."
          )}
        </p>
        </div>
        <div className="diferenciais-metodo-cabeca">
        <h3 className="diferenciais-subtitulo">
          {t("Metodologia irbroker", "The irbroker methodology")}
        </h3>
        <p className="diferenciais-metodo">
          {t(
            "Baseada nos princípios de Enterprise Risk Management (ERM), nossa metodologia estabelece uma conexão direta entre os riscos corporativos e os objetivos estratégicos da organização.",
            "Based on the principles of Enterprise Risk Management (ERM), our methodology creates a direct link between corporate risks and the organization's strategic objectives."
          )}
        </p>
        </div>
        <ol className="diferenciais-itens diferenciais-etapas">
          {ETAPAS.map(([icone, titulo, texto, tituloEn, textoEn]) => (
            <li key={titulo}>
              <span className="diferenciais-icone">
                <IconeSolucao nome={icone} />
              </span>
              <h4>{t(titulo, tituloEn)}</h4>
              <p>{t(texto, textoEn)}</p>
            </li>
          ))}
        </ol>
      </div>
      <span className="metodologia-skyline" aria-hidden="true" />
    </section>
  );
}
