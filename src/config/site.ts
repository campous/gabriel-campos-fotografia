export const site = {
  brand: {
    name: "Gabriel Campos",
    suffix: "Fotografia",
    fullName: "Gabriel Campos Fotografia",
    tagline: "Muito além de fotografias, histórias que merecem ser lembradas.",
    footerTagline: "Fotografia que transforma momentos em memória.",
  },

  url: "https://gabrielcamposfotografia.com.br",

  seo: {
    title: "Gabriel Campos Fotografia | Fotografia Profissional",
    description:
      "Fotografia profissional para casamentos, aniversários, ensaios e eventos. Cobertura com sensibilidade artística e atenção aos detalhes. Fale com Gabriel Campos.",
    keywords: [
      "fotografo",
      "fotografia profissional",
      "fotografia de casamento",
      "fotografia de aniversario",
      "ensaio fotografico",
      "fotografia de eventos",
      "fotografia casual",
      "gabriel campos",
    ],
  },

  nav: [
    { label: "Início", href: "/" },
    { label: "Sobre mim", href: "/sobre" },
    { label: "Portfólio", href: "/portfolio" },
    { label: "Serviços", href: "/servicos" },
    { label: "Contato", href: "/contato" },
  ] as const,

  hero: {
    name: "Gabriel Campos",
    headline: "Muito além de fotografias, histórias que merecem ser lembradas.",
    support:
      "Fotógrafo dedicado a transformar momentos reais em memórias que permanecem.",
    primaryCta: "Conheça meu trabalho",
    secondaryCta: "Solicite um orçamento",
    /** Espaço preparado para foto pessoal do Gabriel (hero). */
    image: "/images/web/hero/hero.jpg",
    imageAlt: "Gabriel Campos, fotógrafo",
  },

  about: {
    eyebrow: "Sobre mim",
    headline: "Quem está por trás da câmera.",
    /**
     * Texto editável. Ajuste com seus dados reais (cidade, início na
     * fotografia, tipos de trabalho) sem precisar mexer no restante da página.
     */
    paragraphs: [
      "Meu trabalho nasce da observação. Antes de fotografar, busco entender o que aquele momento significa para quem está vivendo ele — e como você gostaria de se lembrar disso depois.",
      "Prefiro acompanhar de perto, com discrição, sem interromper o que acontece. É nesse espaço entre o planejado e o espontâneo que as imagens mais verdadeiras aparecem.",
      "Depois do registro, seleciono e trato cada foto com calma, para que a entrega tenha a mesma atenção que o dia.",
    ],
    image: "/images/web/about.jpg",
    imageAlt: "Retrato de Gabriel Campos",
    cta: {
      label: "Solicitar orçamento",
      href: "/contato",
    },
  },

  portfolio: {
    eyebrow: "Portfólio",
    headline: "Histórias registradas com sensibilidade.",
    support:
      "Escolha uma categoria para explorar as galerias. Cada imagem abre em tamanho ampliado.",
  },

  services: {
    eyebrow: "Serviços",
    headline: "Como posso registrar o seu momento.",
    support:
      "Cada serviço é pensado com cuidado. Escolha o que faz sentido para você e peça um orçamento.",
  },

  contact: {
    eyebrow: "Contato",
    headline: "Vamos conversar sobre o seu momento?",
    support:
      "Preencha o formulário com os detalhes e eu respondo pelo WhatsApp com atenção ao que você precisa.",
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
      id: "principal",
      handle: "@ocamposfoto",
      url: "https://instagram.com/ocamposfoto",
      hint: "Fotografia profissional",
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
      "mailto:fotocampous@gmail.com?subject=Or%C3%A7amento%20de%20fotografia",
  },
} as const;

export type SiteConfig = typeof site;
