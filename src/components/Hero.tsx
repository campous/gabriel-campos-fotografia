import { site } from "@/config/site";
import { whatsappLink } from "@/lib/whatsapp";
import { Cta } from "@/components/ui/Cta";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Container } from "@/components/ui/Container";
import Image from "next/image";

export function Hero() {
  return (
    <section id="inicio" className="relative min-h-[100svh] overflow-hidden bg-ink">
      <Image
        src={site.hero.image}
        alt="Fotografia profissional de casamento — Gabriel Campos Fotografia"
        fill
        fetchPriority="high"
        loading="eager"
        decoding="async"
        sizes="100vw"
        className="object-cover"
        style={{ objectPosition: "50% 40%" }}
      />

      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(125deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.55) 48%, rgba(0,0,0,0.12) 100%)",
        }}
      />

      <Container className="relative z-10 flex h-full min-h-[100svh] flex-col justify-center pb-28 pt-32">
        <div className="max-w-2xl">
          <div className="hero-in" style={{ animationDelay: "0ms" }}>
            <Eyebrow dark>Fotografia profissional</Eyebrow>
          </div>

          <h1
            className="hero-in mt-6 font-display text-6xl leading-[1.02] font-medium tracking-[-0.01em] text-white sm:text-7xl lg:text-8xl"
            style={{ animationDelay: "120ms" }}
          >
            {site.brand.name}
          </h1>

          <p
            className="hero-in mt-4 text-[11px] font-semibold uppercase tracking-[0.42em] text-white/75 sm:text-sm"
            style={{ animationDelay: "200ms" }}
          >
            {site.brand.suffix}
          </p>

          <p
            className="hero-in mt-8 max-w-lg font-display text-2xl italic leading-snug text-white/95 sm:text-3xl"
            style={{ animationDelay: "280ms" }}
          >
            {site.brand.tagline}
          </p>

          <p
            className="hero-in mt-5 max-w-md text-[15px] leading-relaxed text-white/70 sm:text-base"
            style={{ animationDelay: "340ms" }}
          >
            {site.hero.support}
          </p>

          <div
            className="hero-in mt-10 flex flex-col gap-4 sm:flex-row sm:gap-5"
            style={{ animationDelay: "420ms" }}
          >
            <Cta href="#portfolio" variant="light" withArrow>
              {site.hero.primaryCta}
            </Cta>
            <Cta
              href={whatsappLink(site.whatsapp.messages.geral)}
              variant="outlineLight"
              target="_blank"
              rel="noopener noreferrer"
            >
              {site.hero.secondaryCta}
            </Cta>
          </div>
        </div>
      </Container>
    </section>
  );
}