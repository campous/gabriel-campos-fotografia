"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";

interface CarouselImage {
  src: string;
  alt: string;
}

export function HorizontalCarousel({ images }: { images: CarouselImage[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const itemsPerView = 3;
  const totalSlides = Math.ceil(images.length / itemsPerView);

  useEffect(() => {
    if (images.length === 0 || totalSlides <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % totalSlides);
    }, 1000); // 1 segundo parado

    return () => clearInterval(interval);
  }, [images.length, totalSlides]);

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

  if (images.length === 0) return null;

  return (
    <section className="bg-bg py-12 overflow-hidden lg:py-16">
      <div className="relative">
        <div className="overflow-hidden">
          <div
            ref={containerRef}
            className="flex gap-4 sm:gap-5 lg:gap-6 transition-transform"
            style={{ width: `${totalSlides * 100}%` }}
          >
            {/* Generate slides with 3 items each */}
            {Array.from({ length: totalSlides }).map((_, slideIndex) => (
              <div
                key={slideIndex}
                className="flex gap-4 sm:gap-5 lg:gap-6 w-full flex-shrink-0 px-5 sm:px-8 lg:px-16 xl:px-20"
                style={{ width: `${100 / totalSlides}%` }}
              >
                {Array.from({ length: itemsPerView }).map((_, itemIndex) => {
                  const imageIndex = slideIndex * itemsPerView + itemIndex;
                  const image = images[imageIndex];

                  if (!image) return null;

                  return (
                    <div
                      key={`${slideIndex}-${itemIndex}`}
                      className="relative w-full aspect-[3/4] overflow-hidden bg-surface flex-1"
                    >
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 hover:scale-105"
                        quality={80}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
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
                onClick={() => setCurrentIndex(index)}
                aria-label={`Ir para slide ${index + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  index === currentIndex ? "w-6 bg-ink" : "w-1.5 bg-white/20"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
