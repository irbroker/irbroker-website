import { insurerLogos, clientLogos } from "../data/partners";
import type { PartnerLogo } from "../data/partners";
import type { CSSProperties } from "react";
import AnimatedHeading from "./AnimatedHeading";
import { Editorial } from "./SiteLayout";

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
            /* Sem loading="lazy": 31 logos de ~3 KB; a carga preguiçosa podia deixar a grade vazia. */
            decoding="async"
          />
          {/* Versão colorida só aparece no hover (computador): carga preguiçosa para não pesar no celular (18/11). */}
          {logo.cor && <img className="partner-logo-cor" src={logo.cor} alt="" aria-hidden="true" width={logo.width} height={logo.height} decoding="async" loading="lazy" />}
        </div>
      ))}
    </div>
  );
}

// Títulos padrão da Home; a página Comex passa os do institucional (02/12).
export default function PartnerLogos({ clientes = 'Empresas que confiam na irbroker.', seguradoras = 'Alternativas entre as principais seguradoras.', rotulos }: { clientes?: string; seguradoras?: string; rotulos?: [string, string] }) {
  return (
    <section className="partners-section wrap">
      {/* Clientes antes das seguradoras (pedido do usuário, 18/11). */}
      <Editorial className="logo-band" label={rotulos?.[0]}>
        <AnimatedHeading>{clientes}</AnimatedHeading>
        <LogoGrid
          logos={clientLogos}
          label="Clientes"
          gridClass="grid-clients"
        />
      </Editorial>
      <Editorial className="logo-band" label={rotulos?.[1]}>
        <AnimatedHeading>{seguradoras}</AnimatedHeading>
        <LogoGrid
          logos={insurerLogos}
          label="Seguradoras parceiras"
          gridClass="grid-insurers"
        />
      </Editorial>
    </section>
  );
}
