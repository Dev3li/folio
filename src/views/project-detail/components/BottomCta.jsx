import ProjectLinks from "./ProjectLinks";

export default function BottomCta({
  title,
  subtitle,
  demo,
  github,
  liveDemoLabel,
  viewSourceLabel,
}) {
  return (
    <div className="border-t border-ink/10 pt-10 mt-16 flex flex-col md:flex-row md:items-center justify-between gap-6">
      <div>
        <h2 className="font-hand text-3xl mb-2">{title}</h2>
        <p className="text-ink-light">{subtitle}</p>
      </div>

      <ProjectLinks
        demo={demo}
        github={github}
        liveDemoLabel={liveDemoLabel}
        viewSourceLabel={viewSourceLabel}
        variant="cta"
      />
    </div>
  );
}
