export type PortfolioCategoryId =
  | "casamentos"
  | "aniversarios"
  | "ensaios"
  | "eventos"
  | "outros";

export type PortfolioCategory = {
  id: PortfolioCategoryId;
  slug: string;
  label: string;
  description: string;
  cover: string;
  coverAlt: string;
};

export type PortfolioImage = {
  id: string;
  src: string;
  alt: string;
  category: PortfolioCategoryId;
  /** Optional grouping inside a category (ensaio/evento). */
  collection?: string;
  title?: string;
  watermark?: boolean;
};

export const portfolioCategories: PortfolioCategory[] = [
  {
    id: "casamentos",
    slug: "casamentos",
    label: "Casamentos",
    description:
      "Celebrações registradas com sensibilidade, do detalhe ao grande momento.",
    cover: "/images/web/casamento/01072026-IMG_2814.jpg",
    coverAlt: "Fotografia de casamento por Gabriel Campos",
  },
  {
    id: "aniversarios",
    slug: "aniversarios",
    label: "Aniversários",
    description:
      "Festas, sorrisos e encontros de família em imagens que permanecem.",
    cover: "/images/web/aniversario-infantil/ArthurIsOne-220.jpg",
    coverAlt: "Fotografia de aniversário por Gabriel Campos",
  },
  {
    id: "ensaios",
    slug: "ensaios",
    label: "Ensaios fotográficos",
    description:
      "Retratos com calma e direção leve, para revelar sua essência.",
    cover: "/images/web/ensaios/WhatsApp-Image-2026-09-12-at-124302.jpg",
    coverAlt: "Ensaio fotográfico por Gabriel Campos",
  },
  {
    id: "eventos",
    slug: "eventos",
    label: "Eventos",
    description:
      "Coberturas corporativas e celebrações com olhar atento e discreto.",
    cover: "/images/web/corporativo/IMG_5180.jpg",
    coverAlt: "Fotografia de evento por Gabriel Campos",
  },
  {
    id: "outros",
    slug: "outros",
    label: "Outros trabalhos",
    description:
      "Projetos autorais e registros que não cabem em uma única etiqueta.",
    cover: "/images/web/barbearia/ICON-175.jpg",
    coverAlt: "Fotografia autoral de barbearia por Gabriel Campos",
  },
];

type Draft = Pick<PortfolioImage, "id" | "src" | "alt"> &
  Partial<Omit<PortfolioImage, "id" | "src" | "alt" | "category">>;

const withCategory =
  (category: PortfolioCategoryId) =>
  (draft: Draft): PortfolioImage => ({
    ...draft,
    category,
  });

const casamentos: Draft[] = [
  { id: "cas-01", src: "/images/web/casamento/01072026-IMG_2814.jpg", alt: "Fotografia de casamento – 01", watermark: true, collection: "Casamento" },
  { id: "cas-02", src: "/images/web/casamento/01072026-IMG_2807.jpg", alt: "Fotografia de casamento – 02", watermark: true, collection: "Casamento" },
  { id: "cas-03", src: "/images/web/casamento/01072026-IMG_2736.jpg", alt: "Fotografia de casamento – 03", collection: "Casamento" },
  { id: "cas-04", src: "/images/web/casamento/01072026-IMG_2600.jpg", alt: "Fotografia de casamento – 04", collection: "Casamento" },
  { id: "cas-05", src: "/images/web/casamento/01072026-IMG_2722.jpg", alt: "Fotografia de casamento – 05", collection: "Casamento" },
  { id: "cas-06", src: "/images/web/casamento/01072026-IMG_2595.jpg", alt: "Fotografia de casamento – 06", collection: "Casamento" },
  { id: "cas-07", src: "/images/web/casamento/01072026-IMG_2713.jpg", alt: "Fotografia de casamento – 07", collection: "Casamento" },
];

