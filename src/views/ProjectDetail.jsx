"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { projectDetailContent, projects } from "@/data/content";
import SketchImage from "@/components/SketchImage";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6">
        <h1 className="font-hand text-4xl mb-4">
          {projectDetailContent.notFound}
        </h1>
        <Link
          href="/"
          className="btn-ghost font-hand text-lg text-[var(--color-accent)]"
        >
          ← {projectDetailContent.backHome}
        </Link>
      </div>
    );
  }

  return (
    <article className="min-h-screen bg-[var(--color-paper)] pt-14">
      <div className="max-w-3xl mx-auto px-6 md:px-12 py-16 md:py-24">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-hand text-lg text-ink-light hover:text-ink transition-colors mb-8"
        >
          ← {projectDetailContent.back}
        </Link>

        <div className="mb-8">
          <p className="font-hand text-sm text-ink-light mb-2">
            {project.year} — {project.role}
          </p>
          <h1 className="font-hand text-5xl md:text-6xl leading-[1.05]">
            {project.title}
          </h1>
        </div>

        <div className="mb-10 sketch-border overflow-hidden">
          <SketchImage
            src={project.thumbnail}
            alt={project.title}
            className="w-full h-64 md:h-80 object-cover"
          />
        </div>

        <div className="max-w-2xl">
          <p className="text-base md:text-lg leading-relaxed text-ink/70 mb-10">
            {project.longDesc}
          </p>

          <div className="flex flex-wrap gap-3 mb-10">
            {project.tags.map((t) => (
              <span
                key={t}
                className="px-3 py-1.5 font-hand text-base sketch-border"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="flex gap-4 mb-12">
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-hand px-6 py-3 font-hand text-lg text-ink"
            >
              {projectDetailContent.liveDemo}{" "}
              <span className="arrow">→</span>
            </a>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost px-3 py-2 font-hand text-lg text-ink-light hover:text-ink"
            >
              {projectDetailContent.viewSource}
            </a>
          </div>

          <h2 className="font-hand text-3xl mb-6">
            <span className="sketch-underline">
              {projectDetailContent.features}
            </span>
          </h2>

          <ul className="sketch-dots space-y-3 mb-12">
            {project.features.map((f) => (
              <li key={f} className="font-hand text-lg text-ink/70">
                {f}
              </li>
            ))}
          </ul>

          {project.images && project.images.length > 1 && (
            <>
              <h2 className="font-hand text-3xl mb-6">
                <span className="sketch-underline">
                  {projectDetailContent.gallery}
                </span>
              </h2>
              <div className="grid md:grid-cols-2 gap-4 mb-12">
                {project.images.slice(1).map((img, i) => (
                  <div key={i} className="sketch-border overflow-hidden">
                    <SketchImage
                      src={img}
                      alt={`${project.title} ${projectDetailContent.screenshotAlt} ${i + 2}`}
                      className="w-full h-48 object-cover"
                    />
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </article>
  );
}
