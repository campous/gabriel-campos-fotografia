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
      <main className="page-enter">
        <PageHero
          eyebrow="Serviços"
          title="Como posso registrar o seu momento."
          description={site.services.support}
        />

        <section className="bg-bg py-14 lg:py-20">
          <Container>
            <div className="grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service, index) => (
                <Reveal key={service.id} delay={(index % 3) * 80}>
                  <article
                    id={service.id}
                    className="group flex h-full scroll-mt-24 flex-col"
                  >
                    <div className="relative aspect-[4/5] overflow-hidden bg-surface">
                      <Image
                        src={service.image}
                        alt={service.imageAlt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"
                      />
                      <span className="absolute left-4 top-4 text-[10px] font-medium uppercase tracking-[0.24em] text-white/60">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col pt-5">
                      <h2 className="font-display text-2xl font-medium text-ink">
                        {service.title}
                      </h2>
                      <p className="mt-3 max-w-sm flex-1 text-[13px] leading-relaxed text-muted">
                        {service.description}
                      </p>
                      <Link
                        href={`/contato?servico=${encodeURIComponent(service.serviceOption)}`}
                        className="group/cta mt-5 inline-flex items-center gap-2 border-t border-white/10 pt-4 text-[11px] font-medium uppercase tracking-[0.2em] text-white/60 transition-colors hover:text-white"
                      >
                        Solicitar orçamento
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5" />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>

        <section className="border-y border-line bg-[#0b0b0c] py-16 lg:py-24">
          <Container>
            <Reveal>
              <div className="max-w-2xl">
                <p className="text-[10px] font-medium uppercase tracking-[0.32em] text-dim">
                  Como funciona
                </p>
                <h2 className="mt-5 font-display text-4xl font-medium tracking-[-0.015em] text-ink sm:text-5xl">
                  Simples do primeiro contato à entrega.
                </h2>
              </div>
            </Reveal>

            <div className="mt-12 grid gap-8 sm:grid-cols-3 sm:gap-6">
              {steps.map((step, index) => (
                <Reveal key={step.number} delay={index * 90}>
                  <div className="border-t border-white/12 pt-5">
                    <p className="font-display text-sm italic text-white/40">
                      {step.number}
                    </p>
                    <h3 className="mt-3 font-display text-2xl text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-3 max-w-xs text-[13px] leading-relaxed text-muted">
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
