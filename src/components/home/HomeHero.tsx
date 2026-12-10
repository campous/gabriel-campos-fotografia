"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { site } from "@/config/site";
import { EdArrow } from "@/components/ui/EdArrow";

gsap.registerPlugin(ScrollTrigger);

/** Fotos do próprio portfólio que abrem o site (todas em assets/web). */
const heroPhotos = {
  main: {
    src: "/images/web/casamento/01072026-IMG_2600.jpg",
    alt: "Noivos rindo abraçados no dia do casamento",
    caption: "Casamento",
  },
  second: {
    src: "/images/web/ensaios/WhatsApp-Image-2026-09-12-at-124303.jpg",
    alt: "Retrato entre folhagens em ensaio fotográfico",
    caption: "Ensaio",
  },
  detail: {
    src: "/images/web/casamento/11.png",
    alt: "Mãos dos noivos com as alianças, em preto e branco",
  },
};

const categoryNames: Record<string, string> = {
  casamentos: "casamentos",
  aniversarios: "aniversários",
  ensaios: "ensaios",
};

/** Quebra uma palavra em letras para a entrada do nome. */
function Letters({ word }: { word: string }) {
  return (
    <span aria-hidden="true" className="inline-block whitespace-nowrap">
      {word.split("").map((char, index) => (
        <span key={index} className="inline-block" data-hero-char>
          {char}
        </span>
      ))}
    </span>
  );
}

