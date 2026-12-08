import { useEffect, useRef, useState } from 'react';
import IconeSolucao, { type NomeIcone } from './IconeSolucao';
import { useI18n } from '../i18n';

// Linha do tempo do Grupo irbroker (18/11): ícone e cor de cada marca; a linha se desenha e as etapas acendem
// em sequência toda vez que a seção entra na tela, rolando para baixo ou para cima (pedido do usuário).
// O HTML gerado já vem pronto e visível: a animação só é armada no navegador e não roda com movimento reduzido.
// Cada etapa reúne o que antes ficava em "Como o grupo se organiza": produtos e link. Sem datas nem etiquetas (18/11).
type Etapa = { nome: string; texto: string; icone: NomeIcone; cor: string; href: string; itens?: readonly string[] };

export default function LinhaTempo({ etapas }: { etapas: Etapa[] }) {
  const { t } = useI18n();
  const lista = useRef<HTMLOListElement>(null);
  const [estado, setEstado] = useState<'estatico' | 'armado' | 'visivel'>('estatico');
  useEffect(() => {
    const el = lista.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setEstado('armado');
    // Entrou na tela: anima. Saiu por completo: volta ao ponto de partida para animar de novo na próxima entrada.
    const observador = new IntersectionObserver(([entrada]) => {
      if (entrada.intersectionRatio >= 0.3) setEstado('visivel');
      else if (!entrada.isIntersecting) setEstado('armado');
    }, { threshold: [0, 0.3] });
    observador.observe(el);
    return () => observador.disconnect();
  }, []);
  return <ol ref={lista} className={`linha-tempo${estado === 'estatico' ? '' : ` linha-tempo-${estado}`}`}>
    <span className="linha-tempo-progresso" aria-hidden="true" />
    {etapas.map((etapa, index) => <li key={etapa.nome} style={{ '--marca': etapa.cor, '--ordem': index } as React.CSSProperties}>
      <span className="linha-tempo-no" aria-hidden="true"><IconeSolucao nome={etapa.icone} /></span>
      <h3>{etapa.nome}</h3>
      <p>{etapa.texto}</p>
      {etapa.itens && <ul className="linha-tempo-itens">{etapa.itens.map(item => <li key={item}>{item}</li>)}</ul>}
      <a className="linha-tempo-link" href={etapa.href}>{t('Conhecer', 'Learn more')}<span className="sr-only"> {etapa.nome}</span></a>
    </li>)}
  </ol>;
}
