export type PortfolioCategoryId =
  | "aniversarios"
  | "aniversario-infantil"
  | "corporativo"
  | "eventos"
  | "esportes"
  | "ensaios"
  | "outros";

export type PortfolioCategory = {
  id: PortfolioCategoryId;
  label: string;
};

export type PortfolioImage = {
  id: string;
  src: string;
  alt: string;
  category: PortfolioCategoryId;
  title?: string;
  cols?: number;
  rows?: number;
  mobileCols?: number;
  mobileRows?: number;
  watermark?: boolean;
};

export const portfolioCategories: PortfolioCategory[] = [
  { id: "aniversarios", label: "Aniversários" },
  { id: "aniversario-infantil", label: "Aniversário Infantil" },
  { id: "corporativo", label: "Corporativo" },
  { id: "eventos", label: "Eventos" },
  { id: "esportes", label: "Esportes" },
  { id: "ensaios", label: "Ensaios" },
  { id: "outros", label: "Outros" },
];

type Draft = Pick<PortfolioImage, "id" | "src" | "alt"> &
  Partial<Omit<PortfolioImage, "id" | "src" | "alt" | "category">>;

const withCategory =
  (category: PortfolioCategoryId) =>
  (draft: Draft): PortfolioImage => ({
    ...draft,
    category,
  });

const photo = (id: string) => `https://images.unsplash.com/photo-${id}`;

const aniversarios: Draft[] = [
  {
    id: "ani-01",
    src: photo("1492684223066-81342ee5ff30"),
    alt: "Comemoração de aniversário com chuva de confetes dourados",
    title: "Comemoração à luz dourada",
    cols: 2,
    rows: 3,
    watermark: true,
  },
  {
    id: "ani-02",
    src: photo("1505373877841-8d25f7d46678"),
    alt: "Mesa de festa decorada para aniversário",
    title: "Mesa de celebração",
    cols: 1,
    rows: 2,
  },
  {
    id: "ani-03",
    src: photo("1513151233558-d860c5398176"),
    alt: "Festas e celebração com confetes coloridos",
    cols: 1,
    rows: 2,
  },
  {
    id: "ani-04",
    src: photo("1464349153735-7db50ed83c84"),
    alt: "Decoração de aniversário com balões e bolo",
    title: "Preparação da festa",
    cols: 1,
    rows: 3,
    watermark: true,
  },
  {
    id: "ani-05",
    src: photo("1469371670807-013ccf25f16a"),
    alt: "Pessoas comemorando um aniversário",
    cols: 1,
    rows: 2,
  },
  {
    id: "ani-06",
    src: photo("1511795409834-ef04bbd61622"),
    alt: "Momento festivo com faíscas durante o aniversário",
    cols: 2,
    rows: 2,
    watermark: true,
  },
];

const aniversarioInfantil: Draft[] = [
  {
    id: "inf-01",
    src: photo("1511895426328-dc8714191300"),
    alt: "Criança pequena durante festa de aniversário infantil",
    title: "Os protagonistas do dia",
    cols: 2,
    rows: 3,
    watermark: true,
  },
  {
    id: "inf-02",
    src: photo("1533227268428-f9ed0900fb3b"),
    alt: "Criança sorrindo em evento infantil",
    cols: 1,
    rows: 2,
  },
  {
    id: "inf-03",
    src: photo("1476231682828-37e571bc172f"),
    alt: "Momento autêntico de criança em festa infantil",
    cols: 1,
    rows: 2,
  },
  {
    id: "inf-04",
    src: photo("1503919545889-aef636e10ad4"),
    alt: "Criança em comemoração de aniversário infantil",
    cols: 1,
    rows: 3,
  },
  {
    id: "inf-05",
    src: photo("1530549387789-4c1017266635"),
    alt: "Crianças brincando durante festa ao ar livre",
    cols: 2,
    rows: 2,
    watermark: true,
  },
];

const corporativo: Draft[] = [
  {
    id: "cor-01",
    src: photo("1556761175-b413da4baf72"),
    alt: "Equipe corporativa em reunião de trabalho",
    title: "Teams que constroem",
    cols: 2,
    rows: 2,
    watermark: true,
  },
  {
    id: "cor-02",
    src: photo("1529333166437-7750a6dd5a70"),
    alt: "Reunião corporativa executiva",
    cols: 1,
    rows: 2,
  },
  {
    id: "cor-03",
    src: photo("1556761175-5973dc0f32e7"),
    alt: "Executivos em sala de reunião",
    cols: 1,
    rows: 2,
  },
  {
    id: "cor-04",
    src: photo("1560250097-0b93528c311a"),
    alt: "Retrato profissional executivo",
    cols: 1,
    rows: 3,
    watermark: true,
  },
  {
    id: "cor-05",
    src: photo("1573496359142-b8d87734a5a2"),
    alt: "Retrato profissional em ambiente corporativo",
    cols: 1,
    rows: 2,
  },
  {
    id: "cor-06",
    src: photo("1542744173-8e7e53415bb0"),
    alt: "Profissionais em reunião de negócios",
    cols: 1,
    rows: 2,
  },
  {
    id: "cor-07",
    src: photo("1600880292203-757bb62b4baf"),
    alt: "Aperto de mãos em reunião corporativa",
    cols: 2,
    rows: 2,
  },
];

