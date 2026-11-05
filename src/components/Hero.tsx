"use client";

import { useEffect, useState } from "react";
import { site } from "@/config/site";
import { whatsappLink } from "@/lib/whatsapp";
import { Cta } from "@/components/ui/Cta";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Container } from "@/components/ui/Container";
import { HeroBackground } from "@/components/HeroBackground";

export function Hero() {
  const [offset, setOffset] = useState(0);
  const [viewport, setViewport] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      const y = Math.min(window.scrollY, window.innerHeight * 0.9);
      setOffset(y * 0.22);
      setViewport(window.innerHeight);
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    frame = requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const fade = viewport ? Math.max(0, 1 - offset / (viewport * 0.55)) : 1;

  return (
    <section id="inicio" className="relative min-h-[100svh] overflow-hidden bg-[#0a0a0b]">
      <HeroBackground slides={site.hero.images} />

      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(125deg, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.55) 45%, rgba(0,0,0,0.18) 100%), radial-gradient(120% 110% at 50% 40%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.45) 78%, rgba(0,0,0,0.85) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-b from-transparent to-paper"
      />

      <Container
        className="relative z-10 flex h-full min-h-[100svh] flex-col justify-center pb-32 pt-32"
      >
        <div
          className="max-w-2xl transition-transform duration-200 ease-out will-change-transform"
          style={{
            transform: `translateY(${offset}px)`,
            opacity: fade,
          }}
        >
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

      <div
        aria-hidden="true"
        className="absolute bottom-8 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-3 sm:flex"
      >
        <span className="text-[9px] font-medium uppercase tracking-[0.4em] text-white/50">
          Role para explorar
        </span>
        <span className="block h-14 w-px overflow-hidden bg-white/15">
          <span className="scroll-cue-line block h-full w-full bg-white/80" />
        </span>
      </div>
    </section>
  );
}