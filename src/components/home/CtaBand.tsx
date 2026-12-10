"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { site } from "@/config/site";
import { whatsappLink } from "@/lib/whatsapp";
import { Container } from "@/components/ui/Container";
import Link from "next/link";
import { EdArrow } from "@/components/ui/EdArrow";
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
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-rock py-20 text-abyss lg:py-28"
    >
      <Container className="relative">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            {/* Left column - Headline */}
            <div className="lg:col-span-8">
              <h2
                data-cta-headline
                className="ed-title ed-caps text-[clamp(3.2rem,8.5vw,8rem)] text-abyss"
              >
                Tem uma data <span className="ed-italic text-venice">marcada?</span>
              </h2>
            </div>

            {/* Right column - Support text and CTAs */}
            <div className="lg:col-span-4">
              <p
                data-cta-support
                className="max-w-sm text-[16px] leading-[1.7] text-abyss/85"
              >
                Me conte o que é, quando e onde. Respondo pelo WhatsApp com
                valores e disponibilidade.
              </p>

              <div className="mt-9 flex flex-col items-start gap-5">
                <div data-cta-button>
                  <Link href="/contato" className="ed-link text-abyss">
                    Pedir orçamento
                    <EdArrow />
                  </Link>
                </div>
                <div data-cta-button>
                  <a
                    href={whatsappLink(site.whatsapp.messages.geral)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ed-link text-abyss/75 hover:text-abyss"
                  >
                    Chamar no WhatsApp
                    <EdArrow />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
