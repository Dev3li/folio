"use client";

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";

export default function ScrollToTop() {
  const { t } = useTranslation();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 300);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <button
      onClick={scrollToTop}
      aria-label={t("a11y.scrollToTop")}
      className={`fixed bottom-8 end-8 z-50 w-12 h-12 bg-[var(--color-paper)] text-ink shadow-lg border-2 border-ink/15 flex items-center justify-center font-hand text-2xl transition-all duration-300 hover:bg-[var(--color-accent-light)] hover:border-[var(--color-accent)] ${
        show
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 translate-y-6 pointer-events-none"
      }`}
    >
      ↑
    </button>
  );
}
