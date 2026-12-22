import Section from "./Section";
import ItemList from "./ItemList";

export default function SecuritySection({ security, labels }) {
  if (!security) return null;

  return (
    <Section title={labels.title} subtitle={labels.subtitle}>
      <div className="grid sm:grid-cols-2 gap-4 mb-6">
        {security.database && (
          <div className="sketch-border p-5">
            <p className="font-hand text-sm text-ink-light mb-2">
              {labels.database}
            </p>
            <h3 className="font-hand text-2xl">{security.database}</h3>
          </div>
        )}

        {security.backend && (
          <div className="sketch-border p-5">
            <p className="font-hand text-sm text-ink-light mb-2">
              {labels.backend}
            </p>
            <h3 className="font-hand text-2xl">{security.backend}</h3>
          </div>
        )}
      </div>

      <div className="sketch-border p-6 md:p-8">
        <h3 className="font-hand text-xl mb-5">{labels.securityPractices}</h3>
        <ItemList items={security.features} />
      </div>
    </Section>
  );
}
