import type { Metadata } from "next";
import Image from "next/image";
import { site } from "@/config/site";
import { PageHero } from "@/components/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import Link from "next/link";
import { EdArrow } from "@/components/ui/EdArrow";
import { SplitTitle } from "@/components/ui/SplitTitle";
import { Parallax } from "@/components/Parallax";
import { CtaBand } from "@/components/home/CtaBand";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Sobre mim",
  description:
    "Gabriel Campos, 20 anos, fotógrafo em Nossa Senhora do Socorro, Sergipe. Fotografa casamentos, aniversários e ensaios desde março de 2026.",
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
      <main>
        <PageHero
          eyebrow="Sobre mim"
          title="Sobre mim"
          italicFrom={1}
          description="Conheça um pouco de mim, Gabriel Campos!"
        />

        <section className="bg-bg py-20 lg:py-32">
          <Container>
            <div className="grid grid-cols-12 gap-x-4 lg:gap-x-6">
              <div className="relative col-span-12 lg:col-span-5">
                <div className="lg:sticky lg:top-28">
                  <Reveal variant="media" className="w-[80%] lg:w-full">
                    <div className="relative aspect-[4/5] overflow-hidden bg-surface">
                      <Parallax strength={9}>
                        <Image
                          src={site.about.image}
                          alt={site.about.imageAlt}
                          fill
                          priority
                          sizes="(max-width: 1023px) 80vw, 40vw"
                          className="object-cover object-[50%_30%]"
                        />
                      </Parallax>
                    </div>
                  </Reveal>
                  <Reveal
                    variant="media"
                    delay={250}
                    className="absolute -bottom-10 right-0 w-[42%] lg:-right-[14%] lg:w-[46%]"
                  >
                    <div className="relative aspect-[704/935] overflow-hidden">
                      <Image
                        src="/images/web/sobre/bastidores-camera-barbearia.webp"
                        alt="Tela da câmera mostrando uma foto feita numa barbearia"
                        fill
                        sizes="(max-width: 1023px) 42vw, 18vw"
                        className="object-cover"
                      />
                    </div>
                  </Reveal>
                  <Reveal
                    variant="media"
                    delay={400}
                    className="absolute -top-10 right-[4%] w-[34%] lg:-left-[9%] lg:right-auto lg:top-[14%] lg:w-[36%]"
                  >
                    <div className="relative aspect-[704/935] overflow-hidden">
                      <Image
                        src="/images/web/sobre/bastidores-camera-na-mao.webp"
                        alt="Gabriel segurando a câmera, sentado na grama"
                        fill
                        sizes="(max-width: 1023px) 34vw, 15vw"
                        className="object-cover"
                      />
                    </div>
                    <p className="ed-script mt-3 -rotate-[4deg] text-[clamp(1.8rem,3vw,2.6rem)] text-rock">bastidores</p>
                  </Reveal>
                </div>
              </div>

              <div className="col-span-12 mt-24 lg:col-span-6 lg:col-start-7 lg:mt-0">
                <SplitTitle
                  text="Prazer, Gabriel Campos."
                  italicFrom={1}
                  className="ed-title ed-caps text-[clamp(3.2rem,6.4vw,6rem)] text-ink"
                />

                <div className="mt-12 space-y-6 text-[17px] leading-[1.75] text-white/80">
                  {site.about.paragraphs.map((paragraph, index) =>
                    index === 2 ? (
                      <Reveal key={index}>
                        <p className="py-4 font-display text-[clamp(1.8rem,3vw,2.6rem)] italic leading-[1.15] text-rock">
                          {paragraph}
                        </p>
                      </Reveal>
                    ) : (
                      <Reveal key={index} delay={index * 60}>
                        <p>{paragraph}</p>
                      </Reveal>
                    )
                  )}
                </div>

                <p
                  aria-label="Assinatura: Gabriel Campos"
                  className="ed-script mt-12 -rotate-[4deg] text-[clamp(3.6rem,7vw,5.6rem)] text-white/90"
                >
                  Gabriel Campos
                </p>
              </div>
            </div>
          </Container>
        </section>

        {/* Como eu trabalho: o creme fica levemente transparente e a foto, parada atrás, aparece na rolagem */}
        <section className="window-section section-light relative overflow-hidden py-24 lg:py-36">
          <div aria-hidden="true" className="window-photo">
            <Image src="/images/web/casamento/01072026-IMG_2722.jpg" alt="" fill sizes="100vw" className="object-cover" />
          </div>
          <div aria-hidden="true" className="absolute inset-0 bg-cream/[0.86]" />
          <Container className="relative grid items-center gap-12 lg:grid-cols-12">
            <h2 className="ed-title ed-caps text-center text-[clamp(3.6rem,9vw,8.5rem)] text-abyss lg:col-span-6">
              Como eu <span className="ed-italic block">trabalho?</span>
            </h2>
            <div className="lg:col-span-5 lg:col-start-8">
              <ul>
                {expectations.map((item) => (
                  <li key={item} className="border-t border-abyss/20 py-6 text-[17px] leading-[1.6] text-abyss/80">
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/contato" className="ed-link mt-10 text-abyss">
                Pedir orçamento
                <EdArrow />
              </Link>
            </div>
          </Container>
        </section>

        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
