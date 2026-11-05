"use client";

import { site } from "@/config/site";
import { whatsappLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/icons";

export function WhatsAppFloat() {
  const waUrl = whatsappLink(site.whatsapp.messages.geral);

  return (
    <>
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Falar com Gabriel no WhatsApp — ${site.whatsapp.display}`}
        className="group fixed bottom-7 right-6 z-[60] hidden h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_rgba(0,0,0,0.55)] transition-transform duration-300 hover:scale-105 md:flex"
      >
        <WhatsAppIcon className="h-7 w-7" />
        <span className="pointer-events-none absolute right-[calc(100%+14px)] whitespace-nowrap rounded-full border border-white/10 bg-[#1a1a1d] px-4 py-2 text-[12px] font-semibold tracking-wide text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          Falar com Gabriel
        </span>
      </a>

      <div className="fixed inset-x-0 bottom-0 z-[60] border-t border-white/10 bg-[#0b0b0d]/95 backdrop-blur-md md:hidden">
        <div className="flex items-stretch pb-[env(safe-area-inset-bottom)]">
          <a
            href="#portfolio"
            className="flex flex-1 items-center justify-center py-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-white"
          >
            Ver portfólio
          </a>
          <span
            aria-hidden="true"
            className="my-3 w-px bg-white/10"
          />
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-1 items-center justify-center gap-2 bg-[#25D366] py-4 text-[11px] font-bold uppercase tracking-[0.18em] text-white"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Falar com Gabriel
          </a>
        </div>
      </div>
    </>
  );
}