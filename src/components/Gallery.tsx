"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import type { PortfolioImage } from "@/data/portfolio";
import { imageManifest } from "@/lib/image-manifest";
import { watermarkStyle } from "@/lib/watermark";
import { ChevronLeft, ChevronRight, CloseIcon } from "@/components/icons";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Layout editorial: colunas de larguras diferentes que começam em alturas
 * diferentes, e cada foto com largura própria dentro da coluna. A proporção
 * original de cada foto é respeitada (nada é cortado).
 */
const LAYOUTS = [
  // celular: uma coluna, larguras alternadas
  { className: "flex flex-col gap-10 sm:hidden", columns: [{ width: "100%", offset: "0" }], widths: ["100%", "80%", "92%", "72%"] },
  // tablet: duas colunas desiguais
  {
    className: "hidden gap-8 sm:flex lg:hidden",
    columns: [
      { width: "56%", offset: "0" },
      { width: "40%", offset: "7rem" },
    ],
    widths: ["100%", "86%", "100%", "78%"],
  },
  // desktop: três colunas desiguais, a do meio mais estreita e mais baixa
  {
    className: "hidden gap-12 lg:flex xl:gap-16",
    columns: [
      { width: "38%", offset: "0" },
      { width: "26%", offset: "12rem" },
      { width: "30%", offset: "4.5rem" },
    ],
    widths: ["100%", "84%", "92%", "100%", "76%"],
  },
];

type Item = { image: PortfolioImage; itemIndex: number };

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
  const touchX = useRef<number | null>(null);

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

  // A cada sete fotos, a sétima vira uma pausa grande entre os blocos assimétricos.
  const segments: { grid: Item[]; feature: Item | null }[] = [];
  for (let start = 0; start < images.length; start += 7) {
    const block = images.slice(start, start + 7).map((image, offset) => ({ image, itemIndex: start + offset }));
    const feature = block.length === 7 ? block.pop() ?? null : null;
    segments.push({ grid: block, feature });
  }

  // Função comum (não componente) para o estado do Reveal não reiniciar ao abrir a foto.
  const renderPhoto = (item: Item, sizes: string) => {
    const { width, height } = dimensions(item.image.src);
    return (
      <Reveal key={item.image.id} variant="media">
        <button
          type="button"
          onClick={() => setIndex(item.itemIndex)}
          className="gallery-item group relative block w-full text-left"
          aria-label={`Ampliar: ${item.image.alt}`}
        >
          <Image
            src={item.image.src}
            alt={item.image.alt}
            width={width}
            height={height}
            sizes={sizes}
            quality={82}
            className="h-auto w-full"
          />
          {item.image.watermark ? (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.12]"
              style={watermarkStyle}
            />
          ) : null}
        </button>
      </Reveal>
    );
  };

  const current = index === null ? null : images[index];
  const currentSize = current ? dimensions(current.src) : null;

  return (
    <div ref={root}>
      {segments.map((segment, segmentIndex) => (
        <div key={segmentIndex} className={segmentIndex > 0 ? "mt-20 lg:mt-32" : undefined}>
          {LAYOUTS.map((layout, layoutIndex) => {
            const columns = layout.columns.map(() => [] as Item[]);
            segment.grid.forEach((item, position) => columns[position % columns.length].push(item));
            return (
              <div key={layoutIndex} className={`gallery-grid justify-between ${layout.className}`}>
                {columns.map((column, columnIndex) => (
                  <div
                    key={columnIndex}
                    className="flex flex-col gap-10 lg:gap-16"
                    style={{ width: layout.columns[columnIndex].width, paddingTop: layout.columns[columnIndex].offset }}
                  >
                    {column.map((item, position) => {
                      const itemWidth = layout.widths[(position + columnIndex) % layout.widths.length];
                      const alignEnd = (position + columnIndex) % 2 === 1;
                      return (
                        <div
                          key={item.image.id}
                          className={`gallery-cell ${alignEnd ? "self-end" : "self-start"}`}
                          style={{ width: itemWidth }}
                        >
                          {renderPhoto(item, "(max-width: 639px) 100vw, (max-width: 1023px) 55vw, 38vw")}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            );
          })}

          {/* Pausa de página inteira: uma foto sozinha, grande, no enquadramento original */}
          {segment.feature ? (
            <div className="mt-20 flex justify-center lg:mt-32">
              <div
                className="gallery-feature"
                style={{ "--ratio": dimensions(segment.feature.image.src).width / dimensions(segment.feature.image.src).height } as CSSProperties}
              >
                {renderPhoto(segment.feature, "100vw")}
              </div>
            </div>
          ) : null}
        </div>
      ))}

      {current && currentSize ? (
        <div
          data-lenis-prevent
          className="lightbox page-transition"
          role="dialog"
          aria-modal="true"
          aria-label="Imagem ampliada"
          onClick={close}
        >
          <div className="flex h-full w-full flex-col" onClick={(event) => event.stopPropagation()}>
            <div className="flex items-center justify-between px-5 py-4 sm:px-8">
              <p className="text-[13px] font-medium text-white/55">
                {(index ?? 0) + 1} / {images.length}
              </p>
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                className="flex h-10 w-10 items-center justify-center text-white/70 transition-colors hover:text-white"
                aria-label="Fechar imagem"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>

            <div
              className="relative flex flex-1 items-center justify-center px-4 pb-4 sm:px-16"
              onTouchStart={(event) => (touchX.current = event.touches[0].clientX)}
              onTouchEnd={(event) => {
                if (touchX.current === null) return;
                const delta = event.changedTouches[0].clientX - touchX.current;
                touchX.current = null;
                if (Math.abs(delta) > 50) (delta < 0 ? next : prev)();
              }}
            >
              <button
                type="button"
                onClick={prev}
                className="absolute left-0 z-10 hidden h-full w-16 items-center justify-center text-white/60 transition-colors hover:text-white sm:flex"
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
                className="lb-image max-h-[76svh] w-auto max-w-full object-contain sm:max-h-[80svh]"
              />

              <button
                type="button"
                onClick={next}
                className="absolute right-0 z-10 hidden h-full w-16 items-center justify-center text-white/60 transition-colors hover:text-white sm:flex"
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
