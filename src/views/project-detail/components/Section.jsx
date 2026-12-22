export default function Section({ title, subtitle, children, className = "" }) {
  return (
    <section className={`mb-16 md:mb-20 ${className}`}>
      <div className="mb-7">
        <h2 className="font-hand text-3xl md:text-4xl mb-2">
          <span className="sketch-underline">{title}</span>
        </h2>
        {subtitle && (
          <p className="text-ink-light leading-relaxed max-w-2xl">{subtitle}</p>
        )}
      </div>
      {children}
    </section>
  );
}
