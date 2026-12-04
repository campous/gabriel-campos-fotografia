import type { Metadata } from "next";
import { site } from "@/config/site";
import { whatsappLink } from "@/lib/whatsapp";
import { PageHero } from "@/components/PageHero";
import { BudgetForm } from "@/components/BudgetForm";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Footer } from "@/components/Footer";
import {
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
      <main className="page-enter">
        <PageHero
          eyebrow="Contato"
          title="Vamos conversar sobre o seu momento?"
          description={site.contact.support}
        />

        <section className="bg-bg py-14 lg:py-20">
          <Container>
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
              <Reveal className="lg:col-span-8">
                <div className="border border-white/10 bg-[#0b0b0c] p-6 sm:p-9">
                  <div className="mb-8 flex items-end justify-between gap-6 border-b border-line pb-6">
                    <div>
                      <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-dim">
                        Formulário de orçamento
                      </p>
                      <h2 className="mt-3 font-display text-2xl font-medium text-ink sm:text-3xl">
                        Conte os detalhes do seu evento.
                      </h2>
                    </div>
                    <span className="hidden text-[10px] uppercase tracking-[0.2em] text-dim sm:block">
                      * obrigatório
                    </span>
                  </div>
                  <BudgetForm />
                </div>
              </Reveal>

              <div className="lg:col-span-4">
                <Reveal>
                  <div className="space-y-6">
                    <div>
                      <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-dim">
                        Prefere falar direto?
                      </p>
                      <a
                        href={whatsappLink(site.whatsapp.messages.geral)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group mt-4 flex items-center gap-4 border border-white/10 bg-surface/60 p-4 transition-colors hover:border-white/30"
                      >
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white">
                          <WhatsAppIcon className="h-5 w-5" />
                        </span>
                        <span>
                          <span className="block text-[10px] uppercase tracking-[0.18em] text-dim">
                            WhatsApp
                          </span>
                          <span className="mt-1 block text-[14px] text-white/80">
                            {site.whatsapp.display}
                          </span>
                        </span>
                      </a>
                    </div>

                    <div className="border-t border-line pt-6">
                      <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-dim">
                        Instagram
                      </p>
                      <div className="mt-4 space-y-3">
                        {site.instagram.map((ig) => (
                          <a
                            key={ig.id}
                            href={ig.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-center gap-3 text-[14px] text-white/70 transition-colors hover:text-white"
                          >
                            <InstagramIcon className="h-4 w-4 text-dim transition-colors group-hover:text-white" />
                            <span>{ig.handle}</span>
                            <span className="ml-auto text-[10px] uppercase tracking-[0.16em] text-dim">
                              {ig.hint}
                            </span>
                          </a>
                        ))}
                      </div>
                    </div>

                    <div className="border-t border-line pt-6">
                      <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-dim">
                        E-mail
                      </p>
                      <a
                        href={site.email.mailto}
                        className="group mt-4 inline-flex items-center gap-3 text-[14px] text-white/70 transition-colors hover:text-white"
                      >
                        <MailIcon className="h-4 w-4 text-dim transition-colors group-hover:text-white" />
                        {site.email.address}
                      </a>
                    </div>

                    <div className="border-t border-line pt-6">
                      <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-dim">
                        Atendimento
                      </p>
                      <p className="mt-4 text-[14px] leading-relaxed text-white/60">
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
