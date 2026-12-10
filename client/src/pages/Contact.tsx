import { useEffect, useRef, useState, type FormEvent } from "react";
import { verticals as verticalsPt } from "../data/content";
import { ptFrontName } from "../data/content.en";
import { useDados } from "../data/idioma";
import { useI18n, type Lang } from "../i18n";
import { Breadcrumb } from "../components/SiteLayout";
import { srcset } from "../data/variantes";
import IconeSolucao from "../components/IconeSolucao";

const CONTACT_ENDPOINT =
  "https://n8n.syravel.com/webhook/irb-site-contato-8b76e2cd";
// Mensagem de sucesso com a empresa escolhida (18/11): Comex e WellCare respondem com o próprio nome.
function mensagemSucesso(frente: string, lang: Lang) {
  const empresa =
    frente === "Comex Broker" || frente === "WellCare Broker"
      ? frente
      : "irbroker";
  return lang === "en"
    ? `We have received your message. The ${empresa} team will get back to you through the channel you chose.`
    : `Recebemos seu contato. A equipe da ${empresa} retorna pelo canal que você escolheu.`;
}
const UNEXPECTED_ERROR_MESSAGE =
  "Não foi possível enviar agora. Fale com a gente pelo WhatsApp ou pelo comercial@irbroker.com.br.";
const UNEXPECTED_ERROR_MESSAGE_EN =
  "We could not send your message right now. Reach us on WhatsApp or at comercial@irbroker.com.br.";

