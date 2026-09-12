import { site } from "@/config/site";
import { whatsappLink } from "@/lib/whatsapp";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowUpRight, InstagramIcon, MailIcon, WhatsAppIcon } from "@/components/icons";

const channels = [
  {
    id: "whatsapp",
    label: "WhatsApp",
    value: site.whatsapp.display,
    hint: "Resposta rápida · Fale com o Gabriel",
    href: whatsappLink(site.whatsapp.messages.geral),
    icon: WhatsAppIcon,
  },
  {
    id: "instagram",
    label: "Instagram",
    value: site.instagram.handle,
    hint: "Trabalhos, bastidores e novidades",
    href: site.instagram.url,
    icon: InstagramIcon,
  },
  {
    id: "email",
    label: "E-mail",
    value: site.email.address,
    hint: "Envie os detalhes do seu evento",
    href: site.email.mailto,
    icon: MailIcon,
  },
] as const;

export function Contact() {
  return (
    <section id="contato" className="bg-paper py-24 lg:py-32">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Contato"
            headline="Onde encontrar o Gabriel."
            support="Escolha o canal que preferir — o WhatsApp é o caminho mais rápido para um orçamento."
          />
        </Reveal>

        <div className="mt-12 grid gap-3 md:grid-cols-3 lg:mt-16 lg:gap-4">
          {channels.map((channel, index) => {
            const Icon = channel.icon;
            return (
              <Reveal key={channel.id} delay={index * 80} className="h-full">
                <a
                  href={channel.href}
                  target={channel.href.startsWith("http") ? "_blank" : undefined}
                  rel={channel.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group flex h-full flex-col border border-neutral-300 bg-paper p-7 transition-colors duration-300 hover:border-ink lg:p-9"
                >
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-neutral-500 transition-colors duration-300 group-hover:text-ink" />
                    <ArrowUpRight className="h-5 w-5 text-neutral-300 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
                  </div>
                  <p className="mt-10 text-[11px] font-semibold uppercase tracking-[0.24em] text-ash">
                    {channel.label}
                  </p>
                  <p className="mt-2 text-lg font-medium break-words text-ink">
                    {channel.value}
                  </p>
                  <p className="mt-2 text-[13px] leading-relaxed text-neutral-500">
                    {channel.hint}
                  </p>
                </a>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}