import portfolio from "../../content/portfolio.json";

type Photo = {
  src: string;
  alt: string;
  collection?: string | null;
  watermark?: boolean | null;
  featuredOrder?: number | null;
};

type Category = {
  slug: string;
  label: string;
  description: string;
  photos?: Photo[] | null;
};

export type PortfolioImage = Photo & { id: string; category: string };

const categories: Category[] = portfolio.categories;

export const portfolioCategories = categories.map(({ slug, label, description, photos }) => ({
  slug,
  label,
  description,
  cover: photos?.[0],
}));

export const portfolioImages: PortfolioImage[] = categories.flatMap(({ slug, photos }) =>
  (photos ?? []).map((photo, index) => ({
    ...photo,
    id: `${slug}:${index}:${photo.src}`,
    category: slug,
  }))
);

export function getCategoryBySlug(slug: string) {
  return portfolioCategories.find((category) => category.slug === slug);
}

export function imagesByCategory(slug: string): PortfolioImage[] {
  return portfolioImages.filter((image) => image.category === slug);
}

export function collectionsByCategory(slug: string) {
  const groups = new Map<string, PortfolioImage[]>();
  for (const image of imagesByCategory(slug)) {
    const name = image.collection?.trim() || "Galeria";
    const list = groups.get(name) ?? [];
    list.push(image);
    groups.set(name, list);
  }
  return [...groups.entries()].map(([name, images]) => ({ name, images }));
}
