"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { site } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Parallax } from "@/components/Parallax";
import { ProtectedImage } from "@/components/ProtectedImage";
import { SplitTitle } from "@/components/ui/SplitTitle";
import { EdArrow } from "@/components/ui/EdArrow";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Detalhes do próprio portfólio que acompanham o retrato. */
const details = [
  { src: "/images/web/casamento/2.png", alt: "Alianças dentro da caixa, em preto e branco" },
  { src: "/images/web/9.png", alt: "Casal caminhando entre coqueiros, em preto e branco" },
];

export function HomeAbout() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      // Os detalhes sobem mais rápido que o retrato: camadas de uma página de revista.
      gsap.utils.toArray<HTMLElement>("[data-about-float]").forEach((element, index) => {
        gsap.to(element, {
          y: index === 0 ? -110 : -60,
          ease: "none",
          scrollTrigger: { trigger: sectionRef.current, start: "top bottom", end: "bottom top", scrub: 0.8 },
        });
      });
      // A assinatura é "escrita" da esquerda para a direita.
      gsap.fromTo(
        "[data-signature]",
        { clipPath: "inset(0 100% 0 0)" },
        {
          clipPath: "inset(0 0% 0 0)",
          duration: 2.2,
          ease: "power2.inOut",
          scrollTrigger: { trigger: "[data-signature]", start: "top 85%", once: true },
        }
      );
    },
    { scope: sectionRef }
  );

  const [first, second, third] = site.about.paragraphs;

  return (
    <section ref={sectionRef} className="section-light relative overflow-hidden py-24 lg:py-36">
      <Container>
        <div className="grid grid-cols-12 gap-x-4 lg:gap-x-6">
          {/* Retrato com detalhes sobrepostos */}
          <div className="relative col-span-12 lg:col-span-5">
            <Reveal variant="media" className="w-[78%] lg:w-full">
              <div className="relative aspect-[4/5] overflow-hidden bg-[#e7dfcc]">
                <Parallax strength={8}>
                  <ProtectedImage
                    src={site.about.image}
                    alt={site.about.imageAlt}
                    fill
                    sizes="(max-width: 1023px) 80vw, 40vw"
                    className="object-cover object-[50%_30%]"
                  />
                </Parallax>
              </div>
            </Reveal>

            <div
              data-about-float
              className="absolute -top-[8%] right-0 w-[36%] lg:-right-[22%] lg:top-[3%] lg:w-[42%]"
            >
              <Reveal variant="media" delay={200}>
                <div className="relative aspect-[3/4] overflow-hidden">
                  <ProtectedImage src={details[0].src} alt={details[0].alt} fill sizes="(max-width: 1023px) 40vw, 18vw" />
                </div>
              </Reveal>
            </div>

            <div
              data-about-float
              className="absolute -bottom-16 right-[4%] w-[42%] lg:-bottom-20 lg:-right-[8%] lg:w-[50%]"
            >
              <Reveal variant="media" delay={350}>
                <div className="relative aspect-[4/5] overflow-hidden">
                  <ProtectedImage src={details[1].src} alt={details[1].alt} fill sizes="(max-width: 1023px) 46vw, 20vw" />
                </div>
              </Reveal>
            </div>
          </div>

          {/* Apresentação */}
          <div className="col-span-12 mt-28 lg:col-span-6 lg:col-start-7 lg:mt-6">
            <p className="ed-label text-venice">Sobre mim</p>
            <SplitTitle
              text="Prazer, eu sou o Gabriel."
              italicFrom={1}
              className="ed-title ed-caps mt-6 text-[clamp(3.2rem,7vw,6.6rem)] text-abyss"
            />

            <div className="mt-10 grid gap-6 text-[16px] leading-[1.75] text-abyss/80 sm:grid-cols-2 sm:gap-10">
              <p>{first}</p>
              <p>{second}</p>
              <p className="sm:col-span-2 sm:max-w-[34rem] font-display text-[clamp(1.6rem,2.6vw,2.2rem)] italic leading-[1.2] text-abyss">
                {third}
              </p>
            </div>

            <div className="mt-12 flex flex-wrap items-end justify-between gap-8">
              <p
                data-signature
                aria-label="Assinatura: Gabriel Campos"
                className="ed-script -rotate-[4deg] text-[clamp(3.6rem,7vw,5.6rem)] text-venice"
              >
                Gabriel Campos
              </p>
              <Link href="/sobre" className="ed-link text-abyss">
                Minha história
                <EdArrow />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
