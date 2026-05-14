"use client";

import { motion, useReducedMotion } from "framer-motion";
import { TiltImage } from "@/components/ui/TiltImage";
import { useCallback, useState, type KeyboardEvent } from "react";

type GrowthHackFlipCardProps = {
  title: string;
  frontSrc: string;
  backSrc: string;
};

/**
 * Renders a 3D flip card: starts with the shared deck back; flip to reveal the case art.
 * Images use `object-contain` so nothing is cropped. Toggle via click or keyboard;
 * respects `prefers-reduced-motion`.
 */
export function GrowthHackFlipCard({
  title,
  frontSrc,
  backSrc,
}: GrowthHackFlipCardProps) {
  /** When true, the case-art front faces the viewer; initial state is deck back up. */
  const [showFront, setShowFront] = useState(false);
  const reduceMotion = useReducedMotion();

  const toggle = useCallback(() => {
    setShowFront((v) => !v);
  }, []);

  const onKeyDown = useCallback(
    (e: KeyboardEvent<HTMLButtonElement>) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggle();
      }
    },
    [toggle],
  );

  const duration = reduceMotion ? 0 : 0.55;

  return (
    <button
      aria-pressed={showFront}
      aria-label={`${title}. ${showFront ? "Case art visible" : "Deck back visible"}. Press to flip.`}
      className="group relative w-full cursor-pointer rounded-xl border border-white/10 bg-white/[0.04] text-left shadow-none backdrop-blur-sm transition hover:border-accent/35 hover:bg-white/[0.06] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/45 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
      onClick={toggle}
      onKeyDown={onKeyDown}
      type="button"
    >
      <div className="[perspective:1400px]">
        <motion.div
          animate={{ rotateY: showFront ? 0 : 180 }}
          className="relative aspect-[4/5] w-full [transform-style:preserve-3d]"
          transition={{ duration, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="absolute inset-0 overflow-hidden rounded-[11px] bg-white/[0.06] [backface-visibility:hidden] [-webkit-backface-visibility:hidden] [transform:rotateY(0deg)]">
            <TiltImage
              alt={`${title} — front`}
              className="absolute inset-0 h-full min-h-0 w-full"
              clipClassName="rounded-[11px]"
              fill
              imageClassName="object-contain"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              src={frontSrc}
              zoomable={false}
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent px-3 pb-3 pt-10">
              <p className="text-sm font-semibold text-white">{title}</p>
              <p className="text-xs text-white/80">Tap for deck back</p>
            </div>
          </div>

          <div className="absolute inset-0 overflow-hidden rounded-[11px] bg-white/[0.06] [backface-visibility:hidden] [-webkit-backface-visibility:hidden] [transform:rotateY(180deg)]">
            <TiltImage
              alt={`${title} — deck back`}
              className="absolute inset-0 h-full min-h-0 w-full"
              clipClassName="rounded-[11px]"
              fill
              imageClassName="object-contain"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              src={backSrc}
              zoomable={false}
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent px-3 pb-3 pt-12">
              <p className="text-sm font-semibold text-white">{title}</p>
              <p className="text-xs text-white/80">Tap to reveal</p>
            </div>
          </div>
        </motion.div>
      </div>
    </button>
  );
}
