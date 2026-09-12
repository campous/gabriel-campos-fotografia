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
    image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30",
    imageAlt: "Festa de aniversário com confetes dourados",
    message:
      "Olá, Gabriel! Gostaria de saber mais sobre a cobertura de um aniversário.",
  },
  {
    id: "fotografia-infantil",
    title: "Fotografia Infantil",
    description:
      "Registros espontâneos de crianças, celebrando a leveza dos primeiros anos com paciência e sensibilidade.",
    image: "https://images.unsplash.com/photo-1511895426328-dc8714191300",
    imageAlt: "Criança durante festa infantil",
    message:
      "Olá, Gabriel! Gostaria de saber mais sobre uma sessão de fotografia infantil.",
  },
  {
    id: "eventos-corporativos",
    title: "Eventos Corporativos",
    description:
      "Cobertura de reuniões, lançamentos e confraternizações com discrição e olhar profissional para o que importa à sua marca.",
    image: "https://images.unsplash.com/photo-1556761175-b413da4baf72",
    imageAlt: "Equipe corporativa em reunião",
    message:
      "Olá, Gabriel! Gostaria de saber mais sobre a cobertura de um evento corporativo.",
  },
  {
    id: "ensaios",
    title: "Ensaios",
    description:
      "Ensaios individuais, de casal ou gestantes, planejados com calma para traduzir a sua essência em imagem.",
    image: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2",
    imageAlt: "Casal em ensaio fotográfico externo",
    message:
      "Olá, Gabriel! Gostaria de saber mais sobre um ensaio fotográfico.",
  },
  {
    id: "fotografia-esportiva",
    title: "Fotografia Esportiva",
    description:
      "Imagens de competições e treinos que capturam a intensidade, o esforço e a emoção do esporte.",
    image: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5",
    imageAlt: "Atleta correndo em competição",
    message:
      "Olá, Gabriel! Gostaria de saber mais sobre uma cobertura de fotografia esportiva.",
  },
  {
    id: "eventos-em-geral",
    title: "Eventos em Geral",
    description:
      "Casamentos, formaturas e celebrações especiais, registrados com discrição e olhar atento aos detalhes.",
    image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc",
    imageAlt: "Noiva em evento de casamento",
    message:
      "Olá, Gabriel! Gostaria de saber mais sobre uma cobertura de evento.",
  },
];