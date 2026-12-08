import { useRef, useState, type FormEvent } from 'react';

// Cadastro na newsletter (18/11): e-mail + consentimento; vai para o fluxo "Site irbroker | Newsletter" no n8n.
const NEWSLETTER_ENDPOINT = 'https://n8n.syravel.com/webhook/irb-site-newsletter-0d0c8e06';

// compacta (08/12): versão do rodapé no modelo do Aon Insights — frase curta, e-mail sublinhado e botão contornado.
export default function Newsletter({ origem, compacta = false }: { origem: string; compacta?: boolean }) {
  const [estado, setEstado] = useState<'livre' | 'enviando' | 'ok' | 'erro'>('livre');
  const [erro, setErro] = useState('');
  const t0 = useRef<number | null>(null);

  async function enviar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity() || estado === 'enviando') return;
    setEstado('enviando');
    const body = new URLSearchParams();
    new FormData(form).forEach((value, key) => body.append(key, String(value)));
    body.set('origem', origem);
    body.set('pagina', window.location.pathname);
    body.set('t0', t0.current === null ? '' : String(t0.current));
    try {
      const resposta = await fetch(NEWSLETTER_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' }, body });
      const dados = await resposta.json().catch(() => ({}));
      if (resposta.ok && dados.ok) { setEstado('ok'); return; }
      setErro(Array.isArray(dados.erros) && dados.erros.length ? dados.erros.join(' ') : 'Não foi possível concluir o cadastro. Tente de novo.');
      setEstado('erro');
    } catch {
      setErro('Não foi possível concluir o cadastro. Verifique a conexão e tente de novo.');
      setEstado('erro');
    }
  }

  return <div className={compacta ? 'newsletter newsletter-compacta' : 'newsletter'}>
    {compacta
      ? <p className="newsletter-compacta-texto">Assine o Market News para receber as notícias do mercado e os guias do Grupo irbroker no seu e-mail.</p>
      : <div className="newsletter-texto">
          <h2>Receba as notícias do mercado por e-mail.</h2>
          <p>O Radar do mercado e os guias do Grupo irbroker, direto na sua caixa de entrada.</p>
        </div>}
    {estado === 'ok'
      ? <p className="newsletter-ok" role="status">Cadastro feito. Obrigado!</p>
      : <form className="newsletter-form" onSubmit={enviar} onFocus={() => { if (t0.current === null) t0.current = Date.now(); }} noValidate={false}>
          {/* Campo invisível contra robôs: pessoas não o veem nem o preenchem. */}
          <input className="sr-only" type="text" name="site" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <div className="newsletter-linha">
            <label className="sr-only" htmlFor={`newsletter-email-${origem}`}>{compacta ? 'Endereço de e-mail' : 'Seu e-mail'}</label>
            <input id={`newsletter-email-${origem}`} type="email" name="email" required maxLength={160} placeholder={compacta ? 'Endereço de e-mail' : 'Seu e-mail'} autoComplete="email" />
            <button className={compacta ? 'button button-outline' : 'button button-solid'} type="submit" disabled={estado === 'enviando'}>{estado === 'enviando' ? 'Enviando…' : compacta ? 'Assine' : 'Cadastrar'}</button>
          </div>
          <label className="newsletter-aceite">
            <input type="checkbox" name="aceite" value="on" required />
            <span>Aceito receber e-mails do Grupo irbroker. Dá para cancelar a qualquer momento.</span>
          </label>
          {estado === 'erro' && <p className="newsletter-erro" role="alert">{erro}</p>}
        </form>}
  </div>;
}
