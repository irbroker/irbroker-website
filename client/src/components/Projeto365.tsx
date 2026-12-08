import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { media } from '../data/media';
import { srcset } from '../data/variantes';
import { useI18n } from '../i18n';
import { useDados } from '../data/idioma';

// Projeto 365 (12/11): faixa verde-floresta, frase curta em destaque e foto com zoom lento ligado à rolagem.
// Confirmado ativo em 10/11; sem número de árvores e sem falar em compensação de carbono.
export default function Projeto365() {
  const { t } = useI18n();
  const { alt } = useDados();
  const secao = useRef<HTMLElement>(null);
  const reduzido = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: secao, offset: ['start end', 'end start'] });
  const escala = useTransform(scrollYProgress, [0, 1], [1.18, 1]);
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);
  return <section ref={secao} className="project-section">
    <div className="project-photo">
      <motion.img src={media.forest.src} srcSet={srcset(media.forest.src)} sizes="(max-width: 767px) 100vw, 50vw" alt={alt('forest')} width={media.forest.width} height={media.forest.height} loading="lazy" style={reduzido ? undefined : { scale: escala, y }} />
      <span aria-hidden="true" />
    </div>
    <div className="project-copy">
      {/* 26/11: o rótulo "Projeto 365" entrou no título (revisão taste-skill: sem rótulo solto acima do título). */}
      <h2>{t('Projeto 365: uma apólice, uma árvore.', 'Project 365: each policy, one tree.')}</h2>
      <p>{t('Para cada apólice emitida, a irbroker planta uma árvore em nome do cliente.', 'For every policy issued, irbroker plants a tree on behalf of the client.')}</p>
    </div>
  </section>;
}
