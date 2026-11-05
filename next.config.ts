import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Exportação estática: o resultado em `out/` é publicado na Cloudflare Pages.
  output: "export",
  images: {
    // Sem servidor de imagens: usamos variantes WebP geradas no build
    // (scripts/optimize-images.mjs) através de um loader próprio.
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    deviceSizes: [640, 1080, 1600, 2200],
    imageSizes: [256, 384],
    qualities: [60, 75, 82, 85],
    minimumCacheTTL: 604800,
  },
};

export default nextConfig;
