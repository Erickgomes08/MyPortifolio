"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Tag } from "@/components/ui/Tag";
import type { Project } from "@/lib/data/projects";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="group overflow-hidden rounded-3xl border border-border bg-bg-raised"
    >
      <Link href={`/projetos/${project.slug}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/10]">
          {project.image ? (
            <Image
              src={project.image}
              alt={`Captura de tela do projeto ${project.name}`}
              fill
              sizes="(max-width: 768px) 100vw, 896px"
              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
              priority={index === 0}
            />
          ) : (
            <div
              aria-hidden
              className="absolute inset-0 opacity-[0.06]"
              style={{
                backgroundImage:
                  "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-bg from-15% via-bg/70 via-45% to-bg/20" />

          <div className="absolute inset-x-0 top-0 flex items-center justify-between p-8 sm:p-10">
            <span className="font-mono text-xs uppercase tracking-widest text-fg-subtle">
              {String(index + 1).padStart(2, "0")} / {project.year}
            </span>
            {project.status === "live" ? (
              <span className="flex items-center gap-2 rounded-full bg-bg/70 px-3 py-1 font-mono text-xs uppercase tracking-widest text-accent backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                No ar
              </span>
            ) : (
              <span className="rounded-full bg-bg/70 px-3 py-1 font-mono text-xs uppercase tracking-widest text-fg-subtle backdrop-blur-sm">
                Em desenvolvimento
              </span>
            )}
          </div>

          <h3 className="absolute inset-x-0 bottom-0 text-balance p-6 font-display text-2xl font-semibold tracking-tight text-fg drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)] transition-transform duration-500 ease-out group-hover:-translate-y-1 sm:p-10 sm:text-6xl">
            {project.name}
          </h3>
        </div>

        <div className="border-t border-border p-8 sm:p-10">
          <p className="max-w-lg text-fg-muted">{project.summary}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <Tag key={tech}>{tech}</Tag>
            ))}
          </div>
          <span className="mt-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-fg transition-colors group-hover:text-accent">
            Ver case study
            <ArrowRight
              size={14}
              aria-hidden
              className="transition-transform group-hover:translate-x-1"
            />
          </span>
        </div>
      </Link>
    </motion.article>
  );
}
