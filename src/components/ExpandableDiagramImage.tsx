"use client";

import { X } from "lucide-react";
import Image from "next/image";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  type KeyboardEvent,
  type MouseEvent,
} from "react";

type ExpandableDiagramImageProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Classes for the inline (thumbnail) image. */
  thumbClassName: string;
};

/**
 * Renders a diagram thumbnail; opening a modal shows the same asset larger with
 * `object-contain` for readability. Closes via button, backdrop click, or Escape.
 */
export function ExpandableDiagramImage({
  src,
  alt,
  width,
  height,
  thumbClassName,
}: ExpandableDiagramImageProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const dialogId = useId();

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

  const onThumbKeyDown = useCallback(
    (e: KeyboardEvent<HTMLButtonElement>) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal();
      }
    },
    [openModal],
  );

  return (
    <>
      <button
        aria-controls={dialogId}
        aria-haspopup="dialog"
        aria-label={`View larger: ${alt}`}
        className="group relative block w-full overflow-hidden rounded-xl text-left ring-1 ring-white/10 transition hover:ring-accent/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
        onClick={openModal}
        onKeyDown={onThumbKeyDown}
        type="button"
      >
        <Image
          alt=""
          className={`${thumbClassName} cursor-zoom-in`}
          height={height}
          sizes="(max-width: 1024px) 100vw, 50vw"
          src={src}
          width={width}
        />
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 rounded-b-2xl bg-gradient-to-t from-black/55 to-transparent px-3 py-3 text-center text-xs font-medium text-white opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          Click to enlarge
        </span>
      </button>
      <p className="mt-2 text-center text-xs text-faint lg:text-left">
        Click image to enlarge
      </p>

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
              alt={alt}
              className="h-auto max-h-[min(82vh,50rem)] w-full object-contain"
              height={height}
              sizes="(max-width: 1200px) 94vw, 72rem"
              src={src}
              width={width}
            />
          </div>
        </div>
      </dialog>
    </>
  );
}
