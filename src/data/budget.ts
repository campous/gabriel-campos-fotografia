export const serviceOptions = [
  "Casamento",
  "Aniversários",
  "Ensaio fotográfico",
  "Ensaio de casal",
  "Outros",
] as const;

export type ServiceOption = (typeof serviceOptions)[number];
