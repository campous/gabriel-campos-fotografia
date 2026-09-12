"use client";

import { useEffect, useState } from "react";
import { site } from "@/config/site";
import { CameraIcon, CloseIcon, MenuIcon, WhatsAppIcon } from "@/components/icons";
import { whatsappLink } from "@/lib/whatsapp";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const floating = scrolled;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          floating
            ? "border-b border-neutral-200/80 bg-paper/95 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between px-5 sm:px-8 lg:h-20 lg:px-12">
          <a
            href="#inicio"
            className={`flex items-center gap-3 transition-colors duration-500 ${
              floating ? "text-ink" : "text-white"
            }`}
            aria-label={`${site.brand.fullName} — voltar ao início`}
          >
            <CameraIcon className="h-5 w-5 shrink-0" />
            <span className="flex flex-col leading-tight">
              <span className="font-display text-[17px] font-medium tracking-wide">
                Gabriel Campos
              </span>
              <span
                className={`text-[9px] font-medium uppercase tracking-[0.32em] ${
                  floating ? "text-ash" : "text-white/70"
                }`}
              >
                Fotografia
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-9 lg:flex" aria-label="Navegação principal">
            {site.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`text-[13px] font-medium tracking-wide transition-colors duration-300 ${
                  floating
                    ? "text-neutral-700 hover:text-ink"
                    : "text-white/85 hover:text-white"
                }`}
              >
                {item.label}
              </a>
            ))}
            <a
              href={whatsappLink(site.whatsapp.messages.geral)}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.16em] transition-colors duration-300 ${
                floating
                  ? "bg-ink text-white hover:bg-neutral-700"
                  : "bg-white text-ink hover:bg-neutral-200"
              }`}
            >
              <WhatsAppIcon className="h-4 w-4" />
              Orçamento
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Abrir menu"
            aria-expanded={open}
            className={`lg:hidden ${floating ? "text-ink" : "text-white"}`}
          >
            <MenuIcon className="h-6 w-6" />
          </button>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-[60] flex flex-col bg-ink text-white transition-opacity duration-300 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Menu de navegação"
      >
        <div className="flex h-16 items-center justify-between px-5 sm:px-8">
          <span className="flex items-center gap-3">
            <CameraIcon className="h-5 w-5" />
            <span className="flex flex-col leading-tight">
              <span className="font-display text-[17px] font-medium">Gabriel Campos</span>
              <span className="text-[9px] uppercase tracking-[0.32em] text-white/70">
                Fotografia
              </span>
            </span>
          </span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Fechar menu"
            className="p-2"
          >
            <CloseIcon className="h-6 w-6" />
          </button>
        </div>

        <nav
          className="flex flex-1 flex-col justify-center gap-2 px-8"
          aria-label="Menu móvel"
        >
          {site.nav.map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="border-b border-white/10 py-5 font-display text-3xl font-medium tracking-wide text-white/95 active:text-white"
              style={{ transitionDelay: `${index * 40}ms` }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="px-8 pb-[max(2rem,env(safe-area-inset-bottom))]">
          <a
            href={whatsappLink(site.whatsapp.messages.geral)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2.5 rounded-full bg-white px-6 py-4 text-[13px] font-semibold uppercase tracking-[0.18em] text-ink"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Falar com Gabriel
          </a>
        </div>
      </div>
    </>
  );
}