const aniversarios: Draft[] = [
  { id: "inf-01", src: "/images/web/aniversario-infantil/ArthurIsOne-220.jpg", alt: "Fotografia de aniversário infantil – 01", watermark: true, collection: "Aniversário infantil" },
  { id: "inf-02", src: "/images/web/aniversario-infantil/29062026-IMG_2220.jpg", alt: "Fotografia de aniversário infantil – 02", collection: "Aniversário infantil" },
  { id: "inf-03", src: "/images/web/aniversario-infantil/29062026-IMG_2573.jpg", alt: "Fotografia de aniversário infantil – 03", collection: "Aniversário infantil" },
  { id: "inf-04", src: "/images/web/aniversario-infantil/29062026-IMG_2249.jpg", alt: "Fotografia de aniversário infantil – 04", collection: "Aniversário infantil" },
  { id: "inf-05", src: "/images/web/aniversario-infantil/29062026-IMG_2221.jpg", alt: "Fotografia de aniversário infantil – 05", collection: "Aniversário infantil" },
  { id: "inf-07", src: "/images/web/aniversario-infantil/ArthurIsOne-31.jpg", alt: "Fotografia de aniversário infantil – 07", collection: "Aniversário infantil" },
  { id: "inf-08", src: "/images/web/aniversario-infantil/ArthurIsOne-32.jpg", alt: "Fotografia de aniversário infantil – 08", collection: "Aniversário infantil" },
  { id: "inf-09", src: "/images/web/aniversario-infantil/ArthurIsOne-3.jpg", alt: "Fotografia de aniversário infantil – 09", collection: "Aniversário infantil" },
  { id: "inf-10", src: "/images/web/aniversario-infantil/ArthurIsOne-11.jpg", alt: "Fotografia de aniversário infantil – 10", collection: "Aniversário infantil" },
  { id: "inf-11", src: "/images/web/aniversario-infantil/ArthurIsOne-7.jpg", alt: "Fotografia de aniversário infantil – 11", collection: "Aniversário infantil" },
  { id: "inf-12", src: "/images/web/aniversario-infantil/ArthurIsOne-55.jpg", alt: "Fotografia de aniversário infantil – 12", collection: "Aniversário infantil" },
  { id: "inf-14", src: "/images/web/aniversario-infantil/ArthurIsOne-102.jpg", alt: "Fotografia de aniversário infantil – 14", collection: "Aniversário infantil" },
  { id: "inf-15", src: "/images/web/aniversario-infantil/ArthurIsOne-90.jpg", alt: "Fotografia de aniversário infantil – 15", collection: "Aniversário infantil" },
  { id: "inf-16", src: "/images/web/aniversario-infantil/ArthurIsOne-71.jpg", alt: "Fotografia de aniversário infantil – 16", collection: "Aniversário infantil" },
];

const ensaios: Draft[] = [
  { id: "ens-01", src: "/images/web/ensaios/WhatsApp-Image-2026-09-12-at-124302.jpg", alt: "Ensaio fotográfico – 01", watermark: true, collection: "Ensaio" },
  { id: "ens-02", src: "/images/web/ensaios/WhatsApp-Image-2026-09-12-at-124304.jpg", alt: "Ensaio fotográfico – 02", collection: "Ensaio" },
  { id: "ens-03", src: "/images/web/ensaios/WhatsApp-Image-2026-09-12-at-124303-1.jpg", alt: "Ensaio fotográfico – 03", collection: "Ensaio" },
  { id: "ens-04", src: "/images/web/ensaios/WhatsApp-Image-2026-09-12-at-124303-2.jpg", alt: "Ensaio fotográfico – 04", collection: "Ensaio" },
  { id: "ens-06", src: "/images/web/ensaios/WhatsApp-Image-2026-09-12-at-124301.jpg", alt: "Ensaio fotográfico – 06", collection: "Ensaio" },
  { id: "ens-07", src: "/images/web/ensaios/WhatsApp-Image-2026-09-12-at-124303.jpg", alt: "Ensaio fotográfico – 07", collection: "Ensaio" },
  { id: "ens-08", src: "/images/web/ensaios/WhatsApp-Image-2026-09-12-at-124302-1.jpg", alt: "Ensaio fotográfico – 08", collection: "Ensaio" },
];

