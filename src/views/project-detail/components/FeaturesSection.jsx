import Section from "./Section";
import ItemList from "./ItemList";

export default function FeaturesSection({ features = [], title, subtitle }) {
  if (!features.length) return null;

  return (
    <Section title={title} subtitle={subtitle}>
      <div className="grid md:grid-cols-2 gap-x-12 gap-y-4">
        <ItemList items={features} />
      </div>
    </Section>
  );
}
