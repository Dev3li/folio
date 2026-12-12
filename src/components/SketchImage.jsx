export default function SketchImage({ src, alt, className, wrapperClassName }) {
  return (
    <div className={wrapperClassName}>
      <img
        src={src}
        alt={alt}
        className={`${className || ''} grayscale hover:grayscale-[50%] transition-all duration-300`}
      />
    </div>
  );
}
