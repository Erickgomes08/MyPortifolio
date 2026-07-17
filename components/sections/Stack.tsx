"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { stackCategories } from "@/lib/data/stack";

export function Stack() {
  return (
    <section id="stack" className="py-28 md:py-36">
      <Container>
        <SectionHeading index="05" label="Stack" title="Ferramentas de trabalho" />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stackCategories.map((category, i) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-2xl border border-border bg-bg-raised p-6"
            >
              <h3 className="font-mono text-xs uppercase tracking-widest text-accent">
                {category.title}
              </h3>
              <ul className="mt-5 space-y-3">
                {category.items.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-center gap-2.5 border-b border-border/60 pb-3 text-sm text-fg-muted last:border-0 last:pb-0 sm:text-base"
                  >
                    <item.icon size={16} className="shrink-0 text-fg-subtle" />
                    {item.name}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
