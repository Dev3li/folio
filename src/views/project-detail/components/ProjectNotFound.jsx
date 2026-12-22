import Link from "next/link";

export default function ProjectNotFound({ title, backHomeLabel }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6">
      <h1 className="font-hand text-4xl mb-4">{title}</h1>
      <Link
        href="/"
        className="btn-ghost font-hand text-lg text-[var(--color-accent)]"
      >
        <span className="dir-arrow">←</span> {backHomeLabel}
      </Link>
    </div>
  );
}
