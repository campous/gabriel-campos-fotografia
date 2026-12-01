export type PortfolioCategoryId =
  | "casamento"
  | "aniversario-infantil"
  | "ensaios"
  | "corporativo";

export type PortfolioCategory = {
  id: PortfolioCategoryId;
  label: string;
};

export type PortfolioImage = {
  id: string;
  src: string;
  alt: string;
  category: PortfolioCategoryId;
  title?: string;
  cols?: number;
  rows?: number;
  mobileCols?: number;
  mobileRows?: number;
  watermark?: boolean;
};

export const portfolioCategories: PortfolioCategory[] = [
  { id: "casamento", label: "Casamento" },
  { id: "aniversario-infantil", label: "Aniversário Infantil" },
  { id: "ensaios", label: "Ensaios" },
  { id: "corporativo", label: "Corporativo" },
];

type Draft = Pick<PortfolioImage, "id" | "src" | "alt"> &
  Partial<Omit<PortfolioImage, "id" | "src" | "alt" | "category">>;

const withCategory =
  (category: PortfolioCategoryId) =>
  (draft: Draft): PortfolioImage => ({
    ...draft,
    category,
  });

const casamento: Draft[] = [
  {
    id: "cas-01",
    src: "/images/web/casamento/01072026-IMG_2814.jpg",
    alt: "Fotografia de casamento – 01",
    watermark: true,
  },
  {
    id: "cas-02",
    src: "/images/web/casamento/01072026-IMG_2807.jpg",
    alt: "Fotografia de casamento – 02",
    watermark: true,
  },
  {
    id: "cas-03",
    src: "/images/web/casamento/01072026-IMG_2736.jpg",
    alt: "Fotografia de casamento – 03",
  },
  {
    id: "cas-04",
    src: "/images/web/casamento/01072026-IMG_2600.jpg",
    alt: "Fotografia de casamento – 04",
  },
  {
    id: "cas-05",
    src: "/images/web/casamento/01072026-IMG_2722.jpg",
    alt: "Fotografia de casamento – 05",
  },
  {
    id: "cas-06",
    src: "/images/web/casamento/01072026-IMG_2595.jpg",
    alt: "Fotografia de casamento – 06",
  },
  {
    id: "cas-07",
    src: "/images/web/casamento/01072026-IMG_2713.jpg",
    alt: "Fotografia de casamento – 07",
  },
];

const aniversarioInfantil: Draft[] = [
  {
    id: "inf-01",
    src: "/images/web/aniversario-infantil/ArthurIsOne-220.jpg",
    alt: "Fotografia de aniversário infantil – 01",
    watermark: true,
    cols: 2,
  },
  {
    id: "inf-02",
    src: "/images/web/aniversario-infantil/29062026-IMG_2220.jpg",
    alt: "Fotografia de aniversário infantil – 02",
  },
  {
    id: "inf-03",
    src: "/images/web/aniversario-infantil/29062026-IMG_2573.jpg",
    alt: "Fotografia de aniversário infantil – 03",
  },
  {
    id: "inf-04",
    src: "/images/web/aniversario-infantil/29062026-IMG_2249.jpg",
    alt: "Fotografia de aniversário infantil – 04",
  },
  {
    id: "inf-05",
    src: "/images/web/aniversario-infantil/29062026-IMG_2221.jpg",
    alt: "Fotografia de aniversário infantil – 05",
  },
  {
    id: "inf-07",
    src: "/images/web/aniversario-infantil/ArthurIsOne-31.jpg",
    alt: "Fotografia de aniversário infantil – 07",
  },
  {
    id: "inf-08",
    src: "/images/web/aniversario-infantil/ArthurIsOne-32.jpg",
    alt: "Fotografia de aniversário infantil – 08",
  },
  {
    id: "inf-09",
    src: "/images/web/aniversario-infantil/ArthurIsOne-3.jpg",
    alt: "Fotografia de aniversário infantil – 09",
  },
  {
    id: "inf-10",
    src: "/images/web/aniversario-infantil/ArthurIsOne-11.jpg",
    alt: "Fotografia de aniversário infantil – 10",
  },
  {
    id: "inf-11",
    src: "/images/web/aniversario-infantil/ArthurIsOne-7.jpg",
    alt: "Fotografia de aniversário infantil – 11",
  },
  {
    id: "inf-12",
    src: "/images/web/aniversario-infantil/ArthurIsOne-55.jpg",
    alt: "Fotografia de aniversário infantil – 12",
  },
  {
    id: "inf-14",
    src: "/images/web/aniversario-infantil/ArthurIsOne-102.jpg",
    alt: "Fotografia de aniversário infantil – 14",
  },
  {
    id: "inf-15",
    src: "/images/web/aniversario-infantil/ArthurIsOne-90.jpg",
    alt: "Fotografia de aniversário infantil – 15",
  },
  {
    id: "inf-16",
    src: "/images/web/aniversario-infantil/ArthurIsOne-71.jpg",
    alt: "Fotografia de aniversário infantil – 16",
  },
];