export function HomeHero({ categories }: { categories: { slug: string; label: string }[] }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      // Com a máscara fechada o navegador às vezes pinta 1px da foto (uma linha):
      // as fotos ficam invisíveis até a máscara começar a abrir.
      gsap.set("[data-hero-mask]", { autoAlpha: 0 });
      // Cada foto abre por uma máscara, em ritmos diferentes, como cópias saindo do papel.
      tl.fromTo(
        "[data-hero-mask='main']",
        { clipPath: "inset(100% 0% 0% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6, ease: "expo.inOut" },
        0
      )
        .from("[data-hero-mask='main'] img", { scale: 1.25, duration: 2.4 }, 0)
        .fromTo(
          "[data-hero-mask='second']",
          { clipPath: "inset(0% 0% 0% 100%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "expo.inOut" },
          0.55
        )
        .from("[data-hero-mask='second'] img", { scale: 1.3, duration: 2 }, 0.55)
        .fromTo(
          "[data-hero-mask='detail']",
          { clipPath: "inset(0% 0% 100% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "expo.inOut" },
          0.9
        )
        .set("[data-hero-mask='main']", { autoAlpha: 1 }, 0.08)
        .set("[data-hero-mask='second']", { autoAlpha: 1 }, 0.63)
        .set("[data-hero-mask='detail']", { autoAlpha: 1 }, 0.98)
        .from("[data-hero-line='1'] [data-hero-char]", { yPercent: 115, duration: 1.2, stagger: 0.05 }, 0.45)
        .from("[data-hero-line='2'] [data-hero-char]", { yPercent: 115, duration: 1.2, stagger: 0.05 }, 0.7)
        .from("[data-hero-script]", { opacity: 0, x: -24, duration: 1.4 }, 1.3)
        .from("[data-hero-fade]", { opacity: 0, y: 16, duration: 1, stagger: 0.08 }, 1.1);

      // Na rolagem, cada camada anda numa velocidade: profundidade de revista folheada.
      const layers: [string, number][] = [
        ["[data-hero-depth='second']", -90],
        ["[data-hero-depth='detail']", -170],
        ["[data-hero-depth='title']", -50],
      ];
      for (const [selector, distance] of layers) {
        gsap.to(selector, {
          y: distance,
          ease: "none",
          scrollTrigger: { trigger: element, start: "top top", end: "bottom top", scrub: 0.8 },
        });
      }
    }, element);

    return () => ctx.revert();
  }, []);

  const linked = categories.filter((category) => categoryNames[category.slug]);

  return (
    <section ref={root} className="relative overflow-hidden bg-bg pb-24 pt-24 lg:pb-32 lg:pt-28">
      <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-x-4 px-5 sm:px-8 lg:gap-x-6 lg:px-12">
        {/* Nome: no celular vem primeiro; no desktop ocupa a coluna da direita */}
        <div className="col-span-12 lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:pt-6" data-hero-depth="title">
          <h1 aria-label={site.hero.name} className="ed-title text-center text-ink lg:text-left">
            <span
              className="ed-caps block overflow-hidden pb-[0.04em] text-[clamp(4.4rem,18vw,11.5rem)]"
              data-hero-line="1"
            >
              <Letters word="Gabriel" />
            </span>
            <span
              className="ed-italic block overflow-hidden pb-[0.12em] text-[clamp(4.4rem,18vw,11.5rem)] text-rock lg:pl-[20%]"
              data-hero-line="2"
            >
              <Letters word="Campos" />
            </span>
          </h1>
          <p
            aria-hidden="true"
            className="ed-script -mt-4 -rotate-[6deg] text-center lg:ml-[6%] lg:text-left text-[clamp(2.8rem,9vw,4.6rem)] text-white/90 lg:-mt-8"
            data-hero-script
          >
            fotógrafo
          </p>
        </div>

        {/* Composição de fotos sobrepostas */}
        <div className="relative col-span-12 mt-8 lg:col-span-6 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:mt-0">
          <figure className="relative mx-auto w-[74%] sm:mx-0 sm:w-[68%] lg:w-[82%]">
            <div className="relative aspect-[4/5] overflow-hidden bg-surface" data-hero-mask="main">
              <Image
                src={heroPhotos.main.src}
                alt={heroPhotos.main.alt}
                fill
                priority
                sizes="(max-width: 639px) 74vw, (max-width: 1023px) 68vw, 42vw"
                quality={85}
                className="object-cover object-[50%_30%]"
              />
            </div>
            <figcaption className="ed-label mt-3 text-white/55" data-hero-fade>
              {heroPhotos.main.caption}
            </figcaption>
          </figure>

          <figure
            className="absolute -bottom-28 right-0 w-[34%] sm:-bottom-12 sm:w-[38%] lg:-bottom-24 lg:right-[-4%] lg:w-[42%]"
            data-hero-depth="second"
          >
            <div className="relative aspect-[3/4] overflow-hidden bg-surface" data-hero-mask="second">
              <Image
                src={heroPhotos.second.src}
                alt={heroPhotos.second.alt}
                fill
                sizes="(max-width: 1023px) 46vw, 20vw"
                quality={82}
                className="object-cover"
              />
            </div>
            <figcaption className="ed-label mt-3 text-right text-white/55" data-hero-fade>
              {heroPhotos.second.caption}
            </figcaption>
          </figure>
        </div>

        {/* Texto curto, links e detalhe */}
        <div className="relative col-span-12 mt-36 sm:mt-28 grid grid-cols-12 gap-x-4 lg:col-span-6 lg:col-start-7 lg:row-start-2 lg:mt-12 lg:gap-x-6">
          <div className="col-span-12 sm:col-span-7 lg:pl-14" data-hero-fade>
            <p className="max-w-[26rem] text-[16px] leading-[1.7] text-white/80">
              {site.hero.support}{" "}
              {linked.map((category, index) => (
                <span key={category.slug}>
                  <Link
                    href={`/portfolio/${category.slug}`}
                    className="text-white underline decoration-white/30 underline-offset-[5px] transition-colors duration-300 hover:decoration-rock"
                  >
                    {categoryNames[category.slug]}
                  </Link>
                  {index < linked.length - 2 ? ", " : index === linked.length - 2 ? " e " : "."}
                </span>
              ))}
            </p>
            <div className="mt-9 flex flex-col items-start gap-5">
              <Link href="/portfolio" className="ed-link text-white">
                {site.hero.primaryCta}
                <EdArrow />
              </Link>
              <Link href="/contato" className="ed-link text-white/70 hover:text-white">
                {site.hero.secondaryCta}
                <EdArrow />
              </Link>
            </div>
          </div>

          <figure className="col-span-5 col-start-8 hidden sm:block lg:-mt-20" data-hero-depth="detail">
            <div className="relative aspect-[4/5] overflow-hidden bg-surface" data-hero-mask="detail">
              <Image
                src={heroPhotos.detail.src}
                alt={heroPhotos.detail.alt}
                fill
                sizes="18vw"
                className="object-cover"
              />
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