const eventos: Draft[] = [
  {
    id: "eve-01",
    src: photo("1511285560929-80b456fea0bc"),
    alt: "Noiva em evento de casamento",
    title: "Uma história de alma",
    cols: 2,
    rows: 3,
    watermark: true,
  },
  {
    id: "eve-02",
    src: photo("1522673607200-164d1b6ce486"),
    alt: "Casal dançando em evento de casamento",
    cols: 1,
    rows: 2,
  },
  {
    id: "eve-03",
    src: photo("1519225421980-715cb0215aed"),
    alt: "Casal celebrando durante cerimônia ao ar livre",
    cols: 1,
    rows: 2,
  },
  {
    id: "eve-04",
    src: photo("1511578314322-379afb476865"),
    alt: "Público animado em evento",
    title: "Energia da plateia",
    cols: 1,
    rows: 3,
  },
  {
    id: "eve-05",
    src: photo("1493225457124-a3eb161ffa5f"),
    alt: "Show ao vivo registrado durante evento",
    cols: 1,
    rows: 2,
  },
  {
    id: "eve-06",
    src: photo("1465495976277-4387d4b0b4c6"),
    alt: "Casal em momento íntimo durante evento",
    cols: 2,
    rows: 2,
    watermark: true,
  },
];

const esportes: Draft[] = [
  {
    id: "esp-01",
    src: photo("1552674605-db6ffd4facb5"),
    alt: "Atleta correndo em competição esportiva",
    title: "Esforço traduzido em imagem",
    cols: 2,
    rows: 3,
    watermark: true,
  },
  {
    id: "esp-02",
    src: photo("1461896836934-ffe607ba8211"),
    alt: "Corredor em prova esportiva ao ar livre",
    cols: 1,
    rows: 2,
  },
  {
    id: "esp-03",
    src: photo("1517649763962-0c623066013b"),
    alt: "Ciclista em pista de ciclismo",
    cols: 1,
    rows: 2,
  },
  {
    id: "esp-04",
    src: photo("1517927033932-b3d18e61fb3a"),
    alt: "Jogador de futebol durante partida",
    cols: 1,
    rows: 3,
  },
  {
    id: "esp-05",
    src: photo("1571019613454-1cb2f99b2d8b"),
    alt: "Atleta em treino físico",
    cols: 2,
    rows: 2,
  },
];

const ensaios: Draft[] = [
  {
    id: "ens-01",
    src: photo("1516589178581-6cd7833ae3b2"),
    alt: "Casal em ensaio fotográfico externo",
    title: "Simplicidade que emociona",
    cols: 2,
    rows: 3,
    watermark: true,
  },
  {
    id: "ens-02",
    src: photo("1508214751196-bcfd4ca60f91"),
    alt: "Retrato feminino em ensaio de luz natural",
    cols: 1,
    rows: 2,
  },
  {
    id: "ens-03",
    src: photo("1521119989659-a83eee488004"),
    alt: "Retrato feminino em ensaio fotográfico",
    cols: 1,
    rows: 2,
  },
  {
    id: "ens-04",
    src: photo("1544005313-94ddf0286df2"),
    alt: "Retrato expressivo em ensaio fotográfico",
    cols: 1,
    rows: 3,
  },
  {
    id: "ens-05",
    src: photo("1506794778202-cad84cf45f1d"),
    alt: "Retrato masculino em ensaio editorial",
    cols: 1,
    rows: 2,
  },
  {
    id: "ens-06",
    src: photo("1524504388940-b1c1722653e1"),
    alt: "Modelo em ensaio fotográfico",
    cols: 1,
    rows: 2,
  },
  {
    id: "ens-07",
    src: photo("1494790108377-be9c29b29330"),
    alt: "Retrato feminino com expressão espontânea",
    cols: 2,
    rows: 2,
    watermark: true,
  },
  {
    id: "ens-08",
    src: photo("1539571696357-5a69c17a67c6"),
    alt: "Retrato masculino sorridente",
    cols: 1,
    rows: 2,
  },
];

const outros: Draft[] = [
  {
    id: "out-01",
    src: photo("1452780212940-6f5c0d14d848"),
    alt: "Backstage de produção fotográfica com câmera",
    title: "Por trás das cenas",
    cols: 2,
    rows: 3,
    watermark: true,
  },
  {
    id: "out-02",
    src: photo("1516035069371-29a1b244cc32"),
    alt: "Fotógrafo manuseando câmera durante produção",
    cols: 1,
    rows: 2,
  },
  {
    id: "out-03",
    src: photo("1554048612-b6a482bc67e5"),
    alt: "Equipamento fotográfico em estúdio",
    cols: 1,
    rows: 2,
  },
  {
    id: "out-04",
    src: photo("1507003211169-0a1dd7228f2d"),
    alt: "Retrato em preto e branco com sensibilidade artística",
    cols: 2,
    rows: 2,
  },
];

export const portfolioImages: PortfolioImage[] = [
  ...aniversarios.map(withCategory("aniversarios")),
  ...aniversarioInfantil.map(withCategory("aniversario-infantil")),
  ...corporativo.map(withCategory("corporativo")),
  ...eventos.map(withCategory("eventos")),
  ...esportes.map(withCategory("esportes")),
  ...ensaios.map(withCategory("ensaios")),
  ...outros.map(withCategory("outros")),
];

export function getCategoryLabel(id: PortfolioCategoryId): string {
  return (
    portfolioCategories.find((category) => category.id === id)?.label ??
    "Outros"
  );
}

export function imagesByCategory(id: PortfolioCategoryId): PortfolioImage[] {
  return portfolioImages.filter((image) => image.category === id);
}