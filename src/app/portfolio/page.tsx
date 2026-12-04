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
    "Casamentos, aniversários, ensaios, eventos e outros trabalhos registrados por Gabriel Campos.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <>
      <main className="page-enter">
        <PageHero
          eyebrow="Portfólio"
          title="Histórias registradas com sensibilidade."
          description={site.portfolio.support}
        />

        <section className="bg-bg py-14 lg:py-20">
          <Container>
            <div className="grid gap-4 lg:grid-cols-2 lg:gap-5">
              {portfolioCategories.map((category, index) => {
                const count = imagesByCategory(category.id).length;
                const wide = index === 0;
                return (
                  <Reveal
                    key={category.id}
                    delay={index * 70}
                    className={wide ? "lg:col-span-2" : ""}
                  >
                    <Link
                      href={`/portfolio/${category.slug}`}
                      className="group relative block overflow-hidden bg-surface"
                    >
                      <div
                        className={`relative w-full ${
                          wide ? "aspect-[4/3] lg:aspect-[21/9]" : "aspect-[4/5] lg:aspect-[16/11]"
                        }`}
                      >
                        <Image
                          src={category.cover}
                          alt={category.coverAlt}
                          fill
                          sizes={wide ? "100vw" : "(max-width: 1023px) 100vw, 50vw"}
                          className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/5 transition-opacity duration-500 group-hover:from-black/80"
                        />
                        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-5 sm:p-6">
                          <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-white/60">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className="rounded-full border border-white/20 bg-black/20 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-white/70 backdrop-blur-sm">
                            {count} {count === 1 ? "foto" : "fotos"}
                          </span>
                        </div>
                        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-5 p-5 sm:p-7">
                          <div>
                            <h2 className="font-display text-3xl font-medium text-white sm:text-4xl">
                              {category.label}
                            </h2>
                            <p className="mt-2 max-w-md text-[12px] leading-relaxed text-white/60 sm:text-[13px]">
                              {category.description}
                            </p>
                          </div>
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/25 text-white transition-colors group-hover:border-white group-hover:bg-white group-hover:text-black">
                            <ArrowUpRight className="h-4 w-4" />
                          </span>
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
