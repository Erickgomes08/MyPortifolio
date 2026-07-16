"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { site } from "@/lib/data/site";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      <Container className="relative grid gap-16 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div>
          <motion.p
            initial="hidden"
            animate="show"
            custom={0}
            variants={fadeUp}
            className="font-mono text-xs uppercase tracking-[0.3em] text-fg-subtle"
          >
            {site.role}
          </motion.p>

          <motion.h1
            initial="hidden"
            animate="show"
            custom={0.1}
            variants={fadeUp}
            className="mt-6 text-balance text-5xl font-semibold leading-[1.03] tracking-tight text-fg sm:text-6xl md:text-7xl xl:text-8xl"
          >
            Construindo
            <br />
            interfaces.
            <br />
            <span className="text-fg-muted">
              Criando identidades <span className="text-accent">visuais.</span>
            </span>
          </motion.h1>

          <motion.p
            initial="hidden"
            animate="show"
            custom={0.25}
            variants={fadeUp}
            className="mt-8 max-w-md text-balance text-base text-fg-muted sm:text-lg"
          >
            Sou {site.fullName.split(" ")[0]}, estudante de Desenvolvimento de
            Sistemas focado em Front-end. Construo interfaces modernas e, nas
            horas livres, exploro design gráfico por paixão.
          </motion.p>

          <motion.div
            initial="hidden"
            animate="show"
            custom={0.4}
            variants={fadeUp}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Button href="/#projetos">Ver Projetos</Button>
            <Button href="/#design" variant="ghost">
              Ver Design
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto aspect-square w-full max-w-sm"
        >
          <div className="absolute inset-0 rounded-full border border-border" />
          <div className="absolute inset-8 rounded-full border border-border" />
          <div className="absolute inset-16 rounded-full border border-border" />

          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0"
          >
            <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full bg-accent" />
          </motion.div>

          <div className="absolute inset-x-10 top-1/2 h-px -translate-y-1/2 bg-border" />
          <div className="absolute inset-y-10 left-1/2 w-px -translate-x-1/2 bg-border" />

          <div className="absolute left-1/2 top-1/2 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent">
            <span className="font-mono text-xs uppercase tracking-widest text-bg">
              FE / UI
            </span>
          </div>

          <span className="absolute bottom-0 right-0 font-mono text-[10px] uppercase tracking-widest text-fg-subtle">
            Rev. 2026
          </span>
        </motion.div>
      </Container>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="absolute bottom-10 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-fg-subtle">
          Scroll
        </span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="h-8 w-px bg-fg-subtle"
        />
      </motion.div>
    </section>
  );
}
