export default function ProjectLinks({
  demo,
  github,
  liveDemoLabel,
  viewSourceLabel,
  variant = "hero",
}) {
  if (!demo && !github) return null;

  const isHero = variant === "hero";

  return (
    <div className={isHero ? "flex flex-wrap gap-4" : "flex flex-wrap gap-3"}>
      {demo && (
        <a
          href={demo}
          target="_blank"
          rel="noopener noreferrer"
          className={
            isHero
              ? "btn-hand px-6 py-3 font-hand text-lg text-ink"
              : "btn-hand px-5 py-3 font-hand text-lg text-ink"
          }
        >
          {liveDemoLabel}
          {isHero && <span className="arrow dir-arrow">→</span>}
        </a>
      )}

      {github && (
        <a
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          className={
            isHero
              ? "btn-ghost px-4 py-3 font-hand text-lg text-ink-light hover:text-ink"
              : "btn-ghost px-4 py-3 font-hand text-lg text-ink"
          }
        >
          {viewSourceLabel}
        </a>
      )}
    </div>
  );
}
