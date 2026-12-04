"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { PortfolioImage } from "@/data/portfolio";
import { imageManifest } from "@/lib/image-manifest";
import { watermarkStyle } from "@/lib/watermark";
import { ChevronLeft, ChevronRight, CloseIcon, PlusIcon } from "@/components/icons";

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
    <>
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [column-fill:balance]">
        {images.map((image, itemIndex) => {
          const { width, height } = dimensions(image.src);
          return (
            <div key={image.id} className="mb-4 break-inside-avoid">
              <button
                type="button"
                onClick={() => setIndex(itemIndex)}
                className="group relative block w-full overflow-hidden bg-surface text-left focus-visible:outline-2 focus-visible:outline-offset-4"
                aria-label={`Ampliar ${image.alt}`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={width}
                  height={height}
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  quality={82}
                  className="h-auto w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]"
                />
                {image.watermark ? (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-[0.12]"
                    style={watermarkStyle}
                  />
                ) : null}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
                <span className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-black/20 text-white opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                  <PlusIcon className="h-3.5 w-3.5" />
                </span>
              </button>
            </div>
          );
        })}
      </div>

      {current && currentSize ? (
        <div
          className="lightbox page-enter"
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
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-white hover:bg-white/10"
                aria-label="Fechar imagem"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>

            <div className="relative flex flex-1 items-center justify-center px-4 pb-4 sm:px-16">
              <button
                type="button"
                onClick={prev}
                className="absolute left-2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/30 text-white transition-colors hover:border-white/50 hover:bg-white/10 sm:left-5"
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
                className="absolute right-2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/30 text-white transition-colors hover:border-white/50 hover:bg-white/10 sm:right-5"
                aria-label="Próxima imagem"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
