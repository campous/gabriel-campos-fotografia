import { site } from "@/config/site";
import { whatsappLink } from "@/lib/whatsapp";
import { Container } from "@/components/ui/Container";
import { Cta } from "@/components/ui/Cta";
import { Reveal } from "@/components/ui/Reveal";

export function CtaBand() {
  return (
    <section className="relative overflow-hidden border-t border-line bg-bg py-20 lg:py-28">
      <Container className="relative">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="text-[9px] font-medium uppercase tracking-[0.34em] text-white/35">
                Vamos conversar
              </p>
              <h2 className="mt-6 font-display text-[clamp(2.6rem,6.4vw,5.6rem)] leading-[0.9] font-medium tracking-[-0.055em] text-ink">
                O seu momento merece
                <br />
                <span className="text-white/30">ser lembrado.</span>
              </h2>
            </div>
            <div className="lg:col-span-4">
              <p className="max-w-sm text-[13px] leading-[1.85] text-muted">
                Conte o que você está planejando. Eu respondo com atenção aos
                detalhes e ao que faz sentido para você.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Cta href="/contato" withArrow>
                  Solicitar orçamento
                </Cta>
                <Cta
                  href={whatsappLink(site.whatsapp.messages.geral)}
                  variant="outline"
                  target="_blank"
                >
                  WhatsApp
                </Cta>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
