import type { Metadata } from "next";
import Link from "next/link";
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
  const slugs = new Set<string>();
  for (const { slug } of portfolioCategories) {
    if (slugs.has(slug)) {
      throw new Error(`Portfólio: duas categorias usam o endereço "${slug}". Escolha endereços diferentes no painel.`);
    }
    slugs.add(slug);
  }
  return Array.from(slugs, (slug) => ({ slug }));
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

function CategoryNav({ activeSlug }: { activeSlug: string }) {
  return (
    <nav
      aria-label="Categorias do portfólio"
      className="sticky top-16 z-30 border-b border-line bg-[#070707]/92 backdrop-blur-md lg:top-0"
    >
      <Container>
        <div className="flex gap-7 overflow-x-auto py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {portfolioCategories.map((category) => {
            const active = category.slug === activeSlug;
            return (
              <Link
                key={category.slug}
                href={`/portfolio/${category.slug}`}
                aria-current={active ? "page" : undefined}
                className={`relative shrink-0 py-1 text-[9px] font-medium uppercase tracking-[0.22em] transition-colors duration-300 ${
                  active ? "text-white" : "text-white/35 hover:text-white/75"
                }`}
              >
                {category.label}
                <span
                  aria-hidden="true"
                  className={`absolute -bottom-1 left-0 h-px bg-white transition-[width] duration-500 ${
                    active ? "w-full" : "w-0"
                  }`}
                />
              </Link>
            );
          })}
        </div>
      </Container>
    </nav>
  );
}

export default async function PortfolioCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const images = imagesByCategory(category.slug);
  const groups = collectionsByCategory(category.slug);
  const firstCollection = images[0]?.collection?.trim();
  const showCollection = groups.length > 1 || (firstCollection && firstCollection !== category.label);

  return (
    <>
      <main>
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
              <span className="text-[9px] uppercase tracking-[0.22em]">
                {images.length === 1 ? "foto" : "fotos"}
              </span>
            </p>
          }
        />

        <CategoryNav activeSlug={category.slug} />

        <section className="bg-bg py-12 lg:py-16">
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
                            <p className="text-[9px] font-medium uppercase tracking-[0.26em] text-white/30">
                              {String(groupIndex + 1).padStart(2, "0")}
                            </p>
                            <h2 className="mt-2 font-display text-[clamp(1.9rem,3.5vw,2.8rem)] font-medium tracking-[-0.04em] text-ink">
                              {group.name}
                            </h2>
                          </div>
                          <p className="text-[9px] uppercase tracking-[0.2em] text-white/30">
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
              <p className="max-w-md font-display text-[clamp(1.4rem,2.4vw,1.9rem)] leading-[1.2] tracking-[-0.03em] text-white/65">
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
