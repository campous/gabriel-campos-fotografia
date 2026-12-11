export const site = {
  brand: {
    name: "Gabriel Campos",
    suffix: "Fotografia",
    fullName: "Gabriel Campos Fotografia",
    tagline: "Fotógrafo em Sergipe.",
    footerTagline: "Fotógrafo em Nossa Senhora do Socorro, Sergipe. Atendo casamentos, aniversários e ensaios.",
  },

  // Identificação comercial (MEI). Sem endereço nem CPF no site.
  legal: {
    name: "Gabriel Campos de Lima",
    cnpj: "69.299.247/0001-57",
  },

  url: "https://gabrielcamposfotografia.com.br",

  seo: {
    title: "Gabriel Campos Fotografia | Fotografia Profissional",
    description:
      "Gabriel Campos, fotógrafo em Nossa Senhora do Socorro, Sergipe. Casamentos, aniversários, ensaios e eventos. Veja o portfólio e peça um orçamento pelo WhatsApp.",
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
    headline: "Fotógrafo em Sergipe.",
    support:
      "Fotógrafo em Nossa Senhora do Socorro, Sergipe. Registro",
    primaryCta: "Ver trabalhos",
    secondaryCta: "Pedir orçamento",
    /** Espaço preparado para foto pessoal do Gabriel (hero). */
    image: "/images/web/gabriel-campos-cor.jpg",
    imageAlt: "Gabriel Campos, fotógrafo",
  },

  about: {
    eyebrow: "Sobre mim",
    headline: "Prazer, Gabriel.",
    /**
     * Texto editável. Ajuste com seus dados reais (cidade, início na
     * fotografia, tipos de trabalho) sem precisar mexer no restante da página.
     */
    paragraphs: [
      "Tenho 20 anos, sou sergipano, nascido em Nossa Senhora do Socorro, e apaixonado pela arte. Minha trajetória profissional começou no design gráfico, área em que também atuo hoje.",
      "Em março de 2026 comecei a explorar um novo caminho: a fotografia. Meu início foi na fotografia esportiva, e o que surgiu como uma oportunidade de crescer virou paixão e a carreira que quero construir.",
      "O que mais me prende numa foto são as pessoas: o abraço que ninguém combinou, a risada no meio da foto posada, o detalhe que passa rápido.",
      "Ainda estou no começo, e isso aparece no cuidado com cada trabalho. Cada ensaio e cada festa me ensinam alguma coisa que levo para o próximo.",
    ],
    image: "/images/web/gabriel-campos-cor.jpg",
    imageAlt: "Retrato de Gabriel Campos",
    cta: {
      label: "Solicitar orçamento",
      href: "/contato",
    },
  },

  portfolio: {
    eyebrow: "Portfólio",
    headline: "Portfólio",
    support:
      "Escolha uma categoria. Clique em qualquer foto para ver em tela cheia.",
  },

  services: {
    eyebrow: "Serviços",
    headline: "O que eu fotografo",
    support:
      "Cada trabalho tem um orçamento próprio. Me conte o que você precisa e eu respondo com valores e disponibilidade.",
  },

  contact: {
    eyebrow: "Contato",
    headline: "Vamos conversar.",
    support:
      "Preencha o formulário com a data, o local e o tipo de trabalho. A mensagem abre pronta no WhatsApp.",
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
      handle: "@camposlens",
      url: "https://instagram.com/camposlens",
      hint: "Fotografia profissional",
    },
  ],

  email: {
    address: "fotocampous@gmail.com",
    mailto:
      "mailto:fotocampous@gmail.com?subject=Or%C3%A7amento%20de%20fotografia",
  },
} as const;

export type SiteConfig = typeof site;
