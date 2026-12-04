export const serviceOptions = [
  "Casamento civil",
  "Casamento",
  "Aniversário infantil",
  "Aniversário adulto",
  "Ensaio individual",
  "Ensaio de casal",
  "Ensaio familiar",
  "Evento corporativo",
  "Outros",
] as const;

export const referralOptions = [
  "Instagram",
  "Indicação",
  "Google",
  "Outros",
] as const;

export type ServiceOption = (typeof serviceOptions)[number];
export type ReferralOption = (typeof referralOptions)[number];
