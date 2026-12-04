"use client";

import Link from "next/link";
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
        className="group fixed bottom-7 right-6 z-[60] hidden h-12 w-12 items-center justify-center border border-white/15 bg-[#25D366] text-white shadow-[0_12px_36px_rgba(0,0,0,0.5)] transition-transform duration-300 hover:-translate-y-1 md:flex"
      >
        <WhatsAppIcon className="h-6 w-6" />
        <span className="pointer-events-none absolute bottom-[calc(100%+12px)] right-0 whitespace-nowrap border border-white/10 bg-[#111112] px-3 py-2 text-[9px] font-medium uppercase tracking-[0.18em] text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          Falar com Gabriel
        </span>
      </a>

      <div className="fixed inset-x-0 bottom-0 z-[60] border-t border-white/10 bg-[#090909]/95 backdrop-blur-md md:hidden">
        <div className="flex items-stretch pb-[env(safe-area-inset-bottom)]">
          <Link
            href="/contato"
            className="flex flex-1 items-center justify-center py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/80"
          >
            Orçamento
          </Link>
          <span aria-hidden="true" className="my-3 w-px bg-white/10" />
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-1 items-center justify-center gap-2 bg-[#25D366] py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-white"
          >
            <WhatsAppIcon className="h-4 w-4" />
            WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
