"use client";

import type React from "react";
import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";

interface ImageCard {
  id: string;
  src: string;
  alt: string;
  rotation: number;
}

interface ImageCarouselHeroProps {
  title: string;
  subtitle: string;
  description: string;
  ctaText: string;
  onCtaClick?: () => void;
  images: ImageCard[];
  features?: Array<{
    title: string;
    description: string;
  }>;
}

export function ImageCarouselHero({
  title,
  subtitle,
  description,
  ctaText,
  onCtaClick,
  images,
  features = [
    {
      title: "Builder-friendly",
      description: "Open to students, researchers, startups, and product builders."
    },
    {
      title: "India-shaped problems",
      description: "Grounded in voice, documents, translation, and multimodal use cases."
    },
    {
      title: "Beyond the demo",
      description: "Built for teams exploring systems that can survive real deployment."
    }
  ]
}: ImageCarouselHeroProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [rotatingCards, setRotatingCards] = useState<number[]>([]);
  const [containerWidth, setContainerWidth] = useState(1200);

  useEffect(() => {
    const interval = setInterval(() => {
      setRotatingCards((prev) => prev.map((_, i) => (prev[i] + 0.35) % 360));
    }, 50);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    setRotatingCards(images.map((_, i) => i * (360 / images.length)));
  }, [images.length]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setContainerWidth(rect.width);
    setMousePosition({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height
    });
  };

  return (
    <div className="relative w-full overflow-hidden rounded-[40px] bg-[linear-gradient(180deg,#fdfdfd_0%,#fbfcff_58%,#f5f7ff_100%)]">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,181,92,0.18),transparent_68%)] blur-3xl" />
        <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(164,183,255,0.14),transparent_72%)] blur-3xl" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(188,215,146,0.12),transparent_72%)] blur-3xl" />
      </div>

      <div className="relative z-10 flex min-h-[960px] flex-col items-center justify-center px-4 py-20 sm:px-6 lg:px-8">
        <div
          className="relative mb-10 h-[340px] w-full max-w-6xl sm:mb-14 sm:h-[420px] lg:h-[500px]"
          onMouseMove={handleMouseMove}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            {images.map((image, index) => {
              const angle = (rotatingCards[index] || 0) * (Math.PI / 180);
              const radius = containerWidth < 640 ? 120 : containerWidth < 1024 ? 160 : 210;
              const x = Math.cos(angle) * radius;
              const y = Math.sin(angle) * radius * 0.56;

              const perspectiveX = (mousePosition.x - 0.5) * 12;
              const perspectiveY = (mousePosition.y - 0.5) * 12;

              return (
                <div
                  key={image.id}
                  className="absolute h-20 w-20 transition-all duration-300 sm:h-24 sm:w-24 lg:h-28 lg:w-28"
                  style={{
                    transform: `
                      translate(${x}px, ${y}px)
                      rotateX(${perspectiveY}deg)
                      rotateY(${perspectiveX}deg)
                      rotateZ(${image.rotation}deg)
                    `,
                    transformStyle: "preserve-3d"
                  }}
                >
                  <div
                    className={cn(
                      "group relative h-full w-full overflow-hidden rounded-[999px]",
                      "transition-all duration-300 hover:scale-110"
                    )}
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    <Image
                      src={image.src || "/placeholder.svg"}
                      alt={image.alt}
                      fill
                      className="object-contain drop-shadow-[0_0_20px_rgba(117,136,255,0.22)] transition-transform duration-500 group-hover:scale-105"
                      priority={index < 4}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="relative z-20 mx-auto mb-12 max-w-2xl text-center sm:mb-16">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.26em] text-black/45">{subtitle}</p>
          <h1 className="mb-4 font-[Season_Mix] text-4xl font-normal leading-[1.02] tracking-[-0.04em] text-foreground sm:mb-6 sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="text-lg leading-8 text-black/62 sm:text-xl">{description}</p>

          <button
            onClick={onCtaClick}
            className={cn(
              "group mt-8 inline-flex items-center gap-2 rounded-full px-8 py-3",
              "bg-black font-medium text-white",
              "shadow-[inset_0_0_12px_rgba(255,255,255,0.45)] transition-all duration-300 hover:scale-[1.03] hover:shadow-lg",
              "focus:outline-none focus:ring-2 focus:ring-black/20 focus:ring-offset-2 active:scale-95"
            )}
          >
            {ctaText}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        <div className="relative z-20 mt-8 grid w-full max-w-4xl grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className={cn(
                "rounded-[24px] border border-black/6 bg-white/72 p-6 text-center backdrop-blur-sm transition-all duration-300 hover:bg-white/90",
                "shadow-[0_10px_30px_rgba(0,0,0,0.03)]"
              )}
            >
              <h3 className="mb-2 text-lg font-medium text-foreground transition-colors sm:text-xl">
                {feature.title}
              </h3>
              <p className="text-sm leading-7 text-black/58 sm:text-base">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