const ensaios: Draft[] = [
  {
    id: "ens-01",
    src: "/images/web/ensaios/WhatsApp-Image-2026-09-12-at-124302.jpg",
    alt: "Ensaio fotográfico – 01",
    watermark: true,
  },
  {
    id: "ens-02",
    src: "/images/web/ensaios/WhatsApp-Image-2026-09-12-at-124304.jpg",
    alt: "Ensaio fotográfico – 02",
  },
  {
    id: "ens-03",
    src: "/images/web/ensaios/WhatsApp-Image-2026-09-12-at-124303-1.jpg",
    alt: "Ensaio fotográfico – 03",
  },
  {
    id: "ens-04",
    src: "/images/web/ensaios/WhatsApp-Image-2026-09-12-at-124303-2.jpg",
    alt: "Ensaio fotográfico – 04",
  },
  {
    id: "ens-06",
    src: "/images/web/ensaios/WhatsApp-Image-2026-09-12-at-124301.jpg",
    alt: "Ensaio fotográfico – 06",
  },
  {
    id: "ens-07",
    src: "/images/web/ensaios/WhatsApp-Image-2026-09-12-at-124303.jpg",
    alt: "Ensaio fotográfico – 07",
  },
  {
    id: "ens-08",
    src: "/images/web/ensaios/WhatsApp-Image-2026-09-12-at-124302-1.jpg",
    alt: "Ensaio fotográfico – 08",
  },
];

const corporativo: Draft[] = [
  {
    id: "cor-01",
    src: "/images/web/corporativo/IMG_5180.jpg",
    alt: "Fotografia corporativa – 01",
    watermark: true,
  },
  {
    id: "cor-02",
    src: "/images/web/corporativo/IMG_7993.jpg",
    alt: "Fotografia corporativa – 02",
  },
  {
    id: "cor-03",
    src: "/images/web/corporativo/IMG_8103.jpg",
    alt: "Fotografia corporativa – 03",
  },
  {
    id: "cor-04",
    src: "/images/web/corporativo/IMG_5186.jpg",
    alt: "Fotografia corporativa – 04",
  },
  {
    id: "cor-05",
    src: "/images/web/corporativo/IMG_5181.jpg",
    alt: "Fotografia corporativa – 05",
  },
  {
    id: "cor-06",
    src: "/images/web/corporativo/IMG_5188.jpg",
    alt: "Fotografia corporativa – 06",
  },
  {
    id: "cor-07",
    src: "/images/web/corporativo/IMG_8108.jpg",
    alt: "Fotografia corporativa – 07",
  },
  {
    id: "cor-08",
    src: "/images/web/corporativo/IMG_5184.jpg",
    alt: "Fotografia corporativa – 08",
  },
  {
    id: "cor-09",
    src: "/images/web/corporativo/IMG_5192.jpg",
    alt: "Fotografia corporativa – 09",
  },
  {
    id: "cor-10",
    src: "/images/web/corporativo/IMG_8114.jpg",
    alt: "Fotografia corporativa – 10",
  },
  {
    id: "cor-11",
    src: "/images/web/corporativo/IMG_8044.jpg",
    alt: "Fotografia corporativa – 11",
  },
];

export const portfolioImages: PortfolioImage[] = [
  ...casamento.map(withCategory("casamento")),
  ...aniversarioInfantil.map(withCategory("aniversario-infantil")),
  ...ensaios.map(withCategory("ensaios")),
  ...corporativo.map(withCategory("corporativo")),
];

export function getCategoryLabel(id: PortfolioCategoryId): string {
  return (
    portfolioCategories.find((category) => category.id === id)?.label ??
    "Outros"
  );
}

export function imagesByCategory(id: PortfolioCategoryId): PortfolioImage[] {
  return portfolioImages.filter((image) => image.category === id);
}
