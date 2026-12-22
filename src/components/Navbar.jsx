"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Dialog from "./Dialog";
import { LANGUAGE_COOKIE } from "@/lib/i18n/cookie";

export default function Navbar({ navContent, locale, dialogCommon }) {
  const [showComingSoon, setShowComingSoon] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  const isHome = pathname === "/ar" || pathname === "/en";
  const whatsapp = navContent.whatsapp;
  const nextLanguage = locale === "ar" ? "en" : "ar";

  const toggleLanguage = () => {
    const nextPath = pathname.replace(/^\/(ar|en)(?=\/|$)/, `/${nextLanguage}`);

    // Remember the choice so "/" redirects to it next time (1 year).
    document.cookie = `${LANGUAGE_COOKIE}=${nextLanguage}; path=/; max-age=31536000; samesite=lax`;

    router.push(nextPath);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-paper/85 backdrop-blur-sm border-b border-ink/10">
      <div className="max-w-4xl mx-auto px-6 md:px-12 h-14 flex items-center justify-between">
        <a
          href={isHome ? "#home" : "/"}
          className="font-hand text-xl text-ink no-underline"
        >
          {navContent.logo}
        </a>

        <div className="flex items-center gap-1 font-hand text-sm">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={navContent.languageToggleLabel}
            lang={nextLanguage}
            className="inline-flex items-center gap-1.5 rounded-sm px-3 py-1.5 font-hand text-sm text-ink-light transition-colors hover:text-ink"
          >
            <span aria-hidden="true">⇄</span>
            {navContent.languageToggle}
          </button>

          {isHome && (
            <button
              onClick={() => setShowComingSoon(true)}
              className="btn-hand px-3 py-1.5 font-hand text-sm text-ink ms-2 no-underline"
            >
              {navContent.askAi}
            </button>
          )}
        </div>
      </div>

      <Dialog
        open={showComingSoon}
        onClose={() => setShowComingSoon(false)}
        whatsapp={whatsapp}
        dialogCommon={dialogCommon}
      />
    </nav>
  );
}
