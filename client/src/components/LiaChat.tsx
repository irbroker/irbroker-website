import { useEffect, useRef, useState, type FormEvent } from "react";

// 08/12 (item 9 da rodada, aprovado pelo usuário): a Lia no canto da tela, no modelo da "Marcela" da Mutuus.
// Roteiro curto (nome → empresa → assunto → celular); os dados vão ao fluxo do formulário do site no n8n
// e a conversa continua no WhatsApp da Lia, com a mensagem já preenchida. A pessoa é quem inicia a conversa.
const CONTACT_ENDPOINT = "https://n8n.syravel.com/webhook/irb-site-contato-8b76e2cd";
const LIA_NUMERO = "5541963491818";
const ASSUNTOS = ["Riscos Corporativos", "Real Estate", "Comex Broker", "WellCare Broker"] as const;

type Passo = "nome" | "empresa" | "assunto" | "celular" | "pronto";
type Mensagem = { de: "lia" | "voce"; texto: string };

function assuntoDaPagina(path: string) {
  if (path.startsWith("/comex-broker")) return "Comex Broker";
  if (path.startsWith("/wellcare")) return "WellCare Broker";
  if (path.startsWith("/real-estate")) return "Real Estate";
  if (path.startsWith("/corporate")) return "Riscos Corporativos";
  return "";
}

