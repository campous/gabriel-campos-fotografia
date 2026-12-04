"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/config/site";
import { InstagramIcon, MenuIcon, CloseIcon, WhatsAppIcon } from "@/components/icons";
import { whatsappLink } from "@/lib/whatsapp";

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Navegação principal" className="flex flex-col gap-1">
      {site.nav.map((item) => {
        const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={`group relative flex items-center gap-3 py-3 text-[13px] font-medium tracking-[0.12em] transition-colors duration-300 ${
              active ? "text-white" : "text-[#9b9b9f] hover:text-white"
            }`}
          >
            <span
              aria-hidden="true"
              className={`h-px transition-all duration-500 ${
                active ? "w-7 bg-white" : "w-3 bg-white/30 group-hover:w-5 group-hover:bg-white/60"
              }`}
            />
            {item.label}
            {active ? (
              <span
                aria-hidden="true"
                className="absolute right-0 font-display text-xs italic text-white/35"
              >
                •
              </span>
            ) : null}
          </Link>
        );
      })}
    </nav>
  );
}

function SocialLinks() {
  return (
    <div className="flex items-center gap-3">
      {site.instagram.slice(0, 1).map((ig) => (
        <a
          key={ig.id}
          href={ig.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Instagram ${ig.handle}`}
          className="flex h-9 w-9 items-center justify-center border border-white/15 text-[#9b9b9f] transition-colors hover:border-white/50 hover:text-white"
        >
          <InstagramIcon className="h-4 w-4" />
        </a>
      ))}
      <a
        href={whatsappLink(site.whatsapp.messages.geral)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`WhatsApp ${site.whatsapp.display}`}
        className="flex h-9 w-9 items-center justify-center border border-white/15 text-[#9b9b9f] transition-colors hover:border-white/50 hover:text-white"
      >
        <WhatsAppIcon className="h-4 w-4" />
      </a>
    </div>
  );
}

export function Sidebar() {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) {
      document.body.style.overflow = "";
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => closeRef.current?.focus(), 0);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);

    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <>
      <aside
        className="fixed inset-y-0 left-0 z-40 hidden w-[280px] flex-col justify-between border-r border-white/10 bg-[#0b0b0c] px-9 py-10 lg:flex"
        style={{ viewTransitionName: "site-sidebar" }}
      >
        <div>
          <Link
            href="/"
            className="group inline-flex flex-col"
            aria-label="Gabriel Campos Fotografia — início"
          >
            <span className="font-display text-[24px] leading-none font-medium tracking-[0.01em] text-white">
              Gabriel Campos
            </span>
            <span className="mt-2 text-[9px] font-semibold uppercase tracking-[0.42em] text-[#86868a] transition-colors group-hover:text-white/80">
              Fotografia
            </span>
          </Link>

          <div className="mt-20">
            <NavLinks />
          </div>
        </div>

        <div className="space-y-6">
          <div className="h-px w-full bg-white/10" />
          <SocialLinks />
          <p className="text-[10px] leading-relaxed tracking-[0.08em] text-[#5e5e62]">
            © {new Date().getFullYear()} Gabriel Campos Fotografia
          </p>
        </div>
      </aside>

      <header
        className="fixed inset-x-0 top-0 z-40 flex h-16 items-center justify-between border-b border-white/10 bg-[#080808]/90 px-5 backdrop-blur-md lg:hidden"
        style={{ viewTransitionName: "site-mobile-header" }}
      >
        <Link href="/" className="flex flex-col" aria-label="Voltar ao início">
          <span className="font-display text-[19px] leading-none text-white">Gabriel Campos</span>
          <span className="mt-1 text-[8px] uppercase tracking-[0.36em] text-[#86868a]">Fotografia</span>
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
        className={`fixed inset-0 z-[90] bg-[#080808] transition-opacity duration-300 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Menu de navegação"
        aria-hidden={!open}
        inert={!open}
      >
        <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
          <span className="font-display text-[19px] text-white">Gabriel Campos</span>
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

        <div className="flex h-[calc(100%-4rem)] flex-col justify-between px-7 py-12">
          <NavLinks onNavigate={() => setOpen(false)} />
          <div className="space-y-6">
            <div className="h-px w-full bg-white/10" />
            <SocialLinks />
          </div>
        </div>
      </div>
    </>
  );
}
