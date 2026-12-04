import type { PortfolioImage } from "./portfolio";
import { portfolioImages } from "./portfolio";

export type FeaturedImage = {
  photoId: string;
  caption?: string;
};

export const featuredImages: FeaturedImage[] = [
  { photoId: "cas-01" },
  { photoId: "inf-01" },
  { photoId: "ens-01" },
  { photoId: "bar-01" },
  { photoId: "cor-01" },
  { photoId: "cas-02" },
];

export function featuredById(photoId: string): PortfolioImage | undefined {
  return portfolioImages.find((image) => image.id === photoId);
}
