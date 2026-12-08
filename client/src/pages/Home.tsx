import { Button } from "../components/SiteLayout";
import { Hero, Verticals } from "../components/Photography";
import PartnerLogos from "../components/PartnerLogos";
import ProofBand from "../components/ProofBand";
import { HomeRadar } from "../components/Radar";
import Projeto365 from "../components/Projeto365";
import Especialistas from "../components/Especialistas";
import { ProcessSection } from "../components/ProcessDiagram";
import Metodologia from "../components/Metodologia";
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
        <Button href="https://wa.me/5541963491818" secondary>
          {t("Falar no WhatsApp", "Chat on WhatsApp")}
        </Button>
      </Hero>
      {/* 18/11: seção 'Quando a operação evolui' removida a pedido do usuário; números ganham título próprio. */}
      <ProcessSection />
      <Metodologia />
      <Verticals />
      <ProofBand />
      <PartnerLogos />
      <Projeto365 />
      <Especialistas />
      <HomeRadar />
    </>
  );
}
