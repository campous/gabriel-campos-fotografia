import { imageManifest } from "./image-manifest";

type LoaderArgs = {
  src: string;
  width: number;
  quality?: number;
};

/**
 * Loader do next/image para hospedagem estática (Cloudflare Pages).
 *
 * As variantes WebP são geradas em tempo de build por
 * `scripts/optimize-images.mjs`. Este loader apenas aponta para a variante
 * mais próxima (sem ampliar) da largura solicitada.
 */
export default function imageLoader({ src, width }: LoaderArgs) {
  // Caminhos externos ou já otimizados passam direto.
  if (!src.startsWith("/images/web/")) return src;

  const entry = imageManifest[src];
  if (!entry || entry.widths.length === 0) {
    throw new Error(`Imagem não encontrada na biblioteca: ${src}. Verifique o arquivo em assets/web.`);
  }

  // Menor variante capaz de cobrir a largura pedida; se nenhuma cobrir,
  // usa a maior disponível (nunca faz upscale).
  const target =
    entry.widths.find((candidate) => candidate >= width) ??
    entry.widths[entry.widths.length - 1];

  return `/images/opt/${entry.path}-${target}${entry.suffix}?v=${entry.version}`;
}
