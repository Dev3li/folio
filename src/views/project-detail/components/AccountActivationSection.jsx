import Section from "./Section";
import ItemList from "./ItemList";

export default function AccountActivationSection({
  accountActivation,
  labels,
}) {
  if (!accountActivation) return null;

  return (
    <Section title={labels.title} subtitle={labels.subtitle}>
      <div className="sketch-border p-6 md:p-8">
        <p className="text-base md:text-lg leading-relaxed text-ink/70 mb-7">
          {accountActivation.description}
        </p>

        <h3 className="font-hand text-xl mb-5">
          {labels.activationWorkflow}
        </h3>

        <ItemList items={accountActivation.features} />
      </div>
    </Section>
  );
}
