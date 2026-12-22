import Section from "./Section";
import InfoCard from "./InfoCard";

export default function HighlightsSection({ highlights = [], title, subtitle }) {
  if (!highlights.length) return null;

  return (
    <Section title={title} subtitle={subtitle}>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {highlights.map((item, index) => (
          <InfoCard
            key={item.title}
            title={item.title}
            description={item.description}
            index={index}
          />
        ))}
      </div>
    </Section>
  );
}
