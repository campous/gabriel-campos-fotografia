"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { PortfolioImage } from "@/data/portfolio";
import { imageManifest } from "@/lib/image-manifest";
import { watermarkStyle } from "@/lib/watermark";
import { ChevronLeft, ChevronRight, CloseIcon, PlusIcon } from "@/components/icons";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function dimensions(src: string) {
  const entry = imageManifest[src];
  return {
    width: entry?.width ?? 1600,
    height: entry?.height ?? 2000,
  };
}

export function Gallery({ images }: { images: PortfolioImage[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const root = useRef<HTMLDivElement>(null);

  const close = useCallback(() => setIndex(null), []);
  const next = useCallback(
    () => setIndex((current) => (current === null ? null : (current + 1) % images.length)),
    [images.length]
  );
  const prev = useCallback(
    () =>
      setIndex((current) =>
        current === null ? null : (current - 1 + images.length) % images.length
      ),
    [images.length]
  );

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const items = gsap.utils.toArray<HTMLElement>("[data-gallery-item]");
    if (items.length === 0) return;

    gsap.set(items, { autoAlpha: 0, y: 34 });
    ScrollTrigger.batch(items, {
      start: "top 94%",
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, {
          autoAlpha: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.07,
          overwrite: true,
        }),
    });
    ScrollTrigger.refresh();
  }, { scope: root, dependencies: [images] });

  useEffect(() => {
    if (index === null) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") next();
      if (event.key === "ArrowLeft") prev();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [index, close, next, prev]);

  if (images.length === 0) {
    return (
      <p className="border-y border-line py-16 text-center text-sm text-dim">
        Novas imagens chegam em breve.
      </p>
    );
  }

  const current = index === null ? null : images[index];
  const currentSize = current ? dimensions(current.src) : null;

  return (
    <div ref={root}>
      <div className="columns-1 gap-3 sm:columns-2 sm:gap-4 lg:columns-3 [column-fill:balance]">
        {images.map((image, itemIndex) => {
          const { width, height } = dimensions(image.src);
          return (
            <div key={image.id} className="mb-3 break-inside-avoid sm:mb-4" data-gallery-item>
              <button
                type="button"
                onClick={() => setIndex(itemIndex)}
                className="gallery-item group relative block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4"
                aria-label={`Ampliar ${image.alt}`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={width}
                  height={height}
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  quality={82}
                  className="h-auto w-full object-cover"
                />
                {image.watermark ? (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-[0.12]"
                    style={watermarkStyle}
                  />
                ) : null}
                <span aria-hidden="true" className="gallery-overlay">
                  <span className="gallery-plus flex items-center gap-2 text-[9px] uppercase tracking-[0.2em] text-white/80">
                    <span className="flex h-7 w-7 items-center justify-center border border-white/30">
                      <PlusIcon className="h-3 w-3" />
                    </span>
                    Ampliar
                  </span>
                </span>
              </button>
            </div>
          );
        })}
      </div>

      {current && currentSize ? (
        <div
          className="lightbox page-transition"
          role="dialog"
          aria-modal="true"
          aria-label="Imagem ampliada"
          onClick={close}
        >
          <div className="flex h-full w-full flex-col" onClick={(event) => event.stopPropagation()}>
            <div className="flex items-center justify-between px-5 py-4 sm:px-8">
              <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-white/55">
                {(index ?? 0) + 1} / {images.length}
              </p>
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                className="flex h-10 w-10 items-center justify-center border border-white/20 text-white transition-colors hover:border-white hover:bg-white/10"
                aria-label="Fechar imagem"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>

            <div className="relative flex flex-1 items-center justify-center px-4 pb-4 sm:px-16">
              <button
                type="button"
                onClick={prev}
                className="absolute left-2 z-10 flex h-11 w-11 items-center justify-center border border-white/15 bg-black/30 text-white transition-colors hover:border-white/50 hover:bg-white/10 sm:left-5"
                aria-label="Imagem anterior"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <Image
                key={current.id}
                src={current.src}
                alt={current.alt}
                width={currentSize.width}
                height={currentSize.height}
                sizes="100vw"
                quality={85}
                priority
                className="max-h-[76svh] w-auto max-w-full object-contain sm:max-h-[80svh]"
              />

              <button
                type="button"
                onClick={next}
                className="absolute right-2 z-10 flex h-11 w-11 items-center justify-center border border-white/15 bg-black/30 text-white transition-colors hover:border-white/50 hover:bg-white/10 sm:right-5"
                aria-label="Próxima imagem"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
