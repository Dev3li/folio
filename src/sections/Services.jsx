import { services } from "@/data/content";

export default function Services() {
  return (
    <section id="services" className="px-6 md:px-12 py-24 md:py-32">
      <h2 className="font-hand text-4xl md:text-5xl mb-10">
        <span className="washi">
          <span className="sketch-underline">What I Do</span>
        </span>
      </h2>

      <div className="grid md:grid-cols-2 gap-5 max-w-3xl">
        {services.map((s) => (
          <div
            key={s.title}
            className="p-6 sketch-border hover:bg-[var(--color-accent-light)]/40 transition-colors"
          >
            <span className="font-hand text-2xl text-[var(--color-accent)] block mb-2">
              {s.icon}
            </span>
            <h3 className="font-hand text-xl mb-2 text-ink">{s.title}</h3>
            <p className="font-hand text-sm text-ink-light leading-relaxed">
              {s.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
