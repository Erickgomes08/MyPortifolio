"use client";

import { motion } from "framer-motion";
import { Code2, Palette, PenTool } from "lucide-react";
import { SiNextdotjs, SiReact, SiTailwindcss, SiTypescript } from "react-icons/si";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const skills = [
  { name: "Frontend", icon: Code2 },
  { name: "UI Design", icon: PenTool },
  { name: "React", icon: SiReact },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "TypeScript", icon: SiTypescript },
  { name: "Tailwind", icon: SiTailwindcss },
  { name: "Design Gráfico", icon: Palette },
];

export function About() {
  return (
    <section id="sobre" className="py-28 md:py-36">
      <Container>
        <SectionHeading index="01" label="Sobre" title="Quem constrói isso" />

        <div className="mt-14 grid gap-16 lg:grid-cols-[1fr_1fr] lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6 text-balance text-xl leading-relaxed text-fg-muted sm:text-2xl"
          >
            <p>
              Sou estudante de Desenvolvimento de Sistemas e atualmente foco
              meus estudos em desenvolvimento{" "}
              <span className="text-fg">Front-end</span>, criando aplicações
              modernas utilizando tecnologias atuais.
            </p>
            <p>
              Além da programação, também produzo projetos de{" "}
              <span className="text-fg">design gráfico</span> como forma de
              explorar criatividade, identidade visual e comunicação.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {skills.map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group flex aspect-square flex-col justify-between rounded-2xl border border-border bg-bg-raised p-4 transition-colors hover:border-accent"
              >
                <div className="flex items-center justify-between">
                  <skill.icon
                    size={20}
                    className="text-fg-subtle transition-colors group-hover:text-accent"
                  />
                  <span className="font-mono text-[10px] text-fg-subtle">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <span className="text-sm font-medium leading-snug text-fg sm:text-base">
                  {skill.name}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
