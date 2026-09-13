export type Service = {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  message: string;
};

export const services: Service[] = [
  {
    id: "aniversarios",
    title: "Aniversários",
    description:
      "Cobertura completa de festas de aniversário, dos preparativos à celebração, com atenção aos convidados e aos momentos em família.",
    image: "/images/web/aniversario-infantil/29062026-IMG_2220.jpg",
    imageAlt: "Festa de aniversário registrada por Gabriel Campos",
    message:
      "Olá, Gabriel! Gostaria de saber mais sobre a cobertura de um aniversário.",
  },
  {
    id: "fotografia-infantil",
    title: "Fotografia Infantil",
    description:
      "Registros espontâneos de crianças, celebrando a leveza dos primeiros anos com paciência e sensibilidade.",
    image: "/images/web/aniversario-infantil/ArthurIsOne-55.jpg",
    imageAlt: "Criança durante festa de aniversário infantil",
    message:
      "Olá, Gabriel! Gostaria de saber mais sobre uma sessão de fotografia infantil.",
  },
  {
    id: "eventos-corporativos",
    title: "Eventos Corporativos",
    description:
      "Cobertura de reuniões, lançamentos e confraternizações com discrição e olhar profissional para o que importa à sua marca.",
    image: "/images/web/corporativo/IMG_5186.jpg",
    imageAlt: "Equipe corporativa em evento registrado",
    message:
      "Olá, Gabriel! Gostaria de saber mais sobre a cobertura de um evento corporativo.",
  },
  {
    id: "ensaios",
    title: "Ensaios",
    description:
      "Ensaios individuais, de casal ou gestantes, planejados com calma para traduzir a sua essência em imagem.",
    image: "/images/web/ensaios/WhatsApp-Image-2026-09-12-at-124303-1.jpg",
    imageAlt: "Ensaio fotográfico registrado por Gabriel Campos",
    message:
      "Olá, Gabriel! Gostaria de saber mais sobre um ensaio fotográfico.",
  },
  {
    id: "fotografia-esportiva",
    title: "Fotografia Esportiva",
    description:
      "Imagens de competições e treinos que capturam a intensidade, o esforço e a emoção do esporte.",
    image: "/images/web/esportes/16082026-IMG_4681.jpg",
    imageAlt: "Atleta em ação registrado por Gabriel Campos",
    message:
      "Olá, Gabriel! Gostaria de saber mais sobre uma cobertura de fotografia esportiva.",
  },
  {
    id: "eventos-em-geral",
    title: "Eventos em Geral",
    description:
      "Casamentos, formaturas e celebrações especiais, registrados com discrição e olhar atento aos detalhes.",
    image: "/images/web/casamento/01072026-IMG_2595.jpg",
    imageAlt: "Cobertura de casamento registrada por Gabriel Campos",
    message:
      "Olá, Gabriel! Gostaria de saber mais sobre uma cobertura de evento.",
  },
];