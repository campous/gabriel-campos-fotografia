import type { Metadata } from "next";
import Image from "next/image";
import { site } from "@/config/site";
import { PageHero } from "@/components/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Cta } from "@/components/ui/Cta";
import { CtaBand } from "@/components/home/CtaBand";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Sobre mim",
  description:
    "Conheça Gabriel Campos, fotógrafo dedicado a transformar momentos reais em memórias que permanecem.",
  alternates: { canonical: "/sobre" },
};

const expectations = [
  "Uma conversa antes do registro, para entender o que importa para você.",
  "Presença discreta durante o evento, sem interromper o que está acontecendo.",
  "Seleção e tratamento cuidadosos das imagens que serão entregues.",
];

export default function AboutPage() {
  return (
    <>
      <main className="page-enter">
        <PageHero
          eyebrow="Sobre mim"
          title="Quem está por trás da câmera."
          description="Fotografia para mim é presença. É perceber o que acontece entre uma pose e outra — e guardar isso."
        />

        <section className="bg-bg py-16 lg:py-24">
          <Container>
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
              <Reveal className="lg:col-span-5">
                <figure className="lg:sticky lg:top-10">
                  <div className="relative aspect-[4/5] overflow-hidden bg-surface">
                    <Image
                      src={site.about.image}
                      alt={site.about.imageAlt}
                      fill
                      priority
                      sizes="(max-width: 1023px) 100vw, 40vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="mt-4 flex items-center justify-between text-[10px] uppercase tracking-[0.24em] text-dim">
                    <span>Gabriel Campos</span>
                    <span>Fotógrafo</span>
                  </figcaption>
                </figure>
              </Reveal>

              <div className="lg:col-span-6 lg:col-start-7">
                <Reveal>
                  <p className="font-display text-3xl leading-snug text-ink sm:text-[2.6rem]">
                    “Muito além de fotografias,
                    <br />
                    <span className="italic text-white/65">
                      histórias que merecem ser lembradas.”
                    </span>
                  </p>
                </Reveal>

                <div className="mt-10 space-y-6 text-[15px] leading-[1.85] text-muted sm:text-base">
                  {site.about.paragraphs.map((paragraph, index) => (
                    <Reveal key={index} delay={index * 70}>
                      <p>{paragraph}</p>
                    </Reveal>
                  ))}
                </div>

                <Reveal className="mt-12">
                  <div className="border-t border-line pt-8">
                    <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-dim">
                      O que você pode esperar
                    </p>
                    <ul className="mt-5 space-y-4">
                      {expectations.map((item) => (
                        <li key={item} className="flex gap-4 text-[14px] leading-relaxed text-white/65">
                          <span
                            aria-hidden="true"
                            className="mt-2.5 h-px w-6 shrink-0 bg-white/25"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>

                <Reveal className="mt-10">
                  <Cta href="/contato" withArrow>
                    Solicitar orçamento
                  </Cta>
                </Reveal>
              </div>
            </div>
          </Container>
        </section>

        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
