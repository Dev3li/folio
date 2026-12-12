import { socials } from "@/data/content";

export default function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-[var(--color-paper)]">
      <div className="max-w-4xl mx-auto px-6 md:px-12 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start gap-2">
          <a href="#home" className="font-hand text-xl text-ink no-underline">
            AA
          </a>
          <p className="font-hand text-sm text-ink-light">
            © {new Date().getFullYear()} Ali Ayman
          </p>
        </div>

        <div className="flex gap-6">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-hand text-sm text-ink-light hover:text-ink transition-colors no-underline"
            >
              {s.label}
            </a>
          ))}
        </div>

        <p className="font-hand text-sm text-ink-light">Built with care</p>
      </div>
    </footer>
  );
}
