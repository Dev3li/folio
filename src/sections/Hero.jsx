"use client";

import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

export default function Hero() {
  const { t } = useTranslation();
  const heroContent = t("hero", { returnObjects: true });
  const [resumeToastKey, setResumeToastKey] = useState(0);

  useEffect(() => {
    if (resumeToastKey === 0) return;
    const timer = setTimeout(() => setResumeToastKey(0), 3500);
    return () => clearTimeout(timer);
  }, [resumeToastKey]);
  return (
    <section
      id="home"
      className="relative min-h-dvh flex flex-col justify-center overflow-hidden"
    >
      {/* background layer */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.015]"
        style={{
          backgroundImage: `
            repeating-linear-gradient(0deg, transparent, transparent 39px, #2c2c2c 39px, #2c2c2c 40px),
            repeating-linear-gradient(90deg, transparent, transparent 39px, #2c2c2c 39px, #2c2c2c 40px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 md:px-12 pt-24 pb-24 md:pt-32 md:pb-24">
        <div className="flex flex-col md:flex-row md:items-center gap-8 md:gap-16">
          {/* ── LEFT: content ── */}
          <div className="md:w-[58%]">
            <p className="font-sans text-sm md:text-base tracking-widest uppercase text-ink-light mb-3 md:mb-4">
              {heroContent.eyebrow}
            </p>

            <div className="relative overflow-hidden mb-4 md:mb-5">
              <h1 className="hero-name font-hand text-[clamp(3.2rem,14vw,5.8rem)] mt-1 mb-4 leading-[0.9] text-ink relative">
                {heroContent.name}
              </h1>
            </div>

            <p className="font-sans text-base md:text-lg text-ink-light mb-4 tracking-wide">
              {heroContent.role}
            </p>

            <p className="font-sans  text-sm md:text-base text-ink-light/60 h-[1.4em] mb-10 md:mb-10">
              {heroContent.description}
            </p>

            {/* tech badges */}
            <div className="flex flex-wrap gap-2 mb-6 md:mb-8">
              {heroContent.techs.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 font-sans text-[11px] tracking-wide bg-ink-light text-amber-50  rounded-full"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex  items-center gap-4 mb-4">
              <a
                href={heroContent.primaryCta.href}
                className="text-small btn-hand px-7 py-2.5 font-hand text-base md:text-lg text-ink  no-underline"
              >
                {heroContent.primaryCta.label} <span className="arrow">→</span>
              </a>
              <a
                href={heroContent.resumeCta.href}
                aria-disabled={!heroContent.resumeCta.href}
                onClick={(event) => {
                  if (!heroContent.resumeCta.href) {
                    event.preventDefault();
                    setResumeToastKey((key) => key + 1);
                  }
                }}
                className="text-small font-hand text-md  text-ink-light hover:text-ink/70 transition-colors no-underline"
              >
                ↓ {heroContent.resumeCta.label}
              </a>
            </div>

            {/* resume */}
            <p></p>
          </div>

          {/* ── RIGHT: decorative elements ── */}
          <div className="hidden md:block md:w-[42%] relative min-h-[420px] select-none">
            {/* blueprint grid */}
            <div
              className="absolute inset-0 opacity-[0.04] pointer-events-none"
              style={{
                backgroundImage: `
                  repeating-linear-gradient(0deg, transparent, transparent 19px, #2c2c2c 19px, #2c2c2c 20px),
                  repeating-linear-gradient(90deg, transparent, transparent 19px, #2c2c2c 19px, #2c2c2c 20px)
                `,
                backgroundSize: "20px 20px",
              }}
            />

            {/* diagonal construction lines */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.05]"
              viewBox="0 0 400 400"
              fill="none"
              stroke="#2c2c2c"
              strokeWidth="0.5"
            >
              <line x1="0" y1="0" x2="400" y2="400" />
              <line x1="200" y1="0" x2="400" y2="200" />
              <line x1="0" y1="200" x2="200" y2="400" />
              <line x1="100" y1="0" x2="400" y2="300" />
              <line x1="0" y1="300" x2="300" y2="400" />
              <line x1="0" y1="100" x2="300" y2="400" />
            </svg>

            {/* browser window wireframe */}
            <div className="absolute top-6 right-4 w-44 sketch-border opacity">
              <div className="flex items-center gap-1.5 px-2 py-1.5 border-b border-ink/10">
                <span className="w-1.5 h-1.5 rounded-full bg-ink/20" />
                <span className="w-1.5 h-1.5 rounded-full bg-ink/15" />
                <span className="w-1.5 h-1.5 rounded-full bg-ink/10" />
                <div className="ms-auto w-20 h-2 rounded-[2px] bg-ink/6" />
              </div>
              <div className="h-24 bg-ink/4" />
            </div>

            {/* sticky note */}
            <div
              className="absolute bottom-12 left-2 w-28 p-3 rotate-[-6deg] opacity"
              style={{
                backgroundColor: "#FFF8DC",
                borderRadius: "2px",
                boxShadow: "2px 2px 0 rgba(0,0,0,0.04)",
              }}
            >
              <p className="font-hand text-[10px] text-[#8B7355] leading-tight">
                {heroContent.ornament.stickyNote.map((line, i) => (
                  <span key={line}>
                    {line}
                    {i < heroContent.ornament.stickyNote.length - 1 && <br />}
                  </span>
                ))}
              </p>
            </div>

            {/* arrow */}
            <span className="absolute top-20 right-14 text-3xl text-ink/50 rotate-[-20deg]">
              ↳
            </span>

            {/* circles */}
            <div className="absolute bottom-20 right-8 w-16 h-16 rounded-full border border-ink/30 " />
            <div className="absolute bottom-28 right-16 w-8 h-8 rounded-full border border-ink/30" />
            <div className="absolute top-32 left-6 w-12 h-12 rounded-full border border-ink/30" />

            {/* annotation */}
            <p className="absolute bottom-4 right-4 font-hand text-[12px] text-ink/70">
              {heroContent.ornament.annotation}
            </p>

            {/* folder sketch */}
            <div className="absolute top-44 right-2 opacity">
              <div className="w-12 h-[1px] bg-ink/30 rounded-t" />
              <div className="w-16 h-12 border border-ink/30 rounded-b-[3px] -mt-[1px]" />
            </div>

            {/* small cross marks */}
            <span className="absolute top-24 left-12 text-xs text-ink/30">
              ✕
            </span>
            <span className="absolute bottom-32 right-12 text-xs text-ink/30">
              ✕
            </span>
          </div>
        </div>
      </div>

      {/* scroll indicator */}
      <a
        href={heroContent.scrollCta.href}
        aria-label={heroContent.scrollCta.label}
        className="absolute bottom-5 left-1/2 z-10 -translate-x-1/2 flex flex-col items-center gap-2 text-ink-light no-underline"
      >
        {/* mouse — desktop only */}
        <span
          className="hidden md:flex h-7 w-[18px] items-start justify-center rounded-full border border-ink/30 pt-1.5"
          aria-hidden="true"
        >
          <span className="scroll-wheel block h-1.5 w-[2px] rounded-full bg-ink/40" />
        </span>

        <span className="font-sans text-[9px] tracking-[0.3em] uppercase ">
          {heroContent.scrollCta.label}
        </span>
        <span
          className="scroll-hint text-ink/40 text-sm leading-none"
          aria-hidden="true"
        >
          ↓
        </span>
      </a>

      {/* Resume unavailable toast */}
      {resumeToastKey > 0 && (
        <div className="fixed bottom-6 left-1/2 z-[300] -translate-x-1/2">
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
    </section>
  );
}
