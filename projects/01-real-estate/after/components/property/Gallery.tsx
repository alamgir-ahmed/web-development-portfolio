"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronIcon, CloseIcon } from "@/components/icons";
import type { Photo } from "@/lib/photo-credits";

/**
 * Photo gallery: a mosaic on larger screens and a single photo with a counter on
 * phones. Any photo opens a full-screen lightbox (native <dialog>) that supports
 * arrow keys, Escape, swipe and returns focus to the photo that opened it.
 */
export function Gallery({ photos, title }: { photos: Photo[]; title: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const touchStart = useRef<number | null>(null);
  const [index, setIndex] = useState(0);

  const show = useCallback((target: number) => setIndex((target + photos.length) % photos.length), [photos.length]);

  const open = (target: number, opener: HTMLButtonElement) => {
    openerRef.current = opener;
    setIndex(target);
    dialogRef.current?.showModal();
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onKey = (event: KeyboardEvent) => {
      if (!dialog.open) return;
      if (event.key === "ArrowRight") show(index + 1);
      if (event.key === "ArrowLeft") show(index - 1);
    };
    const onClose = () => openerRef.current?.focus();
    dialog.addEventListener("keydown", onKey);
    dialog.addEventListener("close", onClose);
    return () => {
      dialog.removeEventListener("keydown", onKey);
      dialog.removeEventListener("close", onClose);
    };
  }, [index, show]);

  const current = photos[index];

  return (
    <>
      {/* Mosaic (tablet and desktop) */}
      <div className="hidden h-[30rem] grid-cols-4 grid-rows-2 gap-2 overflow-hidden rounded-card md:grid">
        {photos.slice(0, 5).map((photo, i) => (
          <button
            key={photo.src}
            type="button"
            onClick={(e) => open(i, e.currentTarget)}
            className={`group relative overflow-hidden bg-sand ${i === 0 ? "col-span-2 row-span-2" : ""}`}
            aria-label={
              i === 4
                ? `View all ${photos.length} photos, starting with photo 5: ${photo.alt}`
                : `Open photo ${i + 1} of ${photos.length}: ${photo.alt}`
            }
          >
            <Image
              src={photo.src}
              alt=""
              fill
              priority={i === 0}
              sizes={i === 0 ? "(min-width: 1200px) 600px, 50vw" : "(min-width: 1200px) 300px, 25vw"}
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            {i === 4 && (
              <span className="absolute bottom-3 right-3 rounded-full bg-paper/95 px-3 py-1.5 text-sm font-semibold text-ink shadow-soft">
                View all {photos.length} photos
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Single photo (phones) */}
      <button
        type="button"
        onClick={(e) => open(0, e.currentTarget)}
        className="relative block aspect-[4/3] w-full overflow-hidden rounded-card bg-sand md:hidden"
        aria-label={`Open gallery, ${photos.length} photos`}
      >
        <Image src={photos[0].src} alt="" fill priority sizes="100vw" className="object-cover" />
        <span className="absolute bottom-3 right-3 rounded-full bg-ink/80 px-3 py-1 text-sm font-semibold text-paper">1 / {photos.length}</span>
      </button>

      <dialog
        ref={dialogRef}
        aria-label={`Photos of ${title}`}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-ink/95 p-0 text-paper backdrop:bg-ink/80"
        onTouchStart={(e) => (touchStart.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchStart.current === null) return;
          const delta = e.changedTouches[0].clientX - touchStart.current;
          if (Math.abs(delta) > 50) show(index + (delta < 0 ? 1 : -1));
          touchStart.current = null;
        }}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between px-4 py-3 sm:px-6">
            <p className="text-sm font-semibold" aria-live="polite">
              Photo {index + 1} of {photos.length}
            </p>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="rounded-full p-2 hover:bg-paper/10"
              aria-label="Close gallery"
            >
              <CloseIcon size={26} />
            </button>
          </div>
          <div className="relative flex-1">
            {current && (
              <Image key={current.src} src={current.src} alt={current.alt} fill sizes="100vw" className="object-contain" />
            )}
            <button
              type="button"
              onClick={() => show(index - 1)}
              className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-ink/60 p-3 hover:bg-ink sm:left-6"
              aria-label="Previous photo"
            >
              <ChevronIcon direction="left" size={26} />
            </button>
            <button
              type="button"
              onClick={() => show(index + 1)}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-ink/60 p-3 hover:bg-ink sm:right-6"
              aria-label="Next photo"
            >
              <ChevronIcon size={26} />
            </button>
          </div>
          <p className="px-4 py-3 text-center text-sm text-sand/90 sm:px-6">
            {current?.alt}. Photo: {current?.photographer} / Unsplash. Illustrative image.
          </p>
        </div>
      </dialog>
    </>
  );
}
