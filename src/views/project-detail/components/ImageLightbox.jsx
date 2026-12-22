"use client";

import Image from "next/image";

export default function ImageLightbox({
  images,
  index,
  alt,
  onClose,
  onPrevious,
  onNext,
  previousLabel,
  nextLabel,
  closeLabel,
}) {
  const hasMultiple = images.length > 1;

  return (
    <div
      className="fixed inset-0 z-[200] bg-ink/95"
      role="dialog"
      aria-modal="true"
      aria-label={closeLabel}
      onClick={onClose}
    >
      <div
        className="relative h-full w-full"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Opened image intentionally has no grayscale/filter classes,
            so it is shown in its original colors (unlike SketchImage). */}
        <Image
          src={images[index]}
          alt={alt}
          fill
          sizes="100vw"
          preload
          fetchPriority="high"
          className="object-contain"
        />

        <button
          type="button"
          onClick={onClose}
          aria-label={closeLabel}
          className="absolute end-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-ink font-hand text-xl text-paper shadow-lg transition hover:scale-105"
        >
          ✕
        </button>

        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={onPrevious}
              aria-label={previousLabel}
              className="absolute start-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-ink font-hand text-2xl text-paper shadow-lg transition hover:scale-105 md:start-6"
            >
              <span className="dir-arrow">←</span>
            </button>
            <button
              type="button"
              onClick={onNext}
              aria-label={nextLabel}
              className="absolute end-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-ink font-hand text-2xl text-paper shadow-lg transition hover:scale-105 md:end-6"
            >
              <span className="dir-arrow">→</span>
            </button>
            <div
              className="absolute bottom-5 left-1/2 z-10 -translate-x-1/2 font-hand text-lg text-white"
              dir="ltr"
            >
              {index + 1} / {images.length}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
