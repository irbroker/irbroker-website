import { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'motion/react';
import { useI18n, type Lang } from '../i18n';

// [mais, unidade antes, valor, unidade depois, título, descrição]. Textos do usuário (18/11).
// Rodada Denys 09/12 (D2): os 4 números e textos que o Denys mandou, no formato "+ de"; saem a linha de apoio
// (95%, +50, +20 parceiras) e o "+20 anos". O 1º termo de "mais" fica no tamanho cheio e o resto ("de") no da unidade.
export type Numero = readonly [string, string, number, string, string, string];
const escala: Numero[] = [
  ['+ de', 'R$', 15, 'bi', 'em patrimônio segurado', 'Ativos imobiliários e corporativos protegidos.'],
  ['+ de', 'R$', 700, 'mi', 'em garantias estruturadas', 'Seguros Garantia estruturados para operações complexas.'],
  ['+ de', '', 500, 'mil m²', 'de área segurada', 'Edifícios corporativos, complexos industriais e centros logísticos.'],
  ['+ de', '', 150, '', 'contratos ativos em benefícios corporativos', 'Saúde, odontológico e vida em grupo sob gestão consultiva.'],
];
const escalaEn: Numero[] = [
  ['+', 'R$', 15, 'bn', 'in insured assets', 'Real estate and corporate assets protected.'],
  ['+', 'R$', 700, 'm', 'in structured guarantees', 'Surety bonds structured for complex operations.'],
  ['+', '', 500000, 'm²', 'of insured area', 'Corporate buildings, industrial complexes and logistics centers.'],
  ['+', '', 150, '', 'active corporate benefits contracts', 'Health, dental and group life under advisory management.'],
];
const LOCALE: Record<Lang, string> = { pt: 'pt-BR', en: 'en-US' };

// Conta de 0 até o valor sempre que a faixa entra na tela (pedido do usuário, 12/11). Fora da tela o número
// fica no valor final (18/11): print, rolagem rápida ou quem passa sem parar nunca veem "0%" ou "57%".
// A contagem começa no primeiro pixel visível, então a volta a 0 acontece na borda da tela.
// O HTML gerado já traz o valor final: sem JS ou com movimento reduzido, nada se mexe.
function Contador({ valor }: { valor: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const visivel = useInView(ref, { amount: 0 });
  const reduzido = useReducedMotion();
  const [mostrado, setMostrado] = useState(valor);
  const [armado, setArmado] = useState(false);
  const { lang } = useI18n();
  useEffect(() => { if (!reduzido) setArmado(true); }, [reduzido]);
  useEffect(() => {
    if (!armado) return;
    if (!visivel) { setMostrado(valor); return; }
    const controle = animate(0, valor, { duration: 1.3, ease: [0.33, 1, 0.68, 1], onUpdate: v => setMostrado(Math.round(v)) });
    return () => controle.stop();
  }, [armado, visivel, valor]);
  return <span ref={ref}>{mostrado.toLocaleString(LOCALE[lang])}</span>;
}

export function Linha({ itens, classe }: { itens: Numero[]; classe: string }) {
  const { lang } = useI18n();
  return <div className={`proof-number-row ${classe}`}>{itens.map(([mais, antes, valor, depois, titulo, texto]) => <div className="proof-number" key={titulo}>
    <strong>
      {/* Leitor de tela lê o valor final; o número animado fica oculto para ele. */}
      <span className="sr-only">{`${mais}${mais.includes(' ') ? ' ' : ''}${antes ? antes + ' ' : ''}${valor.toLocaleString(LOCALE[lang])}${depois === '%' ? '%' : depois ? ' ' + depois : ''}`}</span>
      {mais && <span className="proof-sinal" aria-hidden="true">{mais.split(' ')[0]}</span>}
      {mais.includes(' ') && <span className="proof-sinal proof-unidade" aria-hidden="true">&nbsp;{mais.slice(mais.indexOf(' ') + 1)}&nbsp;</span>}
      {antes && <span className="proof-sinal proof-unidade" aria-hidden="true">{antes}&nbsp;</span>}
      <span aria-hidden="true"><Contador valor={valor} /></span>
      {depois && <span className={`proof-sinal${depois === '%' ? '' : ' proof-unidade'}`} aria-hidden="true">{depois === '%' ? '%' : <>&nbsp;{depois}</>}</span>}
    </strong>
    <h3>{titulo}</h3>
    {texto && <p>{texto}</p>}
  </div>)}</div>;
}

export default function ProofBand() {
  const { t } = useI18n();
  return <section className="numeros-grupo" aria-labelledby="numeros-grupo-titulo">
    <div className="wrap">
      <div className="numeros-grupo-cabeca">
        <h2 id="numeros-grupo-titulo">{t('O grupo irbroker em números.', 'The irbroker Group in numbers.')}</h2>
        <p>{t('Experiência, capacidade técnica e relacionamento com o mercado.', 'Experience, technical capability and market relationships.')}</p>
      </div>
      <Linha itens={t(escala, escalaEn)} classe="numeros-grupo-linha" />
    </div>
  </section>;
}
