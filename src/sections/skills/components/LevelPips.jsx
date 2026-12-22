import { clampLevel } from "../utils/geometry";

export default function LevelPips({ level, className = "" }) {
  const clampedLevel = clampLevel(level);

  return (
    <span className={`flex items-center gap-1 ${className}`} aria-hidden="true">
      {Array.from({ length: 5 }, (_, i) => (
        <span
          key={i}
          className={`h-1 w-1 rounded-full md:h-1.5 md:w-1.5 ${
            i < clampedLevel ? "bg-[var(--color-accent)]" : "bg-ink/15"
          }`}
        />
      ))}
    </span>
  );
}
