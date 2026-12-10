import { useEffect, useRef, useState, type FormEvent } from "react";
import { useI18n } from "../i18n";

// 08/12 (item 9 da rodada, aprovado pelo usuário): a Lia no canto da tela, no modelo da "Marcela" da Mutuus.
// Roteiro curto (nome → empresa → assunto → celular); os dados vão ao fluxo do formulário do site no n8n
// e a conversa continua no WhatsApp da Lia, com a mensagem já preenchida. A pessoa é quem inicia a conversa.
const CONTACT_ENDPOINT =
  "https://n8n.syravel.com/webhook/irb-site-contato-8b76e2cd";
const LIA_NUMERO = "5541963491818";
const ASSUNTOS = [
  "Riscos Corporativos",
  "Real Estate",
  "Comex Broker",
  "WellCare Broker",
] as const;

// Rótulo em inglês de cada assunto; o valor enviado ao n8n segue em português.
const ASSUNTOS_EN: Record<string, string> = {
  "Riscos Corporativos": "Corporate Risks",
  "Real Estate": "Real Estate",
  "Comex Broker": "Comex Broker",
  "WellCare Broker": "WellCare Broker",
};

type Passo = "nome" | "empresa" | "assunto" | "celular" | "pronto";
type Mensagem = { de: "lia" | "voce"; texto: string };

function assuntoDaPagina(path: string) {
  if (path.startsWith("/comex-broker")) return "Comex Broker";
  if (path.startsWith("/wellcare")) return "WellCare Broker";
  if (path.startsWith("/real-estate")) return "Real Estate";
  if (path.startsWith("/corporate")) return "Riscos Corporativos";
  return "";
}

