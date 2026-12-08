import { useDados } from "../data/idioma";
import { useI18n } from "../i18n";

// Rota desconhecida. No build estático vira 404.html (noindex, sem canonical): scripts/ssg.mjs.
export default function NotFound() {
  const { t, l } = useI18n();
  const { verticals } = useDados();
  return (
    <div className="content-surface not-found">
      <header className="content-page-heading wrap">
        <h1>{t("Página não encontrada", "Page not found")}</h1>
        <p>{t("O endereço não existe ou mudou. Siga por um dos caminhos abaixo.", "This address does not exist or has moved. Continue with one of the links below.")}</p>
      </header>
      <nav className="content-filters wrap" aria-label={t("Páginas principais", "Main pages")}>
        <a href={l("/")}>{t("Página inicial", "Home page")}</a>
        {verticals.map(vertical => (
          <a key={vertical.slug} href={l(`/${vertical.slug}`)}>
            {vertical.name}
          </a>
        ))}
      </nav>
    </div>
  );
}
