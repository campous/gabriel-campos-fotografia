"use client";

import { useEffect, useCallback, useState, useRef } from "react";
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

const AUTOPLAY_DELAY = 3000;

export function SelectedWork() {
  const sectionRef = useRef<HTMLElement>(null);
  const items = portfolioImages;

  const autoplayPlugin = useRef(
    Autoplay({ delay: AUTOPLAY_DELAY, stopOnInteraction: false })
  );

  // Cada foto é um slide individual; exibe 3 no desktop, menos no mobile.
  // O loop:true do Embla cria clones e elimina o salto ao retornar ao início.
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
      slidesToScroll: 1,
      duration: 22,
    },
    [autoplayPlugin.current]
  );

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const onInit = useCallback((api: NonNullable<typeof emblaApi>) => {
    setScrollSnaps(api.scrollSnapList());
  }, []);

  const onSelect = useCallback((api: NonNullable<typeof emblaApi>) => {
    setSelectedIndex(api.selectedScrollSnap());
  }, []);

  useEffect(() => {
    if (!emblaApi) return;
    onInit(emblaApi);
    onSelect(emblaApi);
    emblaApi.on("reInit", () => onInit(emblaApi));
    emblaApi.on("select", () => onSelect(emblaApi));
  }, [emblaApi, onInit, onSelect]);

  const scrollTo = useCallback(
    (index: number) => {
      if (!emblaApi) return;
      emblaApi.scrollTo(index);
      autoplayPlugin.current.reset();
    },
    [emblaApi]
  );

  // Animação de entrada da seção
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

  // Com 52 fotos e loop:true, mostrar indicador de progresso em vez de 52 dots.
  // Exibimos apenas o índice atual / total como texto minimalista.
  const totalSnaps = scrollSnaps.length;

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

        {/* Carrossel — cada foto é um slide, 3 visíveis no desktop */}
        <div data-sw-carousel className="mt-12 overflow-hidden lg:mt-16" ref={emblaRef}>
          <div className="flex gap-3 sm:gap-4">
            {items.map((image, index) => (
              <div
                key={image.id}
                // Mobile: quase 100% (1 foto + peek); sm: 2; lg: 3
                className="min-w-0 flex-[0_0_84%] sm:flex-[0_0_calc(50%-0.5rem)] lg:flex-[0_0_calc(33.333%-0.667rem)]"
              >
                <div className="group relative aspect-[2/3] overflow-hidden bg-surface">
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
                      loading={index < 6 ? "eager" : "lazy"}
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
              </div>
            ))}
          </div>
        </div>

        {/* Indicador de progresso — barra minimalista */}
        <div data-sw-dots className="mt-10 flex items-center justify-center gap-4">
          {/* Barra de progresso */}
          <div className="relative h-px w-48 bg-white/10">
            <div
              className="absolute inset-y-0 left-0 bg-white/60 transition-all duration-300"
              style={{
                width: totalSnaps > 0 ? `${((selectedIndex + 1) / totalSnaps) * 100}%` : "0%",
              }}
            />
          </div>
          {/* Contador */}
          <span className="text-[9px] font-medium tabular-nums tracking-[0.2em] text-white/30">
            {String(selectedIndex + 1).padStart(2, "0")} / {String(totalSnaps).padStart(2, "0")}
          </span>
        </div>
      </Container>
    </section>
  );
}
