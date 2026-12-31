export default function InfoCard({ title, description, index }) {
  return (
    <div className="project-card sketch-border p-5 md:p-6 h-full bg-[var(--color-paper)]">
      {index !== undefined && (
        <span className="font-hand text-sm text-ink-light mb-4 block">
          {String(index + 1).padStart(2, "0")}
        </span>
      )}
      <h3 className="font-hand text-xl md:text-2xl mb-2">{title}</h3>
      <p className="text-sm md:text-base leading-relaxed text-ink/65">
        {description}
      </p>
    </div>
  );
}
