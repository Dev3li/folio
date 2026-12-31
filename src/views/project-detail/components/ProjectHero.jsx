import Link from "next/link";
import ProjectLinks from "./ProjectLinks";

export default function ProjectHero({
  projectType,
  year,
  title,
  description,
  role,
  backLabel,
  roleLabel,
  demo,
  github,
  liveDemoLabel,
  viewSourceLabel,
  demoOnRequestLabel,
  privateProjectLabel,
}) {
  return (
    <>
      {/* Back Navigation */}
      <Link
        href="/"
        className="project-back-link inline-flex items-center gap-2 font-hand text-lg text-ink-light hover:text-ink transition-colors mb-12"
      >
        <span className="dir-arrow">←</span>
        {backLabel}
      </Link>

      {/* Project Hero */}
      <header className="project-hero mb-16 md:mb-20">
        <div className="flex flex-wrap items-center gap-3 mb-5">
          {projectType && (
            <span className="project-type-badge font-hand text-sm px-3 py-1 sketch-border">
              {projectType}
            </span>
          )}
          {year && (
            <span className="font-hand text-sm text-ink-light">{year}</span>
          )}
        </div>

        <h1 className="font-hand text-5xl md:text-7xl leading-tight mb-5">
          {title}
        </h1>

        <p className="text-lg md:text-xl text-ink/65 leading-relaxed max-w-3xl mb-8">
          {description}
        </p>

        <div className="project-role-row flex flex-wrap items-center gap-3 mb-9">
          {role && (
            <span className="project-role">
              <span className="project-role-label font-hand">{roleLabel}</span>
              <span className="project-role-value font-hand">{role}</span>
            </span>
          )}
        </div>

        {/* Project Links */}
        <ProjectLinks
          demo={demo}
          github={github}
          liveDemoLabel={liveDemoLabel}
          viewSourceLabel={viewSourceLabel}
          demoOnRequestLabel={demoOnRequestLabel}
          privateProjectLabel={privateProjectLabel}
          variant="hero"
        />
      </header>
    </>
  );
}
