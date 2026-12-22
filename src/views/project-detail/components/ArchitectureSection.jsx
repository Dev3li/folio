import Section from "./Section";
import ItemList from "./ItemList";

export default function ArchitectureSection({ architecture, labels }) {
  if (!architecture) return null;

  return (
    <Section title={labels.title} subtitle={labels.subtitle}>
      <div className="grid md:grid-cols-2 gap-5">
        {architecture.frontend?.length > 0 && (
          <div className="sketch-border p-6 md:p-8">
            <h3 className="font-hand text-2xl mb-5">{labels.frontend}</h3>
            <ItemList items={architecture.frontend} />
          </div>
        )}

        {architecture.backend?.length > 0 && (
          <div className="sketch-border p-6 md:p-8">
            <h3 className="font-hand text-2xl mb-5">{labels.backend}</h3>
            <ItemList items={architecture.backend} />
          </div>
        )}
      </div>
    </Section>
  );
}
