import { Button } from "../components/SiteLayout";
import { Hero, Verticals } from "../components/Photography";
import PartnerLogos from "../components/PartnerLogos";
import ProofBand from "../components/ProofBand";
import { HomeRadar } from "../components/Radar";
import Projeto365 from "../components/Projeto365";
import { ProcessSection } from "../components/ProcessDiagram";

export default function Home() {
  return (
    <>
      <Hero
        title={
          "Todo negócio relevante carrega risco.\nA estratégia faz a diferença."
        }
        description="Mais que uma corretora: uma plataforma consultiva de gestão e proteção para todos os riscos corporativos."
        className="home-hero"
      >
        <Button>Falar com um especialista</Button>
        <Button href="https://wa.me/5541963491818" secondary>
          Falar no WhatsApp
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
