import Link from "next/link";
import { projects } from "@/data/content";
import SketchImage from "@/components/SketchImage";

export default function Work() {
  return (
    <section id="work" className="px-6 md:px-12 py-24 md:py-32">
      <h2 className="font-hand text-4xl md:text-5xl mb-10">
        <span className="washi">
          <span className="sketch-underline">Projects</span>
        </span>
      </h2>

      <div className="grid md:grid-cols-2 gap-6 max-w-3xl">
        {projects.map((p) => (
          <Link
            key={p.slug}
            href={`/project/${p.slug}`}
            className="block p-6 sketch-border hover:bg-[var(--color-accent-light)] transition-colors group"
          >
            <div className="sketch-border overflow-hidden mb-4 -mx-6 -mt-6 rounded-none border-b-0 border-x-0">
              <SketchImage
                src={p.thumbnail}
                alt={p.title}
                className="w-full h-44 object-cover group-hover:scale-[1.02] transition-transform duration-300"
              />
            </div>
            <h3 className="font-hand text-2xl mb-2 group-hover:text-[var(--color-accent)] transition-colors">
              {p.title}
            </h3>
            <p className="font-hand text-ink-light mb-4 leading-relaxed text-sm">
              {p.desc}
            </p>
            <div className="flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <span
                  key={t}
                  className="text-xs font-sans text-ink-light border border-ink/10 px-2 py-1"
                >
                  {t}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>

      <p className="font-hand text-lg text-ink-light mt-10">
        More projects on{" "}
        <a
          href="https://github.com"
          className="btn-ghost inline-flex text-[var(--color-accent)]"
        >
          GitHub <span className="arrow">→</span>
        </a>
      </p>
    </section>
  );
}
