import Link from "next/link";
import { site } from "@/config/site";
import { whatsappLink } from "@/lib/whatsapp";
import { Container } from "@/components/ui/Container";
import { InstagramIcon, MailIcon, WhatsAppIcon } from "@/components/icons";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-[#0b0b0c] text-white">
      <Container className="relative pb-[max(6.5rem,calc(5.5rem+env(safe-area-inset-bottom)))] pt-16 md:pb-16 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex flex-col" aria-label={`${site.brand.fullName} — início`}>
              <span className="font-display text-2xl leading-none font-medium tracking-[0.01em]">
                {site.brand.name}
              </span>
              <span className="mt-2 text-[9px] font-semibold uppercase tracking-[0.42em] text-dim">
                {site.brand.suffix}
              </span>
            </Link>
            <p className="mt-6 max-w-sm font-display text-xl italic leading-snug text-white/55 sm:text-2xl">
              {site.brand.footerTagline}
            </p>
          </div>

          <nav className="flex flex-col gap-3 lg:col-span-3" aria-label="Navegação do rodapé">
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[13px] tracking-[0.06em] text-white/60 transition-colors hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-3 lg:col-span-4">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 text-[13px] text-white/70 transition-colors hover:text-white"
            >
              <WhatsAppIcon className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
              {site.whatsapp.display}
            </a>
            {site.instagram.map((ig) => (
              <a
                key={ig.id}
                href={ig.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 text-[13px] text-white/70 transition-colors hover:text-white"
              >
                <InstagramIcon className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
                {ig.handle}
              </a>
            ))}
            <a
              href={site.email.mailto}
              className="group inline-flex items-center gap-3 text-[13px] text-white/70 transition-colors hover:text-white"
            >
              <MailIcon className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
              {site.email.address}
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-line pt-7 text-[11px] tracking-[0.06em] text-white/35 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {site.brand.fullName}. Todos os direitos reservados.
          </p>
          <p>Sergipe · Brasil</p>
        </div>
      </Container>

      <p
        aria-hidden="true"
        className="pointer-events-none -mb-2 select-none whitespace-nowrap text-center font-display text-[18vw] leading-[0.8] font-medium tracking-[-0.03em] text-white/[0.035] md:text-[15vw]"
      >
        Gabriel Campos
      </p>
    </footer>
  );
}
