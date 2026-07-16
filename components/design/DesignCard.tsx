"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Layers } from "lucide-react";
import type { DesignPiece } from "@/lib/data/design";

export function DesignCard({
  piece,
  className = "",
  onOpen,
  priority = false,
}: {
  piece: DesignPiece;
  className?: string;
  onOpen: () => void;
  priority?: boolean;
}) {
  return (
    <motion.button
      type="button"
      onClick={onOpen}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative overflow-hidden rounded-2xl border border-border text-left ${className}`}
    >
      <Image
        src={piece.images[0]}
        alt={piece.title}
        fill
        priority={priority}
        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-bg/90 via-bg/10 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />

      {piece.images.length > 1 ? (
        <span className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-accent px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-bg shadow-lg">
          <Layers size={12} strokeWidth={2.5} />
          {piece.images.length} versões
        </span>
      ) : null}

      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-5">
        <span className="font-mono text-[10px] uppercase tracking-widest text-fg-muted">
          {piece.category}
        </span>
        <span className="text-xl font-semibold text-fg sm:text-2xl">
          {piece.title}
        </span>
        {piece.images.length > 1 ? (
          <div className="flex items-center gap-2">
            <div className="flex gap-1">
              {piece.images.map((_, i) => (
                <span
                  key={i}
                  className={`h-1 w-4 rounded-full ${i === 0 ? "bg-accent" : "bg-fg/30"}`}
                />
              ))}
            </div>
            <span className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-widest text-fg-muted">
              Ver evolução
              <ArrowRight size={10} />
            </span>
          </div>
        ) : null}
      </div>
    </motion.button>
  );
}
