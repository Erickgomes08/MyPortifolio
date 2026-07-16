import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] items-center py-32">
      <Container className="flex flex-col items-center gap-8 text-center">
        <span className="font-mono text-sm uppercase tracking-[0.3em] text-fg-subtle">
          Erro 404
        </span>
        <h1 className="text-balance text-5xl font-semibold tracking-tight text-fg sm:text-7xl">
          Página não <span className="text-accent">encontrada</span>
        </h1>
        <p className="max-w-md text-fg-muted">
          O conteúdo que você procura não existe ou foi movido.
        </p>
        <Button href="/#hero">Voltar para o início</Button>
        <Link
          href="/#projetos"
          className="font-mono text-xs uppercase tracking-widest text-fg-muted hover:text-fg"
        >
          Ver projetos
        </Link>
      </Container>
    </main>
  );
}
