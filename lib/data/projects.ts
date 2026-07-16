export type Project = {
  slug: string;
  name: string;
  summary: string;
  description: string[];
  stack: string[];
  role: string;
  year: string;
  liveUrl?: string;
  status: "live" | "in-progress";
  image?: string;
};

export const projects: Project[] = [
  {
    slug: "ossconnect",
    name: "OSSConnect",
    summary:
      "Plataforma de gestão para academias — do check-in ao financeiro, em uma landing page pública e um dashboard de acesso restrito.",
    description: [
      "OSSConnect é uma parceria em fase inicial: uma plataforma de gestão para academias, cobrindo check-in de alunos, controle financeiro e engajamento em um só lugar.",
      "Fui responsável pela landing page pública, que apresenta o produto e converte visitantes em demonstrações, e pela interface do dashboard — um sistema de acesso restrito voltado a academias pagantes, ainda em desenvolvimento e fora do ar publicamente.",
      "O foco do trabalho foi traduzir a identidade da marca em uma interface limpa, rápida e responsiva, usando as mesmas ferramentas modernas que uso no meu dia a dia de estudo.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    role: "Desenvolvimento front-end",
    year: "2026",
    liveUrl: "https://ossconnect.com.br/",
    status: "live",
    image: "/projects/ossconnect-cover.png",
  },
];
