import Section from "./Section";
import InfoCard from "./InfoCard";
import ItemList from "./ItemList";

export default function AuthorizationSection({ authorization, labels }) {
  if (!authorization) return null;

  return (
    <Section title={labels.title} subtitle={labels.subtitle}>
      {authorization.strategy && (
        <p className="font-hand text-lg text-ink-light mb-6">
          {authorization.strategy}
        </p>
      )}

      {authorization.roles?.length > 0 && (
        <div className="grid sm:grid-cols-2 gap-4 mb-10">
          {authorization.roles.map((roleItem, index) => (
            <InfoCard
              key={roleItem.id}
              title={roleItem.name}
              description={roleItem.description}
              index={index}
            />
          ))}
        </div>
      )}

      {authorization.permissions?.length > 0 && (
        <div className="sketch-border p-6 md:p-8">
          <h3 className="font-hand text-2xl mb-5">{labels.permissions}</h3>
          <ItemList items={authorization.permissions} />
        </div>
      )}
    </Section>
  );
}
