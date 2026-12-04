import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { services } from "@/data/services";
import { site } from "@/config/site";
import { PageHero } from "@/components/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Cta } from "@/components/ui/Cta";
import { CtaBand } from "@/components/home/CtaBand";
import { Footer } from "@/components/Footer";
import { ArrowUpRight } from "@/components/icons";

export const metadata: Metadata = {
  title: "Serviços",
  description:
    "Casamentos, aniversários, ensaios e eventos corporativos: conheça os serviços de fotografia de Gabriel Campos.",
  alternates: { canonical: "/servicos" },
};

const steps = [
  {
    number: "01",
    title: "Conversa",
    text: "Você conta o que está planejando. Alinhamos data, local e o que faz sentido registrar.",
  },
  {
    number: "02",
    title: "Registro",
    text: "No dia, acompanho o evento com discrição, atento aos detalhes e às pessoas.",
  },
  {
    number: "03",
    title: "Entrega",
    text: "Seleciono e trato as imagens com cuidado, para que permaneçam por muitos anos.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <main>
        <PageHero
          eyebrow="Serviços"
          title="Como posso registrar o seu momento."
          description={site.services.support}
          aside={
            <p className="mb-5 flex items-baseline gap-2 text-dim">
              <span className="font-display text-4xl leading-none text-ink">
                {String(services.length).padStart(2, "0")}
              </span>
              <span className="text-[9px] uppercase tracking-[0.22em]">
                formatos
              </span>
            </p>
          }
        />

        <section className="bg-bg py-14 lg:py-20">
          <Container>
            <div className="grid grid-cols-1 gap-x-5 gap-y-14 md:grid-cols-12 lg:gap-x-6 lg:gap-y-16">
              {services.map((service, index) => (
                <Reveal
                  key={service.id}
                  delay={(index % 3) * 70}
                  variant="media"
                  className={index < 2 ? "md:col-span-6" : "md:col-span-4"}
                >
                  <article
                    id={service.id}
                    className="group flex h-full scroll-mt-28 flex-col"
                  >
                    <div
                      className={`relative overflow-hidden bg-surface ${
                        index < 2 ? "aspect-[4/3]" : "aspect-[4/5]"
                      }`}
                    >
                      <Image
                        src={service.image}
                        alt={service.imageAlt}
                        fill
                        sizes={
                          index < 2
                            ? "(max-width: 767px) 100vw, 50vw"
                            : "(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                        }
                        className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.045]"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-90"
                      />
                      <span className="absolute left-4 top-4 text-[9px] font-medium uppercase tracking-[0.24em] text-white/60">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col border-t border-white/[0.09] pt-4">
                      <div className="flex items-start justify-between gap-4">
                        <h2 className="font-display text-[clamp(1.4rem,2.2vw,1.7rem)] font-medium tracking-[-0.035em] text-ink">
                          {service.title}
                        </h2>
                        <span className="mt-1 text-[9px] uppercase tracking-[0.18em] text-white/25">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <p className="mt-2 max-w-sm flex-1 text-[12px] leading-[1.75] text-white/45">
                        {service.description}
                      </p>
                      <Link
                        href={`/contato?servico=${encodeURIComponent(service.serviceOption)}`}
                        className="link-line mt-5 w-fit text-[9px] font-medium uppercase tracking-[0.22em] text-white/50 transition-colors hover:text-white"
                      >
                        Solicitar orçamento
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>

        <section className="bg-[#0a0a0a] py-16 lg:py-24">
          <Container>
            <Reveal>
              <div className="max-w-2xl">
                <p className="text-[9px] font-medium uppercase tracking-[0.32em] text-white/35">
                  Como funciona
                </p>
                <h2 className="mt-5 font-display text-[clamp(2.2rem,4.6vw,3.6rem)] leading-[0.98] font-medium tracking-[-0.045em] text-ink">
                  Simples do primeiro contato à entrega.
                </h2>
              </div>
            </Reveal>

            <div className="mt-12 grid gap-8 sm:grid-cols-3 sm:gap-6">
              {steps.map((step, index) => (
                <Reveal key={step.number} delay={index * 90}>
                  <div className="border-t border-white/[0.09] pt-5">
                    <p className="font-display text-[13px] font-medium tracking-[0.04em] text-white/30">
                      {step.number}
                    </p>
                    <h3 className="mt-3 font-display text-[22px] font-medium tracking-[-0.02em] text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-3 max-w-xs text-[12px] leading-[1.8] text-muted">
                      {step.text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-12">
              <Cta href="/contato" withArrow>
                Solicitar orçamento
              </Cta>
            </Reveal>
          </Container>
        </section>

        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
