import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { brand } from "../data/media";
import { useDados } from "../data/idioma";
import { useI18n } from "../i18n";
import Newsletter from "./Newsletter";
import LiaChat from "./LiaChat";

export function Header({
  light = true,
  path = "/",
}: {
  light?: boolean;
  path?: string;
}) {
  const { t, l } = useI18n();
  const { verticals } = useDados();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuAberto, setMenuAberto] = useState<
    "solucoes" | "sobre" | "tudo" | null
  >(null);
  // 08/12: aba da empresa do grupo marcada na faixa de cima (cabeçalho em 3 camadas, modelo Howden).
  const empresa = path.startsWith("/comex-broker")
    ? "comex"
    : path.startsWith("/wellcare")
      ? "wellcare"
      : "irbroker";
  const solutionsOpen = menuAberto !== null;
  const [headerScrolled, setHeaderScrolled] = useState(false);
  const header = useRef<HTMLElement>(null);
  const guide = path.startsWith("/conteudos/");
  const { scrollY } = useScroll();
  // Progresso de leitura do artigo do guia (decorativo: o tempo de leitura já está no texto).
  const reading = useTransform(scrollY, y => {
    const article =
      guide && typeof document !== "undefined"
        ? document.querySelector<HTMLElement>("article.guide-reading")
        : null;
    if (!article) return 0;
    const top = article.getBoundingClientRect().top + y;
    const range = article.offsetHeight - window.innerHeight;
    return Math.min(1, Math.max(0, range > 0 ? (y - top) / range : 1));
  });

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setMobileOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  useEffect(() => {
    const site = header.current?.closest<HTMLElement>(".site");
    const updateScrolled = () => {
      setHeaderScrolled(window.scrollY >= 80 || (site?.scrollTop ?? 0) >= 80);
    };
    updateScrolled();
    window.addEventListener("scroll", updateScrolled, { passive: true });
    site?.addEventListener("scroll", updateScrolled, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScrolled);
      site?.removeEventListener("scroll", updateScrolled);
    };
  }, []);

  useEffect(() => {
    const site = header.current?.closest<HTMLElement>(".site");
    const main = site?.querySelector<HTMLElement>("main");
    const footer = site?.querySelector<HTMLElement>("footer");
    const previousOverflow = document.body.style.overflow;
    if (mobileOpen) document.body.style.overflow = "hidden";
    site?.classList.toggle("site--menu-open", mobileOpen);
    if (main) main.inert = mobileOpen;
    if (footer) footer.inert = mobileOpen;
    function containFocus(event: KeyboardEvent) {
      if (!mobileOpen || event.key !== "Tab") return;
      const elements = Array.from(
        header.current?.querySelectorAll<HTMLElement>("a, button") || []
      ).filter(element => element.getClientRects().length > 0);
      const first = elements[0];
      const last = elements[elements.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }
    document.addEventListener("keydown", containFocus);
    return () => {
      site?.classList.remove("site--menu-open");
      document.body.style.overflow = previousOverflow;
      if (main) main.inert = false;
      if (footer) footer.inert = false;
      document.removeEventListener("keydown", containFocus);
    };
  }, [mobileOpen, solutionsOpen]);

  useEffect(() => {
    function dismiss(event: MouseEvent) {
      if (!header.current?.contains(event.target as Node)) {
        setMobileOpen(false);
        setMenuAberto(null);
      }
    }
    document.addEventListener("click", dismiss);
    return () => document.removeEventListener("click", dismiss);
  }, []);

  useEffect(() => {
    if (!mobileOpen && !solutionsOpen) return;
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      // O toggle do menu só aparece no celular; no desktop o foco volta para "Soluções".
      const toggle = header.current?.querySelector<HTMLElement>(".menu-toggle");
      const target =
        mobileOpen && toggle && toggle.getClientRects().length > 0
          ? toggle
          : header.current?.querySelector<HTMLElement>(
              '.solutions-toggle[aria-expanded="true"]'
            );
      if (header.current?.contains(document.activeElement)) target?.focus();
      setMobileOpen(false);
      setMenuAberto(null);
    }
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [mobileOpen, solutionsOpen]);

  // Ao rolar, cabeçalho escuro (o Denys não gostou do branco, 18/11): texto e logo claros.
  const headerTone = headerScrolled
    ? "header-light"
    : light
      ? "header-light"
      : "header-dark";

  return (
    <header
      ref={header}
      className={`site-header ${headerTone} ${headerScrolled ? "header-scrolled" : ""} ${mobileOpen ? "menu-open" : ""}`}
    >
      {/* 08/12: cabeçalho em 3 camadas (modelo Howden, aprovado pelo usuário): empresas do grupo, logo + atalhos, menu. */}
      <div className="header-topbar">
        <div className="header-topbar-inner">
          <nav className="grupo-abas" aria-label={t("Empresas do Grupo irbroker", "irbroker Group companies")}>
            {GRUPO_ABAS.map(([chave, rotulo, href]) => (
              <a
                key={chave}
                href={l(href)}
                aria-current={empresa === chave ? "true" : undefined}
              >
                {rotulo}
              </a>
            ))}
          </nav>
          <div className="topbar-direita">
            <a href={l("/sobre")}>{t("Grupo irbroker", "irbroker Group")}</a>
            <SeletorIdioma path={path} />
          </div>
        </div>
      </div>
      <div className="header-inner">
        <a className="wordmark" href={l("/")} aria-label="irbroker">
          <Marca />
        </a>
        <div className="header-atalhos">
          <a href={l("/conteudos#radar")}>Market News</a>
          <AbrirLia className="atalho-lia">{t("Fale com a Lia", "Talk to Lia")}</AbrirLia>
        </div>
        <button
          className="menu-toggle"
          aria-label="Menu"
          aria-expanded={mobileOpen}
          aria-controls="main-navigation"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <span />
          <span />
        </button>
      </div>
      <div className="header-menu">
        <div className="header-menu-inner">
          <a className="header-simbolo" href={l("/")} aria-label={t("irbroker, início", "irbroker, home")}>
            <img src={brand.symbol} alt="" width="598" height="698" />
          </a>
          <nav
            id="main-navigation"
            aria-label={t("Navegação principal", "Main navigation")}
            className={mobileOpen ? "nav-open" : ""}
            onBlur={event => {
              if (
                !event.currentTarget.contains(event.relatedTarget as Node | null)
              )
                setMenuAberto(null);
            }}
          >
            {verticals
              .filter(vertical => !vertical.bridge)
              .map(vertical => (
                <a
                  key={vertical.slug}
                  className="nav-link"
                  href={l(`/${vertical.slug}`)}
                  aria-current={
                    path === `/${vertical.slug}` ? "page" : undefined
                  }
                >
                  {vertical.name}
                </a>
              ))}
            {/* Sobre com subtópicos, no modelo da WTW (Denys, 17/11). */}
            <div className="solutions-nav">
              <button
                className="nav-link solutions-toggle"
                aria-expanded={menuAberto === "sobre"}
                aria-controls="sobre-navigation"
                aria-current={path === "/sobre" ? "page" : undefined}
                onClick={() =>
                  setMenuAberto(menuAberto === "sobre" ? null : "sobre")
                }
              >
                {t("Sobre", "About")}
                <span className="chevron" aria-hidden="true" />
              </button>
              {menuAberto === "sobre" && (
                <div id="sobre-navigation" className="solutions-dropdown">
                  {SOBRE_LINKS.map(([rotulo, rotuloEn, href]) => (
                    <a key={href} href={l(href)}>
                      {t(rotulo, rotuloEn)}
                    </a>
                  ))}
                </div>
              )}
            </div>
            <a
              className="nav-link"
              href={l("/conteudos")}
              aria-current={
                path === "/conteudos" || path.startsWith("/conteudos/")
                  ? "page"
                  : undefined
              }
            >
              {t("Conteúdos", "Insights")}
            </a>
            <a
              className="nav-link nav-contato"
              href={l("/contato")}
              aria-current={path === "/contato" ? "page" : undefined}
            >
              {t("Contato", "Contact")}
            </a>
            {/* Só no menu do celular: o que no computador fica nas duas camadas de cima. */}
            <div className="nav-movel-extra">
              {GRUPO_ABAS.filter(([chave]) => chave !== "irbroker").map(
                ([chave, rotulo, href]) => (
                  <a key={chave} className="nav-link" href={l(href)}>
                    {rotulo}
                  </a>
                )
              )}
              <a className="nav-link" href={l("/conteudos#radar")}>
                Market News
              </a>
              <AbrirLia className="nav-link">{t("Fale com a Lia", "Talk to Lia")}</AbrirLia>
              <SeletorIdioma path={path} />
            </div>
          </nav>
          <div className="solutions-nav menu-tudo">
            <button
              className="nav-link solutions-toggle"
              aria-expanded={menuAberto === "tudo"}
              aria-controls="menu-tudo"
              onClick={() => setMenuAberto(menuAberto === "tudo" ? null : "tudo")}
            >
              Menu
              <span className="menu-tudo-icone" aria-hidden="true" />
            </button>
            {menuAberto === "tudo" && (
              <div id="menu-tudo" className="menu-tudo-painel">
                <div>
                  <p className="menu-tudo-titulo">{t("Soluções", "Solutions")}</p>
                  {verticals.map(vertical => (
                    <a
                      key={vertical.slug}
                      className="solutions-empresa"
                      href={l(`/${vertical.slug}`)}
                    >
                      {vertical.name}
                      <span>{t(MENU_ESPECIALIDADE, MENU_ESPECIALIDADE_EN)[vertical.slug]}</span>
                    </a>
                  ))}
                </div>
                <div>
                  <p className="menu-tudo-titulo">{t("Sobre", "About")}</p>
                  {SOBRE_LINKS.map(([rotulo, rotuloEn, href]) => (
                    <a key={href} href={l(href)}>
                      {t(rotulo, rotuloEn)}
                    </a>
                  ))}
                </div>
                <div>
                  <p className="menu-tudo-titulo">{t("Conteúdos", "Insights")}</p>
                  <a href={l("/conteudos")}>{t("Guias", "Guides")}</a>
                  <a href={l("/conteudos#radar")}>Market News</a>
                  <a href={l("/contato")}>{t("Contato", "Contact")}</a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      {guide && (
        <motion.span
          className="reading-progress"
          aria-hidden="true"
          style={{ scaleX: reading }}
        />
      )}
    </header>
  );
}

export function Breadcrumb({
  items,
  className = "",
}: {
  items: { label: string; href?: string }[];
  className?: string;
}) {
  const { t, l } = useI18n();
  return (
    <nav className={`breadcrumb ${className}`} aria-label={t("Trilha de navegação", "Breadcrumb")}>
      <ol>
        <li>
          <a href={l("/")}>{t("Início", "Home")}</a>
        </li>
        {items.map((item, index) => (
          <li key={item.label}>
            {index === items.length - 1 ? (
              <span aria-current="page">{item.label}</span>
            ) : item.href ? (
              <a href={l(item.href)}>{item.label}</a>
            ) : (
              item.label
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function Button({
  children,
  href = "/contato",
  secondary = false,
}: {
  children: ReactNode;
  href?: string;
  secondary?: boolean;
}) {
  const { l } = useI18n();
  return (
    <a
      href={l(href)}
      className={`button ${secondary ? "button-outline" : "button-solid"}`}
    >
      {children}
    </a>
  );
}

// Título em cima do conteúdo, na mesma coluna (12/11: sai o rótulo à esquerda com traço, marca nº 54 do Hallmark).
// Sem label quando o próprio conteúdo já abre com o título da seção.
export function Editorial({
  label,
  children,
  className = "",
}: {
  label?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`editorial ${className}`}>
      {label && <h2 className="editorial-label">{label}</h2>}
      <div className="editorial-content">{children}</div>
    </div>
  );
}

function WhatsAppIcon() {
  return (
    <svg
      className="whatsapp-icon"
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M20.52 3.48A11.86 11.86 0 0 0 12.08 0C5.52 0 .18 5.34.18 11.9c0 2.1.55 4.15 1.6 5.96L.08 24l6.28-1.65a11.88 11.88 0 0 0 5.72 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.47-8.43ZM12.09 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.73.98 1-3.64-.23-.37a9.86 9.86 0 0 1-1.51-5.28C2.22 6.46 6.65 2.03 12.1 2.03c2.64 0 5.12 1.03 6.98 2.9a9.84 9.84 0 0 1 2.89 7c0 5.45-4.43 9.87-9.88 9.87Zm5.42-7.4c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.08-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.74-1.64-2.03-.17-.3-.02-.46.13-.61.14-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.8.37-.27.3-1.04 1.02-1.04 2.5s1.07 2.9 1.22 3.1c.15.2 2.1 3.2 5.08 4.49.71.31 1.27.5 1.7.64.72.23 1.38.2 1.9.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"
        fill="currentColor"
      />
    </svg>
  );
}

function WhatsAppLink({
  floating = false,
  suppressed = false,
}: {
  floating?: boolean;
  suppressed?: boolean;
}) {
  const link = useRef<HTMLAnchorElement>(null);
  const { t } = useI18n();

  useEffect(() => {
    if (!floating || !link.current || typeof window === "undefined") return;
    const floatingLink = link.current;
    if (suppressed) {
      floatingLink.hidden = true;
      return;
    }

    const visibility = new Map<Element, boolean>();
    const readingVisibility = new Map<Element, boolean>();
    let intersectionObserver: IntersectionObserver | undefined;
    let readingObserver: IntersectionObserver | undefined;

    const applyVisibility = () => {
      floatingLink.hidden =
        Array.from(visibility.values()).some(Boolean) ||
        Array.from(readingVisibility.values()).some(Boolean);
    };

    const refreshTargets = () => {
      intersectionObserver?.disconnect();
      readingObserver?.disconnect();
      visibility.clear();
      readingVisibility.clear();
      const targets = Array.from(
        document.querySelectorAll<HTMLElement>("footer, .home-hero")
      );
      const viewportBottom =
        window.innerHeight || document.documentElement.clientHeight;
      targets.forEach(target => {
        const rect = target.getBoundingClientRect();
        const visible =
          rect.width > 0 &&
          rect.height > 0 &&
          rect.bottom > 0 &&
          rect.top < viewportBottom &&
          getComputedStyle(target).visibility !== "hidden";
        visibility.set(target, visible);
      });
      targets.forEach(target => intersectionObserver?.observe(target));
      // Em qualquer largura, o botão some enquanto um texto passa pela faixa que ele ocupa.
      {
        const wasHidden = floatingLink.hidden;
        floatingLink.hidden = false;
        const box = floatingLink.getBoundingClientRect();
        floatingLink.hidden = wasHidden;
        const bottom = viewportBottom - box.bottom;
        const left = box.left - 8;
        const bandTop = box.top;
        const texts = Array.from(
          document.querySelectorAll<HTMLElement>(
            "main p, main li, main h1, main h2, main h3"
          )
        );
        readingObserver = new IntersectionObserver(
          entries => {
            entries.forEach(entry =>
              readingVisibility.set(
                entry.target,
                entry.isIntersecting && entry.boundingClientRect.right > left
              )
            );
            applyVisibility();
          },
          {
            root: null,
            rootMargin: `-${Math.max(0, bandTop)}px 0px -${bottom}px 0px`,
            threshold: 0,
          }
        );
        texts.forEach(text => {
          const rect = text.getBoundingClientRect();
          readingVisibility.set(
            text,
            rect.bottom > bandTop &&
              rect.top < viewportBottom - bottom &&
              rect.right > left
          );
          readingObserver?.observe(text);
        });
      }
      applyVisibility();
    };

    intersectionObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (visibility.has(entry.target))
            visibility.set(entry.target, entry.isIntersecting);
        });
        applyVisibility();
      },
      { root: null, rootMargin: "0px", threshold: 0 }
    );

    const mutationObserver = new MutationObserver(refreshTargets);
    mutationObserver.observe(document.body, { childList: true, subtree: true });
    window.addEventListener("resize", refreshTargets, { passive: true });
    refreshTargets();

    return () => {
      intersectionObserver?.disconnect();
      readingObserver?.disconnect();
      mutationObserver.disconnect();
      window.removeEventListener("resize", refreshTargets);
      floatingLink.hidden = suppressed;
    };
  }, [floating, suppressed]);

  return (
    <a
      ref={floating ? link : undefined}
      className={
        floating
          ? "whatsapp-link"
          : "button button-outline footer-whatsapp-link"
      }
      href="https://wa.me/5541963491818"
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("Falar no WhatsApp (abre em nova aba)", "Chat on WhatsApp (opens in a new tab)")}
      hidden={suppressed || undefined}
    >
      <WhatsAppIcon />
      <span className="whatsapp-label">{t("Falar no WhatsApp", "Chat on WhatsApp")}</span>
    </a>
  );
}

// Barra de contato do celular (12/11): aparece quando o topo da página sai da tela, para não repetir o botão do topo.
function BarraContato({ href, label }: { href: string; label: string }) {
  const [visivel, setVisivel] = useState(false);
  const { t, l } = useI18n();
  useEffect(() => {
    const topo = document.querySelector(".photo-hero");
    if (!topo) {
      setVisivel(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entrada]) => setVisivel(!entrada.isIntersecting),
      { threshold: 0 }
    );
    observer.observe(topo);
    return () => observer.disconnect();
  }, []);
  return (
    <div
      className={`barra-contato${visivel ? " is-visivel" : ""}`}
      aria-hidden={!visivel}
    >
      <a
        className="button button-solid"
        href={l(href)}
        tabIndex={visivel ? undefined : -1}
      >
        {label}
      </a>
      <a
        className="barra-contato-whatsapp"
        href="https://wa.me/5541963491818"
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t("Falar no WhatsApp (abre em nova aba)", "Chat on WhatsApp (opens in a new tab)")}
        tabIndex={visivel ? undefined : -1}
      >
        <WhatsAppIcon />
      </a>
    </div>
  );
}

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      aria-hidden="true"
      focusable="false"
    >
      <rect
        x="3.25"
        y="3.25"
        width="17.5"
        height="17.5"
        rx="5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <circle
        cx="12"
        cy="12"
        r="4.1"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <circle cx="17.35" cy="6.75" r="0.85" fill="currentColor" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      aria-hidden="true"
      focusable="false"
    >
      <rect
        x="3.4"
        y="3.4"
        width="17.2"
        height="17.2"
        rx="1.4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <path
        d="M7.35 10.35v6.25M7.35 7.45v.02M11.15 16.6v-3.2a2.3 2.3 0 0 1 4.6 0v3.2M11.15 10.35v6.25"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function normalizeSitePath(path: string) {
  const pathname = path.split(/[?#]/, 1)[0] || "/";
  if (pathname === "/") return "/";
  return `/${pathname.replace(/^\/+|\/+$/g, "")}`;
}

// Contas oficiais informadas pelo usuário em 12/11/2026.
const REDES = {
  irbroker: {
    nome: "irbroker",
    instagram: "https://www.instagram.com/irbroker_/",
    linkedin: "https://www.linkedin.com/company/irbroker/",
  },
  comex: {
    nome: "Comex Broker",
    instagram: "https://www.instagram.com/comexbroker_/",
    linkedin: "https://www.linkedin.com/company/comexbroker/",
  },
  wellcare: {
    nome: "WellCare Broker",
    instagram: "https://www.instagram.com/wellcarebroker_/",
    linkedin: "https://www.linkedin.com/company/wellcarebroker/",
  },
} as const;

export function Footer({ path = "/" }: { path?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const { t, l } = useI18n();
  const { verticals, guides } = useDados();
  const normalizedPath = normalizeSitePath(path);
  const contactPage = normalizedPath === "/contato";
  // Nas páginas de guia, o convite do fechamento aponta para a frente do guia.
  const guideFront = guides.find(
    guide => guide.slug === normalizedPath
  )?.frente;
  const footerVertical = verticals.find(
    vertical =>
      `/${vertical.slug}` === normalizedPath || vertical.name === guideFront
  );
  const footerCtaLabel = footerVertical
    ? footerVertical.bridge
      ? t(`Falar com a ${footerVertical.name}`, `Talk to ${footerVertical.name}`)
      : t(`Falar sobre ${footerVertical.name}`, `Talk about ${footerVertical.name}`)
    : t("Falar com um especialista", "Talk to a specialist");
  const footerCtaHref = footerVertical
    ? `/contato?frente=${encodeURIComponent(footerVertical.name)}`
    : "/contato";
  // Redes da marca da página: Comex e WellCare têm contas próprias; o resto do site leva as da irbroker.
  const redes = REDES[footerVertical?.bridge ?? "irbroker"];

  return (
    <>
      <footer className="site-footer" aria-label={t("Rodapé", "Footer")}>
        <div className="wrap">
          {!contactPage && (
            <div className="footer-editorial-closure footer-grid">
              <h2 className="footer-closure">
                {t("Vamos conversar sobre a sua empresa.", "Let's talk about your company.")}
              </h2>
              <div className="footer-closure-actions">
                <Button href={footerCtaHref}>{footerCtaLabel}</Button>
                <WhatsAppLink />
              </div>
            </div>
          )}

          {/* Rodapé em colunas com títulos (18/11: o anterior estava "muito poluído"). Newsletter foi para Conteúdos. */}
          <div className="footer-colunas">
            <div className="footer-marca">
              <a
                href={l("/")}
                className="footer-editorial-legal-brand wordmark"
                aria-label="irbroker"
              >
                <Marca />
              </a>
              <div
                className="footer-social"
                role="group"
                aria-label={t("Redes sociais", "Social media")}
              >
                <a
                  className="footer-social-link"
                  href={redes.instagram}
                  target="_blank"
                  rel="noopener"
                  aria-label={t(`${redes.nome} no Instagram (abre em nova aba)`, `${redes.nome} on Instagram (opens in a new tab)`)}
                >
                  <InstagramIcon />
                </a>
                <a
                  className="footer-social-link"
                  href={redes.linkedin}
                  target="_blank"
                  rel="noopener"
                  aria-label={t(`${redes.nome} no LinkedIn (abre em nova aba)`, `${redes.nome} on LinkedIn (opens in a new tab)`)}
                >
                  <LinkedInIcon />
                </a>
              </div>
              {/* 08/12: assinatura no rodapé (modelo Aon Insights); em Conteúdos já há a versão grande. */}
              {normalizedPath !== "/conteudos" && <Newsletter origem="rodapé" compacta />}
            </div>
            <nav aria-labelledby="rodape-solucoes">
              <p id="rodape-solucoes" className="footer-titulo">
                {t("Soluções", "Solutions")}
              </p>
              <ul>
                {verticals.map(vertical => (
                  <li key={vertical.slug}>
                    <a
                      className="footer-editorial-link"
                      href={l(`/${vertical.slug}`)}
                    >
                      {vertical.name}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-labelledby="rodape-institucional">
              <p id="rodape-institucional" className="footer-titulo">
                {t("Institucional", "Company")}
              </p>
              <ul>
                <li>
                  <a className="footer-editorial-link" href={l("/sobre")}>
                    {t("Sobre", "About")}
                  </a>
                </li>
                <li>
                  <a className="footer-editorial-link" href={l("/conteudos")}>
                    {t("Conteúdos", "Insights")}
                  </a>
                </li>
                <li>
                  <a className="footer-editorial-link" href={l("/contato")}>
                    {t("Contato", "Contact")}
                  </a>
                </li>
                <li>
                  <button
                    className="footer-editorial-link footer-policy"
                    type="button"
                    aria-haspopup="dialog"
                    onClick={() => dialog.current?.showModal()}
                  >
                    {t("Política de privacidade", "Privacy policy")}
                  </button>
                </li>
              </ul>
            </nav>
            {/* No Contato os escritórios já estão na página, com mapa: o rodapé não repete (decisão de 18/11). */}
            {!contactPage && (
              <div>
                <p className="footer-titulo">{t("Escritórios", "Offices")}</p>
                <address className="footer-endereco">
                  <strong>São Bernardo do Campo</strong>
                  {t("Rua José Versolato, 101, 12º andar", "Rua José Versolato, 101, 12th floor")}
                </address>
                <address className="footer-endereco">
                  <strong>Faria Lima, São Paulo</strong>
                  {t("Av. Pres. Juscelino Kubitschek, 1455, 4º andar", "Av. Pres. Juscelino Kubitschek, 1455, 4th floor")}
                </address>
              </div>
            )}
          </div>

          <div className="footer-legal">
            {/* TODO: acrescentar " · Registro SUSEP <número>" quando o cliente fornecer o número. */}
            <p>
              © 2026 irbroker ·{" "}
              <span className="footer-nowrap">CNPJ 54.769.677/0001-18</span>
            </p>
          </div>
        </div>
      </footer>
      <dialog
        id="privacy-policy-dialog"
        className="privacy-dialog"
        data-lenis-prevent
        ref={dialog}
        aria-labelledby="privacy-policy-title"
        onClick={event => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <button
          className="dialog-close"
          autoFocus
          aria-label={t("Fechar", "Close")}
          onClick={() => dialog.current?.close()}
        >
          ×
        </button>
        <h2 id="privacy-policy-title">{t("Política de privacidade", "Privacy policy")}</h2>
        <p>[A PREENCHER]</p>
      </dialog>
      <aside aria-label={t("Contato rápido", "Quick contact")}>
        {/* 08/12: a Lia no lugar do botão flutuante do WhatsApp (item 9). */}
        <LiaChat path={normalizedPath} suppressed={contactPage} />
        {!contactPage && (
          <BarraContato href={footerCtaHref} label={footerCtaLabel} />
        )}
      </aside>
    </>
  );
}

export default Footer;

/* Logo: símbolo oficial + "irbroker" em Cinzel espaçado, mesma estrutura do logo da Comex (pedido do Denys, 17/11). */
function Marca() {
  const { t } = useI18n();
  return (
    <>
      <img
        className="marca-simbolo"
        src={brand.symbol}
        alt=""
        width="598"
        height="698"
      />
      <span className="marca-texto" aria-hidden="true">
        <span className="marca-nome">irbroker</span>
        <span className="marca-linha">{t("Corretora de seguros", "Insurance broker")}</span>
      </span>
    </>
  );
}

// Linha de descrição sob cada item do menu Soluções (18/11: as quatro no mesmo padrão).
const MENU_ESPECIALIDADE: Record<string, string> = {
  corporate: "Especialista em riscos corporativos",
  "real-estate": "Especialista no mercado imobiliário",
  "comex-broker": "Especialista em transporte",
  wellcare: "Especialista em saúde e benefícios",
};
const MENU_ESPECIALIDADE_EN: Record<string, string> = {
  corporate: "Corporate risk specialist",
  "real-estate": "Real estate specialist",
  "comex-broker": "Cargo insurance specialist",
  wellcare: "Health and benefits specialist",
};

// 08/12: abas da faixa de cima (empresas do Grupo irbroker).
const GRUPO_ABAS = [
  ["irbroker", "irbroker", "/"],
  ["comex", "Comex Broker", "/comex-broker"],
  ["wellcare", "WellCare Broker", "/wellcare"],
] as const;

export const LIA_WHATSAPP =
  "https://wa.me/5541963491818?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20irbroker";
const LIA_WHATSAPP_EN =
  "https://wa.me/5541963491818?text=Hello!%20I%20came%20from%20the%20irbroker%20website";

/** Abre a janelinha da Lia quando ela está na página; sem ela (ou sem JS), o link leva direto ao WhatsApp. */
export function AbrirLia({ className, children }: { className?: string; children: ReactNode }) {
  const { t } = useI18n();
  return (
    <a
      className={className}
      href={t(LIA_WHATSAPP, LIA_WHATSAPP_EN)}
      onClick={event => {
        if (document.documentElement.dataset.lia !== "pronta") return;
        event.preventDefault();
        window.dispatchEvent(new Event("lia:abrir"));
      }}
    >
      {children}
    </a>
  );
}

/** PT / EN: leva à mesma página no outro idioma (versão em inglês sob /en). */
export function SeletorIdioma({ path }: { path: string }) {
  // path chega sem o /en (App separa o idioma do caminho).
  const ingles = useI18n().lang === "en";
  const pt = path;
  const en = path === "/" ? "/en" : `/en${path}`;
  return (
    <span className="seletor-idioma">
      <a href={pt} hrefLang="pt-BR" lang="pt-BR" aria-current={ingles ? undefined : "true"}>
        PT
      </a>
      <a href={en} hrefLang="en" lang="en" aria-current={ingles ? "true" : undefined}>
        EN
      </a>
    </span>
  );
}

const SOBRE_LINKS = [
  ["Visão geral", "Overview", "/sobre"],
  ["Nossa história", "Our history", "/sobre#historia"],
  ["Missão, visão e valores", "Mission, vision and values", "/sobre#valores"],
  ["Sustentabilidade: Projeto 365", "Sustainability: Project 365", "/sobre#sustentabilidade"],
] as const;
