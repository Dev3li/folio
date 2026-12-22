"use client";

import { useCallback, useEffect, useState } from "react";
import SketchImage from "@/components/SketchImage";
import ImageLightbox from "./ImageLightbox";

/**
 * Interactive image: clicking it opens the lightbox.
 * All state/effects live here so the sections that render it
 * (HeroImageSection, GallerySection) can stay Server Components.
 * Receives only serializable props (strings/arrays) from the server.
 */
export default function ZoomableImage({
  src,
  alt,
  images,
  initialIndex = 0,
  lightboxAlts,
  wrapperClassName,
  sizes,
  preload = false,
  fetchPriority,
  imageClassName,
  enlargeLabel,
  previousLabel,
  nextLabel,
  closeLabel,
}) {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const lightboxCount = images?.length || 0;

  const clampIndex = useCallback(
    (index) =>
      lightboxCount < 1
        ? 0
        : Math.min(Math.max(index, 0), lightboxCount - 1),
    [lightboxCount],
  );

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const showPreviousImage = useCallback(() => {
    setLightboxIndex((index) =>
      index === null || lightboxCount < 2
        ? index
        : (index - 1 + lightboxCount) % lightboxCount,
    );
  }, [lightboxCount]);
  const showNextImage = useCallback(() => {
    setLightboxIndex((index) =>
      index === null || lightboxCount < 2 ? index : (index + 1) % lightboxCount,
    );
  }, [lightboxCount]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setLightboxIndex(null);
        return;
      }
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;

      const isRtl = document.documentElement.dir === "rtl";
      const forward = (event.key === "ArrowRight") !== isRtl;
      setLightboxIndex((index) => {
        if (index === null || lightboxCount < 2) return index;
        return forward
          ? (index + 1) % lightboxCount
          : (index - 1 + lightboxCount) % lightboxCount;
      });
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, lightboxCount]);

  if (!src) return null;

  const currentLightboxIndex =
    lightboxIndex === null ? null : clampIndex(lightboxIndex);

  return (
    <>
      <button
        type="button"
        onClick={() => setLightboxIndex(clampIndex(initialIndex))}
        aria-label={enlargeLabel}
        className="block w-full cursor-zoom-in"
      >
        <SketchImage
          src={src}
          alt={alt}
          wrapperClassName={wrapperClassName}
          sizes={sizes}
          preload={preload}
          fetchPriority={fetchPriority}
          className={imageClassName}
        />
      </button>

      {currentLightboxIndex !== null && images[currentLightboxIndex] && (
        <ImageLightbox
          images={images}
          index={currentLightboxIndex}
          alt={lightboxAlts?.[currentLightboxIndex] ?? alt}
          onClose={closeLightbox}
          onPrevious={showPreviousImage}
          onNext={showNextImage}
          previousLabel={previousLabel}
          nextLabel={nextLabel}
          closeLabel={closeLabel}
        />
      )}
    </>
  );
}
