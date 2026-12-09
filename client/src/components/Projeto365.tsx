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
  return <section ref={secao} id="projeto-365" className="project-section">
    <div className="project-photo">
      <motion.img src={media.forest.src} srcSet={srcset(media.forest.src)} sizes="(max-width: 767px) 100vw, 50vw" alt={alt('forest')} width={media.forest.width} height={media.forest.height} loading="lazy" style={reduzido ? undefined : { scale: escala, y }} />
      <span aria-hidden="true" />
    </div>
    <div className="project-copy">
      {/* Rodada 2 de 08/12 (item 28e): rótulo, título e texto do slide 13 do institucional v19. */}
      <p className="project-rotulo">{t('Nossos compromissos · Projeto 365', 'Our commitments · Project 365')}</p>
      <h2>{t('Cada apólice, uma árvore.', 'Each policy, one tree.')}</h2>
      <p>{t('Para cada apólice emitida, o Grupo irbroker planta uma árvore em nome do cliente.', 'For every policy issued, the irbroker Group plants a tree on behalf of the client.')}</p>
    </div>
  </section>;
}
