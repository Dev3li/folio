// Server Component: renders the demo/source actions, or a short notice
// in their place when a link is not available (demo on request / private
// project). Pure markup — no client JS, icons are inline SVG.
export default function ProjectLinks({
  demo,
  github,
  liveDemoLabel,
  viewSourceLabel,
  demoOnRequestLabel,
  privateProjectLabel,
  variant = "hero",
}) {
  if (!demo && !demoOnRequestLabel && !github && !privateProjectLabel)
    return null;

  const isHero = variant === "hero";

  return (
    <div
      className={`project-links ${
        isHero ? "flex flex-wrap items-center gap-4" : "flex flex-wrap items-center gap-3"
      }`}
    >
      {demo ? (
        <a
          href={demo}
          target="_blank"
          rel="noopener noreferrer"
          className={
            isHero
              ? "btn-hand px-6 py-3 font-hand text-lg text-ink"
              : "btn-hand px-5 py-3 font-hand text-lg text-ink"
          }
        >
          {liveDemoLabel}
          {isHero && <span className="arrow dir-arrow">→</span>}
        </a>
      ) : demoOnRequestLabel ? (
        <span className="project-notice project-notice--demo" role="note">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
          {demoOnRequestLabel}
        </span>
      ) : null}

      {github ? (
        <a
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          className={
            isHero
              ? "btn-ghost px-4 py-3 font-hand text-lg text-ink-light hover:text-ink"
              : "btn-ghost px-4 py-3 font-hand text-lg text-ink"
          }
        >
          {viewSourceLabel}
        </a>
      ) : privateProjectLabel ? (
        <span className="project-notice project-notice--private" role="note">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            focusable="false"
          >
            <rect x="4" y="11" width="16" height="10" rx="2" />
            <path d="M8 11V7a4 4 0 0 1 8 0v4" />
          </svg>
          {privateProjectLabel}
        </span>
      ) : null}
    </div>
  );
}
