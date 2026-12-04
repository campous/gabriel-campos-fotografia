import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  collectionsByCategory,
  getCategoryBySlug,
  imagesByCategory,
  portfolioCategories,
} from "@/data/portfolio";
import { PageHero } from "@/components/PageHero";
import { Gallery } from "@/components/Gallery";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Cta } from "@/components/ui/Cta";
import { Footer } from "@/components/Footer";

export const dynamicParams = false;

export function generateStaticParams() {
  return portfolioCategories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return {};
  return {
    title: `Portfólio · ${category.label}`,
    description: category.description,
    alternates: { canonical: `/portfolio/${category.slug}` },
  };
}

export default async function PortfolioCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const images = imagesByCategory(category.id);
  const groups = collectionsByCategory(category.id);
  const showCollection = category.id === "outros" || groups.length > 1;

  return (
    <>
      <main className="page-enter">
        <PageHero
          eyebrow={`Portfólio · ${category.label}`}
          title={category.label}
          description={category.description}
          backHref="/portfolio"
          backLabel="Voltar ao portfólio"
          aside={
            <p className="mb-5 flex items-baseline gap-2 text-dim">
              <span className="font-display text-4xl leading-none text-ink">
                {String(images.length).padStart(2, "0")}
              </span>
              <span className="text-[10px] uppercase tracking-[0.22em]">
                {images.length === 1 ? "foto" : "fotos"}
              </span>
            </p>
          }
        />

        <section className="bg-bg py-14 lg:py-20">
          <Container>
            {images.length === 0 ? (
              <div className="border-y border-line py-20 text-center">
                <p className="font-display text-3xl text-ink">Em breve.</p>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
                  Estou preparando esta galeria. Enquanto isso, veja os outros
                  trabalhos ou fale comigo sobre o seu projeto.
                </p>
                <div className="mt-8 flex justify-center">
                  <Cta href="/contato" variant="outline" withArrow>
                    Solicitar orçamento
                  </Cta>
                </div>
              </div>
            ) : (
              <div className="space-y-16 lg:space-y-20">
                {groups.map((group, groupIndex) => (
                  <div key={group.name}>
                    {showCollection ? (
                      <Reveal>
                        <div className="mb-7 flex items-end justify-between gap-6 border-b border-line pb-5">
                          <div>
                            <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-dim">
                              {String(groupIndex + 1).padStart(2, "0")}
                            </p>
                            <h2 className="mt-2 font-display text-3xl font-medium text-ink sm:text-4xl">
                              {group.name}
                            </h2>
                          </div>
                          <p className="text-[10px] uppercase tracking-[0.2em] text-dim">
                            {group.images.length}{" "}
                            {group.images.length === 1 ? "foto" : "fotos"}
                          </p>
                        </div>
                      </Reveal>
                    ) : null}

                    <Gallery images={group.images} />
                  </div>
                ))}
              </div>
            )}

            <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-line pt-8 sm:flex-row sm:items-center">
              <p className="max-w-md font-display text-2xl leading-snug text-white/70">
                Gostou do que viu? Vamos conversar sobre o seu momento.
              </p>
              <Cta href="/contato" withArrow>
                Solicitar orçamento
              </Cta>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
