export type Service = {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  /** Value used to preselect the service in the budget form. */
  serviceOption: string;
  /** Fotos extras: quando existe, o capítulo mostra as fotos juntas. */
  gallery?: { src: string; alt: string }[];
  /** Até duas fotos menores sobrepostas à foto principal do capítulo. */
  details?: { src: string; alt: string }[];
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
    details: [
      { src: "/images/web/casamento/01072026-IMG_2736.jpg", alt: "Noivos de mãos dadas com o buquê, em preto e branco" },
      { src: "/images/web/casamento/2.png", alt: "Alianças sobre a mesa, em preto e branco" },
    ],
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
    id: "ensaio-fotografico",
    title: "Ensaio fotográfico",
    description:
      "Retratos para qualquer ocasião: individual, profissional ou só porque sim. Direção leve e espaço para a naturalidade.",
    image: "/images/web/ensaios/WhatsApp-Image-2026-09-12-at-124302.jpg",
    imageAlt: "Retrato feminino ao ar livre em ensaio fotográfico",
    serviceOption: "Ensaio fotográfico",
    gallery: [
      {
        src: "/images/web/ensaios/WhatsApp-Image-2026-09-12-at-124304.jpg",
        alt: "Retrato à beira do rio com luz de fim de tarde",
      },
      {
        src: "/images/web/ensaios/WhatsApp-Image-2026-09-12-at-124302.jpg",
        alt: "Retrato feminino ao ar livre em ensaio fotográfico",
      },
    ],
  },
  {
    id: "outros",
    title: "Outros trabalhos",
    description:
      "Projetos especiais, campanhas e registros que pedem um olhar personalizado.",
    image: "/images/web/barbearia/ICON-175.jpg",
    imageAlt: "Barbeiro acertando o corte com a máquina",
    serviceOption: "Outros",
    details: [
      { src: "/images/web/barbearia/ICON-076.jpg", alt: "Mão do barbeiro com a tesoura, em preto e branco" },
      { src: "/images/web/barbearia/ICON-098.jpg", alt: "Mãos tatuadas segurando tesoura e pente" },
    ],
  },
  {
    id: "ensaio-casal",
    title: "Ensaio de casal",
    description:
      "Uma sessão tranquila para registrar cumplicidade, afeto e os detalhes que contam sua história.",
    image: "/images/web/casamento/01072026-IMG_2595.jpg",
    imageAlt: "Casal fotografado no dia do casamento",
    serviceOption: "Ensaio de casal",
    details: [
      { src: "/images/web/casamento/prancheta-15.png", alt: "Casal abraçado sob o coqueiro" },
      { src: "/images/web/casamento/10.png", alt: "Casal caminhando de mãos dadas na praia" },
    ],
  },
];
