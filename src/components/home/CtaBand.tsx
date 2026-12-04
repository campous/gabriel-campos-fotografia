import { site } from "@/config/site";
import { whatsappLink } from "@/lib/whatsapp";
import { Container } from "@/components/ui/Container";
import { Cta } from "@/components/ui/Cta";
import { Reveal } from "@/components/ui/Reveal";

export function CtaBand() {
  return (
    <section className="relative overflow-hidden border-t border-line bg-[#0b0b0c] py-20 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full border border-white/[0.06]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 top-1/2 h-[240px] w-[240px] -translate-y-1/2 rounded-full border border-white/[0.08]"
      />
      <Container className="relative">
        <Reveal>
          <div className="max-w-4xl">
            <p className="text-[10px] font-medium uppercase tracking-[0.32em] text-dim">
              Vamos conversar
            </p>
            <h2 className="mt-5 font-display text-4xl leading-[1.02] font-medium tracking-[-0.02em] text-ink sm:text-5xl lg:text-[4.2rem]">
              O seu momento merece
              <br />
              <span className="italic text-white/65">ser lembrado.</span>
            </h2>
            <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-muted">
              Conte o que você está planejando. Eu respondo com atenção aos
              detalhes e ao que faz sentido para você.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Cta href="/contato" withArrow>
                Solicitar orçamento
              </Cta>
              <Cta
                href={whatsappLink(site.whatsapp.messages.geral)}
                variant="outline"
                target="_blank"
              >
                Falar no WhatsApp
              </Cta>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
