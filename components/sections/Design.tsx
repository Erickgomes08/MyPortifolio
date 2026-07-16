"use client";

import { useState } from "react";
import { DesignCard } from "@/components/design/DesignCard";
import { Lightbox } from "@/components/design/Lightbox";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { designPieces } from "@/lib/data/design";

const [dontBeDumb, years49, tooLoud, heavyDuty, boyIsAGun] = designPieces;

export function Design() {
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const activePiece = designPieces.find((p) => p.slug === activeSlug) ?? null;

  return (
    <section id="design" className="py-28 md:py-36">
      <Container>
        <SectionHeading
          index="03"
          label="Design"
          title="Design gráfico"
          description="Prática pessoal, não trabalho profissional: exercícios de identidade visual, collage e composição editorial."
        />

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6 lg:auto-rows-[130px]">
          <DesignCard
            piece={dontBeDumb}
            priority
            onOpen={() => setActiveSlug(dontBeDumb.slug)}
            className="aspect-[4/5] sm:aspect-auto lg:col-span-4 lg:row-span-4"
          />
          <DesignCard
            piece={years49}
            onOpen={() => setActiveSlug(years49.slug)}
            className="aspect-[4/5] sm:aspect-auto lg:col-span-2 lg:row-span-2"
          />
          <DesignCard
            piece={tooLoud}
            onOpen={() => setActiveSlug(tooLoud.slug)}
            className="aspect-[4/5] sm:aspect-auto lg:col-span-2 lg:row-span-2"
          />
          <DesignCard
            piece={heavyDuty}
            onOpen={() => setActiveSlug(heavyDuty.slug)}
            className="aspect-[4/5] sm:aspect-auto lg:col-span-3 lg:row-span-2"
          />
          <DesignCard
            piece={boyIsAGun}
            onOpen={() => setActiveSlug(boyIsAGun.slug)}
            className="aspect-[4/5] sm:aspect-auto lg:col-span-3 lg:row-span-2"
          />
        </div>
      </Container>

      <Lightbox piece={activePiece} onClose={() => setActiveSlug(null)} />
    </section>
  );
}
