"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import SketchImage from "@/components/SketchImage";

function ProjectEntry({ project, index }) {
  const { t } = useTranslation();
  const labels = t("work.labels", { returnObjects: true });
  const isReversed = index % 2 !== 0;
  const number = String(index + 1).padStart(2, "0");

  return (
    <Link
      href={`/project/${project.slug}`}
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

export default function Work() {
  const { t } = useTranslation();
  const workContent = t("work", { returnObjects: true });
  const projects = workContent.projects;

  return (
    <section id="work" className="overflow-hidden px-6 py-24 md:px-12 md:py-32">
      <div className="mx-auto max-w-6xl">
        {/* Section heading */}
        <header className="mb-12 flex flex-col gap-5 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--color-accent)]">
              {workContent.eyebrow}
            </span>

            <h2 className="mt-3 font-hand text-4xl text-ink md:text-6xl">
              <span className="washi">
                <span className="sketch-underline">{workContent.title}</span>
              </span>
            </h2>
          </div>

          <p className="max-w-xs font-hand text-base leading-relaxed text-ink-light md:text-lg">
            {workContent.intro}
          </p>
        </header>

        {/* Editorial project sheet */}
        <div className="relative border-y border-dashed border-[#D8CBB9]">
          {/* Paper texture */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.10]"
            style={{
              backgroundImage:
                "radial-gradient(#8B7355 0.5px, transparent 0.5px)",
              backgroundSize: "8px 8px",
            }}
          />

          <div className="relative divide-y divide-dashed divide-[#D8CBB9]">
            {projects.map((project, index) => (
              <ProjectEntry
                key={project.slug}
                project={project}
                index={index}
              />
            ))}
          </div>

          {/* Sheet footer */}
          <div className="relative flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-[#D8CBB9] py-5">
            <span className="font-hand text-sm text-ink-light">
              {workContent.footerNote}
            </span>

            <a
              href={workContent.githubCta.href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost inline-flex items-center gap-2 font-hand text-[var(--color-accent)]"
            >
              {workContent.githubCta.label} <span className="arrow dir-arrow">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
