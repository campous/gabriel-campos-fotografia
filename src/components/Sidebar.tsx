"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { site } from "@/config/site";
import { InstagramIcon, MenuIcon, CloseIcon, WhatsAppIcon } from "@/components/icons";
import { whatsappLink } from "@/lib/whatsapp";

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Navegação principal" className="flex flex-col">
      {site.nav.map((item, index) => {
        const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className="group flex items-baseline gap-3 py-[11px]"
          >
            <span
              aria-hidden="true"
              className={`w-5 text-[9px] font-medium tracking-[0.18em] transition-colors duration-300 ${
                active ? "text-white/60" : "text-white/25 group-hover:text-white/45"
              }`}
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <span
              className={`relative font-display text-[18px] leading-none tracking-[-0.01em] transition-colors duration-300 ${
                active ? "text-white" : "text-white/45 group-hover:text-white"
              }`}
            >
              {item.label}
              <span
                aria-hidden="true"
                className={`absolute -bottom-1.5 left-0 h-px bg-white transition-[width] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  active ? "w-full" : "w-0 group-hover:w-full"
                }`}
              />
            </span>
            {active ? (
              <span
                aria-hidden="true"
                className="ml-auto h-1 w-1 rounded-full bg-white/70"
              />
            ) : null}
          </Link>
        );
      })}
    </nav>
  );
}

function SocialLinks() {
  return (
    <div className="flex items-center gap-5">
      {site.instagram.slice(0, 1).map((ig) => (
        <a
          key={ig.id}
          href={ig.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Instagram ${ig.handle}`}
          className="group flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-white/45 transition-colors hover:text-white"
        >
          <InstagramIcon className="h-4 w-4" />
          <span className="link-line">Instagram</span>
        </a>
      ))}
      <a
        href={whatsappLink(site.whatsapp.messages.geral)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`WhatsApp ${site.whatsapp.display}`}
        className="group flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-white/45 transition-colors hover:text-white"
      >
        <WhatsAppIcon className="h-4 w-4" />
        <span className="link-line">WhatsApp</span>
      </a>
    </div>
  );
}

export function Sidebar() {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const scrollYRef = useRef(0);
  const pathname = usePathname();

  useEffect(() => {
    if (!open) {
      // Restaurar scroll (iOS fix)
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.left = "";
      document.body.style.right = "";
      document.body.style.overflow = "";
      window.scrollTo(0, scrollYRef.current);
      return;
    }

    // Travar scroll com suporte iOS Safari
    scrollYRef.current = window.scrollY;
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollYRef.current}px`;
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.overflow = "hidden";

    const timer = window.setTimeout(() => closeRef.current?.focus(), 50);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);

    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <aside
        className="fixed inset-y-0 left-0 z-40 hidden w-[280px] flex-col justify-between bg-[#090909] px-9 py-10 lg:flex"
        style={{ viewTransitionName: "site-sidebar" }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent"
        />

        <div>
          <Link
            href="/"
            className="group inline-flex flex-col"
            aria-label="Gabriel Campos Fotografia — início"
          >
            <span className="font-display text-[25px] leading-[0.95] font-medium tracking-[-0.035em] text-white">
              Gabriel
              <br />
              Campos
            </span>
            <span className="mt-4 flex items-center gap-2 text-[9px] font-medium uppercase tracking-[0.34em] text-white/35 transition-colors group-hover:text-white/65">
              <span aria-hidden="true" className="h-px w-4 bg-white/30" />
              Fotografia
            </span>
          </Link>

          <div className="mt-[72px]">
            <p className="mb-5 text-[9px] font-medium uppercase tracking-[0.3em] text-white/25">
              Navegação
            </p>
            <NavLinks />
          </div>
        </div>

        <div className="space-y-6">
          <SocialLinks />
          <div className="flex items-center justify-between border-t border-white/[0.08] pt-5 text-[9px] uppercase tracking-[0.2em] text-white/30">
            <span className="flex items-center gap-2">
              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#7f9b6b]" />
              Sergipe · Brasil
            </span>
            <span>© {new Date().getFullYear()}</span>
          </div>
        </div>
      </aside>

      <header
        className="fixed inset-x-0 top-0 z-40 flex h-16 items-center justify-between border-b border-white/[0.08] bg-[#070707]/85 px-5 backdrop-blur-md lg:hidden"
        style={{ viewTransitionName: "site-mobile-header" }}
      >
        <Link href="/" className="flex flex-col" aria-label="Voltar ao início">
          <span className="font-display text-[19px] leading-none font-medium tracking-[-0.03em] text-white">
            Gabriel Campos
          </span>
          <span className="mt-1.5 text-[8px] uppercase tracking-[0.32em] text-white/40">
            Fotografia
          </span>
        </Link>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Abrir menu"
          aria-expanded={open}
          className="p-2 text-white"
        >
          <MenuIcon className="h-6 w-6" />
        </button>
      </header>

      <div
        className={`menu-overlay fixed inset-0 z-[90] bg-[#070707] lg:hidden ${
          open ? "" : "pointer-events-none"
        }`}
        data-open={open}
        role="dialog"
        aria-modal="true"
        aria-label="Menu de navegação"
        aria-hidden={!open}
        inert={!open}
      >
        <div className="flex h-16 items-center justify-between border-b border-white/[0.08] px-5">
          <span className="font-display text-[19px] font-medium tracking-[-0.03em] text-white">
            Gabriel Campos
          </span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Fechar menu"
            className="p-2 text-white"
            ref={closeRef}
          >
            <CloseIcon className="h-6 w-6" />
          </button>
        </div>

        <div className="flex h-[calc(100%-4rem)] flex-col justify-between overflow-y-auto px-6 pb-8 pt-10">
          <nav aria-label="Navegação principal" className="flex flex-col">
            {site.nav.map((item, index) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className="menu-link group flex items-baseline gap-4 border-b border-white/[0.07] py-5"
                  style={{ "--i": index } as CSSProperties}
                >
                  <span className="w-6 text-[10px] font-medium tracking-[0.18em] text-white/25">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`font-display text-[clamp(2rem,9vw,2.8rem)] leading-none font-medium tracking-[-0.035em] transition-colors ${
                      active ? "text-white" : "text-white/55"
                    }`}
                  >
                    {item.label}
                  </span>
                  <span
                    aria-hidden="true"
                    className="ml-auto text-[11px] text-white/30 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  >
                    ↗
                  </span>
                </Link>
              );
            })}
          </nav>

          <div className="menu-meta mt-12 space-y-6">
            <SocialLinks />
            <p className="text-[9px] uppercase tracking-[0.22em] text-white/30">
              Sergipe · Brasil — © {new Date().getFullYear()}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
