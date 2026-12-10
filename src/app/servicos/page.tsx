import type { Metadata } from "next";
import { services } from "@/data/services";
import { ServiceChapter } from "@/components/ServiceChapter";
import { PageHero } from "@/components/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import Link from "next/link";
import { EdArrow } from "@/components/ui/EdArrow";
import { CtaBand } from "@/components/home/CtaBand";
import { Footer } from "@/components/Footer";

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
    text: "Quero conhecer você, entender suas ideias e o que deseja registrar.",
  },
  {
    number: "02",
    title: "O momento",
    text: "Fotografo com naturalidade, respeitando seu tempo e valorizando os pequenos detalhes.",
  },
  {
    number: "03",
    title: "Entrega",
    text: "Cada fotografia é selecionada e editada com cuidado. Você recebe tudo em uma galeria digital.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <main>
        <PageHero
          eyebrow="Serviços"
          title="O que eu fotografo?"
          italicFrom={3}
          description="Pessoas, encontros e histórias. Fotografo diferentes momentos da vida, buscando preservar o que cada um tem de único."
          action={
            <Link href="/portfolio" className="ed-link text-ink">
              Conheça meu trabalho
              <EdArrow />
            </Link>
          }
        />

        {services.map((service, index) => (
          <ServiceChapter key={service.id} service={service} index={index} />
        ))}

        <section className="section-light py-20 lg:py-32">
          <Container>
            <h2 className="ed-title ed-caps text-center text-[clamp(3.6rem,9vw,8.5rem)] text-abyss">
              Como <span className="ed-italic">funciona?</span>
            </h2>
            <ol className="mx-auto mt-14 max-w-2xl lg:mt-20">
              {steps.map((step, index) => (
                <Reveal key={step.number} delay={index * 90}>
                  <li className="border-t border-abyss/20 py-8 text-center lg:py-10">
                    <span className="font-display text-[20px] italic text-venice">{step.number}</span>
                    <h3 className="ed-title ed-caps mt-2 text-[clamp(2.6rem,6vw,4.4rem)] text-abyss">{step.title}</h3>
                    <p className="mx-auto mt-4 max-w-md text-[16px] leading-[1.7] text-abyss/75">{step.text}</p>
                  </li>
                </Reveal>
              ))}
            </ol>
            <div className="mt-6 flex justify-center border-t border-abyss/20 pt-12">
              <Link href="/contato" className="ed-link text-abyss">
                Vamos conversar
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
