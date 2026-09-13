"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { portfolioCategories, portfolioImages, imagesByCategory, getCategoryLabel, type PortfolioCategoryId } from "@/data/portfolio";
import { site } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ProtectedImage } from "@/components/ProtectedImage";
import { CloseIcon, ChevronLeft, ChevronRight } from "@/components/icons";

type CategoryFilter = "todos" | PortfolioCategoryId;

const COL_CLASS: Record<number, string> = { 1: "col-span-1", 2: "col-span-2" };
const MOBILE_COL_CLASS: Record<number, string> = {
  1: "max-md:col-span-1",
  2: "max-md:col-span-2",
};
const ROW_CLASS: Record<number, string> = { 1: "row-span-1", 2: "row-span-2", 3: "row-span-3" };
const MOBILE_ROW_CLASS: Record<number, string> = {
  1: "max-md:row-span-1",
  2: "max-md:row-span-2",
  3: "max-md:row-span-3",
};

function imageSizes(cols?: number) {
  return cols === 2 ? "(max-width: 767px) 100vw, 50vw" : "(max-width: 767px) 50vw, 25vw";
}

export function PortfolioSection() {
  const [category, setCategory] = useState<CategoryFilter>("todos");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleImages = useMemo(
    () =>
      category === "todos"
        ? portfolioImages
        : imagesByCategory(category),
    [category]
  );

  const currentImage =
    lightboxIndex !== null ? visibleImages[lightboxIndex] : undefined;

  const goPrevious = useCallback(() => {
    setLightboxIndex((current) =>
      current === null ? current : (current - 1 + visibleImages.length) % visibleImages.length
    );
  }, [visibleImages.length]);

  const goNext = useCallback(() => {
    setLightboxIndex((current) =>
      current === null ? current : (current + 1) % visibleImages.length
    );
  }, [visibleImages.length]);

  useEffect(() => {
    document.body.style.overflow = lightboxIndex !== null ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightboxIndex]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightboxIndex(null);
      if (event.key === "ArrowLeft") goPrevious();
      if (event.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, goPrevious, goNext]);

  const touchStartX = useRef<number | null>(null);

  const onTouchStart = (event: React.TouchEvent) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const onTouchEnd = (event: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 48) {
      if (delta < 0) goNext();
      else goPrevious();
    }
  };

  return (
    <section id="portfolio" className="bg-cream py-24 lg:py-36">
      <Container>
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow={site.portfolio.eyebrow}
              headline={site.portfolio.headline}
              support={site.portfolio.support}
            />
            <p className="shrink-0 text-[11px] uppercase tracking-[0.24em] text-ash">
              {String(visibleImages.length).padStart(2, "0")} fotografias
            </p>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div
            role="tablist"
            aria-label="Categorias do portfólio"
            className="no-scrollbar mt-10 flex gap-2 overflow-x-auto pb-1 lg:mt-12"
          >
            <button
              type="button"
              role="tab"
              aria-selected={category === "todos"}
              onClick={() => setCategory("todos")}
              className={`shrink-0 rounded-full border px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 ${
                category === "todos"
                  ? "border-ink bg-ink text-white"
                  : "border-neutral-300 bg-transparent text-neutral-600 hover:border-ink hover:text-ink"
              }`}
            >
              Todos
            </button>
            {portfolioCategories.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={category === item.id}
                onClick={() => setCategory(item.id)}
                className={`shrink-0 rounded-full border px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 ${
                  category === item.id
                    ? "border-ink bg-ink text-white"
                    : "border-neutral-300 bg-transparent text-neutral-600 hover:border-ink hover:text-ink"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div
          key={category}
          className="mt-10 grid grid-cols-2 auto-rows-[110px] gap-2 sm:auto-rows-[140px] md:mt-12 md:grid-cols-4 md:gap-3 lg:auto-rows-[160px]"
        >
          {visibleImages.map((image, index) => {
            const cols = image.cols ?? 1;
            const rows = image.rows ?? 1;
            const mobileCols = image.mobileCols ?? Math.min(cols, 2);
            const mobileRows = image.mobileRows ?? Math.max(rows, mobileCols === 2 ? 2 : 1);
            return (
              <button
                key={image.id}
                type="button"
                onClick={() => setLightboxIndex(visibleImages.indexOf(image))}
                aria-label={`Abrir fotografia: ${image.alt}`}
                style={{ animationDelay: `${Math.min(index, 12) * 40}ms` }}
                className={`group grid-item-in relative overflow-hidden bg-bone focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-700 ${COL_CLASS[cols]} ${ROW_CLASS[rows]} ${MOBILE_COL_CLASS[mobileCols]} ${MOBILE_ROW_CLASS[mobileRows]}`}
              >
                <ProtectedImage
                  src={image.src}
                  alt={image.alt}
                  watermark={image.watermark}
                  fill
                  sizes={imageSizes(cols)}
                  className="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 border border-white/0 transition-colors duration-500 group-hover:border-white/40"
                />
              </button>
            );
          })}
        </div>
      </Container>

      {currentImage && lightboxIndex !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Visualizador de fotografias — ${visibleImages.length} fotografias`}
          className="fixed inset-0 z-[70] flex flex-col bg-black/95"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="mx-auto flex w-full max-w-[1400px] flex-1 items-center px-2 sm:px-6"
            onClick={(event) => event.stopPropagation()}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <div className="relative h-full w-full py-4 sm:py-8">
              <figure className="relative h-full w-full">
                <ProtectedImage
                  src={currentImage.src}
                  alt={currentImage.alt}
                  fit="contain"
                  fill
                  sizes="(max-width: 767px) 94vw, 80vw"
                />
              </figure>
            </div>
          </div>

          <div
            className="mx-auto flex w-full max-w-[1400px] items-start justify-between gap-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] px-5 sm:px-6"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="min-w-0">
              <p className="text-[10px] uppercase tracking-[0.24em] text-white/50">
                {getCategoryLabel(currentImage.category)}
              </p>
              {currentImage.title ? (
                <p className="mt-1 truncate font-display text-xl italic text-white">
                  {currentImage.title}
                </p>
              ) : null}
              <p className="mt-0.5 text-[11px] tracking-[0.18em] text-white/50">
                {lightboxIndex + 1} / {visibleImages.length}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={goPrevious}
                aria-label="Fotografia anterior"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-white hover:bg-white/10"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Próxima fotografia"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-white hover:bg-white/10"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Fechar visualizador"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-white hover:bg-white/10"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}