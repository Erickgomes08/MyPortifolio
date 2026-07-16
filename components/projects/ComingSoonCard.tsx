"use client";

import { motion } from "framer-motion";

export function ComingSoonCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
      className="flex aspect-[16/10] flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-border p-10 text-center sm:aspect-auto sm:min-h-[220px]"
    >
      <span className="font-mono text-xs uppercase tracking-widest text-fg-subtle">
        Em construção
      </span>
      <p className="text-balance text-lg text-fg-muted">
        Novos projetos a caminho enquanto sigo evoluindo como desenvolvedor.
      </p>
    </motion.div>
  );
}
