import { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'motion/react';

// [mais, unidade antes, valor, unidade depois, título, descrição]. Textos do usuário (18/11).
type Numero = readonly [string, string, number, string, string, string];
const escala: Numero[] = [
  ['+', 'R$', 15, 'bi', 'Em patrimônio segurado', 'Volume total de ativos protegidos pela nossa plataforma consultiva.'],
  ['+', '', 500, 'mil', 'm² de área segurável', 'Cobertura sobre grandes complexos industriais, comerciais e logísticos.'],
  ['+', 'R$', 700, 'mi', 'Em garantias', 'Portfólio robusto de seguros garantia estruturados para operações críticas.'],
];
const apoio: Numero[] = [
  ['', '', 95, '%', 'Taxa de renovação', 'Clientes que renovam seus contratos, confirmando a confiança na nossa gestão.'],
  ['+', '', 50, '', 'Contratos ativos', 'Contratos de benefícios em vida e saúde sob gestão consultiva irbroker.'],
  ['+', '', 20, '', 'Parceiras estratégicas', 'Seguradoras e resseguradoras do mais alto nível conectadas à nossa plataforma.'],
  ['+', '', 20, '', 'Anos de mercado', 'Experiência acumulada pelos profissionais que compõem nosso time técnico.'],
];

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
  useEffect(() => { if (!reduzido) setArmado(true); }, [reduzido]);
  useEffect(() => {
    if (!armado) return;
    if (!visivel) { setMostrado(valor); return; }
    const controle = animate(0, valor, { duration: 1.3, ease: [0.33, 1, 0.68, 1], onUpdate: v => setMostrado(Math.round(v)) });
    return () => controle.stop();
  }, [armado, visivel, valor]);
  return <span ref={ref}>{mostrado.toLocaleString('pt-BR')}</span>;
}

function Linha({ itens, classe }: { itens: Numero[]; classe: string }) {
  return <div className={`proof-number-row ${classe}`}>{itens.map(([mais, antes, valor, depois, titulo, texto]) => <div className="proof-number" key={titulo}>
    <strong>
      {/* Leitor de tela lê o valor final; o número animado fica oculto para ele. */}
      <span className="sr-only">{`${mais}${antes ? antes + ' ' : ''}${valor.toLocaleString('pt-BR')}${depois === '%' ? '%' : depois ? ' ' + depois : ''}`}</span>
      {mais && <span className="proof-sinal" aria-hidden="true">{mais}</span>}
      {antes && <span className="proof-sinal proof-unidade" aria-hidden="true">{antes}&nbsp;</span>}
      <span aria-hidden="true"><Contador valor={valor} /></span>
      {depois && <span className={`proof-sinal${depois === '%' ? '' : ' proof-unidade'}`} aria-hidden="true">{depois === '%' ? '%' : <>&nbsp;{depois}</>}</span>}
    </strong>
    <h3>{titulo}</h3>
    <p>{texto}</p>
  </div>)}</div>;
}

export default function ProofBand() {
  // 18/11: dois blocos com título e texto do usuário (escala; excelência).
  return <section className="proof-band proof-numbers">
    <div className="wrap">
      <div className="proof-bloco">
        <h2>Números que traduzem confiança e escala.</h2>
        <p className="proof-intro">A solidez da irbroker é construída sobre décadas de expertise, parcerias estratégicas com as principais seguradoras do mercado e um portfólio que reflete a confiança de empresas que fazem escolhas relevantes.</p>
        <Linha itens={escala} classe="proof-escala" />
      </div>
      <div className="proof-bloco">
        <h2>Excelência que se mede na prática.</h2>
        <p className="proof-intro">Cada indicador abaixo é fruto de uma relação construída com rigor técnico, atendimento consultivo e resultados concretos, do primeiro contrato à renovação contínua.</p>
        <Linha itens={apoio} classe="proof-apoio" />
      </div>
    </div>
  </section>;
}
