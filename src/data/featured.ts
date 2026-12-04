import { portfolioImages } from "./portfolio";

export const featuredImages = portfolioImages
  .filter((photo) => photo.featuredOrder != null)
  .sort((a, b) => Number(a.featuredOrder) - Number(b.featuredOrder));
