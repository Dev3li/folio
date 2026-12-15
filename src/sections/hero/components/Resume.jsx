"use client"

import { useEffect, useState } from "react";

const Resume = ({ t, href ,label}) => {
  const [resumeToastKey, setResumeToastKey] = useState(0);

  useEffect(() => {
    if (resumeToastKey === 0) return;
    const timer = setTimeout(() => setResumeToastKey(0), 3500);
    return () => clearTimeout(timer);
  }, [resumeToastKey]);

  return (
    <>
      <a
        href={href}
        aria-disabled={!href}
        onClick={(event) => {
          if (!href) {
            event.preventDefault();
            setResumeToastKey((key) => key + 1);
          }
        }}
        className="text-small font-hand text-md  text-ink-light hover:text-ink/70 transition-colors no-underline"
      >
        ↓ {label}
      </a>
      {/* Toast */}
      {resumeToastKey > 0 && (
        <div className="fixed top-20 left-1/2 z-800 -translate-x-1/2">
          <div
            key={resumeToastKey}
            role="status"
            aria-live="polite"
            className="aim-in flex items-center gap-3 whitespace-nowrap sketch-border bg-[var(--color-paper)] px-5 py-3 shadow-[3px_5px_14px_rgba(44,44,44,0.12)]"
          >
            <span className="font-hand text-lg text-ink">
              {t("toast.resumeUnavailable", {
                defaultValue: "CV download is not available right now.",
              })}
            </span>
            <button
              type="button"
              aria-label={t("toast.dismiss", { defaultValue: "Dismiss" })}
              onClick={() => setResumeToastKey(0)}
              className="font-hand text-lg text-ink-light hover:text-ink"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Resume;
