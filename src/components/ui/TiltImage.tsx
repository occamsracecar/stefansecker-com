"use client";

import { motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import Image from "next/image";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
} from "react";

const MAX_TILT_DEG = 5;
const GLARE_ALPHA = 0.14;
const DEFAULT_MODAL_W = 1600;
const DEFAULT_MODAL_H = 900;

export type TiltImageProps = {
  src: string;
  alt: string;
  sizes: string;
  /** When true, `Image` uses `fill` (parent must be sized, e.g. `absolute inset-0`). */
  fill?: boolean;
  /** Required when `fill` is false. */
  width?: number;
  height?: number;
  priority?: boolean;
  /** Extra classes on the perspective root. */
  className?: string;
  /** Classes on the `next/image` element (e.g. `object-contain`, borders). */
  imageClassName?: string;
  /** Corner radius on the tilt clip + glare (match parent card rounding). */
  clipClassName?: string;
  /**
   * When true (default), clicking opens a zoom dialog. Set false inside other
   * interactive targets (e.g. flip cards) where tilt/glare only is desired.
   */
  zoomable?: boolean;
};

/**
 * Subtle 3D tilt + moving glare on hover; optional click-to-zoom dialog.
 * Resets on mouse leave; respects `prefers-reduced-motion` (tilt off, zoom unchanged).
 *
 * `fill` mode: parent supplies size (e.g. `absolute inset-0`); pass `zoomable={false}` when
 * nested inside another button. `clipClassName` should match the visible corner radius.
 */
export function TiltImage({
  src,
  alt,
  sizes,
  fill = false,
  width,
  height,
  priority = false,
  className = "",
  imageClassName = "",
  zoomable = true,
  clipClassName = "rounded-xl",
}: TiltImageProps) {
  const reduceMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const dialogId = useId();
  const frameRef = useRef<HTMLDivElement>(null);

  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const modalW = width ?? DEFAULT_MODAL_W;
  const modalH = height ?? DEFAULT_MODAL_H;

  const close = useCallback(() => {
    dialogRef.current?.close();
  }, []);

  const openModal = useCallback(() => {
    dialogRef.current?.showModal();
  }, []);

  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;
    return () => {
      if (el.open) el.close();
    };
  }, []);

  const onDialogClick = useCallback(
    (e: MouseEvent<HTMLDialogElement>) => {
      if (e.target === dialogRef.current) close();
    },
    [close],
  );

  const onFrameMove = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      if (reduceMotion) return;
      const el = frameRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const clampedPx = Math.min(1, Math.max(0, px));
      const clampedPy = Math.min(1, Math.max(0, py));
      const rotateY = (clampedPx - 0.5) * 2 * MAX_TILT_DEG;
      const rotateX = (0.5 - clampedPy) * 2 * MAX_TILT_DEG;
      setTilt({
        rx: rotateX,
        ry: rotateY,
        gx: clampedPx * 100,
        gy: clampedPy * 100,
      });
    },
    [reduceMotion],
  );

  const onFrameLeave = useCallback(() => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  }, []);

  const onKeyDown = useCallback(
    (e: KeyboardEvent<HTMLButtonElement>) => {
      if (!zoomable) return;
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal();
      }
    },
    [openModal, zoomable],
  );

  const shadowX = -tilt.ry * 0.65;
  const shadowY = -tilt.rx * 0.65;

  const fillStretch = fill ? "h-full min-h-0" : "";

  const glareStyle: CSSProperties = {
    background: `radial-gradient(circle 42% at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,${GLARE_ALPHA}) 0%, transparent 72%)`,
    opacity: reduceMotion ? 0 : 1,
  };

  const frameInner = (
    <div
      className={`relative overflow-hidden ${clipClassName} ${fill ? "h-full min-h-0 w-full" : ""}`}
      onMouseLeave={onFrameLeave}
      onMouseMove={onFrameMove}
      ref={frameRef}
    >
      <motion.div
        animate={{
          rotateX: reduceMotion ? 0 : tilt.rx,
          rotateY: reduceMotion ? 0 : tilt.ry,
        }}
        className={`relative ${fill ? "h-full w-full" : ""}`}
        style={{
          transformPerspective: 1000,
          transformStyle: "preserve-3d",
          boxShadow: reduceMotion
            ? "0 10px 24px rgba(0,0,0,0.28)"
            : `${shadowX}px ${shadowY}px 28px rgba(0, 0, 0, 0.38)`,
        }}
        transition={{ type: "spring", stiffness: 380, damping: 30, mass: 0.35 }}
      >
        {fill ? (
          <Image
            alt={alt || "Figure"}
            className={imageClassName}
            fill
            priority={priority}
            sizes={sizes}
            src={src}
          />
        ) : (
          <Image
            alt={alt || "Figure"}
            className={`h-auto w-full object-contain ${imageClassName}`}
            height={height!}
            priority={priority}
            sizes={sizes}
            src={src}
            width={width!}
          />
        )}
        <div
          aria-hidden
          className={`pointer-events-none absolute inset-0 mix-blend-soft-light ${clipClassName}`}
          style={glareStyle}
        />
      </motion.div>
    </div>
  );

  const shellClass = zoomable
    ? `relative block w-full ${fillStretch} cursor-zoom-in border-0 bg-transparent p-0 text-left ring-1 ring-white/10 transition hover:ring-accent/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas ${clipClassName}`
    : `relative block w-full ${fillStretch} ring-1 ring-white/10 ${clipClassName}`;

  const interactiveShell = zoomable ? (
    <button
      aria-controls={dialogId}
      aria-haspopup="dialog"
      className={shellClass}
      onClick={openModal}
      onKeyDown={onKeyDown}
      type="button"
    >
      {frameInner}
    </button>
  ) : (
    <div className={shellClass}>{frameInner}</div>
  );

  return (
    <>
      <div
        className={`relative w-full [perspective:1000px] ${fill ? "h-full min-h-0" : ""} ${className}`}
        style={{ perspective: 1000 }}
      >
        {interactiveShell}
      </div>

      {zoomable ? (
        <dialog
          className="fixed left-1/2 top-1/2 z-50 box-border max-h-[min(92vh,56rem)] w-[min(94vw,72rem)] -translate-x-1/2 -translate-y-1/2 rounded-xl border-0 bg-zinc-950 p-0 text-zinc-100 shadow-2xl backdrop:bg-black/70 open:backdrop:bg-black/70"
          id={dialogId}
          onClick={onDialogClick}
          ref={dialogRef}
        >
          <div className="relative flex max-h-[min(92vh,56rem)] flex-col">
            <button
              className="absolute right-3 top-3 z-10 rounded-full bg-white/10 p-2 text-white ring-1 ring-white/20 transition hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              onClick={close}
              type="button"
            >
              <X aria-hidden className="size-5" strokeWidth={1.75} />
              <span className="sr-only">Close enlarged image</span>
            </button>
            <div className="flex max-h-[min(88vh,54rem)] items-center justify-center overflow-auto p-6 pt-14">
              <Image
                alt={alt || "Figure"}
                className="h-auto max-h-[min(82vh,50rem)] w-full object-contain"
                height={modalH}
                sizes="(max-width: 1200px) 94vw, 72rem"
                src={src}
                width={modalW}
              />
            </div>
          </div>
        </dialog>
      ) : null}
    </>
  );
}