export default function LiaChat({
  path,
  suppressed = false,
}: {
  path: string;
  suppressed?: boolean;
}) {
  const { t } = useI18n();
  const nomeAssunto = (assunto: string) =>
    t(assunto, ASSUNTOS_EN[assunto] ?? assunto);
  const [aberta, setAberta] = useState(false);
  const [convite, setConvite] = useState(false);
  const [mensagens, setMensagens] = useState<Mensagem[]>([]);
  const [digitando, setDigitando] = useState(false);
  const [passo, setPasso] = useState<Passo>("nome");
  const [dados, setDados] = useState({
    nome: "",
    empresa: "",
    assunto: assuntoDaPagina(path),
    celular: "",
  });
  const [valor, setValor] = useState("");
  const [erro, setErro] = useState("");
  const campo = useRef<HTMLInputElement>(null);
  const botao = useRef<HTMLButtonElement>(null);
  const t0 = useRef<number | null>(null);
  const reduzido = useRef(false);
  const janela = useRef<HTMLElement>(null);

  // Rodada 2 de 08/12 (item 20): ao passar da primeira tela, no computador a janela abre sozinha uma vez por visita
  // (se a pessoa fechar, não volta); no celular só aparece o balão de convite, para não cobrir a tela.
  const focar = useRef(true);
  useEffect(() => {
    reduzido.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const desktop = window.matchMedia("(min-width: 768px)");
    const chave = desktop.matches ? "lia-auto" : "lia-convite";
    if (sessionStorage.getItem(chave)) return;
    function rolou() {
      // No celular a página rola dentro de .site; no computador, na janela.
      const y = Math.max(
        window.scrollY,
        document.querySelector(".site")?.scrollTop ?? 0
      );
      if (y < window.innerHeight * 0.85) return;
      document.removeEventListener("scroll", rolou, true);
      if (sessionStorage.getItem(chave)) return;
      sessionStorage.setItem(chave, "1");
      if (desktop.matches) {
        focar.current = false; // abre sem tirar o foco nem a rolagem de quem está lendo
        setAberta(true);
      } else setConvite(true);
    }
    document.addEventListener("scroll", rolou, {
      capture: true,
      passive: true,
    });
    return () => document.removeEventListener("scroll", rolou, true);
  }, []);

  // 08/12 (usuário: "fazer"): no celular o balão cobria o texto a página toda; some depois de 6 s e fica só a foto.
  useEffect(() => {
    if (!convite) return;
    const timer = window.setTimeout(() => setConvite(false), 6000);
    return () => window.clearTimeout(timer);
  }, [convite]);

  // 08/12, item 40 (usuário: "b"): depois de fechada (ou do balão sumir), a Lia volta UMA vez só: 60 s depois ou quando
  // a pessoa chega perto do fim da página. Não volta se a conversa já começou.
  const jaApareceu = useRef(false);
  useEffect(() => {
    if (aberta || convite) {
      jaApareceu.current = true;
      return;
    }
    if (
      !jaApareceu.current ||
      passo !== "nome" ||
      sessionStorage.getItem("lia-reaberta")
    )
      return;
    const desktop = window.matchMedia("(min-width: 768px)").matches;
    function reabrir() {
      parar();
      if (sessionStorage.getItem("lia-reaberta")) return;
      sessionStorage.setItem("lia-reaberta", "1");
      if (desktop) {
        focar.current = false;
        setAberta(true);
      } else setConvite(true);
    }
    function rolou() {
      const site = document.querySelector(".site");
      const y = Math.max(window.scrollY, site?.scrollTop ?? 0);
      const total = Math.max(
        document.documentElement.scrollHeight,
        site?.scrollHeight ?? 0
      );
      if (y + window.innerHeight >= total - window.innerHeight * 0.6) reabrir();
    }
    const timer = window.setTimeout(reabrir, 60000);
    document.addEventListener("scroll", rolou, {
      capture: true,
      passive: true,
    });
    function parar() {
      window.clearTimeout(timer);
      document.removeEventListener("scroll", rolou, true);
    }
    return parar;
  }, [aberta, convite, passo]);

  function falar(textos: string[], depois?: () => void) {
    const pausa = reduzido.current ? 0 : 650;
    setDigitando(true);
    textos.forEach((texto, i) => {
      window.setTimeout(
        () => {
          setMensagens(lista => [...lista, { de: "lia", texto }]);
          if (i === textos.length - 1) {
            setDigitando(false);
            depois?.();
          }
        },
        pausa * (i + 1)
      );
    });
  }

  // Ao abrir pela primeira vez, a Lia se apresenta.
  useEffect(() => {
    if (!aberta) return;
    setConvite(false);
    sessionStorage.setItem("lia-convite", "1");
    sessionStorage.setItem("lia-auto", "1");
    if (mensagens.length === 0) {
      falar(
        t(
          [
            "Olá! Sou a Lia, assistente comercial do grupo irbroker.",
            "Para eu já chegar com tudo pronto no WhatsApp, me conta rapidinho: qual é o seu nome?",
          ],
          [
            "Hello! I'm Lia, the irbroker Group's sales assistant.",
            "So I can have everything ready when we move to WhatsApp, may I have your name?",
          ]
        )
      );
    }
    function esc(event: KeyboardEvent) {
      // Só com o foco na Lia: o Esc do menu ou de um modal não deve fechar o chat junto (09/12 a11y).
      const foco = document.activeElement;
      if (
        event.key === "Escape" &&
        (janela.current?.contains(foco) || foco === botao.current)
      )
        fechar();
    }
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [aberta]);

  useEffect(() => {
    if (aberta && !digitando && focar.current) campo.current?.focus();
  }, [aberta, digitando, passo]);

  // A conversa acompanha a última mensagem (e o botão do WhatsApp no fim).
  const conversa = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const caixa = conversa.current;
    if (caixa) caixa.scrollTop = caixa.scrollHeight;
  }, [mensagens, digitando, passo]);

  function fechar() {
    const dentro = janela.current?.contains(document.activeElement);
    setAberta(false);
    focar.current = true;
    if (dentro) botao.current?.focus();
  }

  function responder(texto: string) {
    setMensagens(lista => [...lista, { de: "voce", texto }]);
  }

  async function enviarDados(final: typeof dados) {
    const body = new URLSearchParams({
      nome: final.nome,
      empresa: final.empresa,
      email: "",
      telefone: final.celular,
      frente: final.assunto,
      contato: "WhatsApp",
      mensagem:
        "Contato iniciado pela janela da Lia no site; a conversa segue no WhatsApp.",
      newsletter: "Não",
      aceite: "on",
      site: "",
      origem: "lia-site",
      pagina: path,
      t0: t0.current === null ? "" : String(t0.current),
    });
    // O WhatsApp é o caminho principal; se o envio falhar, a Lia recebe os dados pela própria mensagem.
    try {
      await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
        },
        body,
      });
    } catch {
      /* segue para o WhatsApp do mesmo jeito */
    }
  }

  function enviar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (t0.current === null) t0.current = Date.now();
    const texto = valor.trim();
    setErro("");
    if (passo === "nome") {
      if (texto.length < 2)
        return setErro(
          t("Pode me dizer o seu nome?", "Could you tell me your name?")
        );
      responder(texto);
      setDados(d => ({ ...d, nome: texto }));
      setValor("");
      setPasso("empresa");
      falar([
        t(
          `Prazer, ${texto.split(" ")[0]}! Qual é a sua empresa?`,
          `Nice to meet you, ${texto.split(" ")[0]}! What is your company?`
        ),
      ]);
    } else if (passo === "empresa") {
      if (texto.length < 2)
        return setErro(
          t("Qual é o nome da empresa?", "What is the company's name?")
        );
      responder(texto);
      setDados(d => ({ ...d, empresa: texto }));
      setValor("");
      if (dados.assunto) {
        setPasso("celular");
        falar(
          t(
            [
              `Anotado. Você está na página de ${dados.assunto}.`,
              "E qual é o seu celular com DDD? É por ele que eu continuo a conversa.",
            ],
            [
              `Noted. You are on the ${nomeAssunto(dados.assunto)} page.`,
              "And what is your mobile number, with area code? That is how I will continue the conversation.",
            ]
          )
        );
      } else {
        setPasso("assunto");
        falar([
          t(
            "Sobre qual assunto você quer falar?",
            "Which topic would you like to discuss?"
          ),
        ]);
      }
    } else if (passo === "celular") {
      const digitos = texto.replace(/\D/g, "");
      if (digitos.length < 10 || digitos.length > 13)
        return setErro(
          t(
            "Confere o número com DDD? Ex.: (11) 91234-5678",
            "Could you check the number, including the area code? E.g. +55 (11) 91234-5678"
          )
        );
      responder(texto);
      const final = { ...dados, celular: texto };
      setDados(final);
      setValor("");
      setPasso("pronto");
      void enviarDados(final);
      falar([
        t(
          "Pronto! Toque no botão abaixo e seguimos pelo WhatsApp.",
          "All set! Tap the button below and we will continue on WhatsApp."
        ),
      ]);
    }
  }

  function escolherAssunto(assunto: string) {
    responder(nomeAssunto(assunto));
    setDados(d => ({ ...d, assunto }));
    setPasso("celular");
    falar([
      t(
        "Ótimo. E qual é o seu celular com DDD? É por ele que eu continuo a conversa.",
        "Great. And what is your mobile number, with area code? That is how I will continue the conversation."
      ),
    ]);
  }

  const textoWhatsApp = encodeURIComponent(
    t(
      `Olá, Lia! Sou ${dados.nome}, da ${dados.empresa}. Quero falar sobre ${dados.assunto}. (Vim pelo site da irbroker.)`,
      `Hello, Lia! I'm ${dados.nome}, from ${dados.empresa}. I'd like to talk about ${nomeAssunto(dados.assunto)}. (I came from the irbroker website.)`
    )
  );

  if (suppressed) return null;

  return (
    <div className="lia">
      {aberta && (
        <section
          ref={janela}
          className="lia-janela"
          onPointerDown={() => (focar.current = true)}
          role="dialog"
          aria-modal="false"
          aria-labelledby="lia-titulo"
        >
          <header className="lia-topo">
            <img
              src="/media/lia-avatar-96.webp"
              srcSet="/media/lia-avatar-192.webp 2x"
              alt=""
              width="44"
              height="44"
            />
            <div>
              <p id="lia-titulo" className="lia-nome">
                Lia
              </p>
              <p className="lia-cargo">
                {t(
                  "Assistente comercial do grupo irbroker",
                  "Sales assistant · irbroker Group"
                )}
              </p>
            </div>
            <button
              type="button"
              className="lia-fechar"
              onClick={fechar}
              aria-label={t("Fechar conversa com a Lia", "Close chat with Lia")}
            >
              <span aria-hidden="true">×</span>
            </button>
          </header>
          <div ref={conversa} className="lia-conversa" aria-live="polite">
            {mensagens.map((m, i) => (
              <p key={i} className={`lia-msg lia-msg-${m.de}`}>
                {m.texto}
              </p>
            ))}
            {digitando && (
              <p
                className="lia-digitando"
                aria-label={t("Lia está digitando", "Lia is typing")}
              >
                <span />
                <span />
                <span />
              </p>
            )}
            {!digitando && passo === "assunto" && (
              <div
                className="lia-opcoes"
                role="group"
                aria-label={t("Assunto", "Topic")}
              >
                {ASSUNTOS.map(a => (
                  <button
                    key={a}
                    type="button"
                    onClick={() => escolherAssunto(a)}
                  >
                    {nomeAssunto(a)}
                  </button>
                ))}
              </div>
            )}
            {!digitando && passo === "pronto" && (
              <a
                className="button button-solid lia-whatsapp"
                href={`https://wa.me/${LIA_NUMERO}?text=${textoWhatsApp}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t("Continuar no WhatsApp", "Continue on WhatsApp")}
              </a>
            )}
          </div>
          {passo !== "assunto" && passo !== "pronto" && (
            <form className="lia-form" onSubmit={enviar} noValidate>
              <label className="sr-only" htmlFor="lia-campo">
                {passo === "nome"
                  ? t("Seu nome", "Your name")
                  : passo === "empresa"
                    ? t("Sua empresa", "Your company")
                    : t(
                        "Seu celular com DDD",
                        "Your mobile number with area code"
                      )}
              </label>
              <input
                ref={campo}
                id="lia-campo"
                value={valor}
                onChange={event => setValor(event.target.value)}
                type={passo === "celular" ? "tel" : "text"}
                inputMode={passo === "celular" ? "tel" : undefined}
                autoComplete={
                  passo === "nome"
                    ? "name"
                    : passo === "empresa"
                      ? "organization"
                      : "tel"
                }
                maxLength={passo === "celular" ? 20 : 120}
                placeholder={t("Sua resposta…", "Your answer…")}
                disabled={digitando}
              />
              <button
                type="submit"
                disabled={digitando}
                aria-label={t("Enviar resposta", "Send answer")}
              >
                <span aria-hidden="true">→</span>
              </button>
              {erro && (
                <p className="lia-erro" role="alert">
                  {erro}
                </p>
              )}
              {passo === "celular" && (
                <p className="lia-aceite">
                  {t(
                    "Ao continuar, você aceita a",
                    "By continuing, you accept the"
                  )}{" "}
                  <button
                    type="button"
                    className="lia-link"
                    onClick={() =>
                      (
                        document.getElementById(
                          "privacy-policy-dialog"
                        ) as HTMLDialogElement | null
                      )?.showModal()
                    }
                  >
                    {t("Política de privacidade", "Privacy policy")}
                  </button>
                  .
                </p>
              )}
            </form>
          )}
        </section>
      )}
      {convite && !aberta && (
        <button
          type="button"
          className="lia-convite"
          onClick={() => setAberta(true)}
        >
          {t(
            "Olá! Sou a Lia. Posso ajudar a sua empresa?",
            "Hello! I'm Lia. Can I help your company?"
          )}
        </button>
      )}
      <button
        ref={botao}
        type="button"
        className="lia-botao"
        aria-expanded={aberta}
        aria-label={
          aberta
            ? t("Fechar conversa com a Lia", "Close chat with Lia")
            : t(
                "Falar com a Lia, assistente comercial",
                "Talk to Lia, sales assistant"
              )
        }
        onClick={() => {
          focar.current = true;
          if (aberta) fechar();
          else setAberta(true);
        }}
      >
        <img
          src="/media/lia-avatar-96.webp"
          srcSet="/media/lia-avatar-192.webp 2x"
          alt=""
          width="56"
          height="56"
        />
        <span className="lia-online" aria-hidden="true" />
      </button>
    </div>
  );
}
