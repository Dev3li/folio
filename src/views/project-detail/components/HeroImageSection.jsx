import ZoomableImage from "./ZoomableImage";

// Server Component: only the ZoomableImage inside it is interactive.
export default function HeroImageSection({
  src,
  alt,
  images,
  initialIndex,
  lightboxAlts,
  enlargeLabel,
  previousLabel,
  nextLabel,
  closeLabel,
}) {
  if (!src) return null;

  return (
    <div className="project-hero-media mb-20 sketch-border overflow-hidden">
      <ZoomableImage
        src={src}
        alt={alt}
        images={images}
        initialIndex={initialIndex}
        lightboxAlts={lightboxAlts}
        wrapperClassName="h-64 w-full md:h-[480px]"
        sizes="(max-width: 768px) 100vw, 1152px"
        preload
        fetchPriority="high"
        imageClassName="object-cover"
        enlargeLabel={enlargeLabel}
        previousLabel={previousLabel}
        nextLabel={nextLabel}
        closeLabel={closeLabel}
      />
    </div>
  );
}
