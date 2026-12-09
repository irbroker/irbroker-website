import { Button } from "../components/SiteLayout";
import { Hero, Verticals } from "../components/Photography";
import { ClientLogos, InsurerLogos } from "../components/PartnerLogos";
import ProofBand from "../components/ProofBand";
import { HomeRadar } from "../components/Radar";
import Projeto365 from "../components/Projeto365";
import { ProcessSection } from "../components/ProcessDiagram";
import Diferenciais from "../components/Diferenciais";
import LinhasNegocio from "../components/LinhasNegocio";
import { useI18n } from "../i18n";

export default function Home() {
  const { t } = useI18n();
  return (
    <>
      <Hero
        // Rodada 2 de 08/12 (itens 23 e 28a): as duas frases do slide 1 do institucional v19, no mesmo corpo.
        title={t("Todo negócio relevante carrega risco.\nEstruturá-lo é a estratégia.", "Every significant business carries risk.\nStructuring it is the strategy.")}
        description={t("Seguros e gestão de riscos para todos os riscos corporativos.", "Insurance and risk management for every corporate risk.")}
        className="home-hero"
      >
        <Button>{t("Falar com um especialista", "Talk to a specialist")}</Button>
        {/* 08/12, item 41: sem "Falar no WhatsApp" no topo; a Lia (canto da tela) já leva ao WhatsApp com os dados da pessoa. */}
      </Hero>
      {/* 18/11: seção 'Quando a operação evolui' removida a pedido do usuário; números ganham título próprio. */}
      {/* Rodada Denys 09/12 (D3): ordem dos prints numerados 1 a 8; Diferenciais e Radar, fora da lista, no fim. */}
      <ProcessSection />
      <ProofBand />
      <LinhasNegocio />
      <ClientLogos />
      <Verticals />
      <InsurerLogos />
      <Projeto365 />
      <Diferenciais />
      <HomeRadar />
    </>
  );
}
