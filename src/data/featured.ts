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
    photoId: "cas-01",
    cols: 2,
    rows: 2,
  },
  {
    photoId: "inf-02",
    cols: 2,
    rows: 1,
  },
  {
    photoId: "inf-01",
    cols: 2,
    rows: 1,
  },
  {
    photoId: "cas-02",
    cols: 1,
    rows: 2,
  },
  {
    photoId: "ens-01",
    cols: 1,
    rows: 2,
  },
  {
    photoId: "cor-01",
    cols: 2,
    rows: 2,
  },
];

export function featuredById(photoId: string): PortfolioImage | undefined {
  return portfolioImages.find((image) => image.id === photoId);
}
