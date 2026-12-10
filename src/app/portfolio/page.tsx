import type { Metadata } from "next";
import { site } from "@/config/site";
import {
  portfolioCategories,
  imagesByCategory,
} from "@/data/portfolio";
import { PageHero } from "@/components/PageHero";
import { PortfolioIndex } from "@/components/PortfolioIndex";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/home/CtaBand";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Portfólio",
  description:
    "Explore as galerias de Gabriel Campos e conheça as histórias por trás de cada trabalho fotográfico.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <>
      <main>
        <PageHero
          eyebrow="Portfólio"
          title="Portfólio"
          description={site.portfolio.support}
        />

        <section className="bg-bg py-16 lg:py-24">
          <Container>
            <PortfolioIndex
              categories={portfolioCategories.map((category) => ({
                slug: category.slug,
                label: category.label,
                description: category.description,
                count: imagesByCategory(category.slug).length,
                cover: category.cover ? { src: category.cover.src, alt: category.cover.alt } : null,
              }))}
            />
          </Container>
        </section>

        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
