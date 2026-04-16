"use client";

import { ImageCarouselHero } from "@/components/ui/ai-image-generator-hero";

const motifImages = [
  { id: "1", src: "/assets/motifs/modelMotif_01.svg", alt: "Blue motif", rotation: -14 },
  { id: "2", src: "/assets/motifs/modelMotif_02.svg", alt: "Green motif", rotation: -9 },
  { id: "3", src: "/assets/motifs/modelMotif_05.svg", alt: "Orange motif", rotation: 8 },
  { id: "4", src: "/assets/motifs/modelMotif_06.svg", alt: "Yellow motif", rotation: 14 },
  { id: "5", src: "/assets/motifs/modelMotif_09.svg", alt: "Indigo motif", rotation: -12 },
  { id: "6", src: "/assets/motifs/modelMotif_10.svg", alt: "Lime motif", rotation: 9 },
  { id: "7", src: "/assets/motifs/modelMotif_13.svg", alt: "Cream motif", rotation: -8 },
  { id: "8", src: "/assets/motifs/modelMotif_14.svg", alt: "Violet motif", rotation: 10 }
];

export default function ImageCarouselHeroDemo() {
  return (
    <main className="min-h-screen bg-[#fafafa] px-6 py-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <div className="rounded-[32px] border border-black/6 bg-white px-8 py-6 shadow-[0_10px_40px_rgba(0,0,0,0.04)]">
          <p className="text-xs font-medium uppercase tracking-[0.24em] text-black/45">Hero Experiment</p>
          <h1 className="mt-3 font-[Season_Mix] text-4xl font-normal tracking-[-0.03em] text-black">
            Motif orbit study
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-7 text-black/62">
            Replaces image cards with the actual motif SVG family so the effect feels closer to Sarvam’s campaign and startup-program visual language.
          </p>
        </div>
        <ImageCarouselHero
          title="India Builds AI."
          subtitle="National hackathon"
          description="Open to builders, students, researchers, and startups exploring useful AI for India."
          ctaText="Apply Now"
          onCtaClick={() => console.log("CTA clicked")}
          images={motifImages}
        />
      </div>
    </main>
  );
}
