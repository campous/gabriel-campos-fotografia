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
    { label: "Depoimentos", href: "#depoimentos" },
    { label: "Contato", href: "#contato" },
  ] as const,

  hero: {
    eyebrow: "Fotografia profissional",
    headline: "Momentos que merecem ser lembrados.",
    support: "Fotografia profissional para momentos que contam histórias.",
    primaryCta: "VER PORTFÓLIO",
    secondaryCta: "FALAR COM GABRIEL",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80",
  },

  about: {
    eyebrow: "Por trás da câmera",
    headline: "Uma sensibilidade atenta aos detalhes que passam despercebidos.",
    paragraphs: [
      "Gabriel Campos é fotógrafo profissional e atende eventos e clientes particulares com uma abordagem discreta e sensível. Acredita que as melhores fotografias nascem de momentos reais, e não de cenas montadas.",
      "Cada trabalho é tratado com cuidado, do primeiro contato à entrega das imagens.",
    ],
    image:
      "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&q=80",
    imageAlt: "Gabriel Campos com sua câmera durante uma sessão fotográfica",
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
    number: "5511999999999",
    display: "+55 (11) 99999-9999",
    messages: {
      geral:
        "Olá, Gabriel! Vi seu site e gostaria de conversar sobre um trabalho de fotografia.",
      portfolio:
        "Olá, Gabriel! Vi seu portfólio e gostaria de saber mais sobre uma cobertura.",
      budget:
        "Olá, Gabriel! Gostaria de solicitar um orçamento para um trabalho de fotografia.",
    },
  },

  instagram: {
    handle: "@gabrielcamposfotografia",
    url: "https://instagram.com/gabrielcamposfotografia",
  },

  email: {
    address: "contato@gabrielcamposfotografia.com.br",
    mailto:
      "mailto:contato@gabrielcamposfotografia.com.br?subject=Or%E7amento%20de%20fotografia",
  },
} as const;

export type SiteConfig = typeof site;