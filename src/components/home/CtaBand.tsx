"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { site } from "@/config/site";
import { whatsappLink } from "@/lib/whatsapp";
import { Container } from "@/components/ui/Container";
import { Cta } from "@/components/ui/Cta";
import { Reveal } from "@/components/ui/Reveal";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function CtaBand() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 65%",
          once: true,
        },
      });

      // Eyebrow entrance
      timeline.from(
        "[data-cta-eyebrow]",
        {
          opacity: 0,
          y: 12,
          duration: 0.6,
          ease: "power3.out",
        },
        0
      );

      // Headline lines entrance
      timeline.from(
        "[data-cta-headline]",
        {
          opacity: 0,
          y: 28,
          duration: 0.8,
          ease: "power3.out",
        },
        0.1
      );

      // Support text
      timeline.from(
        "[data-cta-support]",
        {
          opacity: 0,
          y: 16,
          duration: 0.75,
          ease: "power2.out",
        },
        0.2
      );

      // CTA buttons with stagger
      timeline.from(
        "[data-cta-button]",
        {
          opacity: 0,
          y: 12,
          duration: 0.7,
          ease: "power2.out",
          stagger: 0.12,
        },
        0.35
      );

      // Background accent animation (optional glow effect)
      timeline.from(
        "[data-cta-accent]",
        {
          opacity: 0,
          scale: 0.8,
          duration: 1,
          ease: "power2.out",
        },
        0
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-t border-line bg-bg py-20 lg:py-28"
    >
      {/* Subtle background gradient accent */}
      <div
        data-cta-accent
        className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-gradient-to-br from-white/[0.03] to-transparent blur-3xl pointer-events-none"
      />

      <Container className="relative">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            {/* Left column - Headline */}
            <div className="lg:col-span-8">
              <p
                data-cta-eyebrow
                className="text-[9px] font-medium uppercase tracking-[0.34em] text-white/35 transition-colors duration-500 hover:text-white/50"
              >
                Vamos conversar
              </p>

              <h2
                data-cta-headline
                className="mt-6 font-display text-[clamp(2.6rem,6.4vw,5.6rem)] leading-[0.9] font-medium tracking-[-0.055em] text-ink"
              >
                O seu momento merece
                <br />
                <span className="text-white/30 transition-colors duration-500">
                  ser lembrado.
                </span>
              </h2>
            </div>

            {/* Right column - Support text and CTAs */}
            <div className="lg:col-span-4">
              <p
                data-cta-support
                className="max-w-sm text-[13px] leading-[1.85] text-muted transition-colors duration-500 hover:text-white/70"
              >
                Conte o que você está planejando. Eu respondo com atenção aos
                detalhes e ao que faz sentido para você.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <div data-cta-button>
                  <Cta href="/contato" withArrow>
                    Solicitar orçamento
                  </Cta>
                </div>

                <div data-cta-button>
                  <Cta
                    href={whatsappLink(site.whatsapp.messages.geral)}
                    variant="outline"
                    target="_blank"
                  >
                    WhatsApp
                  </Cta>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
