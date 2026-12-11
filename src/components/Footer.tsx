import Link from "next/link";
import { site } from "@/config/site";
import { whatsappLink } from "@/lib/whatsapp";
import { Container } from "@/components/ui/Container";
import { BrandLogo } from "@/components/BrandLogo";
import { InstagramIcon, MailIcon, WhatsAppIcon } from "@/components/icons";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-[#0c2636] text-white">
      <Container className="relative pb-[max(6.5rem,calc(5.5rem+env(safe-area-inset-bottom)))] pt-16 md:pb-16 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link
              href="/"
              className="inline-flex flex-col"
              aria-label={`${site.brand.fullName} — início`}
            >
              <BrandLogo className="h-auto w-[210px] text-cream" />
            </Link>
            <p className="mt-7 max-w-sm text-[16px] leading-[1.7] text-white/65">
              {site.brand.footerTagline}
            </p>
          </div>

          <nav className="flex flex-col gap-3 lg:col-span-3" aria-label="Navegação do rodapé">
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="link-line ed-title w-fit text-[clamp(1.8rem,3vw,2.4rem)] text-white/70 transition-colors hover:text-white"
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
              className="link-line group inline-flex w-fit items-center gap-3 text-[14px] text-white/70 transition-colors hover:text-white"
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
                className="link-line group inline-flex w-fit items-center gap-3 text-[14px] text-white/70 transition-colors hover:text-white"
              >
                <InstagramIcon className="h-4 w-4" />
                {ig.handle}
              </a>
            ))}
            <a
              href={site.email.mailto}
              className="link-line group inline-flex w-fit items-center gap-3 text-[14px] text-white/70 transition-colors hover:text-white"
            >
              <MailIcon className="h-4 w-4" />
              {site.email.address}
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/[0.08] pt-7 text-[13px] text-white/50 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {site.brand.fullName}
            <span className="mx-2 text-white/25" aria-hidden="true">·</span>
            <span className="whitespace-nowrap">
              {site.legal.name} · CNPJ{" "}
              <span className="tabular-nums">{site.legal.cnpj}</span>
            </span>
          </p>
          <p>Sergipe, Brasil</p>
        </div>
      </Container>
    </footer>
  );
}
