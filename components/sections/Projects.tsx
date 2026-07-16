import { ComingSoonCard } from "@/components/projects/ComingSoonCard";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/lib/data/projects";

export function Projects() {
  return (
    <section id="projetos" className="py-28 md:py-36">
      <Container>
        <SectionHeading
          index="02"
          label="Projetos"
          title="Trabalhos em desenvolvimento"
          description="Ainda no início da carreira — cada projeto aqui é construído com atenção a código limpo, performance e boa experiência de uso."
        />

        <div className="mt-14 grid gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
          <ComingSoonCard />
        </div>
      </Container>
    </section>
  );
}
