import { footerContent } from "@/data/content";

export default function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-paper">
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <span className="font-hand text-lg text-ink">{footerContent.name}</span>

        <p className="font-hand text-sm text-ink-light">
          © {new Date().getFullYear()} — {footerContent.credit}
        </p>
      </div>
    </footer>
  );
}
