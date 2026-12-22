import Link from "next/link";
import SketchImage from "@/components/SketchImage";
import { getTranslation } from "@/lib/i18n/server";

export default async function ProjectEntry({ project, index, locale }) {
  const t = await getTranslation(locale);
  const labels = t("work.labels", { returnObjects: true });
  const isReversed = index % 2 !== 0;
  const number = String(index + 1).padStart(2, "0");

  return (
    <Link
      href={`${locale}/project/${project.slug}`}
      className={`
        group relative grid grid-cols-1 items-center gap-8 py-12
        md:grid-cols-2 md:gap-12 md:py-16
        ${isReversed ? "md:[&_.project-visual]:order-2 md:[&_.project-info]:order-1" : ""}
      `}
    >
      {/* Project visual */}
      <div className="project-visual relative">
        <div className="relative border border-[#D8CBB9] bg-[#FFFDF9] p-2 shadow-[3px_5px_14px_rgba(44,44,44,0.07)] transition-all duration-500 group-hover:-translate-y-1 group-hover:shadow-[5px_9px_20px_rgba(44,44,44,0.11)]">
          {/* Tape */}
          <span className="absolute -top-3 left-1/2 z-10 h-7 w-20 -translate-x-1/2 -rotate-2 bg-[#D4A373]/40 shadow-sm" />

          <div className="relative aspect-[16/10] overflow-hidden bg-[#F0E8D8]">
            <SketchImage
              src={project.thumbnail}
              alt={project.title}
              wrapperClassName="h-full w-full"
              sizes="(max-width: 768px) 100vw, 576px"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />

            {/* Image overlay */}
            <div className="pointer-events-none absolute inset-0 bg-[#D4A373]/[0.04] mix-blend-multiply" />
          </div>

          {/* Image footer */}
          <div className="flex items-center justify-between px-2 pb-1 pt-3">
            <span className="font-hand text-xs text-ink-light">
              {labels.project} / {number}
            </span>

            <span className="font-hand text-xs text-[var(--color-accent)]">
              {labels.imageNote}
            </span>
          </div>
        </div>

        {/* Decorative corner */}
        <span className="absolute -bottom-3 -end-3 -z-10 h-20 w-20 border-b border-e border-[#D4A373]/40" />
      </div>

      {/* Project information */}
      <div className="project-info relative flex flex-col">
        <div className="mb-5 flex items-center gap-3">
          <span className="font-mono text-xs tracking-widest text-[var(--color-accent)]">
            {number}
          </span>

          <span className="h-px w-10 bg-[#D4A373]/50" />

          <span className="font-hand text-sm text-ink-light">
            {labels.featured}
          </span>
        </div>

        <h3 className="max-w-lg font-hand text-3xl leading-tight text-ink transition-colors duration-300 group-hover:text-[var(--color-accent)] md:text-4xl lg:text-5xl">
          {project.title}
        </h3>

        <p className="mt-5 max-w-lg font-sans text-sm leading-7 text-ink-light md:text-base">
          {project.desc}
        </p>

        {/* Technologies */}
        <div className="mt-6 flex flex-wrap gap-x-3 gap-y-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="border-b border-[#D4A373]/40 pb-1 font-hand text-sm text-ink/65"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Explore link */}
        <div className="mt-8 inline-flex w-fit items-center gap-3 border-b border-[var(--color-accent)]/50 pb-1 font-hand text-base text-[var(--color-accent)] transition-all duration-300 group-hover:gap-5">
          <span>{labels.explore}</span>
          <span className="dir-arrow text-lg transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </div>
      </div>
    </Link>
  );
}
