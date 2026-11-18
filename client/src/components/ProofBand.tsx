import { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'motion/react';

// [mais, unidade antes, valor, unidade depois, legenda].
// Linha de cima: números de escala do Denys (16/11, aprovados para o site em 18/11). Linha de baixo: confirmados em 11/11.
type Numero = readonly [string, string, number, string, string];
const escala: Numero[] = [
  ['+', 'R$', 15, 'bi', 'em patrimônio segurado'],
  ['+', '', 500, 'mil m²', 'de área segurável'],
  ['+', 'R$', 700, 'mi', 'em garantias'],
];
const apoio: Numero[] = [
  ['', '', 95, '%', 'taxa de renovação dos clientes'],
  ['+', '', 50, '', 'contratos de benefícios em vida e saúde'],
  ['+', '', 20, '', 'seguradoras e resseguradoras parceiras'],
  ['+', '', 20, '', 'anos de mercado dos profissionais'],
];

// Conta até o valor sempre que a faixa entra na tela (12/11, pedido do usuário). Começa em ~60% do valor
// para nunca mostrar um número "zerado" a quem volta para reler. O HTML gerado já traz o valor final:
// sem JS ou com movimento reduzido, nada se mexe.
function Contador({ valor }: { valor: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const visivel = useInView(ref, { amount: 0.6 });
  const reduzido = useReducedMotion();
  const inicio = 0; // 18/11: de 0 (antes 60%, que parava em valores falsos como "57%" ao rolar rápido)
  const [mostrado, setMostrado] = useState(valor);
  const [armado, setArmado] = useState(false);
  useEffect(() => { if (!reduzido) setArmado(true); }, [reduzido]);
  useEffect(() => {
    if (!armado) return;
    if (!visivel) { setMostrado(inicio); return; } // fora da tela: prepara a próxima entrada
    const controle = animate(inicio, valor, { duration: 1.3, ease: [0.33, 1, 0.68, 1], onUpdate: v => setMostrado(Math.round(v)) });
    return () => controle.stop();
  }, [armado, visivel, valor, inicio]);
  return <span ref={ref}>{mostrado.toLocaleString('pt-BR')}</span>;
}

function Linha({ itens, classe }: { itens: Numero[]; classe: string }) {
  return <div className={`proof-number-row ${classe}`}>{itens.map(([mais, antes, valor, depois, label]) => <div className="proof-number" key={label}>
    <strong>
      {/* Leitor de tela lê o valor final; o número animado fica oculto para ele (18/11, axe). */}
      <span className="sr-only">{`${mais}${antes ? antes + ' ' : ''}${valor.toLocaleString('pt-BR')}${depois === '%' ? '%' : depois ? ' ' + depois : ''}`}</span>
      {mais && <span className="proof-sinal" aria-hidden="true">{mais}</span>}
      {antes && <span className="proof-sinal proof-unidade" aria-hidden="true">{antes}&nbsp;</span>}
      <span aria-hidden="true"><Contador valor={valor} /></span>
      {depois && <span className={`proof-sinal${depois === '%' ? '' : ' proof-unidade'}`} aria-hidden="true">{depois === '%' ? '%' : <>&nbsp;{depois}</>}</span>}
    </strong>
    <p>{label}</p>
  </div>)}</div>;
}

export default function ProofBand() {
  // Sem a nota "dados declarados" (pedido do usuário, 18/11).
  return <section className="proof-band proof-numbers">
    <div className="wrap">
      <Linha itens={escala} classe="proof-escala" />
      <Linha itens={apoio} classe="proof-apoio" />
    </div>
  </section>;
}
