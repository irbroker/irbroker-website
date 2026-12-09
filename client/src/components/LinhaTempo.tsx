import { useI18n } from "../i18n";

// Nossa história (auditoria 08/12, A4): lista editorial das 4 empresas, fio fino acima de cada uma; sem ícones em
// círculo nem a linha que os ligava. A cor da marca fica só no link. Textos do Denys (17/11), sem datas.
type Etapa = {
  nome: string;
  texto: string;
  cor: string;
  href: string;
  itens?: readonly string[];
};

export default function LinhaTempo({ etapas }: { etapas: readonly Etapa[] }) {
  const { t } = useI18n();
  return (
    <ol className="historia-lista">
      {etapas.map(etapa => (
        <li
          key={etapa.nome}
          style={{ "--marca": etapa.cor } as React.CSSProperties}
        >
          <h3>{etapa.nome}</h3>
          <p>{etapa.texto}</p>
          {etapa.itens && (
            <ul className="historia-itens">
              {etapa.itens.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
          <a className="historia-link" href={etapa.href}>
            {t("Conhecer", "Learn more")}
            <span className="sr-only"> {etapa.nome}</span>
          </a>
        </li>
      ))}
    </ol>
  );
}
