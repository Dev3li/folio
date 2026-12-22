import { getTranslation } from "@/lib/i18n/server";


export default async function Footer({locale}) {
  const  t  = await getTranslation(locale);

  return (
    <footer className="border-t border-ink/10 bg-paper">
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <span className="hero-name text-lg text-ink">{t("footer.name")}</span>

        <p className="font-hand text-sm text-ink-light">
          © {new Date().getFullYear()} — {t("footer.credit")}
        </p>
      </div>
    </footer>
  );
}
