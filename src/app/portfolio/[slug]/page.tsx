import type { Metadata } from "next";
import Image from "next/image";
import { Parallax } from "@/components/Parallax";
import { EdArrow } from "@/components/ui/EdArrow";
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
    title: `Portfólio de ${category.label.toLowerCase()}`,
    description: category.description,
    alternates: { canonical: `/portfolio/${category.slug}` },
  };
}

function CategoryNav({ activeSlug }: { activeSlug: string }) {
  return (
    <nav
      aria-label="Categorias do portfólio"
      className="sticky top-16 z-30 border-b border-line bg-[#0a2230]/92 backdrop-blur-md lg:top-20"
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
                className={`relative shrink-0 py-1 text-[13px] font-medium transition-colors duration-300 ${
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
          eyebrow="Portfólio"
          title={category.label}
          italicFrom={1}
          description={category.description}
          backHref="/portfolio"
          backLabel="Voltar ao portfólio"
          aside={
            <p className="ed-label mb-5 text-white/55">
              {images.length} {images.length === 1 ? "foto" : "fotos"}
            </p>
          }
        />

        {images[0] ? (
          <Reveal variant="media">
            <div className="relative h-[72svh] min-h-[420px] overflow-hidden bg-surface lg:h-[88svh]">
              <Parallax strength={12}>
                <Image
                  src={images[0].src}
                  alt={images[0].alt}
                  fill
                  priority
                  sizes="100vw"
                  className="object-cover"
                />
              </Parallax>
            </div>
          </Reveal>
        ) : null}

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
                  <Cta href="/contato" variant="outline">
                    Pedir orçamento
                  </Cta>
                </div>
              </div>
            ) : (
              <div className="space-y-16 lg:space-y-20">
                {groups.map((group) => (
                  <div key={group.name}>
                    {showCollection ? (
                      <Reveal>
                        <div className="mb-7 flex items-end justify-between gap-6 border-b border-line pb-5">
                          <div>
                            <h2 className="ed-title ed-italic text-[clamp(2.2rem,4vw,3.4rem)] text-ink">
                              {group.name}
                            </h2>
                          </div>
                          <p className="text-[13px] text-white/50">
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

            <div className="mt-24 flex flex-col items-start justify-between gap-8 border-t border-line pt-10 sm:flex-row sm:items-end">
              <p className="ed-title ed-caps text-[clamp(2.6rem,5.5vw,4.8rem)] text-ink">
                Tem uma data <span className="ed-italic text-rock">marcada?</span>
              </p>
              <Link href="/contato" className="ed-link text-white">
                Pedir orçamento
                <EdArrow />
              </Link>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
