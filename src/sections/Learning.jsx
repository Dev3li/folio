"use client";

import { useTranslation } from "react-i18next";

export default function Learning() {
  const { t } = useTranslation();
  const journeyContent = t("journey", { returnObjects: true });
  const journey = journeyContent.items;
  const isLast = (i) => i === journey.length - 1;

  return (
    <section id="journey" className="px-6 md:px-12 py-24 md:py-32">
      <h2 className="font-hand text-4xl md:text-5xl mb-10">
        <span className="washi">
          <span className="sketch-underline">{journeyContent.title}</span>
        </span>
      </h2>

      <div className="relative max-w-2xl">
        <div className="absolute start-[18px] top-3 bottom-3 w-[2px] bg-ink/15" />

        <div className="space-y-10">
          {journey.map((item, i) => (
            <div key={item.title} className="relative ps-14">
              <div
                className={`absolute start-[9px] top-1 w-[20px] h-[20px] rounded-full bg-[var(--color-paper)] flex items-center justify-center text-[10px] border-2 ${
                  isLast(i) ? "border-[var(--color-accent)]" : "border-ink/20"
                }`}
              >
                <span
                  className={
                    isLast(i) ? "text-[var(--color-accent)]" : "text-ink/30"
                  }
                >
                  {item.icon}
                </span>
              </div>

              <div className="py-1">
                <div className="flex items-center gap-3 mb-0.5">
                  <span
                    className={`font-hand text-xs ${isLast(i) ? "text-[var(--color-accent)] font-bold" : "text-ink-light"}`}
                  >
                    {item.date}
                  </span>
                  <span className="h-[1px] flex-1 bg-ink/8" />
                  {isLast(i) && (
                    <span className="font-hand text-[10px] text-[var(--color-accent)] uppercase tracking-wider">
                      {journeyContent.currentLabel}
                    </span>
                  )}
                </div>
                <h3
                  className={`font-hand text-xl ${isLast(i) ? "text-[var(--color-accent)]" : "text-ink"}`}
                >
                  {item.title}
                </h3>
                <p className="font-hand text-sm text-ink/60 leading-relaxed mt-1.5 max-w-lg">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
