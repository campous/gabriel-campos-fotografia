import Image from "next/image";

type HeroSlide = {
  src: string;
  alt: string;
  position?: string;
};

const SLIDE_INTERVAL = 6000;

export function HeroBackground({ slides }: { slides: readonly HeroSlide[] }) {
  const cycle = slides.length * SLIDE_INTERVAL;

  return (
    <div aria-hidden="true" className="absolute inset-0">
      {slides.map((slide, index) => (
        <div
          key={slide.src}
          className="hero-slide"
          style={{
            animationDuration: `${cycle}ms`,
            animationDelay: `${-index * SLIDE_INTERVAL}ms`,
          }}
        >
          <div className="hero-zoom relative h-full w-full">
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={index === 0}
              loading="eager"
              decoding="async"
              sizes="100vw"
              quality={85}
              className="object-cover"
              style={{ objectPosition: slide.position ?? "50% 40%" }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}