export type ProjectTier = {
  id: string;
  label: string;
  title: string;
  description: string;
  features: string[];
  example: string;
  status?: "available" | "learning";
};

export const projectTiers: ProjectTier[] = [
  {
    id: "basico",
    label: "Básico",
    title: "Direto ao ponto",
    description:
      "Estrutura enxuta, responsiva e rápida. Sem animações complexas — foco em entregar algo funcional e com boa performance no menor prazo.",
    features: [
      "Layout responsivo",
      "Performance máxima",
      "Código limpo em Next.js + Tailwind",
      "Animações mínimas (CSS)",
    ],
    example:
      "Landing page para um dentista com seções estáticas: hero, serviços, depoimentos e contato.",
    status: "available",
  },
  {
    id: "pro",
    label: "Pro",
    title: "Com movimento",
    description:
      "Tudo do nível Básico, somado a animações e microinterações com Framer Motion: elementos que reagem ao scroll e transições suaves entre seções.",
    features: [
      "Tudo do nível Básico",
      "Animações com Framer Motion",
      "Reveals ao rolar a página",
      "Microinterações em botões e cards",
    ],
    example:
      "A mesma landing page, mas com o hero animado, cards de serviço com hover states e seções que surgem suavemente ao rolar.",
    status: "available",
  },
  {
    id: "premium",
    label: "Premium",
    title: "Experiência imersiva",
    description:
      "Elementos 3D e interativos com Three.js, para páginas que precisam impressionar. Ainda é um nível que estou estudando e evoluindo — não é algo que entrego hoje, mas faz parte do meu caminho como desenvolvedor.",
    features: [
      "Tudo do nível Pro",
      "Elementos 3D com Three.js",
      "Cenas interativas",
      "Storytelling visual avançado",
    ],
    example:
      "A landing page do dentista com um elemento 3D interativo no hero, por exemplo.",
    status: "learning",
  },
];
