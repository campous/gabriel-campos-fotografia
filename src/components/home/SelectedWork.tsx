"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioImages } from "@/data/portfolio";
import { getCategoryBySlug } from "@/data/portfolio";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowUpRight } from "@/components/icons";

gsap.registerPlugin(ScrollTrigger);

const itemsPerView = 3;

export function SelectedWork() {
  const items = portfolioImages;
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const totalSlides = Math.ceil(items.length / itemsPerView);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  if (items.length === 0) return null;

  // Auto-play logic - criar novo intervalo sempre que totalSlides muda
  useEffect(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % totalSlides);
    }, 3000); // 3 segundos

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [totalSlides]);

  // GSAP animation for carousel movement
  useEffect(() => {
    if (!containerRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.to(containerRef.current, {
      x: -(currentIndex * 100) + "%",
      duration: 0.8,
      ease: "power2.inOut",
    });
  }, [currentIndex]);

  // Initial entrance animations
  useEffect(() => {
    if (!sectionRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-carousel-heading]", {
        opacity: 0,
        y: 20,
        duration: 0.8,
        ease: "power3.out",
      });

      gsap.from("[data-carousel-items] > div", {
        opacity: 0,
        scale: 0.95,
        duration: 0.8,
        ease: "power2.out",
        stagger: 0.1,
        delay: 0.2,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-bg py-20 lg:py-28">
      <Container>
        <Reveal>
          <div data-carousel-heading className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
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

        {/* Carousel */}
        <div className="mt-12 overflow-hidden lg:mt-16">
          <div
            ref={containerRef}
            className="flex gap-4 transition-transform"
            style={{ width: `${totalSlides * 100}%` }}
          >
            {/* Generate slides with 3 items each */}
            {Array.from({ length: totalSlides }).map((_, slideIndex) => (
              <div
                key={slideIndex}
                className="flex gap-4 w-full flex-shrink-0"
                data-carousel-items
                style={{ width: `${100 / totalSlides}%` }}
              >
                {Array.from({ length: itemsPerView }).map((_, itemIndex) => {
                  const imageIndex = slideIndex * itemsPerView + itemIndex;
                  const image = items[imageIndex];

                  if (!image) return null;

                  return (
                    <div
                      key={`${slideIndex}-${itemIndex}`}
                      className="relative flex-1 aspect-[2/3] overflow-hidden bg-surface group"
                    >
                      <Link
                        href={`/portfolio/${image.category}`}
                        className="relative block h-full w-full"
                      >
                        <Image
                          src={image.src}
                          alt={image.alt}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover transition-transform duration-[1300ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.045]"
                          quality={80}
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100"
                        />
                        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 sm:p-5">
                          <span className="text-[9px] font-medium uppercase tracking-[0.22em] text-white/80">
                            {getCategoryBySlug(image.category)?.label}
                          </span>
                          <span className="flex items-center gap-2 text-white/70 transition-colors duration-300 group-hover:text-white">
                            <span className="text-[9px] uppercase tracking-[0.18em]">Ver</span>
                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                          </span>
                        </div>
                      </Link>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Indicators */}
        {totalSlides > 1 && (
          <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: totalSlides }).map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setCurrentIndex(index);
                  // Resetar intervalo ao clicar
                  if (intervalRef.current) clearInterval(intervalRef.current);
                  intervalRef.current = setInterval(() => {
                    setCurrentIndex((prev) => (prev + 1) % totalSlides);
                  }, 3000);
                }}
                aria-label={`Ir para slide ${index + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  index === currentIndex ? "w-6 bg-ink" : "w-1.5 bg-white/20"
                }`}
              />
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