export default function LiaChat({ path, suppressed = false }: { path: string; suppressed?: boolean }) {
  const [aberta, setAberta] = useState(false);
  const [convite, setConvite] = useState(false);
  const [mensagens, setMensagens] = useState<Mensagem[]>([]);
  const [digitando, setDigitando] = useState(false);
  const [passo, setPasso] = useState<Passo>("nome");
  const [dados, setDados] = useState({ nome: "", empresa: "", assunto: assuntoDaPagina(path), celular: "" });
  const [valor, setValor] = useState("");
  const [erro, setErro] = useState("");
  const campo = useRef<HTMLInputElement>(null);
  const botao = useRef<HTMLButtonElement>(null);
  const t0 = useRef<number | null>(null);
  const reduzido = useRef(false);

  // Os links "Fale com a Lia" do cabeçalho abrem esta janela quando ela está na página.
  useEffect(() => {
    reduzido.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.documentElement.dataset.lia = "pronta";
    const abrir = () => setAberta(true);
    window.addEventListener("lia:abrir", abrir);
    // Convite discreto uma vez por sessão, depois de alguns segundos na página.
    const timer = window.setTimeout(() => {
      if (!sessionStorage.getItem("lia-convite")) setConvite(true);
    }, 8000);
    return () => {
      delete document.documentElement.dataset.lia;
      window.removeEventListener("lia:abrir", abrir);
      window.clearTimeout(timer);
    };
  }, []);

  function falar(textos: string[], depois?: () => void) {
    const pausa = reduzido.current ? 0 : 650;
    setDigitando(true);
    textos.forEach((texto, i) => {
      window.setTimeout(() => {
        setMensagens(lista => [...lista, { de: "lia", texto }]);
        if (i === textos.length - 1) {
          setDigitando(false);
          depois?.();
        }
      }, pausa * (i + 1));
    });
  }

  // Ao abrir pela primeira vez, a Lia se apresenta.
  useEffect(() => {
    if (!aberta) return;
    setConvite(false);
    sessionStorage.setItem("lia-convite", "1");
    if (mensagens.length === 0) {
      falar([
        "Olá! Sou a Lia, assistente comercial virtual do Grupo irbroker.",
        "Para eu já chegar com tudo pronto no WhatsApp, me conta rapidinho: qual é o seu nome?",
      ]);
    }
    function esc(event: KeyboardEvent) {
      if (event.key === "Escape") fechar();
    }
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [aberta]);

  useEffect(() => {
    if (aberta && !digitando) campo.current?.focus();
  }, [aberta, digitando, passo]);

  // A conversa acompanha a última mensagem (e o botão do WhatsApp no fim).
  const conversa = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const caixa = conversa.current;
    if (caixa) caixa.scrollTop = caixa.scrollHeight;
  }, [mensagens, digitando, passo]);

  function fechar() {
    setAberta(false);
    botao.current?.focus();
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
      mensagem: "Contato iniciado pela janela da Lia no site; a conversa segue no WhatsApp.",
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
        headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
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
      if (texto.length < 2) return setErro("Pode me dizer o seu nome?");
      responder(texto);
      setDados(d => ({ ...d, nome: texto }));
      setValor("");
      setPasso("empresa");
      falar([`Prazer, ${texto.split(" ")[0]}! Qual é a sua empresa?`]);
    } else if (passo === "empresa") {
      if (texto.length < 2) return setErro("Qual é o nome da empresa?");
      responder(texto);
      setDados(d => ({ ...d, empresa: texto }));
      setValor("");
      if (dados.assunto) {
        setPasso("celular");
        falar([`Anotado. Você está na página de ${dados.assunto}.`, "E qual é o seu celular com DDD? É por ele que eu continuo a conversa."]);
      } else {
        setPasso("assunto");
        falar(["Sobre qual assunto você quer falar?"]);
      }
    } else if (passo === "celular") {
      const digitos = texto.replace(/\D/g, "");
      if (digitos.length < 10 || digitos.length > 13) return setErro("Confere o número com DDD? Ex.: (11) 91234-5678");
      responder(texto);
      const final = { ...dados, celular: texto };
      setDados(final);
      setValor("");
      setPasso("pronto");
      void enviarDados(final);
      falar(["Pronto! Toque no botão abaixo e seguimos pelo WhatsApp."]);
    }
  }

  function escolherAssunto(assunto: string) {
    responder(assunto);
    setDados(d => ({ ...d, assunto }));
    setPasso("celular");
    falar(["Ótimo. E qual é o seu celular com DDD? É por ele que eu continuo a conversa."]);
  }

  const textoWhatsApp = encodeURIComponent(
    `Olá, Lia! Sou ${dados.nome}, da ${dados.empresa}. Quero falar sobre ${dados.assunto}. (Vim pelo site da irbroker.)`
  );

  if (suppressed) return null;

  return (
    <div className="lia">
      {aberta && (
        <section className="lia-janela" role="dialog" aria-modal="false" aria-labelledby="lia-titulo">
          <header className="lia-topo">
            <img src="/media/lia-avatar-96.webp" srcSet="/media/lia-avatar-192.webp 2x" alt="" width="44" height="44" />
            <div>
              <p id="lia-titulo" className="lia-nome">Lia</p>
              <p className="lia-cargo">Assistente comercial do Grupo irbroker</p>
            </div>
            <button type="button" className="lia-fechar" onClick={fechar} aria-label="Fechar conversa com a Lia">
              <span aria-hidden="true">×</span>
            </button>
          </header>
          <div ref={conversa} className="lia-conversa" aria-live="polite">
            {mensagens.map((m, i) => (
              <p key={i} className={`lia-msg lia-msg-${m.de}`}>{m.texto}</p>
            ))}
            {digitando && <p className="lia-digitando" aria-label="Lia está digitando"><span /><span /><span /></p>}
            {!digitando && passo === "assunto" && (
              <div className="lia-opcoes" role="group" aria-label="Assunto">
                {ASSUNTOS.map(a => (
                  <button key={a} type="button" onClick={() => escolherAssunto(a)}>{a}</button>
                ))}
              </div>
            )}
            {!digitando && passo === "pronto" && (
              <a className="button button-solid lia-whatsapp" href={`https://wa.me/${LIA_NUMERO}?text=${textoWhatsApp}`} target="_blank" rel="noopener noreferrer">
                Continuar no WhatsApp
              </a>
            )}
          </div>
          {passo !== "assunto" && passo !== "pronto" && (
            <form className="lia-form" onSubmit={enviar} noValidate>
              <label className="sr-only" htmlFor="lia-campo">
                {passo === "nome" ? "Seu nome" : passo === "empresa" ? "Sua empresa" : "Seu celular com DDD"}
              </label>
              <input
                ref={campo}
                id="lia-campo"
                value={valor}
                onChange={event => setValor(event.target.value)}
                type={passo === "celular" ? "tel" : "text"}
                inputMode={passo === "celular" ? "tel" : undefined}
                autoComplete={passo === "nome" ? "name" : passo === "empresa" ? "organization" : "tel"}
                maxLength={passo === "celular" ? 20 : 120}
                placeholder="Sua resposta…"
                disabled={digitando}
              />
              <button type="submit" disabled={digitando} aria-label="Enviar resposta">
                <span aria-hidden="true">→</span>
              </button>
              {erro && <p className="lia-erro" role="alert">{erro}</p>}
              {passo === "celular" && (
                <p className="lia-aceite">
                  Ao continuar, você aceita a{" "}
                  <button type="button" className="lia-link" onClick={() => (document.getElementById("privacy-policy-dialog") as HTMLDialogElement | null)?.showModal()}>
                    Política de privacidade
                  </button>.
                </p>
              )}
            </form>
          )}
        </section>
      )}
      {convite && !aberta && (
        <button type="button" className="lia-convite" onClick={() => setAberta(true)}>
          Olá! Sou a Lia. Posso ajudar a sua empresa?
        </button>
      )}
      <button
        ref={botao}
        type="button"
        className="lia-botao"
        aria-expanded={aberta}
        aria-label={aberta ? "Fechar conversa com a Lia" : "Falar com a Lia, assistente comercial"}
        onClick={() => (aberta ? fechar() : setAberta(true))}
      >
        <img src="/media/lia-avatar-96.webp" srcSet="/media/lia-avatar-192.webp 2x" alt="" width="56" height="56" />
        <span className="lia-online" aria-hidden="true" />
      </button>
    </div>
  );
}
