export type Service = {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  /** Value used to preselect the service in the budget form. */
  serviceOption: string;
};

export const services: Service[] = [
  {
    id: "casamento",
    title: "Casamento",
    description:
      "Do registro civil à celebração, cobertura completa do casamento, dos preparativos à festa, preservando a atmosfera do dia.",
    image: "/images/web/casamento/01072026-IMG_2807.jpg",
    imageAlt: "Fotografia de casamento por Gabriel Campos",
    serviceOption: "Casamento",
  },
  {
    id: "aniversarios",
    title: "Aniversários",
    description:
      "Festas infantis e comemorações adultas registradas com espontaneidade, carinho e atenção às pessoas que fazem parte do momento.",
    image: "/images/web/aniversario-infantil/ArthurIsOne-220.jpg",
    imageAlt: "Celebração de aniversário por Gabriel Campos",
    serviceOption: "Aniversários",
  },
  {
    id: "ensaio-individual",
    title: "Ensaio individual",
    description:
      "Retratos com direção leve, pensados para revelar sua presença sem perder a naturalidade.",
    image: "/images/web/ensaios/WhatsApp-Image-2026-09-12-at-124302.jpg",
    imageAlt: "Ensaio individual por Gabriel Campos",
    serviceOption: "Ensaio individual",
  },
  {
    id: "ensaio-casal",
    title: "Ensaio de casal",
    description:
      "Uma sessão tranquila para registrar cumplicidade, afeto e os detalhes que contam sua história.",
    image: "/images/web/ensaios/WhatsApp-Image-2026-09-12-at-124303-1.jpg",
    imageAlt: "Ensaio de casal por Gabriel Campos",
    serviceOption: "Ensaio de casal",
  },
  {
    id: "ensaio-familiar",
    title: "Ensaio familiar",
    description:
      "Retratos de família com interação real, sem poses forçadas e com espaço para a espontaneidade.",
    image: "/images/web/ensaios/WhatsApp-Image-2026-09-12-at-124304.jpg",
    imageAlt: "Ensaio familiar por Gabriel Campos",
    serviceOption: "Ensaio familiar",
  },
  {
    id: "evento-corporativo",
    title: "Evento corporativo",
    description:
      "Cobertura profissional de reuniões, lançamentos e confraternizações com discrição e clareza.",
    image: "/images/web/corporativo/IMG_5186.jpg",
    imageAlt: "Ensaio corporativo por Gabriel Campos",
    serviceOption: "Evento corporativo",
  },
  {
    id: "outros",
    title: "Outros trabalhos",
    description:
      "Projetos especiais, campanhas e registros que pedem um olhar personalizado.",
    image: "/images/web/barbearia/ICON-175.jpg",
    imageAlt: "Fotografia autoral por Gabriel Campos",
    serviceOption: "Outros",
  },
];
