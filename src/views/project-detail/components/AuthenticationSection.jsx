import Section from "./Section";
import ItemList from "./ItemList";

export default function AuthenticationSection({ authentication, labels }) {
  if (!authentication) return null;

  return (
    <Section title={labels.title} subtitle={labels.subtitle}>
      <div className="sketch-border p-6 md:p-8">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <p className="font-hand text-sm text-ink-light mb-2">
              {labels.provider}
            </p>
            <h3 className="font-hand text-2xl md:text-3xl mb-4">
              {authentication.provider}
            </h3>

            {authentication.methods?.length > 0 && (
              <>
                <p className="font-hand text-sm text-ink-light mb-3">
                  {labels.methods}
                </p>
                <div className="flex flex-wrap gap-2">
                  {authentication.methods.map((method) => (
                    <span
                      key={method}
                      className="px-3 py-1.5 sketch-border font-hand"
                    >
                      {method}
                    </span>
                  ))}
                </div>
              </>
            )}
          </div>

          <div>
            <h3 className="font-hand text-xl mb-4">
              {labels.authenticationFeatures}
            </h3>
            <ItemList items={authentication.features} />
          </div>
        </div>
      </div>
    </Section>
  );
}
