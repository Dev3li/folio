import { getTranslation } from "@/lib/i18n/server";
import ProjectEntry from "./components/ProjectEntry";



export default async function Work({locale}) {
  const  t  = await getTranslation(locale);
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
                locale={locale}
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
