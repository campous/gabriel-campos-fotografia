export const site = {
  brand: {
    name: "Gabriel Campos",
    suffix: "Fotografia",
    fullName: "Gabriel Campos Fotografia",
    tagline: "Momentos que merecem ser lembrados.",
    footerTagline: "Fotografia que transforma momentos em memória.",
  },

  url: "https://gabriel-campos-fotografia.vercel.app",

  seo: {
    title: "Gabriel Campos Fotografia | Fotografia Profissional",
    description:
      "Fotografia profissional para aniversários, eventos corporativos, ensaios e eventos especiais. Cobertura com sensibilidade artística e atenção aos detalhes. Fale com Gabriel Campos.",
    keywords: [
      "fotografo",
      "fotografia profissional",
      "fotografo de eventos",
      "fotografia de aniversario",
      "fotografia infantil",
      "fotografia corporativa",
      "ensaio fotografico",
      "fotografia esportiva",
      "gabriel campos",
    ],
  },

  nav: [
    { label: "Sobre", href: "#sobre" },
    { label: "Portfólio", href: "#portfolio" },
    { label: "Serviços", href: "#servicos" },
    { label: "Contato", href: "#contato" },
  ] as const,

  hero: {
    eyebrow: "Fotografia profissional",
    headline: "Momentos que merecem ser lembrados.",
    support: "Fotografia profissional para momentos que contam histórias.",
    primaryCta: "VER PORTFÓLIO",
    secondaryCta: "FALAR COM GABRIEL",
    image: "/images/web/hero.jpg",
    images: [
      {
        src: "/images/web/hero.jpg",
        alt: "Banner principal — Gabriel Campos Fotografia",
        position: "50% 40%",
      },
      {
        src: "/images/web/casamento/01072026-IMG_2814.jpg",
        alt: "Fotografia de casamento por Gabriel Campos",
        position: "50% 30%",
      },
      {
        src: "/images/web/casamento/01072026-IMG_2595.jpg",
        alt: "Fotografia de casamento por Gabriel Campos",
        position: "50% 45%",
      },
      {
        src: "/images/web/esportes/esporte-acao-1370.jpg",
        alt: "Fotografia esportiva por Gabriel Campos",
        position: "50% 45%",
      },
      {
        src: "/images/web/esportes/12072026-IMG_6238.jpg",
        alt: "Fotografia esportiva por Gabriel Campos",
        position: "50% 40%",
      },
      {
        src: "/images/web/ensaios/WhatsApp-Image-2026-09-12-at-124302.jpg",
        alt: "Ensaio fotográfico por Gabriel Campos",
        position: "50% 35%",
      },
      {
        src: "/images/web/corporativo/IMG_5180.jpg",
        alt: "Fotografia corporativa por Gabriel Campos",
        position: "50% 40%",
      },
    ],
  },

  about: {
    eyebrow: "Por trás da câmera",
    headline: "Uma sensibilidade atenta aos detalhes que passam despercebidos.",
    paragraphs: [
      "Gabriel Campos é fotógrafo de Nossa Senhora do Socorro, Sergipe. Sua trajetória começou na fotografia esportiva, utilizando uma Canon T6, câmera que marcou seus primeiros passos na profissão.",
      "Hoje, continua atuando no esporte e também vem expandindo seu trabalho para a fotografia casual, infantil, corporativa e outros segmentos. Seu objetivo é se tornar um fotógrafo cada vez mais profissional, evoluindo a cada trabalho e levando sua fotografia para novos lugares.",
      "Com dedicação, aprendizado constante e fé, Gabriel acredita que está apenas no começo de uma grande trajetória.",
    ],
    image: "/images/web/about.jpg",
    imageAlt: "Fotografia registrada por Gabriel Campos",
    cta: {
      label: "CONVERSAR COM GABRIEL",
      href: "#contato",
    },
  },

  portfolio: {
    eyebrow: "Portfólio",
    headline: "Histórias registradas com sensibilidade.",
    support:
      "Selecione uma categoria e explore os trabalhos. Todas as fotografias são autorais.",
  },

  featured: {
    eyebrow: "Destaques",
    headline: "Algumas histórias que tive o privilégio de registrar.",
  },

  services: {
    eyebrow: "Serviços",
    headline: "Como posso registrar o seu momento.",
  },

  process: {
    eyebrow: "Processo",
    headline: "Como funciona",
    steps: [
      {
        number: "01",
        title: "Conversa",
        description: "Entendo o evento e o que você deseja registrar.",
      },
      {
        number: "02",
        title: "Planejamento",
        description: "Alinhamos detalhes, horários e necessidades da cobertura.",
      },
      {
        number: "03",
        title: "Registro",
        description:
          "Realizo a cobertura com atenção aos momentos espontâneos e importantes.",
      },
      {
        number: "04",
        title: "Entrega",
        description: "As fotografias são tratadas e entregues com qualidade.",
      },
    ],
  },

  testimonials: {
    eyebrow: "Depoimentos",
    headline: "O que os clientes dizem",
  },

  finalCta: {
    headline: "Vamos registrar o seu próximo momento?",
    support: "Conte um pouco sobre o seu evento e vamos conversar.",
    button: "SOLICITAR ORÇAMENTO",
  },

  whatsapp: {
    number: "557998498036",
    display: "+55 (79) 98498-0036",
    messages: {
      geral:
        "Olá, Gabriel! Vi seu site e gostaria de conversar sobre um trabalho de fotografia.",
      portfolio:
        "Olá, Gabriel! Vi seu portfólio e gostaria de saber mais sobre uma cobertura.",
      budget:
        "Olá, Gabriel! Gostaria de solicitar um orçamento para um trabalho de fotografia.",
    },
  },

  instagram: [
    {
      id: "esportiva",
      handle: "@ocamposfoto",
      url: "https://instagram.com/ocamposfoto",
      hint: "Fotografia esportiva",
    },
    {
      id: "casual",
      handle: "@camposlens",
      url: "https://instagram.com/camposlens",
      hint: "Fotos casuais e ensaios",
    },
  ],

  email: {
    address: "fotocampous@gmail.com",
    mailto:
      "mailto:fotocampous@gmail.com?subject=Or%E7amento%20de%20fotografia",
  },
} as const;

export type SiteConfig = typeof site;