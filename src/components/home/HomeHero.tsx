"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { site } from "@/config/site";
import { portfolioCategories } from "@/data/portfolio";
import { Cta } from "@/components/ui/Cta";
import { Parallax } from "@/components/Parallax";
import { ArrowUpRight } from "@/components/icons";

export function HomeHero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-hero-line]", {
        yPercent: 115,
        duration: 1.2,
        ease: "power4.out",
        stagger: 0.11,
      });
      gsap.from("[data-hero-fade]", {
        opacity: 0,
        y: 20,
        duration: 0.9,
        delay: 0.4,
        stagger: 0.08,
        ease: "power3.out",
      });
      gsap.from("[data-hero-image]", {
        opacity: 0,
        scale: 1.04,
        duration: 1.6,
        ease: "power2.out",
      });
    }, element);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative bg-bg">
      <div className="grid min-h-[100svh] lg:grid-cols-[1.04fr_0.96fr]">
        <div className="flex flex-col justify-between px-5 pb-12 pt-28 sm:px-8 lg:px-16 lg:pb-12 lg:pt-24 xl:px-20">
          <div className="flex items-start justify-between gap-6" data-hero-fade>
            <p className="flex items-center gap-3 text-[9px] font-medium uppercase tracking-[0.34em] text-white/40">
              <span aria-hidden="true" className="inline-block h-px w-8 bg-white/25" />
              Fotografia autoral
            </p>
            <p className="hidden text-right text-[9px] uppercase leading-relaxed tracking-[0.24em] text-white/30 sm:block">
              Sergipe · Brasil
            </p>
          </div>

          <div className="my-16 lg:my-10">
            <h1 className="font-display text-[clamp(3.8rem,8.4vw,6.4rem)] leading-[0.86] font-medium tracking-[-0.055em] text-ink">
              <span className="block overflow-hidden pb-1">
                <span className="block" data-hero-line>
                  Gabriel
                </span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span className="block text-white/35" data-hero-line>
                  Campos
                </span>
              </span>
            </h1>

            <div className="mt-10 max-w-[31rem] space-y-5" data-hero-fade>
              <p className="font-display text-[clamp(1.35rem,2.1vw,1.75rem)] leading-[1.2] tracking-[-0.02em] text-white/85">
                {site.hero.headline}
              </p>
              <p className="max-w-[26rem] text-[13px] leading-[1.8] text-muted">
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

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2" data-hero-fade>
            {portfolioCategories.map((category, index) => (
              <span key={category.id} className="flex items-center gap-4">
                <Link
                  href={`/portfolio/${category.slug}`}
                  className="text-[9px] font-medium uppercase tracking-[0.2em] text-white/35 transition-colors duration-300 hover:text-white"
                >
                  {category.label}
                </Link>
                {index < portfolioCategories.length - 1 ? (
                  <span aria-hidden="true" className="h-3 w-px bg-white/15" />
                ) : null}
              </span>
            ))}
          </div>
        </div>

        <div className="relative min-h-[62svh] overflow-hidden bg-surface lg:min-h-full">
          <div className="absolute inset-0" data-hero-image>
            <Parallax strength={8}>
              <Image
                src={site.hero.image}
                alt={site.hero.imageAlt}
                fill
                priority
                sizes="(max-width: 1023px) 100vw, 48vw"
                quality={85}
                className="object-cover object-[50%_30%]"
              />
            </Parallax>
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#070707]/80 via-transparent to-[#070707]/10"
          />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-6 sm:p-8 lg:p-10">
            <div>
              <p className="text-[9px] uppercase tracking-[0.28em] text-white/50">
                Retrato do fotógrafo
              </p>
              <p className="mt-2 font-display text-lg font-medium tracking-[-0.02em] text-white/85">
                Gabriel Campos
              </p>
            </div>
            <Link
              href="/sobre"
              aria-label="Sobre Gabriel Campos"
              className="group flex h-11 w-11 shrink-0 items-center justify-center border border-white/20 text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-black"
            >
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
