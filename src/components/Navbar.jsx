"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { useTranslation } from "react-i18next";
import Dialog from "./Dialog";

export default function Navbar() {
  const [showComingSoon, setShowComingSoon] = useState(false);
  const { t, i18n } = useTranslation();

  const pathname = usePathname();

  const isHome = pathname === "/ar" || pathname === "/en";
  const whatsapp = t("nav.whatsapp");
  const nextLanguage = i18n.language === "ar" ? "en" : "ar";

  const toggleLanguage = () => i18n.changeLanguage(nextLanguage);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-paper/85 backdrop-blur-sm border-b border-ink/10">
      <div className="max-w-4xl mx-auto px-6 md:px-12 h-14 flex items-center justify-between">
        <a
          href={isHome ? "#home" : "/"}
          className="font-hand text-xl text-ink no-underline"
        >
          {t("nav.logo")}
        </a>

        <div className="flex items-center gap-1 font-hand text-sm">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={t("nav.languageToggleLabel")}
            lang={nextLanguage}
            className="inline-flex items-center gap-1.5 rounded-sm px-3 py-1.5 font-hand text-sm text-ink-light transition-colors hover:text-ink"
          >
            <span aria-hidden="true">⇄</span>
            {t("nav.languageToggle")}
          </button>

          {isHome && (
            <button
              onClick={() => setShowComingSoon(true)}
              className="btn-hand px-3 py-1.5 font-hand text-sm text-ink ms-2 no-underline"
            >
              {t("nav.askAi")}
            </button>
          )}
        </div>
      </div>

      <Dialog
        open={showComingSoon}
        onClose={() => setShowComingSoon(false)}
        whatsapp={whatsapp}
      />
    </nav>
  );
}
