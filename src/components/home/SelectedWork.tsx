"use client";

import { useEffect, useCallback, useState, useRef, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { portfolioImages, getCategoryBySlug } from "@/data/portfolio";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowUpRight } from "@/components/icons";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ITEMS_PER_SLIDE = 3;
const AUTOPLAY_DELAY = 3000;

export function SelectedWork() {
  const sectionRef = useRef<HTMLElement>(null);
  const items = portfolioImages;

  const slides = useMemo(() => {
    const groups: typeof items[] = [];
    for (let i = 0; i < items.length; i += ITEMS_PER_SLIDE) {
      groups.push(items.slice(i, i + ITEMS_PER_SLIDE));
    }
    return groups;
  }, [items]);

  const autoplayPlugin = useRef(
    Autoplay({ delay: AUTOPLAY_DELAY, stopOnInteraction: false })
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start", duration: 20 },
    [autoplayPlugin.current]
  );

  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  const scrollTo = useCallback(
    (index: number) => {
      if (!emblaApi) return;
      emblaApi.scrollTo(index);
      autoplayPlugin.current.reset();
    },
    [emblaApi]
  );

  // Animação de entrada da seção (separada do carrossel)
  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap
        .timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 72%",
            once: true,
          },
        })
        .from("[data-sw-heading]", {
          opacity: 0,
          y: 24,
          duration: 0.85,
          ease: "power3.out",
        })
        .from(
          "[data-sw-carousel]",
          {
            opacity: 0,
            y: 20,
            duration: 0.8,
            ease: "power2.out",
          },
          0.12
        )
        .from(
          "[data-sw-dots]",
          {
            opacity: 0,
            duration: 0.6,
            ease: "power2.out",
          },
          0.3
        );
    },
    { scope: sectionRef }
  );

  if (items.length === 0) return null;

  return (
    <section ref={sectionRef} className="bg-bg py-20 lg:py-28">
      <Container>
        {/* Cabeçalho */}
        <div data-sw-heading>
          <Reveal>
            <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
              <SectionHeading
                eyebrow="Trabalhos selecionados"
                headline="Histórias registradas com sensibilidade."
              />
              <Link
                href="/portfolio"
                className="link-line shrink-0 text-[9px] font-medium uppercase tracking-[0.24em] text-white/50 transition-colors hover:text-white"
              >
                Ver portfólio completo
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>
        </div>

        {/* Carrossel Embla */}
        <div data-sw-carousel className="mt-12 overflow-hidden lg:mt-16" ref={emblaRef}>
          <div className="flex">
            {slides.map((slideItems, slideIndex) => (
              <div key={slideIndex} className="min-w-0 flex-[0_0_100%]">
                <div className="flex gap-3 sm:gap-4">
                  {slideItems.map((image, itemIndex) => (
                    <div
                      key={`${slideIndex}-${itemIndex}`}
                      className="group relative flex-1 overflow-hidden bg-surface aspect-[2/3]"
                    >
                      <Link
                        href={`/portfolio/${image.category}`}
                        className="relative block h-full w-full"
                      >
                        <Image
                          src={image.src}
                          alt={image.alt}
                          fill
                          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                          quality={80}
                        />
                        {/* Overlay gradiente */}
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-85"
                        />
                        {/* Info ao hover */}
                        <div className="absolute inset-x-0 bottom-0 flex translate-y-2 items-end justify-between gap-4 p-5 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                          <span className="text-[9px] font-medium uppercase tracking-[0.22em] text-white/90">
                            {getCategoryBySlug(image.category)?.label}
                          </span>
                          <span className="flex items-center gap-2 text-white/80 transition-colors group-hover:text-white">
                            <span className="text-[9px] uppercase tracking-[0.18em]">Ver</span>
                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                          </span>
                        </div>
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Indicadores */}
        {slides.length > 1 && (
          <div data-sw-dots className="mt-10 flex justify-center gap-2.5">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => scrollTo(index)}
                aria-label={`Ir para slide ${index + 1}`}
                className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                  index === selectedIndex
                    ? "w-6 bg-ink"
                    : "w-1.5 bg-white/25 hover:bg-white/45"
                }`}
              />
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
