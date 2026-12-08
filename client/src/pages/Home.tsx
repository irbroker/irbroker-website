import { Button } from "../components/SiteLayout";
import { Hero, Verticals } from "../components/Photography";
import PartnerLogos from "../components/PartnerLogos";
import ProofBand from "../components/ProofBand";
import { HomeRadar } from "../components/Radar";
import Projeto365 from "../components/Projeto365";
import { ProcessSection } from "../components/ProcessDiagram";
import { useI18n } from "../i18n";

export default function Home() {
  const { t } = useI18n();
  return (
    <>
      <Hero
        title={t("Todo negócio relevante carrega risco.", "Every significant business carries risk.")}
        statement={t("A estratégia faz a diferença.", "Strategy makes the difference.")}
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
      <Verticals />
      <ProofBand />
      <PartnerLogos />
      <Projeto365 />
      <HomeRadar />
    </>
  );
}
