"use client";

import { motion } from "framer-motion";
import { Mail, Send } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/lib/data/site";

const links = [
  { label: "Email", value: site.email, href: `mailto:${site.email}`, icon: Mail },
  { label: "GitHub", value: site.github.label, href: site.github.url, icon: SiGithub },
];

export function Contact() {
  return (
    <section id="contato" className="py-28 md:py-36">
      <Container>
        <SectionHeading
          index="05"
          label="Contato"
          title="Vamos conversar"
          align="center"
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="mt-14 flex flex-col items-center gap-10"
        >
          <div className="flex flex-col items-center gap-4">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="group flex items-center gap-3 font-mono text-sm text-fg-muted transition-colors hover:text-fg sm:text-base"
              >
                <link.icon size={16} className="text-fg-subtle" />
                <span className="uppercase tracking-widest text-fg-subtle">
                  {link.label}
                </span>
                <span className="h-px w-6 bg-border transition-colors group-hover:bg-accent" />
                <span>{link.value}</span>
              </a>
            ))}
          </div>

          <Button href={`mailto:${site.email}`}>
            Enviar mensagem
            <Send size={14} />
          </Button>
        </motion.div>
      </Container>
    </section>
  );
}