const eventos: Draft[] = [
  { id: "cor-01", src: "/images/web/corporativo/IMG_5180.jpg", alt: "Fotografia de evento corporativo – 01", watermark: true, collection: "Evento corporativo" },
  { id: "cor-02", src: "/images/web/corporativo/IMG_7993.jpg", alt: "Fotografia de evento corporativo – 02", collection: "Evento corporativo" },
  { id: "cor-03", src: "/images/web/corporativo/IMG_8103.jpg", alt: "Fotografia de evento corporativo – 03", collection: "Evento corporativo" },
  { id: "cor-04", src: "/images/web/corporativo/IMG_5186.jpg", alt: "Fotografia de evento corporativo – 04", collection: "Evento corporativo" },
  { id: "cor-05", src: "/images/web/corporativo/IMG_5181.jpg", alt: "Fotografia de evento corporativo – 05", collection: "Evento corporativo" },
  { id: "cor-06", src: "/images/web/corporativo/IMG_5188.jpg", alt: "Fotografia de evento corporativo – 06", collection: "Evento corporativo" },
  { id: "cor-07", src: "/images/web/corporativo/IMG_8108.jpg", alt: "Fotografia de evento corporativo – 07", collection: "Evento corporativo" },
  { id: "cor-08", src: "/images/web/corporativo/IMG_5184.jpg", alt: "Fotografia de evento corporativo – 08", collection: "Evento corporativo" },
  { id: "cor-09", src: "/images/web/corporativo/IMG_5192.jpg", alt: "Fotografia de evento corporativo – 09", collection: "Evento corporativo" },
  { id: "cor-10", src: "/images/web/corporativo/IMG_8114.jpg", alt: "Fotografia de evento corporativo – 10", collection: "Evento corporativo" },
  { id: "cor-11", src: "/images/web/corporativo/IMG_8044.jpg", alt: "Fotografia de evento corporativo – 11", collection: "Evento corporativo" },
];

/**
 * Fotos de barbearia vivem em "Outros trabalhos", agrupadas na coleção
 * "Barbearia". Para adicionar um novo ensaio/evento, basta criar outra
 * `collection` dentro da categoria correspondente.
 */
const outros: Draft[] = [
  { id: "bar-01", src: "/images/web/barbearia/ICON-175.jpg", alt: "Fotografia de barbearia – 01", watermark: true, collection: "Barbearia" },
  { id: "bar-02", src: "/images/web/barbearia/ICON-098.jpg", alt: "Fotografia de barbearia – 02", collection: "Barbearia" },
  { id: "bar-03", src: "/images/web/barbearia/ICON-076.jpg", alt: "Fotografia de barbearia – 03", collection: "Barbearia" },
  { id: "bar-04", src: "/images/web/barbearia/ICON-045.jpg", alt: "Fotografia de barbearia – 04", collection: "Barbearia" },
];

export const portfolioImages: PortfolioImage[] = [
  ...casamentos.map(withCategory("casamentos")),
  ...aniversarios.map(withCategory("aniversarios")),
  ...ensaios.map(withCategory("ensaios")),
  ...eventos.map(withCategory("eventos")),
  ...outros.map(withCategory("outros")),
];

export function getCategoryById(
  id: PortfolioCategoryId
): PortfolioCategory | undefined {
  return portfolioCategories.find((category) => category.id === id);
}

export function getCategoryBySlug(slug: string): PortfolioCategory | undefined {
  return portfolioCategories.find((category) => category.slug === slug);
}

export function getCategoryLabel(id: PortfolioCategoryId): string {
  return getCategoryById(id)?.label ?? "Outros";
}

export function imagesByCategory(id: PortfolioCategoryId): PortfolioImage[] {
  return portfolioImages.filter((image) => image.category === id);
}

export type PortfolioCollection = {
  name: string;
  images: PortfolioImage[];
};

export function collectionsByCategory(
  id: PortfolioCategoryId
): PortfolioCollection[] {
  const groups = new Map<string, PortfolioImage[]>();
  for (const image of imagesByCategory(id)) {
    const name = image.collection ?? "Galeria";
    const list = groups.get(name) ?? [];
    list.push(image);
    groups.set(name, list);
  }
  return [...groups.entries()].map(([name, images]) => ({ name, images }));
}