export function maskPhone(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (!digits) return "";
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

function isSuccessResponse(value: unknown): value is { ok: true } {
  return (
    typeof value === "object" &&
    value !== null &&
    (value as { ok?: unknown }).ok === true
  );
}

function isValidationResponse(
  value: unknown
): value is { ok: false; erros: string[] } {
  if (typeof value !== "object" || value === null) return false;
  const response = value as { ok?: unknown; erros?: unknown };
  return (
    response.ok === false &&
    Array.isArray(response.erros) &&
    response.erros.every(error => typeof error === "string")
  );
}

// Liga cada mensagem do servidor ao campo correspondente; as que não casam ficam só na região geral.
const ERROR_FIELDS = [
  ["nome", /\bnome\b(?!.*empresa)/i],
  ["email", /e-?mail/i],
  ["telefone", /telefone|celular/i],
  ["aceite", /aceite|pol[ií]tica|privacidade|consentimento/i],
] as const;

export function errorField(error: string) {
  return ERROR_FIELDS.find(([, pattern]) => pattern.test(error))?.[0];
}

// A7 (auditoria 08/12): o botão fica sempre ativo; ao enviar com falta, cada campo mostra o que falta e o foco vai ao 1º.
const ERRO_CAMPO: Record<string, readonly [string, string]> = {
  nome: ["Informe seu nome.", "Enter your name."],
  empresa: ["Informe a empresa.", "Enter your company."],
  email: ["Informe um e-mail válido (exemplo: nome@empresa.com.br).", "Enter a valid email (e.g. name@company.com)."],
  telefone: ["Informe o telefone no formato (11) 91234-5678.", "Enter the phone as (11) 91234-5678."],
  frente: ["Escolha com qual empresa você quer falar.", "Choose which company you would like to talk to."],
  mensagem: ["Escreva sua mensagem.", "Write your message."],
  aceite: ["Para enviar, aceite a Política de privacidade.", "To send, accept the Privacy policy."],
};

// Linha curta sob cada opção de "Com qual empresa você quer falar" (12/11; rótulo do Denys em 17/11).
const RESUMO: Record<string, string> = {
  "comex-broker": "Seguro de transporte de cargas",
  wellcare: "Saúde e benefícios da equipe",
  corporate: "Riscos da empresa e dos gestores",
  "real-estate": "Mercado imobiliário",
};
const RESUMO_EN: Record<string, string> = {
  "comex-broker": "Cargo insurance",
  wellcare: "Team health and benefits",
  corporate: "Company and executive risks",
  "real-estate": "Real estate",
};
// Ícone de cada empresa nos cartões (relatório de 22/11, itens 02 e 17): os mesmos da linha do tempo do Sobre.
const ICONE = {
  "comex-broker": "navio",
  wellcare: "saude",
  corporate: "balanca",
  "real-estate": "predio",
} as const;

export default function Contact() {
  const { lang, t } = useI18n();
  const { verticals, frontName } = useDados();
  // front guarda o nome em português (é o que vai ao n8n); a tela mostra o nome no idioma da página.
  const [front, setFront] = useState("");
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  // O botão só ativa depois que a página carregou: antes disso o envio iria pelo navegador e a mensagem se perderia.
  const [pronto, setPronto] = useState(false);
  useEffect(() => setPronto(true), []);
  const [faltando, setFaltando] = useState<string[]>([]);
  const pageRef = useRef("");
  const t0Ref = useRef<number | null>(null);
  const submittingRef = useRef(false);
  const successRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (!pageRef.current) pageRef.current = window.location.pathname;
    if (t0Ref.current === null) t0Ref.current = Date.now();

    const requested = frontName(
      new URLSearchParams(window.location.search).get("frente")
    );
    if (requested) setFront(ptFrontName(requested));
  }, []);

  useEffect(() => {
    if (success) successRef.current?.focus();
  }, [success]);

  const errorFields = errors.map(errorField);
  function invalid(field: string) {
    const ids = errorFields.flatMap((item, index) =>
      item === field ? [`contact-error-${index}`] : []
    );
    if (faltando.includes(field)) ids.unshift(`erro-${field}`);
    return ids.length
      ? ({ "aria-invalid": true, "aria-describedby": ids.join(" ") } as const)
      : {};
  }

  // Fica dentro do rótulo (aparece junto do campo), fora do nome acessível: o leitor o ouve pela descrição.
  function erro(field: string) {
    return faltando.includes(field) ? (
      <span className="campo-erro" id={`erro-${field}`} aria-hidden="true">
        {t(...ERRO_CAMPO[field])}
      </span>
    ) : null;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (submittingRef.current) return;
    const invalidos = Array.from(form.elements).filter(
      (el): el is HTMLInputElement =>
        el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement
          ? !el.validity.valid
          : false
    );
    setFaltando([...new Set(invalidos.map(el => el.name))]);
    if (invalidos.length) {
      invalidos[0].focus();
      return;
    }

    submittingRef.current = true;
    setSubmitting(true);
    setErrors([]);

    const body = new URLSearchParams();
    const formData = new FormData(form);
    formData.forEach((value, key) =>
      body.append(key, typeof value === "string" ? value : value.name)
    );
    // N9: o rótulo virou "Corporate", mas o n8n continua recebendo "Riscos Corporativos" (roteamento dos contatos).
    if (body.get("frente") === "Corporate") body.set("frente", "Riscos Corporativos");
    body.set("pagina", pageRef.current);
    body.set("t0", t0Ref.current === null ? "" : String(t0Ref.current));

    let submittedSuccessfully = false;
    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
        },
        body,
      });
      let responseData: unknown;
      try {
        responseData = await response.json();
      } catch {
        throw new Error("Invalid response");
      }

      if (response.ok && isSuccessResponse(responseData)) {
        submittedSuccessfully = true;
        setSuccess(true);
      } else if (
        response.status === 400 &&
        isValidationResponse(responseData)
      ) {
        setErrors(responseData.erros);
      } else {
        throw new Error("Unexpected response");
      }
    } catch {
      if (!submittedSuccessfully)
        setErrors([t(UNEXPECTED_ERROR_MESSAGE, UNEXPECTED_ERROR_MESSAGE_EN)]);
    } finally {
      setSubmitting(false);
      if (!submittedSuccessfully) submittingRef.current = false;
    }
  }

  return (
    <>
      {/* Contato v3 (12/11): topo com foto como as outras páginas, formulário largo no centro e faixa curta no fim.
        Os endereços ficam só no rodapé (sem repetir). */}
      <section className="photo-hero vertical-hero contact-hero">
        <img
          className="hero-photo"
          src="/media/contato-sala-cidade_69546238.webp"
          srcSet={srcset("/media/contato-sala-cidade_69546238.webp")}
          sizes="100vw"
          alt=""
          aria-hidden="true"
          width="1920"
          height="1080"
          fetchPriority="high"
        />
        <div className="hero-shade" aria-hidden="true" />
        <div className="wrap hero-content">
          <Breadcrumb className="hero-kicker" items={[{ label: t("Contato", "Contact") }]} />
          {/* Item 16 do relatório (22/11): convite centrado no desafio do cliente. */}
          <h1>{t("Qual desafio podemos ajudar sua empresa a superar?", "What challenge can we help your company overcome?")}</h1>
        </div>
      </section>
      <section className="contact-page">
        <div className="wrap contact-form-wrap">
          <div className="contact-form-column">
            {success ? (
              <p
                className="contact-success"
                ref={successRef}
                role="status"
                aria-live="polite"
                tabIndex={-1}
              >
                {mensagemSucesso(front, lang)}
              </p>
            ) : (
              <form
                className="contact-form"
                method="post"
                noValidate
                onSubmit={handleSubmit}
                onInput={event => {
                  const campo = (event.target as HTMLInputElement).name;
                  if (faltando.includes(campo) && (event.target as HTMLInputElement).validity.valid)
                    setFaltando(lista => lista.filter(item => item !== campo));
                }}
                aria-busy={submitting}
              >
                <input
                  name="site"
                  type="text"
                  className="contact-honeypot"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  defaultValue=""
                  style={{
                    position: "absolute",
                    left: "-10000px",
                    width: "1px",
                    height: "1px",
                    overflow: "hidden",
                  }}
                />
                <p className="contact-form__required">
                  {t(
                    "Todos os campos são obrigatórios, exceto o canal de contato e a newsletter.",
                    "All fields are required except the contact channel and the newsletter."
                  )}
                </p>
                <div className="form-grid">
                  <label>
                    {t("Nome", "Name")}
                    <input
                      name="nome"
                      autoComplete="name"
                      required
                      maxLength={120}
                      {...invalid("nome")}
                    />
                    {erro("nome")}
                  </label>
                  <label>
                    {t("Empresa", "Company")}
                    <input
                      name="empresa"
                      autoComplete="organization"
                      required
                      maxLength={180}
                      {...invalid("empresa")}
                    />
                    {erro("empresa")}
                  </label>
                  <label>
                    {t("E-mail", "Email")}
                    <input
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      maxLength={254}
                      {...invalid("email")}
                    />
                    {erro("email")}
                  </label>
                  <label>
                    {t("Telefone", "Phone")}
                    <input
                      name="telefone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      required
                      maxLength={15}
                      pattern={"\\([0-9]{2}\\) [0-9]{5}-[0-9]{4}"}
                      title={t("Formato: (11) 91234-5678", "Format: (11) 91234-5678")}
                      {...invalid("telefone")}
                      value={phone}
                      onChange={event =>
                        setPhone(maskPhone(event.target.value))
                      }
                    />
                    {erro("telefone")}
                  </label>
                </div>
                <fieldset className="contact-form__fieldset">
                  <legend>{t("Com qual empresa você quer falar", "Which company would you like to talk to")}</legend>
                  <div className="contact-form__options">
                    {verticals.map((vertical, index) => {
                      const ptName = verticalsPt[index].name;
                      return (
                      <label
                        className={`contact-option${front === ptName ? " is-selected" : ""}`}
                        key={vertical.slug}
                      >
                        <input
                          type="radio"
                          name="frente"
                          value={ptName}
                          checked={front === ptName}
                          onChange={event => setFront(event.target.value)}
                          required
                          {...invalid("frente")}
                        />
                        <span
                          className="contact-option-icone"
                          aria-hidden="true"
                        >
                          <IconeSolucao
                            nome={ICONE[vertical.slug as keyof typeof ICONE]}
                          />
                        </span>
                        <span>{vertical.name}</span>
                        <small>{t(RESUMO, RESUMO_EN)[vertical.slug]}</small>
                      </label>
                      );
                    })}
                  </div>
                  {erro("frente")}
                </fieldset>
                {/* Canal de retorno e newsletter (Denys, 17/11). Seguem no envio como "contato" e "newsletter". */}
                <fieldset className="contact-form__fieldset contact-form__inline">
                  <legend>{t("Como gostaria de ser contatado?", "How would you like to be contacted?")}</legend>
                  {/* O valor enviado segue em português; só o rótulo muda. */}
                  {([["E-mail", "Email"], ["WhatsApp", "WhatsApp"], ["Ligação", "Phone call"]] as const).map(([canal, canalEn]) => (
                    <label key={canal} className="contact-check">
                      <input
                        type="checkbox"
                        name="contato"
                        value={canal}
                        defaultChecked={canal === "WhatsApp"}
                      />
                      <span>{t(canal, canalEn)}</span>
                    </label>
                  ))}
                </fieldset>
                <label className="contact-form__message">
                  {t("Mensagem", "Message")}
                  <textarea
                    name="mensagem"
                    required
                    rows={4}
                    maxLength={4000}
                    {...invalid("mensagem")}
                  />
                  {erro("mensagem")}
                </label>
                <fieldset className="contact-form__fieldset contact-form__inline">
                  <legend>{t("Gostaria de receber a nossa newsletter?", "Would you like to receive our newsletter?")}</legend>
                  {([["Sim", "Yes"], ["Não", "No"]] as const).map(([opcao, opcaoEn]) => (
                    <label key={opcao} className="contact-check">
                      <input type="radio" name="newsletter" value={opcao} />
                      <span>{t(opcao, opcaoEn)}</span>
                    </label>
                  ))}
                </fieldset>
                <label className="privacy-checkbox">
                  <input
                    name="aceite"
                    type="checkbox"
                    value="on"
                    required
                    {...invalid("aceite")}
                  />
                  <span>
                    {t("Li e aceito a", "I have read and accept the")}{" "}
                    <button
                      type="button"
                      className="text-link"
                      onClick={event => {
                        event.preventDefault();
                        const dialog = document.getElementById(
                          "privacy-policy-dialog"
                        ) as HTMLDialogElement | null;
                        dialog?.showModal();
                      }}
                    >
                      {t("Política de privacidade", "Privacy policy")}
                    </button>
                    .
                  </span>
                </label>
                {erro("aceite")}
                <div id="contact-errors" aria-live="polite">
                  {errors.map((error, index) => (
                    <p key={`${error}-${index}`} id={`contact-error-${index}`}>
                      {error}
                    </p>
                  ))}
                </div>
                <button
                  className="button button-solid"
                  type="submit"
                  disabled={submitting || !pronto}
                  aria-describedby="contact-errors"
                >
                  {submitting ? t("Enviando…", "Sending…") : t("Enviar mensagem", "Send message")}
                </button>
                {/* Frase do topo movida para junto do envio (Denys, 17/11: "boa, mas não no melhor lugar"). */}
                <p className="contact-retorno">
                  {t(
                    "Um especialista retorna pelo canal que você escolheu.",
                    "A specialist will get back to you through the channel you chose."
                  )}
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
      {/* Contato por empresa e escritórios (Denys, 17/11): sai o bloco do WhatsApp/Lia; e-mail de cada empresa do grupo.
        Telefones fixos da matriz e da filial entram quando forem informados. */}
      <section className="contact-strip" aria-labelledby="contato-direto">
        <div className="wrap">
          <h2 id="contato-direto" className="contact-strip-title">
            {t("Fale direto com cada empresa", "Contact each company directly")}
          </h2>
          {/* 18/11: duas colunas (e-mail por empresa | escritórios), ícone e cor de cada marca, endereço em linhas. */}
          <div className="contato-direto">
            <div>
              <p className="contato-direto-rotulo">{t("Por e-mail", "By email")}</p>
              <ul className="contato-empresas">
                {EMAILS.map(([empresa, frentesPt, email, cor], index) => {
                  const frentes = t<string>(frentesPt, EMAILS_FRENTES_EN[index]);
                  return (
                  <li
                    key={email}
                    style={{ "--marca": cor } as React.CSSProperties}
                  >
                    <div>
                      <h3>{empresa}</h3>
                      <p>{frentes}</p>
                      <a href={`mailto:${email}`}>
                        <EnvelopeIcone />
                        {email.split("@")[0]}@<wbr />
                        {email.split("@")[1].replace("-", "‑")}
                      </a>
                    </div>
                  </li>
                  );
                })}
              </ul>
            </div>
            <div>
              <p className="contato-direto-rotulo">{t("Escritórios", "Offices")}</p>
              <div className="contato-escritorios">
                {t<readonly (readonly [string, string, readonly string[], string])[]>(ESCRITORIOS, ESCRITORIOS_EN).map(([tipo, cidade, linhas, mapa]) => (
                  <div key={cidade} className="contato-escritorio">
                    <span className="contato-escritorio-tipo">{tipo}</span>
                    <h3>{cidade}</h3>
                    <address>
                      {linhas.map(linha => (
                        <span key={linha}>{linha}</span>
                      ))}
                    </address>
                    <a href={mapa} target="_blank" rel="noopener">
                      <PinoIcone />
                      {t("Como chegar", "Get directions")}
                      <span className="sr-only">
                        {" "}
                        {t("(abre o mapa em nova aba)", "(opens the map in a new tab)")}
                      </span>
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

const EMAILS = [
  [
    "irbroker",
    "Corporate e Real Estate",
    "comercial@irbroker.com.br",
    "var(--teal)",
  ],
  [
    "Comex Broker",
    "Seguro de transporte de cargas, internacional e nacional",
    "comercial@comexbroker.com.br",
    "var(--comex-gold)",
  ],
  [
    "WellCare Broker",
    "Saúde, odonto, vida e benefícios",
    "comercial@wellcare-broker.com.br",
    "var(--wellcare-blue)",
  ],
] as const;

const ESCRITORIOS = [
  [
    "Matriz",
    "São Bernardo do Campo",
    [
      "Rua José Versolato, 101, 12º andar, Torre A",
      "Centro, São Bernardo do Campo/SP",
      "CEP 09750-730",
    ],
    "https://www.google.com/maps/search/?api=1&query=Rua+Jos%C3%A9+Versolato+101+S%C3%A3o+Bernardo+do+Campo+SP",
  ],
  [
    "Filial",
    "Faria Lima, São Paulo",
    [
      "Av. Presidente Juscelino Kubitschek, 1455, 4º andar",
      "São Paulo/SP",
      "CEP 04543-011",
    ],
    "https://www.google.com/maps/search/?api=1&query=Av.+Presidente+Juscelino+Kubitschek+1455+S%C3%A3o+Paulo+SP",
  ],
] as const;

const EMAILS_FRENTES_EN = [
  "Corporate and Real Estate",
  "Cargo insurance, international and domestic",
  "Health, dental, life and benefits",
];

const ESCRITORIOS_EN = [
  [
    "Head office",
    "São Bernardo do Campo",
    [
      "Rua José Versolato, 101, 12th floor, Tower A",
      "Centro, São Bernardo do Campo/SP",
      "Postal code (CEP) 09750-730",
    ],
    ESCRITORIOS[0][3],
  ],
  [
    "Branch",
    "Faria Lima, São Paulo",
    [
      "Av. Presidente Juscelino Kubitschek, 1455, 4th floor",
      "São Paulo/SP",
      "Postal code (CEP) 04543-011",
    ],
    ESCRITORIOS[1][3],
  ],
] as const;

function EnvelopeIcone() {
  return (
    <svg
      className="contato-mini-icone"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="3" y="5.5" width="18" height="13" rx="1.5" />
      <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
    </svg>
  );
}
function PinoIcone() {
  return (
    <svg
      className="contato-mini-icone"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M12 21.5s7-6.7 7-12.2a7 7 0 0 0-14 0c0 5.5 7 12.2 7 12.2Z" />
      <circle cx="12" cy="9.3" r="2.4" />
    </svg>
  );
}
