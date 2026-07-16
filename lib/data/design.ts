export type DesignPiece = {
  slug: string;
  title: string;
  category: string;
  year: string;
  blurb: string;
  images: string[];
  /** Relative size hint for the asymmetric grid */
  span: "sm" | "md" | "lg";
};

export const designPieces: DesignPiece[] = [
  {
    slug: "dont-be-dumb",
    title: "Don't Be Dumb",
    category: "Poster editorial · Série",
    year: "2026",
    blurb:
      "Cartaz inspirado em capas de revista, revisitado em três etapas até chegar na composição final — um exercício de refinar tipografia, camadas e contraste.",
    images: ["/design/rocky-01.jpg", "/design/rocky-02.jpg", "/design/rocky-03.jpg"],
    span: "lg",
  },
  {
    slug: "49-years",
    title: "49 Years",
    category: "Poster editorial · Série",
    year: "2026",
    blurb:
      "Estudo de collage tipográfico em torno de uma mesma composição, testando variações cromáticas e uma peça derivada como fechamento da série.",
    images: ["/design/kanye-01.png", "/design/kanye-02.png", "/design/kanye-03.png"],
    span: "md",
  },
  {
    slug: "too-loud-to-ignore",
    title: "Too Loud to Ignore",
    category: "Poster · Collage",
    year: "2026",
    blurb:
      "Composição vibrante em collage, misturando fotografia, recortes e tipografia solta em uma estética pop despretensiosa.",
    images: ["/design/too-loud-to-ignore.png"],
    span: "md",
  },
  {
    slug: "heavy-duty",
    title: "Heavy Duty",
    category: "Poster · Fitness",
    year: "2026",
    blurb:
      "Cartaz em preto e branco com tipografia impactante, explorando texturas rasgadas e contraste alto para transmitir intensidade.",
    images: ["/design/heavy-duty.png"],
    span: "sm",
  },
  {
    slug: "boy-is-a-gun",
    title: "Boy Is A Gun",
    category: "Poster editorial",
    year: "2026",
    blurb:
      "Collage editorial em tom pastel, combinando elementos gráficos soltos, recortes e tipografia manuscrita.",
    images: ["/design/boy-is-a-gun.jpg"],
    span: "lg",
  },
];
