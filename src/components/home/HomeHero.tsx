"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { site } from "@/config/site";
import { portfolioCategories } from "@/data/portfolio";
import { Cta } from "@/components/ui/Cta";
import { ArrowUpRight } from "@/components/icons";

export function HomeHero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-hero-line]", {
        yPercent: 110,
        duration: 1.15,
        ease: "power4.out",
        stagger: 0.1,
      });
      gsap.from("[data-hero-fade]", {
        opacity: 0,
        y: 18,
        duration: 0.9,
        delay: 0.45,
        stagger: 0.08,
        ease: "power3.out",
      });
      gsap.from("[data-hero-image]", {
        opacity: 0,
        scale: 1.06,
        duration: 1.5,
        ease: "power2.out",
      });
    }, element);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative border-b border-line bg-bg">
      <div className="grid min-h-[100svh] lg:grid-cols-[1.02fr_0.98fr]">
        <div className="flex flex-col justify-between px-5 pb-14 pt-28 sm:px-8 lg:px-16 lg:pb-14 lg:pt-24 xl:px-20">
          <div className="flex items-center justify-between gap-6" data-hero-fade>
            <p className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.32em] text-dim">
              <span aria-hidden="true" className="inline-block h-px w-8 bg-white/35" />
              Fotografia autoral
            </p>
            <span className="hidden text-[10px] uppercase tracking-[0.24em] text-dim sm:block">
              Sergipe · Brasil
            </span>
          </div>

          <div className="my-16 lg:my-12">
            <h1 className="font-display text-[clamp(3.4rem,8.2vw,6rem)] leading-[0.88] font-medium tracking-[-0.03em] text-ink">
              <span className="block overflow-hidden pb-1">
                <span className="block" data-hero-line>
                  Gabriel
                </span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span className="block italic text-white/85" data-hero-line>
                  Campos
                </span>
              </span>
            </h1>

            <div className="mt-10 max-w-xl space-y-5" data-hero-fade>
              <p className="font-display text-2xl leading-snug text-white/80 sm:text-[28px]">
                {site.hero.headline}
              </p>
              <p className="max-w-md text-[15px] leading-relaxed text-muted">
                {site.hero.support}
              </p>
            </div>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center" data-hero-fade>
              <Cta href="/portfolio" withArrow>
                {site.hero.primaryCta}
              </Cta>
              <Cta href="/contato" variant="outline">
                {site.hero.secondaryCta}
              </Cta>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2" data-hero-fade>
            {portfolioCategories.map((category, index) => (
              <span key={category.id} className="flex items-center gap-5">
                <Link
                  href={`/portfolio/${category.slug}`}
                  className="text-[10px] font-medium uppercase tracking-[0.2em] text-dim transition-colors hover:text-white"
                >
                  {category.label}
                </Link>
                {index < portfolioCategories.length - 1 ? (
                  <span aria-hidden="true" className="h-1 w-1 rounded-full bg-white/20" />
                ) : null}
              </span>
            ))}
          </div>
        </div>

        <div className="relative min-h-[58svh] overflow-hidden bg-surface lg:min-h-full">
          <div className="absolute inset-0" data-hero-image>
            <Image
              src={site.hero.image}
              alt={site.hero.imageAlt}
              fill
              priority
              sizes="(max-width: 1023px) 100vw, 50vw"
              quality={85}
              className="object-cover object-[50%_35%]"
            />
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-bg/10"
          />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-6 sm:p-8 lg:p-10">
            <div>
              <p className="text-[10px] uppercase tracking-[0.28em] text-white/60">
                Retrato do fotógrafo
              </p>
              <p className="mt-2 font-display text-xl italic text-white/85">
                Gabriel Campos
              </p>
            </div>
            <Link
              href="/sobre"
              aria-label="Sobre Gabriel Campos"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-white hover:bg-white/10"
            >
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
