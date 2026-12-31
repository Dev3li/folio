import Section from "./Section";
import ZoomableImage from "./ZoomableImage";

// Server Component: only the ZoomableImage thumbnails inside it are interactive.
export default function GallerySection({
  images = [],
  allImages,
  alts = [],
  lightboxAlts,
  labels,
  enlargeLabel,
  previousLabel,
  nextLabel,
  closeLabel,
}) {
  if (images.length <= 1) return null;

  return (
    <Section title={labels.title} subtitle={labels.subtitle}>
      <div className="grid sm:grid-cols-2 gap-5">
        {images.slice(1).map((img, index) => (
          <div key={`${img}-${index}`} className="project-gallery-media sketch-border overflow-hidden">
            <ZoomableImage
              src={img}
              alt={alts[index]}
              images={allImages}
              initialIndex={Math.max(0, allImages.indexOf(img))}
              lightboxAlts={lightboxAlts}
              wrapperClassName="h-52 w-full md:h-72"
              sizes="(max-width: 768px) 100vw, 576px"
              imageClassName="object-cover"
              enlargeLabel={enlargeLabel}
              previousLabel={previousLabel}
              nextLabel={nextLabel}
              closeLabel={closeLabel}
            />
          </div>
        ))}
      </div>
    </Section>
  );
}
