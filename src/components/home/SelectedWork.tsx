"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { portfolioImages, getCategoryBySlug } from "@/data/portfolio";
import { Container } from "@/components/ui/Container";
import { EdArrow } from "@/components/ui/EdArrow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ChevronLeft, ChevronRight } from "@/components/icons";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const AUTOPLAY_DELAY = 3000;
/** Quantas fotos ficam montadas de cada lado da central (±2 visíveis, ±3 esperando fora de cena). */
const WINDOW = 3;

/**
 * Posição de cada carta no palco, pela distância até a foto central.
 * x é em % da largura da própria carta; as laterais ficam menores e atrás.
 */
function placement(offset: number) {
  const abs = Math.abs(offset);
  const side = Math.sign(offset);
  if (abs === 0) return { x: 0, scale: 1, z: 30, opacity: 1, tint: 0 };
  if (abs === 1) return { x: side * 72, scale: 0.74, z: 20, opacity: 1, tint: 0.45 };
  if (abs === 2) return { x: side * 122, scale: 0.56, z: 10, opacity: 0.55, tint: 0.7 };
  return { x: side * 160, scale: 0.44, z: 0, opacity: 0, tint: 0.8 };
}

/** Distância circular entre a foto i e a ativa, no intervalo (-n/2, n/2]. */
function circularOffset(index: number, active: number, total: number) {
  let d = (index - active) % total;
  if (d < 0) d += total;
  if (d > total / 2) d -= total;
  return d;
}

export function SelectedWork() {
  const sectionRef = useRef<HTMLElement>(null);
  const items = portfolioImages;
  const total = items.length;

  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const dragStart = useRef<number | null>(null);
  const dragged = useRef(false);

  const go = useCallback(
    (step: number) => setActive((current) => (current + step + total) % total),
    [total]
  );

  // Autoplay: avança uma foto a cada 3s; pausa com o mouse em cima ou foco dentro do carrossel.
  useEffect(() => {
    if (paused || total < 2) return;
    const timer = window.setInterval(() => go(1), AUTOPLAY_DELAY);
    return () => window.clearInterval(timer);
  }, [paused, total, go, active]);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    dragStart.current = event.clientX;
    dragged.current = false;
  };
  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (dragStart.current === null) return;
    const delta = event.clientX - dragStart.current;
    dragStart.current = null;
    if (Math.abs(delta) > 40) {
      dragged.current = true;
      go(delta < 0 ? 1 : -1);
    }
  };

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
        // Anima o palco inteiro, não cada foto: a opacidade das fotos é controlada
        // pelo React (posição no carrossel) e não pode ser sobrescrita aqui, senão
        // uma foto que já trocou de lugar com o autoplay some.
        .from(
          "[data-sw-carousel]",
          {
            opacity: 0,
            y: 60,
            duration: 1.1,
            ease: "power3.out",
          },
          0.1
        )
        .from(
          "[data-sw-dots]",
          {
            opacity: 0,
            duration: 0.6,
            ease: "power2.out",
          },
          0.5
        );
    },
    { scope: sectionRef }
  );

  if (total === 0) return null;

  const current = items[active];
  const currentCategory = getCategoryBySlug(current.category)?.label;

  return (
    <section ref={sectionRef} className="overflow-hidden bg-bg py-20 lg:py-28">
      <Container>
        {/* Cabeçalho */}
        <div data-sw-heading>
          <Reveal>
            <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
              <SectionHeading
                eyebrow="Trabalhos selecionados"
                headline="Trabalhos recentes"
                italicFrom={1}
              />
              <Link
                href="/portfolio"
                className="ed-link shrink-0 text-white/75 hover:text-white"
              >
                Ver portfólio completo
                <EdArrow />
              </Link>
            </div>
          </Reveal>
        </div>

        {/* Palco: foto central na frente, vizinhas menores atrás */}
        <div
          role="region"
          aria-roledescription="carrossel"
          aria-label="Trabalhos selecionados"
          className="mt-12 lg:mt-16"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") go(1);
            if (event.key === "ArrowLeft") go(-1);
          }}
        >
          <div
            data-sw-carousel
            className="relative mx-auto aspect-[4/3.6] w-full max-w-[1000px] touch-pan-y select-none sm:aspect-[16/10]"
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onPointerCancel={() => (dragStart.current = null)}
            onClickCapture={(event) => {
              // Um arraste não deve abrir a categoria nem pular de foto.
              if (dragged.current) {
                event.preventDefault();
                event.stopPropagation();
                dragged.current = false;
              }
            }}
          >
            {items.map((image, index) => {
              const offset = circularOffset(index, active, total);
              if (Math.abs(offset) > WINDOW) return null;
              const place = placement(offset);
              const isCenter = offset === 0;
              const label = getCategoryBySlug(image.category)?.label ?? "";

              return (
                <div
                  key={image.id}
                  data-sw-card
                  className="pointer-events-none absolute left-1/2 top-1/2 w-[58%] sm:w-[38%]"
                  style={{ zIndex: place.z, opacity: place.opacity }}
                >
                  <div
                    className="sw-card pointer-events-auto"
                    style={{
                      transform: `translate(calc(-50% + ${place.x}%), -50%) scale(${place.scale})`,
                    }}
                  >
                    <div className="relative aspect-[3/4] overflow-hidden bg-surface">
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        sizes="(max-width: 640px) 60vw, 380px"
                        quality={82}
                        draggable={false}
                        loading={Math.abs(offset) <= 1 ? "eager" : "lazy"}
                        className={`object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                          isCenter ? "scale-100" : "scale-[1.12]"
                        }`}
                      />
                      {/* Véu Venice Blue nas laterais: some quando a foto vem para a frente */}
                      <div
                        aria-hidden="true"
                        className="sw-tint absolute inset-0 bg-venice mix-blend-multiply"
                        style={{ opacity: place.tint }}
                      />
                      {isCenter ? (
                        <Link
                          href={`/portfolio/${image.category}`}
                          className="absolute inset-0"
                          aria-label={`Ver portfólio de ${label}`}
                          draggable={false}
                        />
                      ) : Math.abs(offset) <= 2 ? (
                        <button
                          type="button"
                          className="absolute inset-0 cursor-pointer"
                          aria-label={`Mostrar foto de ${label}`}
                          tabIndex={-1}
                          onClick={() => go(offset)}
                        />
                      ) : null}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Legenda + controles */}
          <div data-sw-dots className="mt-10 flex items-center justify-center gap-6 sm:gap-10">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Foto anterior"
              className="flex h-11 w-11 items-center justify-center border border-white/20 text-white transition-colors duration-300 hover:border-rock hover:bg-rock hover:text-abyss"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="min-w-[10rem] text-center" aria-live="polite">
              <p
                key={current.id}
                className="sw-caption text-[13px] font-medium text-rock"
              >
                {currentCategory}
              </p>
              <p className="mt-2 text-[9px] font-medium tabular-nums tracking-[0.2em] text-white/40">
                {String(active + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
              </p>
            </div>

            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Próxima foto"
              className="flex h-11 w-11 items-center justify-center border border-white/20 text-white transition-colors duration-300 hover:border-rock hover:bg-rock hover:text-abyss"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
