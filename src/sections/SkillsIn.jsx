import { skillCategories } from "@/data/content";

const allIcons = skillCategories.flatMap((c) => c.items.map((i) => i.icon));

export default function Skills() {
  return (
    <section
      id="skills"
      className="px-6 md:px-12 py-24 md:py-32 overflow-hidden"
    >
      <h2 className="font-hand text-4xl md:text-5xl mb-14 text-center">
        <span className="sketch-underline">Skills</span>
      </h2>

      <div className="relative max-w-3xl mx-auto">
        {/* clock face ring */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-72 h-72 md:w-96 md:h-96 rounded-full sketch-border border-2 border-dashed border-ink/15" />
          <div className="absolute w-full h-full flex items-center justify-center">
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                className="absolute w-1.5 h-1.5 rounded-full bg-ink/10"
                style={{
                  transform: `rotate(${i * 30}deg) translateY(-130px)`,
                  transformOrigin: "center center",
                }}
              />
            ))}
          </div>
        </div>

        {/* icons strip */}
        <div className="relative z-10 py-12 flex flex-wrap justify-center gap-8 md:gap-12">
          {allIcons.map((src, i) => (
            <div
              key={`${src}-${i}`}
              className="w-12 h-12 md:w-14 md:h-14 flex items-center justify-center sketch-border rounded-full p-2.5 bg-[var(--color-paper)]/80 hover:grayscale-0 hover:scale-110 hover:shadow-lg transition-all duration-300 cursor-default"
              style={{ filter: "grayscale(1)" }}
            >
              <img
                src={src}
                alt=""
                className="w-full h-full object-contain pointer-events-none"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
