import Section from "./Section";

export default function OverviewSection({ longDesc, title, subtitle }) {
  if (!longDesc) return null;

  return (
    <Section title={title} subtitle={subtitle}>
      <div className="max-w-3xl">
        <p className="project-overview-text text-base md:text-lg leading-[1.9] text-ink/70">
          {longDesc}
        </p>
      </div>
    </Section>
  );
}
