import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { site } from "@/config/site";
import {
  portfolioCategories,
  imagesByCategory,
} from "@/data/portfolio";
import { PageHero } from "@/components/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBand } from "@/components/home/CtaBand";
import { Footer } from "@/components/Footer";
import { ArrowUpRight } from "@/components/icons";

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
          title="Histórias registradas com sensibilidade."
          description={site.portfolio.support}
        />

        <section className="bg-bg py-16 lg:py-24">
          <Container>
            <div className="grid gap-x-5 gap-y-14 md:grid-cols-12 md:gap-y-16">
              {portfolioCategories.map((category, index) => {
                const count = imagesByCategory(category.slug).length;
                const wide = index === 0;
                return (
                  <Reveal
                    key={category.slug}
                    delay={(index % 2) * 80}
                    variant="media"
                    className={wide ? "md:col-span-12" : "md:col-span-6"}
                  >
                    <Link
                      href={`/portfolio/${category.slug}`}
                      className="group block"
                    >
                      <div
                        className={`relative w-full overflow-hidden bg-surface ${
                          wide
                            ? "aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9]"
                            : "aspect-[4/5]"
                        }`}
                      >
                        {category.cover ? (
                          <Image
                            src={category.cover.src}
                            alt={category.cover.alt}
                            fill
                            sizes={wide ? "100vw" : "(max-width: 767px) 100vw, 50vw"}
                            className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.045]"
                          />
                        ) : (
                          <span className="absolute inset-0 grid place-items-center text-sm text-muted">Em breve.</span>
                        )}
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-90"
                        />
                        <span className="absolute left-4 top-4 text-[9px] font-medium uppercase tracking-[0.24em] text-white/60">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>

                      <div className="flex items-end justify-between gap-5 border-t border-white/[0.09] pt-4">
                        <div>
                          <h2 className="font-display text-[clamp(1.6rem,3.2vw,2.5rem)] leading-none font-medium tracking-[-0.04em] text-ink">
                            {category.label}
                          </h2>
                          <p className="mt-2 max-w-md text-[12px] leading-relaxed text-white/45">
                            {category.description}
                          </p>
                        </div>
                        <div className="flex shrink-0 items-center gap-4 pb-1">
                          <span className="hidden text-[9px] uppercase tracking-[0.18em] text-white/30 sm:block">
                            {count} {count === 1 ? "foto" : "fotos"}
                          </span>
                          <ArrowUpRight className="h-5 w-5 text-white/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                        </div>
                      </div>
                    </Link>
                  </Reveal>
                );
              })}
            </div>
          </Container>
        </section>

        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
