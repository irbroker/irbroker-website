import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useInView, useReducedMotion } from 'motion/react';
import { areaVideos, brand, brandDimensions, media } from '../data/media';
import { useDados } from '../data/idioma';
import { useI18n } from '../i18n';
import { srcset } from '../data/variantes';
import HeroTitle from './HeroTitle';
import AnimatedHeading from './AnimatedHeading';
import HeroVideo from './HeroVideo';
import IconeSolucao, { type NomeIcone } from './IconeSolucao';
import { Breadcrumb } from './SiteLayout';

export function Hero({ image = 'hero', title, label, description, children, className = '', brand: verticalBrand }: { image?: keyof typeof media; title: string; label?: string; description?: string; children?: ReactNode; className?: string; brand?: 'comex' | 'wellcare' }) {
  const { t } = useI18n();
  const comex = verticalBrand === 'comex';
  const home = className.includes('home-hero');
  const areaVideo = !home && !comex && image in areaVideos ? areaVideos[image as keyof typeof areaVideos] : undefined;
  // Com vídeo de área, o pôster do vídeo é a foto de base (celular e movimento reduzido).
  const photo = areaVideo ? { src: areaVideo.poster, width: areaVideo.width, height: areaVideo.height } : media[comex ? 'comexHero' : image];
  return <section className={`photo-hero photo-${image} ${className} ${home || comex || areaVideo ? 'video-hero' : ''} ${verticalBrand ? `brand-${verticalBrand}` : ''}`}>
    <img className="hero-photo" src={photo.src} srcSet={srcset(photo.src)} sizes="100vw" alt="" aria-hidden="true" width={photo.width} height={photo.height} fetchPriority="high" />
    {(home || comex || areaVideo) && <HeroVideo kind={comex ? 'comex' : areaVideo ? 'area' : 'home'} video={areaVideo} />}
    <div className="hero-shade" aria-hidden="true" />
    <div className="wrap hero-content">
      {!home && label && <Breadcrumb className="hero-kicker" items={[{ label: t('Soluções', 'Solutions') }, { label }]} />}
      {verticalBrand && <div className={`bridge-wordmark ${verticalBrand}`}><img className="bridge-logo" src={brand[verticalBrand]} alt={label} width={brandDimensions[verticalBrand].width} height={brandDimensions[verticalBrand].height} /></div>}
      {/* Rodada 2 de 08/12 (item 24): assinatura da marca, só na Home, como na capa do institucional. */}
      {home && <p className="hero-assinatura" lang="en">PROTECTING BUSINESS PERFORMANCE</p>}
      {home ? <HeroTitle title={title} /> : <h1>{title}</h1>}
      {description && <p className="hero-description">{description}</p>}
      {children && <div className="hero-actions">{children}</div>}
    </div>
  </section>;
}

// 08/12, item 30 (usuário, print do slide 10 da v19: "fazer com as mesmas imagens, colocar aquele cano em cima que liga os
// fluxos e dar ênfase nas duas principais"): 4 cartões ligados por um fio ouro no alto; as duas linhas da irbroker em destaque.
const CARTOES: Record<string, { foto: string; icone: NomeIcone; linha?: string }> = {
  corporate: { foto: 'grupo-corporate', icone: 'maleta', linha: 'Corporate' },
  'real-estate': { foto: 'grupo-realestate', icone: 'predio', linha: 'Real Estate' },
  'comex-broker': { foto: 'grupo-comex', icone: 'navio' },
  wellcare: { foto: 'grupo-wellcare', icone: 'saude' },
};

export function Verticals() {
  const { t, l } = useI18n();
  const { verticals } = useDados();
  const grade = useRef<HTMLUListElement>(null);
  const visivel = useInView(grade, { once: true, amount: 0.3 });
  const reduzido = useReducedMotion();
  const [armado, setArmado] = useState(false);
  useEffect(() => setArmado(!reduzido), [reduzido]);
  const estado = armado ? (visivel ? ' is-visivel' : ' is-armada') : '';

  return <section id="verticais" className="grupo-section">
    <div className="wrap">
      <AnimatedHeading>{t('Integração onde o negócio exige estratégia.', 'Integration where business demands strategy.')}</AnimatedHeading>
      <ul ref={grade} className={`grupo-cartoes${estado}`}>
        {verticals.map(vertical => {
          const cartao = CARTOES[vertical.slug];
          if (!cartao) throw new Error(`Cartão do grupo sem foto/ícone: ${vertical.slug}`);
          return <li key={vertical.slug} className={vertical.bridge ? 'grupo-cartao' : 'grupo-cartao grupo-irbroker'}>
            <a href={l(`/${vertical.slug}`)}>
              <span className="grupo-foto">
                <img src={`/media/${cartao.foto}.webp`} srcSet={`/media/${cartao.foto}-480.webp 480w, /media/${cartao.foto}.webp 960w`} sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 25vw" alt="" width="960" height="720" loading="lazy" />
                <span className="grupo-icone"><IconeSolucao nome={cartao.icone} /></span>
              </span>
              <span className="grupo-texto">
                {vertical.bridge
                  ? <img className={`grupo-logo ${vertical.bridge}`} src={brand[vertical.bridge]} alt={vertical.name} width={brandDimensions[vertical.bridge].width} height={brandDimensions[vertical.bridge].height} loading="lazy" />
                  : <span className="grupo-marca"><img src={brand.symbolSvg} alt="" width="598" height="698" /><span>irbroker</span><span className="grupo-linha">{cartao.linha}</span><span className="sr-only"> · {vertical.name}</span></span>}
                <span className="grupo-tagline">{vertical.tagline}</span>
              </span>
            </a>
          </li>;
        })}
      </ul>
      {/* A foto do Real Estate é do Wikimedia Commons (CC BY-SA 4.0): crédito obrigatório. */}
      <p className="grupo-credito">{t('Foto Real Estate: ', 'Real Estate photo: ')}<a href="https://commons.wikimedia.org/wiki/File:Avenida_Faria_Lima_-_S%C3%A3o_Paulo_01.jpg" target="_blank" rel="noopener noreferrer">Mauro Cateb</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a></p>
    </div>
  </section>;
}
