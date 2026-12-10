export const media = {
  hero: {
    src: "/media/hero-v3-poster_5f517fa9.webp",
    ogSrc: "/media/og/hero.jpg",
    alt: "Vista aérea do Parque Ibirapuera e do Obelisco, em São Paulo.",
    width: 1920,
    height: 1080,
  },
  comexHero: {
    src: "/media/comex-v2-poster_47c36159.webp",
    ogSrc: "/media/og/comex-hero.jpg",
    alt: "Navio de contêineres em alto-mar, visto do alto.",
    width: 1920,
    height: 1080,
  },
  transport: {
    src: "/media/carreta-patio.webp", // Pexels 36251074, quadro do vídeo institucional 2026
    ogSrc: "/media/og/transport.jpg",
    alt: "Carreta branca estacionada no pátio de uma transportadora.",
    width: 1920,
    height: 1080,
  },
  port: {
    src: "/media/navio-porto_9d08e456.webp", // Pexels 34043267, quadro de 24 s (v2, 12/11)
    ogSrc: "/media/og/port.jpg",
    alt: "Navio de contêineres chegando a uma cidade portuária, visto do alto.",
    width: 1920,
    height: 1080,
  },
  construction: {
    src: "/media/torres-vidro_1409d25b.webp", // Pexels 8477689, quadro de 30 s (v2, 12/11)
    ogSrc: "/media/og/real-estate.jpg",
    alt: "Torres de escritórios espelhadas vistas de baixo, com céu azul.",
    width: 1920,
    height: 1080,
  },
  corporate: {
    src: "/media/diretoria-terno_7d1b58e0.webp", // Pexels 6950048 (Denys pediu foto mais corporativa, 17/11)
    ogSrc: "/media/og/corporate-v3.jpg",
    alt: "Executivos de terno conversando numa sala de diretoria.",
    width: 1920,
    height: 1280,
  },
  wellcare: {
    src: "/media/cuidado-colaboradora_770a2105.webp", // Pexels 5252456, quadro de 8 s (v2, 12/11)
    ogSrc: "/media/og/wellcare-v2.jpg",
    alt: "Profissional de saúde conversando com uma colaboradora perto da janela.",
    width: 1920,
    height: 1080,
  },
  forest: {
    // 08/12: a foto do Projeto 365 dos institucionais (Comex v29 slide 12, irbroker v19 slide 14), Pixabay 3409907, pedido do usuário.
    src: "/media/copas-arvores_3409907.webp",
    ogSrc: "/media/og/forest.jpg",
    alt: "Copas de árvores vistas de baixo, contra o céu.",
    width: 1920,
    height: 1329,
  },
  about: {
    // Wikimedia Commons, "Avenida Brigadeiro Faria Lima6", Agent010, CC BY-SA 4.0 (crédito obrigatório: legenda no topo do Sobre e CREDITOS.md)
    src: "/media/faria-lima-baleia-dia_3d793351.webp",
    ogSrc: "/media/og/about.jpg",
    alt: "A escultura da baleia diante das torres espelhadas da Avenida Faria Lima, em São Paulo, de dia.",
    width: 1920,
    height: 1080,
  },
  contents: {
    // Quadro do clipe Pixabay 91744 (KM007_), do vídeo institucional 2026; ver media/CREDITOS.md.
    src: "/media/cidade-entardecer_3a141ea8.webp",
    ogSrc: "/media/og/contents.jpg",
    alt: "Prédios de uma cidade ao entardecer.",
    width: 1920,
    height: 1080,
  },
} as const;

export const heroVideo = {
  src: "/media/hero-v4-loop-1280_6cfcbaa5.mp4",
  poster: "/media/hero-v3-poster_5f517fa9.webp",
  width: 1920,
  height: 1080,
} as const;

export const comexVideo = {
  src: "/media/comex-v2-loop_47c36159.mp4",
  poster: "/media/comex-v2-poster_47c36159.webp",
  width: 1920,
  height: 1080,
} as const;

// Topo de cada área: cena própria, sem repetir a home nem a Comex (ver media/CREDITOS.md).
export const areaVideos = {
  construction: { src: "/media/real-estate-v2-loop_53bc82d6.mp4", poster: "/media/real-estate-v2-poster_53bc82d6.webp", width: 1920, height: 1080 },
  corporate: { src: "/media/corporate-v5-loop_214695.mp4", poster: "/media/corporate-v5-poster_214695.webp", // 08/12 (A11): fachada de vidro, Pixabay 214695 (HeyTourist), sem pessoas posando
    width: 1920, height: 1080 },
  wellcare: { src: "/media/wellcare-v2-loop_21b895ca.mp4", poster: "/media/wellcare-v2-poster_21b895ca.webp", width: 1920, height: 1080 },
} as const;

export const brand = {
  light: "/media/irbroker-logo-branco_0c489336.webp",
  dark: "/media/irbroker-logo-escuro_e701814b.webp",
  symbol: "/media/irbroker-simbolo_bd6c0f49.webp",
  symbolSvg: "/media/irbroker-simbolo.svg", // vetor do institucional v19 (logo do cabeçalho e do rodapé, 08/12)
  comex: "/brand/comex-broker-horizontal-escuro-claro-sub.svg", // 09/12: o mesmo logo do institucional Comex v29 ("por que o logo não é o mesmo do institucional?")
  comexCartao: "/brand/comex-broker-horizontal-escuro-claro-sub.svg", // cartão da Home: o mesmo do institucional (slide 10 da v19 usa este)
  wellcare: "/brand/wellcare-broker-horizontal-cor.svg", // 09/12: degradê do institucional WellCare v33 em tamanho grande (topo da página)
  wellcareCartao: "/brand/wellcare-broker-horizontal-branco.svg", // em tamanho pequeno o v33 usa o branco: o degradê embola as letras abaixo de ~150 px
} as const;

export const brandDimensions = {
  light: { width: 1594, height: 400 },
  dark: { width: 1594, height: 400 },
  symbol: { width: 598, height: 698 },
  comex: { width: 1771, height: 440 },
  wellcare: { width: 1270, height: 315 },
} as const;
