"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { site } from "@/config/site";
import { whatsappLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/icons";

export function WhatsAppFloat() {
  const waUrl = whatsappLink(site.whatsapp.messages.geral);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  // No celular a barra some ao rolar para baixo (mais espaço para as fotos)
  // e volta assim que a pessoa rola para cima.
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastY.current;
      if (Math.abs(delta) > 6) {
        setHidden(delta > 0 && y > 240);
        lastY.current = y;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Falar com Gabriel no WhatsApp: ${site.whatsapp.display}`}
        className="wa-float group fixed bottom-7 right-7 z-[60] hidden h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-[#ffffff] md:flex"
      >
        <WhatsAppIcon className="relative h-6 w-6" />
        <span className="pointer-events-none absolute right-[calc(100%+12px)] top-1/2 -translate-y-1/2 translate-x-2 whitespace-nowrap bg-cream px-4 py-2 text-[13px] font-medium text-abyss opacity-0 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0 group-hover:opacity-100">
          Fale comigo
        </span>
      </a>

      <div
        className={`fixed inset-x-0 bottom-0 z-[60] transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:hidden ${
          hidden ? "pointer-events-none translate-y-[140%] opacity-0" : ""
        }`}
      >
        <div className="flex items-stretch gap-px border-t border-white/10 bg-white/10 pb-[env(safe-area-inset-bottom)]">
          <Link
            href="/contato"
            className="flex h-14 flex-1 items-center justify-center bg-abyss text-[14px] font-medium text-white transition-colors active:bg-venice"
          >
            Pedir orçamento
          </Link>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-14 items-center justify-center gap-2 bg-abyss px-6 text-[14px] font-medium text-white transition-colors active:bg-venice"
          >
            <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
            WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
