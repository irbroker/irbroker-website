import { useEffect, useRef, useState } from 'react';
import IconeSolucao, { type NomeIcone } from './IconeSolucao';

// Linha do tempo do Grupo irbroker (18/11): ícone e cor de cada marca; ao entrar na tela a linha se desenha
// e as etapas acendem em sequência. O HTML gerado já vem pronto e visível: a animação só é armada no navegador,
// e não roda com movimento reduzido. Sem datas (não foram informadas).
type Etapa = { quando: string; nome: string; texto: string; icone: NomeIcone; cor: string };

export default function LinhaTempo({ etapas }: { etapas: Etapa[] }) {
  const lista = useRef<HTMLOListElement>(null);
  const [estado, setEstado] = useState<'estatico' | 'armado' | 'visivel'>('estatico');
  useEffect(() => {
    const el = lista.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.6) return; // já está na tela: fica estático
    setEstado('armado');
    const observador = new IntersectionObserver(([entrada]) => {
      if (entrada.isIntersecting) { setEstado('visivel'); observador.disconnect(); }
    }, { threshold: 0.4 });
    observador.observe(el);
    return () => observador.disconnect();
  }, []);
  return <ol ref={lista} className={`linha-tempo${estado === 'estatico' ? '' : ` linha-tempo-${estado}`}`}>
    <span className="linha-tempo-progresso" aria-hidden="true" />
    {etapas.map((etapa, index) => <li key={etapa.nome} style={{ '--marca': etapa.cor, '--ordem': index } as React.CSSProperties}>
      <span className="linha-tempo-no" aria-hidden="true"><IconeSolucao nome={etapa.icone} /></span>
      <span className="linha-tempo-etapa">{etapa.quando}</span>
      <h3>{etapa.nome}</h3>
      <p>{etapa.texto}</p>
    </li>)}
  </ol>;
}
