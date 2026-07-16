import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Tag } from "@/components/ui/Tag";
import { Button } from "@/components/ui/Button";
import { projects } from "@/lib/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) return {};

  return {
    title: project.name,
    description: project.summary,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) notFound();

  return (
    <main className="pb-28 pt-40 md:pt-48">
      <Container>
        <Link
          href="/#projetos"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-fg-muted transition-colors hover:text-fg"
        >
          <ArrowLeft size={14} />
          Voltar para projetos
        </Link>

        <header className="mt-8 flex flex-col gap-6 border-b border-border pb-12">
          <div className="flex flex-wrap items-center gap-4 font-mono text-xs uppercase tracking-widest text-fg-subtle">
            <span>{project.year}</span>
            <span className="h-1 w-1 rounded-full bg-fg-subtle" />
            <span>{project.role}</span>
            {project.status === "live" ? (
              <>
                <span className="h-1 w-1 rounded-full bg-fg-subtle" />
                <span className="flex items-center gap-2 text-accent">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  No ar
                </span>
              </>
            ) : null}
          </div>

          <h1 className="text-balance text-5xl font-semibold tracking-tight text-fg sm:text-6xl md:text-7xl">
            {project.name}
          </h1>

          <p className="max-w-2xl text-balance text-lg text-fg-muted sm:text-xl">
            {project.summary}
          </p>

          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <Tag key={tech}>{tech}</Tag>
            ))}
          </div>

          {project.liveUrl ? (
            <div className="mt-2">
              <Button href={project.liveUrl}>
                Visitar site
                <ArrowUpRight size={14} />
              </Button>
            </div>
          ) : null}
        </header>

        {project.image ? (
          <div className="relative mt-12 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border">
            <Image
              src={project.image}
              alt={`Captura de tela do projeto ${project.name}`}
              fill
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-cover object-top"
              priority
            />
          </div>
        ) : null}

        <div className="mt-12 max-w-2xl space-y-6 text-balance text-lg leading-relaxed text-fg-muted">
          {project.description.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      </Container>
    </main>
  );
}
