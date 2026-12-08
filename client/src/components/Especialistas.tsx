import { useI18n } from "../i18n";

// 08/12: contatos dos especialistas abaixo do Projeto 365, no modelo da Howden (pedido do usuário). Dados do slide 14 do
// institucional irbroker v19 (cargos em inglês como no institucional). Substitui a decisão de 09/11 de não ter equipe no site.
const PESSOAS = [
  {
    nome: "Denys Souza",
    cargo: "Technical Director",
    foto: "/media/equipe-denys.webp",
    telefone: "+55 11 9.1435-2390",
    tel: "+5511914352390",
    email: "denys.souza@irbroker.com.br",
  },
  {
    nome: "Paula Titarelli",
    cargo: "Corporate Sales",
    foto: "/media/equipe-paula.webp",
    telefone: "+55 11 9.4954-0313",
    tel: "+5511949540313",
    email: "paula.titarelli@irbroker.com.br",
  },
  {
    // Dados do institucional WellCare Broker (contato de saúde e benefícios).
    nome: "Sandro Said",
    cargo: "Corporate Sales",
    foto: "/media/equipe-sandro.webp",
    telefone: "+55 11 9.6158-0707",
    tel: "+5511961580707",
    email: "sandro.said@wellcare-broker.com.br",
  },
];

function IconeTelefone() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z" />
    </svg>
  );
}
function IconeEmail() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-10 6L2 7" />
    </svg>
  );
}

export default function Especialistas() {
  const { t } = useI18n();
  return (
    <section
      className="section wrap especialistas"
      aria-labelledby="especialistas-titulo"
    >
      <h2 id="especialistas-titulo">
        {t("Fale com nossos especialistas:", "Talk to our specialists:")}
      </h2>
      <ul className="especialistas-lista">
        {PESSOAS.map(p => (
          <li key={p.nome}>
            <img
              src={p.foto}
              alt={t(`Foto de ${p.nome}`, `Photo of ${p.nome}`)}
              width="400"
              height="400"
              loading="lazy"
            />
            <h3>{p.nome}</h3>
            <p className="especialistas-cargo">{p.cargo}</p>
            <a href={`tel:${p.tel}`}>
              <IconeTelefone />
              {p.telefone}
            </a>
            <a href={`mailto:${p.email}`}>
              <IconeEmail />
              {t(
                `E-mail ${p.nome.split(" ")[0]}`,
                `Email ${p.nome.split(" ")[0]}`
              )}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
