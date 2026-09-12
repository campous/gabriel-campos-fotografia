import { site } from "@/config/site";

export function whatsappLink(message: string = site.whatsapp.messages.geral): string {
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`;
}