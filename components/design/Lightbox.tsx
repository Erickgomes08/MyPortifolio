"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { DesignPiece } from "@/lib/data/design";

export function Lightbox({
  piece,
  onClose,
}: {
  piece: DesignPiece | null;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {piece ? (
        <LightboxContent key={piece.slug} piece={piece} onClose={onClose} />
      ) : null}
    </AnimatePresence>
  );
}

function LightboxContent({
  piece,
  onClose,
}: {
  piece: DesignPiece;
  onClose: () => void;
}) {
  const [index, setIndex] = useState(0);
  const hasMultiple = piece.images.length > 1;

  const next = () => setIndex((i) => (i + 1) % piece.images.length);
  const prev = () => setIndex((i) => (i - 1 + piece.images.length) % piece.images.length);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };

    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[100] bg-bg/95 backdrop-blur-sm"
    >
      <button
        type="button"
        aria-label="Fechar"
        onClick={onClose}
        className="fixed right-5 top-5 z-[110] flex h-10 w-10 items-center justify-center rounded-full border border-border bg-bg/80 text-fg-muted transition-colors hover:border-accent hover:text-accent sm:right-8 sm:top-8"
      >
        <X size={18} />
      </button>

      <div
        className="h-full w-full overflow-y-auto"
        onClick={onClose}
      >
        <div className="flex min-h-full w-full p-4 py-20 sm:p-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="m-auto flex w-full max-w-5xl flex-col items-center gap-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative mx-auto aspect-[4/5] h-[42svh] max-h-[440px] w-auto overflow-hidden rounded-2xl border border-border sm:h-[58svh] sm:max-h-[600px]">
              <Image
                src={piece.images[index]}
                alt={`${piece.title} — imagem ${index + 1} de ${piece.images.length}`}
                fill
                sizes="(max-width: 640px) 90vw, 512px"
                className="object-cover"
                priority
              />

              {hasMultiple ? (
                <>
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Imagem anterior"
                    className="absolute left-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-fg/20 bg-bg/70 text-fg backdrop-blur-sm transition-colors hover:border-accent hover:text-accent"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Próxima imagem"
                    className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-fg/20 bg-bg/70 text-fg backdrop-blur-sm transition-colors hover:border-accent hover:text-accent"
                  >
                    <ChevronRight size={18} />
                  </button>
                  <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-fg/20 bg-bg/70 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-fg backdrop-blur-sm">
                    {index + 1} / {piece.images.length}
                  </span>
                </>
              ) : null}
            </div>

            <div className="flex flex-col items-center gap-1.5 text-center">
              <p className="font-mono text-xs uppercase tracking-widest text-fg-subtle">
                {piece.category} · {piece.year}
              </p>
              <h3 className="text-2xl font-semibold text-fg sm:text-3xl">
                {piece.title}
              </h3>
              <p className="max-w-md text-sm text-fg-muted sm:text-base">
                {piece.blurb}
              </p>
            </div>

            {hasMultiple ? (
              <div className="flex items-center gap-2">
                {piece.images.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`Ir para imagem ${i + 1}`}
                    onClick={() => setIndex(i)}
                    className={`h-1.5 rounded-full transition-all ${
                      i === index ? "w-6 bg-accent" : "w-1.5 bg-border"
                    }`}
                  />
                ))}
              </div>
            ) : null}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
