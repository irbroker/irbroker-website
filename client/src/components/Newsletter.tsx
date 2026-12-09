import { useRef, useState, type FormEvent } from 'react';
import { useI18n } from '../i18n';

// Cadastro na newsletter (18/11): e-mail + consentimento; vai para o fluxo "Site irbroker | Newsletter" no n8n.
const NEWSLETTER_ENDPOINT = 'https://n8n.syravel.com/webhook/irb-site-newsletter-0d0c8e06';

// 08/12 (itens 15 e 48): um só modelo de assinatura no site, o do rodapé no estilo Aon Insights — frase curta, e-mail sublinhado
// e botão contornado. A versão grande da página de notícias saiu ("tem que estar padrão igual o da primeira página").
export default function Newsletter({ origem }: { origem: string }) {
  const { t } = useI18n();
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
      setErro(Array.isArray(dados.erros) && dados.erros.length ? dados.erros.join(' ') : t('Não foi possível concluir o cadastro. Tente de novo.', 'We could not complete your subscription. Please try again.'));
      setEstado('erro');
    } catch {
      setErro(t('Não foi possível concluir o cadastro. Verifique a conexão e tente de novo.', 'We could not complete your subscription. Check your connection and try again.'));
      setEstado('erro');
    }
  }

  // id="newsletter": destino do atalho Newsletter do cabeçalho (uma assinatura por página, no rodapé).
  return <div id="newsletter" className="newsletter newsletter-compacta">
    <p className="newsletter-compacta-texto">{t('Assine a Newsletter para receber as notícias do mercado e os guias do Grupo irbroker no seu e-mail.', "Subscribe to the Newsletter to receive market news and the irbroker Group's guides by email.")}</p>
    {estado === 'ok'
      ? <p className="newsletter-ok" role="status">{t('Cadastro feito. Obrigado!', 'You are subscribed. Thank you!')}</p>
      : <form className="newsletter-form" onSubmit={enviar} onFocus={() => { if (t0.current === null) t0.current = Date.now(); }} noValidate={false}>
          {/* Campo invisível contra robôs: pessoas não o veem nem o preenchem. */}
          <input className="sr-only" type="text" name="site" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <div className="newsletter-linha">
            <label className="sr-only" htmlFor={`newsletter-email-${origem}`}>{t('Endereço de e-mail', 'Email address')}</label>
            <input id={`newsletter-email-${origem}`} type="email" name="email" required maxLength={160} placeholder={t('Endereço de e-mail', 'Email address')} autoComplete="email" />
            <button className="button button-outline" type="submit" disabled={estado === 'enviando'}>{estado === 'enviando' ? t('Enviando…', 'Sending…') : t('Assine', 'Subscribe')}</button>
          </div>
          <label className="newsletter-aceite">
            <input type="checkbox" name="aceite" value="on" required />
            <span>{t('Aceito receber e-mails do Grupo irbroker. Dá para cancelar a qualquer momento.', 'I agree to receive emails from the irbroker Group. You can unsubscribe at any time.')}</span>
          </label>
          {estado === 'erro' && <p className="newsletter-erro" role="alert">{erro}</p>}
        </form>}
  </div>;
}
