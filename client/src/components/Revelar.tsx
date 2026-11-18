import { useEffect, useRef, useState, type ReactNode } from 'react';

// Revela os filhos em sequência toda vez que o bloco entra na tela (rolando para baixo ou para cima), como a
// linha do tempo do Sobre (18/11). O HTML gerado vem visível; a animação só é armada no navegador e não roda
// com movimento reduzido. Os filhos recebem --ordem pelo CSS (nth-child) e a classe controla o estado.
export default function Revelar({ className, children }: { className: string; children: ReactNode }) {
  const caixa = useRef<HTMLDivElement>(null);
  const [estado, setEstado] = useState<'' | ' revelar-armado' | ' revelar-visivel'>('');
  useEffect(() => {
    const el = caixa.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setEstado(' revelar-armado');
    const observador = new IntersectionObserver(([entrada]) => {
      if (entrada.intersectionRatio >= 0.3) setEstado(' revelar-visivel');
      else if (!entrada.isIntersecting) setEstado(' revelar-armado');
    }, { threshold: [0, 0.3] });
    observador.observe(el);
    return () => observador.disconnect();
  }, []);
  return <div ref={caixa} className={className + estado}>{children}</div>;
}
