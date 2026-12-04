import type { Metadata } from "next";
import { site } from "@/config/site";
import { whatsappLink } from "@/lib/whatsapp";
import { PageHero } from "@/components/PageHero";
import { BudgetForm } from "@/components/BudgetForm";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Footer } from "@/components/Footer";
import {
  ArrowUpRight,
  InstagramIcon,
  MailIcon,
  WhatsAppIcon,
} from "@/components/icons";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Solicite um orçamento de fotografia para casamento, aniversário, ensaio ou evento. O pedido é enviado direto para o WhatsApp de Gabriel Campos.",
  alternates: { canonical: "/contato" },
};

export default function ContactPage() {
  return (
    <>
      <main>
        <PageHero
          eyebrow="Contato"
          title="Vamos conversar sobre o seu momento?"
          description={site.contact.support}
        />

        <section className="bg-bg py-14 lg:py-20">
          <Container>
            <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
              <Reveal className="lg:col-span-7">
                <div className="mb-10 flex items-end justify-between gap-6 border-b border-line pb-6">
                  <div>
                    <p className="text-[9px] font-medium uppercase tracking-[0.28em] text-white/35">
                      Formulário de orçamento
                    </p>
                    <h2 className="mt-3 font-display text-[clamp(1.6rem,3vw,2.2rem)] font-medium tracking-[-0.035em] text-ink">
                      Conte os detalhes do seu evento.
                    </h2>
                  </div>
                  <span className="hidden text-[9px] uppercase tracking-[0.18em] text-white/25 sm:block">
                    * obrigatório
                  </span>
                </div>
                <BudgetForm />
              </Reveal>

              <div className="lg:col-span-4 lg:col-start-9">
                <Reveal>
                  <div className="space-y-10">
                    <div>
                      <p className="text-[9px] font-medium uppercase tracking-[0.28em] text-white/35">
                        Prefere falar direto?
                      </p>
                      <a
                        href={whatsappLink(site.whatsapp.messages.geral)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group mt-4 flex items-center gap-4 border-t border-white/[0.09] pt-5"
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/15 text-white/70 transition-colors group-hover:border-white group-hover:text-white">
                          <WhatsAppIcon className="h-5 w-5" />
                        </span>
                        <span className="flex-1">
                          <span className="block text-[9px] uppercase tracking-[0.18em] text-white/30">
                            WhatsApp
                          </span>
                          <span className="mt-1 block text-[13px] text-white/80">
                            {site.whatsapp.display}
                          </span>
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-white/30 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                      </a>
                    </div>

                    <div className="border-t border-white/[0.09] pt-6">
                      <p className="text-[9px] font-medium uppercase tracking-[0.28em] text-white/35">
                        Instagram
                      </p>
                      <div className="mt-4 space-y-4">
                        {site.instagram.map((ig) => (
                          <a
                            key={ig.id}
                            href={ig.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-center gap-3 text-[12px] text-white/60 transition-colors hover:text-white"
                          >
                            <InstagramIcon className="h-4 w-4 text-white/30 transition-colors group-hover:text-white" />
                            <span>{ig.handle}</span>
                            <span className="ml-auto text-[9px] uppercase tracking-[0.14em] text-white/25">
                              {ig.hint}
                            </span>
                          </a>
                        ))}
                      </div>
                    </div>

                    <div className="border-t border-white/[0.09] pt-6">
                      <p className="text-[9px] font-medium uppercase tracking-[0.28em] text-white/35">
                        E-mail
                      </p>
                      <a
                        href={site.email.mailto}
                        className="link-line group mt-4 inline-flex w-fit items-center gap-3 text-[12px] text-white/60 transition-colors hover:text-white"
                      >
                        <MailIcon className="h-4 w-4 text-white/30 transition-colors group-hover:text-white" />
                        {site.email.address}
                      </a>
                    </div>

                    <div className="border-t border-white/[0.09] pt-6">
                      <p className="text-[9px] font-medium uppercase tracking-[0.28em] text-white/35">
                        Atendimento
                      </p>
                      <p className="mt-4 text-[12px] leading-[1.85] text-white/45">
                        Sergipe e região.
                        <br />
                        Datas e deslocamentos combinados pelo WhatsApp.
                      </p>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
