import { site } from "@/config/site";
import { whatsappLink } from "@/lib/whatsapp";
import { Container } from "@/components/ui/Container";
import { CameraIcon, InstagramIcon, MailIcon, WhatsAppIcon } from "@/components/icons";

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <Container className="pb-[max(6.5rem,calc(5.5rem+env(safe-area-inset-bottom)))] pt-16 md:pb-16 lg:pt-20">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <a href="#inicio" className="flex items-center gap-3" aria-label={`${site.brand.fullName} — voltar ao início`}>
              <CameraIcon className="h-5 w-5" />
              <span className="flex flex-col leading-tight">
                <span className="font-display text-lg font-medium tracking-wide">
                  {site.brand.fullName}
                </span>
              </span>
            </a>
            <p className="mt-4 font-display text-xl italic text-white/70">
              {site.brand.footerTagline}
            </p>
          </div>

          <nav className="flex flex-col gap-3" aria-label="Redes e contato">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 text-[14px] text-white/75 transition-colors hover:text-white"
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
                className="inline-flex items-center gap-3 text-[14px] text-white/75 transition-colors hover:text-white"
              >
                <InstagramIcon className="h-4 w-4" />
                {ig.handle}
              </a>
            ))}
            <a
              href={site.email.mailto}
              className="inline-flex items-center gap-3 text-[14px] text-white/75 transition-colors hover:text-white"
            >
              <MailIcon className="h-4 w-4" />
              {site.email.address}
            </a>
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-7 text-[12px] text-white/45 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {site.brand.fullName}. Todos os direitos reservados.
          </p>
        </div>
      </Container>
    </footer>
  );
}