"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { site } from "@/config/site";
import { InstagramIcon, MenuIcon, CloseIcon, WhatsAppIcon } from "@/components/icons";
import { BrandMark } from "@/components/BrandLogo";
import { whatsappLink } from "@/lib/whatsapp";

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
          className="group flex items-center gap-2 text-[13px] text-white/45 transition-colors hover:text-white"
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
        className="group flex items-center gap-2 text-[13px] text-white/45 transition-colors hover:text-white"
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
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
      {/* Menu no topo: semitransparente sobre o hero, mais denso depois de rolar */}
      <header
        className={`site-header fixed inset-x-0 top-0 z-40 border-b transition-[background-color,border-color] duration-500 ${
          scrolled
            ? "border-white/[0.08] bg-abyss/95"
            : "border-white/[0.06] bg-abyss/25"
        }`}
        style={{ viewTransitionName: "site-header" }}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-8 lg:h-20 lg:px-12">
          <Link href="/" className="group flex items-center gap-3" aria-label="Gabriel Campos Fotografia — início">
            <BrandMark className="h-9 w-auto text-cream transition-colors duration-500 group-hover:text-rock lg:h-11" />
            <span className="flex flex-col">
              <span className="text-[13px] leading-none font-medium uppercase tracking-[0.22em] text-white lg:text-[14px]">
                Gabriel Campos
              </span>
              <span className="mt-1.5 text-[8px] uppercase tracking-[0.42em] text-rock">
                Fotógrafo
              </span>
            </span>
          </Link>

          <nav aria-label="Navegação principal" className="hidden items-center gap-9 lg:flex">
            {site.nav.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`link-line text-[13px] tracking-[0.02em] transition-colors duration-300 ${
                    active ? "text-white" : "text-white/60 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/contato"
              className="btn btn-outline !px-4 !py-2.5 text-[13px] max-lg:!hidden"
            >
              Pedir orçamento
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Abrir menu"
              aria-expanded={open}
              className="p-2 text-white lg:hidden"
            >
              <MenuIcon className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`menu-overlay fixed inset-0 z-[90] bg-[#0a2230] lg:hidden ${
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
          <BrandMark className="h-9 w-auto text-cream" />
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

        <div
          data-lenis-prevent
          className="flex h-[calc(100%-4rem)] flex-col justify-between overflow-y-auto px-6 pb-8 pt-10"
        >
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
                  <span
                    className={`font-display text-[clamp(2rem,9vw,2.8rem)] leading-none tracking-[-0.01em] transition-colors ${
                      active ? "text-white" : "text-white/55"
                    }`}
                  >
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </nav>

          <div className="menu-meta mt-12 space-y-6">
            <SocialLinks />
            <p className="text-[13px] text-white/50">
              Sergipe, Brasil — © {new Date().getFullYear()}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
