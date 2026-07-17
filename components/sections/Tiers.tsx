"use client";

import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projectTiers } from "@/lib/data/tiers";

export function Tiers() {
  return (
    <section id="niveis" className="py-28 md:py-36">
      <Container>
        <SectionHeading
          index="04"
          label="Como eu trabalho"
          title="Níveis de projeto"
          description="Um mesmo pedido — por exemplo, uma landing page para um dentista — pode ser feito em diferentes níveis de acabamento e complexidade. Veja como isso muda de um nível para outro."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {projectTiers.map((tier, i) => (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`flex flex-col rounded-2xl border p-6 ${
                tier.status === "learning"
                  ? "border-dashed border-border bg-transparent"
                  : "border-border bg-bg-raised"
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-mono text-xs uppercase tracking-widest text-accent">
                  {tier.label}
                </h3>
                {tier.status === "learning" ? (
                  <span className="flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-fg-subtle">
                    <Sparkles size={11} />
                    Em estudo
                  </span>
                ) : null}
              </div>

              <h4 className="mt-3 text-xl font-semibold tracking-tight text-fg sm:text-2xl">
                {tier.title}
              </h4>

              <p className="mt-3 text-sm text-fg-muted sm:text-base">
                {tier.description}
              </p>

              <ul className="mt-6 space-y-2.5">
                {tier.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm text-fg-muted"
                  >
                    <Check size={15} className="mt-0.5 shrink-0 text-fg-subtle" />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-6 border-t border-border/60 pt-5">
                <span className="font-mono text-[10px] uppercase tracking-widest text-fg-subtle">
                  Exemplo
                </span>
                <p className="mt-2 text-sm text-fg-muted">{tier.example}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
