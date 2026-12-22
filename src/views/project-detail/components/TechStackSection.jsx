import Section from "./Section";

export default function TechStackSection({ tags = [], title, subtitle }) {
  if (!tags.length) return null;

  return (
    <Section title={title} subtitle={subtitle}>
      <div className="flex flex-wrap gap-3">
        {tags.filter(Boolean).map((tag) => (
          <span
            key={tag}
            className="px-4 py-2 font-hand text-base md:text-lg sketch-border"
          >
            {tag}
          </span>
        ))}
      </div>
    </Section>
  );
}
