// Gerado em 18/11 (auditoria): fotos que têm versões de 640 e 1080 px ao lado da original (1920).
// Para incluir uma foto nova, gere "<nome>-640.webp" e "<nome>-1080.webp" e acrescente aqui.
const COM_VARIANTES = new Set([
  "/media/carreta-patio.webp",
  "/media/cidade-entardecer_3a141ea8.webp",
  "/media/comex-v2-poster_47c36159.webp",
  "/media/contato-sala-cidade_69546238.webp",
  "/media/corporate-v3-poster_fa91ced0.webp",
  "/media/cuidado-colaboradora_770a2105.webp",
  "/media/diretoria-reuniao_6db99c88.webp",
  "/media/diretoria-terno_7d1b58e0.webp",
  "/media/faria-lima-baleia-dia_3d793351.webp",
  "/media/floresta-sol_9f28641d.webp",
  "/media/guia-beneficios_d81efe34.webp",
  "/media/guia-cif_39b3841c.webp",
  "/media/guia-condominio_9f9ce16f.webp",
  "/media/hero-v3-poster_5f517fa9.webp",
  "/media/hero-v3-poster_5f517fa9.webp",
  "/media/navio-porto_9d08e456.webp",
  "/media/real-estate-v2-poster_53bc82d6.webp",
  "/media/rodovia-aerea_44bd3e74.webp",
  "/media/torres-vidro_1409d25b.webp",
  "/media/wellcare-v2-poster_21b895ca.webp",
]);

/** srcset 640/1080/original para as fotos grandes; undefined para as demais. */
export function srcset(src: string, largura = 1920): string | undefined {
  if (!COM_VARIANTES.has(src)) return undefined;
  const base = src.replace(/\.webp$/, '');
  return `${base}-640.webp 640w, ${base}-1080.webp 1080w, ${src} ${largura}w`;
}
