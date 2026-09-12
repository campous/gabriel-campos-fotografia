import type { PortfolioImage } from "./portfolio";
import { portfolioImages } from "./portfolio";

export type FeaturedImage = {
  photoId: string;
  caption?: string;
  cols: number;
  rows: number;
};

export const featuredImages: FeaturedImage[] = [
  {
    photoId: "eve-01",
    caption: "Uma história de alma",
    cols: 2,
    rows: 3,
  },
  {
    photoId: "ani-01",
    caption: "Comemoração à luz dourada",
    cols: 1,
    rows: 2,
  },
  {
    photoId: "esp-01",
    caption: "Esforço traduzido em imagem",
    cols: 1,
    rows: 2,
  },
  {
    photoId: "inf-01",
    caption: "Os protagonistas do dia",
    cols: 2,
    rows: 2,
  },
  {
    photoId: "cor-01",
    caption: "Times que constroem",
    cols: 1,
    rows: 2,
  },
  {
    photoId: "ens-01",
    caption: "Simplicidade que emociona",
    cols: 1,
    rows: 3,
  },
];

export function featuredById(photoId: string): PortfolioImage | undefined {
  return portfolioImages.find((image) => image.id === photoId);
}