import { insurerLogos, clientLogos } from "../data/partners";
import type { PartnerLogo } from "../data/partners";
import type { CSSProperties } from "react";
import AnimatedHeading from "./AnimatedHeading";
import { Editorial } from "./SiteLayout";
import { useI18n } from "../i18n";

type LogoGridProps = {
  logos: PartnerLogo[];
  label: string;
  gridClass: "grid-insurers" | "grid-clients";
};

function LogoGrid({ logos, label, gridClass }: LogoGridProps) {
  return (
    <div className={`partner-logo-grid ${gridClass}`} role="list" aria-label={label}>
      {logos.map(logo => (
        <div className="partner-logo" key={logo.src} role="listitem" style={logo.escala ? { "--escala": logo.escala } as CSSProperties : undefined}>
          <img
            src={logo.src}
            alt={logo.alt}
            width={logo.width}
            height={logo.height}
            /* A16 (08/12): carga sob demanda; largura e altura fixas reservam o espaço, a grade não pula. */
            decoding="async"
            loading="lazy"
          />
          {/* Versão colorida só aparece no hover (computador): carga preguiçosa para não pesar no celular (18/11). */}
          {logo.cor && <img className="partner-logo-cor" src={logo.cor} alt="" aria-hidden="true" width={logo.width} height={logo.height} decoding="async" loading="lazy" />}
        </div>
      ))}
    </div>
  );
}

// Rodada Denys 09/12 (D3): clientes e seguradoras viraram duas seções, porque na ordem da Home a faixa
// "Integração" fica entre elas.
export function ClientLogos() {
  const { t } = useI18n();
  return (
    <section className="partners-section wrap">
      <Editorial className="logo-band">
        <AnimatedHeading>{t("Empresas que confiam na nossa expertise.", "Companies that trust our expertise.")}</AnimatedHeading>
        <LogoGrid logos={clientLogos} label={t("Clientes", "Clients")} gridClass="grid-clients" />
      </Editorial>
    </section>
  );
}

export function InsurerLogos() {
  const { t } = useI18n();
  return (
    <section className="partners-section wrap">
      <Editorial className="logo-band">
        <AnimatedHeading>{t("Acesso às principais seguradoras do mercado.", "Access to the leading insurers in the market.")}</AnimatedHeading>
        <LogoGrid logos={insurerLogos} label={t("Seguradoras parceiras", "Partner insurers")} gridClass="grid-insurers" />
      </Editorial>
    </section>
  );
}
