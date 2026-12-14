import Image from "next/image";

export default function SketchImage({
  src,
  alt,
  className,
  wrapperClassName,
  sizes = "(max-width: 768px) 100vw, 1152px",
  preload = false,
  fetchPriority,
}) {
  if (!src) return null;

  return (
    <div className={`relative ${wrapperClassName || ""}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        preload={preload}
        {...(fetchPriority ? { fetchPriority } : {})}
        className={`${className || ""} grayscale hover:grayscale-[50%] transition-all duration-300`}
      />
    </div>
  );
}
