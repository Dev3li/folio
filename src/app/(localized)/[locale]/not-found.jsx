import Link from "next/link";

// Locale is not available to segment-level not-found files, so this page is
// bilingual and links to both localized homes.
export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <p className="font-hand text-lg text-[var(--color-accent)] mb-2">404</p>
      <h1 className="font-hand text-4xl mb-3">Page not found</h1>
      <p className="font-hand text-2xl mb-8">الصفحة غير موجودة</p>
      <div className="flex items-center gap-6">
        <Link
          href="/en"
          className="btn-ghost font-hand text-lg text-[var(--color-accent)]"
        >
          <span className="dir-arrow">←</span> Back home (EN)
        </Link>
        <Link
          href="/ar"
          className="btn-ghost font-hand text-lg text-[var(--color-accent)]"
        >
          <span className="dir-arrow">←</span> الرئيسية (عربي)
        </Link>
      </div>
    </div>
  );
}
