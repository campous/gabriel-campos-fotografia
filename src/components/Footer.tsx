import Link from "next/link";
import { site } from "@/config/site";
import { whatsappLink } from "@/lib/whatsapp";
import { Container } from "@/components/ui/Container";
import { InstagramIcon, MailIcon, WhatsAppIcon } from "@/components/icons";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-[#090909] text-white">
      <Container className="relative pb-[max(6.5rem,calc(5.5rem+env(safe-area-inset-bottom)))] pt-16 md:pb-16 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link
              href="/"
              className="inline-flex flex-col"
              aria-label={`${site.brand.fullName} — início`}
            >
              <span className="font-display text-[26px] leading-[0.95] font-medium tracking-[-0.04em]">
                {site.brand.name}
              </span>
              <span className="mt-3 text-[9px] font-medium uppercase tracking-[0.38em] text-white/35">
                {site.brand.suffix}
              </span>
            </Link>
            <p className="mt-7 max-w-sm font-display text-[clamp(1.2rem,2vw,1.55rem)] leading-[1.25] tracking-[-0.02em] text-white/50">
              {site.brand.footerTagline}
            </p>
          </div>

          <nav className="flex flex-col gap-3 lg:col-span-3" aria-label="Navegação do rodapé">
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="link-line w-fit text-[12px] tracking-[0.04em] text-white/50 transition-colors hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-4 lg:col-span-4">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="link-line group inline-flex w-fit items-center gap-3 text-[12px] text-white/60 transition-colors hover:text-white"
            >
              <WhatsAppIcon className="h-4 w-4" />
              {site.whatsapp.display}
            </a>
            {site.instagram.map((ig) => (
              <a
                key={ig.id}
                href={ig.url}
                target="_blank"
                rel="noopener noreferrer"
                className="link-line group inline-flex w-fit items-center gap-3 text-[12px] text-white/60 transition-colors hover:text-white"
              >
                <InstagramIcon className="h-4 w-4" />
                {ig.handle}
              </a>
            ))}
            <a
              href={site.email.mailto}
              className="link-line group inline-flex w-fit items-center gap-3 text-[12px] text-white/60 transition-colors hover:text-white"
            >
              <MailIcon className="h-4 w-4" />
              {site.email.address}
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/[0.08] pt-7 text-[9px] uppercase tracking-[0.18em] text-white/30 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {site.brand.fullName}
          </p>
          <p>Sergipe · Brasil</p>
        </div>
      </Container>

      <p
        aria-hidden="true"
        className="pointer-events-none -mb-2 select-none whitespace-nowrap text-center font-display text-[17vw] leading-[0.78] font-medium tracking-[-0.06em] text-white/[0.03] md:text-[14vw]"
      >
        Gabriel Campos
      </p>
    </footer>
  );
}
