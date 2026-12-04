export const serviceOptions = [
  "Casamento civil",
  "Casamento",
  "Aniversários",
  "Ensaio individual",
  "Ensaio de casal",
  "Ensaio familiar",
  "Evento corporativo",
  "Outros",
] as const;

export type ServiceOption = (typeof serviceOptions)[number];
