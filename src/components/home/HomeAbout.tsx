"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { site } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ProtectedImage } from "@/components/ProtectedImage";
import { Parallax } from "@/components/Parallax";
import { Cta } from "@/components/ui/Cta";
import { Eyebrow } from "@/components/ui/Eyebrow";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const principles = [
  {
    title: "Olhar atento",
    text: "Os detalhes que passam rápido são os que mais contam a história.",
  },
  {
    title: "Direção leve",
    text: "Sem poses forçadas. Um acompanhamento próximo, no seu tempo.",
  },
  {
    title: "Entrega cuidada",
    text: "Imagens selecionadas e tratadas para permanecerem por anos.",
  },
];

export function HomeAbout() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
          once: true,
        },
      });

      // Image entrance with scale
      timeline.from(
        "[data-about-image]",
        {
          opacity: 0,
          scale: 0.94,
          duration: 0.9,
          ease: "power2.out",
        },
        0
      );

      // Eyebrow
      timeline.from(
        "[data-about-eyebrow]",
        {
          opacity: 0,
          y: 16,
          duration: 0.7,
          ease: "power3.out",
        },
        0.1
      );

      // Headline
      timeline.from(
        "[data-about-headline]",
        {
          opacity: 0,
          y: 24,
          duration: 0.85,
          ease: "power3.out",
        },
        0.2
      );

      // Paragraphs with stagger
      timeline.from(
        "[data-about-text]",
        {
          opacity: 0,
          y: 12,
          duration: 0.75,
          ease: "power2.out",
          stagger: 0.1,
        },
        0.3
      );

      // Principles with sophisticated entrance
      timeline.from(
        "[data-principle]",
        {
          opacity: 0,
          x: -20,
          duration: 0.7,
          ease: "power2.out",
          stagger: 0.12,
        },
        0.5
      );

      // CTA button
      timeline.from(
        "[data-about-cta]",
        {
          opacity: 0,
          y: 8,
          duration: 0.6,
          ease: "power2.out",
        },
        0.75
      );
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="bg-[#0a0a0a] py-20 lg:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12 xl:gap-20">
          {/* Image with enhanced animations */}
          <div data-about-image className="lg:col-span-5">
            <Reveal variant="media">
              <figure className="relative">
                <div className="relative aspect-[4/5] overflow-hidden bg-surface">
                  <Parallax strength={9}>
                    <ProtectedImage
                      src={site.about.image}
                      alt={site.about.imageAlt}
                      fill
                      sizes="(max-width: 1023px) 100vw, 40vw"
                      className="object-cover object-[50%_35%] transition-transform duration-700"
                    />
                  </Parallax>
                </div>
                <figcaption className="mt-4 flex items-center justify-between text-[9px] uppercase tracking-[0.24em] text-white/35">
                  <span>Gabriel Campos</span>
                  <span>Fotógrafo</span>
                </figcaption>
              </figure>
            </Reveal>
          </div>

          {/* Text content with animations */}
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal>
              <div data-about-eyebrow>
                <Eyebrow>Sobre mim</Eyebrow>
              </div>

              <h2
                data-about-headline
                className="mt-6 font-display text-[clamp(2.4rem,4.8vw,4rem)] leading-[0.98] font-medium tracking-[-0.045em] text-ink"
              >
                Mais do que registrar,
                <br />
                <span className="text-white/35">estar presente.</span>
              </h2>

              <div className="mt-8 space-y-5 text-[14px] leading-[1.9] text-muted">
                <p data-about-text>
                  Cada trabalho começa com uma conversa. Entender o que importa
                  para você é o que permite registrar o dia com naturalidade, sem
                  interromper o que está acontecendo.
                </p>
                <p data-about-text>
                  O resultado são imagens que carregam a atmosfera do momento —
                  não apenas o que aconteceu, mas como aconteceu.
                </p>
              </div>
            </Reveal>

            {/* Principles with refined styling */}
            <div className="mt-11 space-y-0">
              {principles.map((item, index) => (
                <div
                  key={item.title}
                  data-principle
                  className="group flex gap-5 border-t border-white/[0.08] py-5 transition-all duration-300 hover:border-white/[0.15]"
                >
                  <span className="pt-1 text-[9px] font-medium tracking-[0.2em] text-white/25 transition-colors duration-300 group-hover:text-white/45">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="font-display text-[17px] font-medium tracking-[-0.01em] text-ink transition-colors duration-300 group-hover:text-white">
                      {item.title}
                    </p>
                    <p className="mt-1.5 max-w-sm text-[12px] leading-relaxed text-white/45 transition-colors duration-300 group-hover:text-white/55">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA with animation */}
            <div data-about-cta className="mt-9">
              <Cta href="/sobre" variant="outline" withArrow>
                Conheça minha história
              </Cta>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
