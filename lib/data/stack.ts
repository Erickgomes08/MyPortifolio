import { Code2, Image as ImageIcon, Layout, Palette, Server } from "lucide-react";
import {
  SiFigma,
  SiFramer,
  SiGit,
  SiGithub,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";

type IconComponent = React.ComponentType<{ size?: number; className?: string }>;

export type StackItem = {
  name: string;
  icon: IconComponent;
};

export type StackCategory = {
  title: string;
  items: StackItem[];
};

export const stackCategories: StackCategory[] = [
  {
    title: "Frontend",
    items: [
      { name: "React", icon: SiReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Framer Motion", icon: SiFramer },
    ],
  },
  {
    title: "Backend",
    items: [
      { name: "Node.js", icon: SiNodedotjs },
      { name: "REST APIs", icon: Server },
    ],
  },
  {
    title: "Ferramentas",
    items: [
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: SiGithub },
      { name: "VS Code", icon: Code2 },
      { name: "Vercel", icon: SiVercel },
    ],
  },
  {
    title: "Design",
    items: [
      { name: "Figma", icon: SiFigma },
      { name: "Affinity Designer", icon: ImageIcon },
      { name: "Identidade Visual", icon: Palette },
      { name: "Posters Editoriais", icon: Layout },
    ],
  },
];
