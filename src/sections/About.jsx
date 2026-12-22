import { getTranslation } from "@/lib/i18n/server";

function H({ children }) {
  return (
    <span className="relative inline-block">
      <span className="relative z-10">{children}</span>
      <span
        className="absolute left-0 right-0 bottom-0.5 h-[10px] md:h-3 bg-[var(--color-accent-light)]/70 -z-0 rounded-sm origin-left"
        style={{ transform: "rotate(-0.5deg)" }}
      />
    </span>
  );
}

export default async function About({locale}) {
  const t = await getTranslation(locale);
  const aboutContent = t("about", { returnObjects: true });

  return (
    <section
      id="about"
      className="relative px-6 md:px-12 py-24 md:py-32 overflow-hidden"
    >
      {/* blueprint bg */}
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

      {/* notebook margin line */}
      <div className="hidden md:block absolute start-8 top-0 bottom-0 w-px bg-ink/15" />
      <div className="hidden md:block absolute start-[34px] top-0 bottom-0 w-px bg-accent/8" />

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* ── heading ── */}
        <div className="relative mb-12 md:mb-16">
          <p className="font-hand text-xs text-ink/70 mb-1 md:ms-1">
            {aboutContent.eyebrow}
          </p>
          <div className="relative overflow-hidden inline-block">
            <h2 className="font-hand text-4xl mb-2 me-5 md:text-5xl text-ink relative">
              {aboutContent.title}
            </h2>
          </div>
          {/* sketch underline */}
          <svg
            className="block mt-1 h-3 md:h-4 opacity-40"
            viewBox="0 0 300 16"
            fill="none"
            stroke="var(--color-ink)"
            strokeWidth="1.5"
            strokeLinecap="round"
          >
            <path
              d="M2 10 C 40 2, 80 14, 120 8 S 200 14, 260 8 S 290 12, 298 10"
              strokeDasharray="300"
              strokeDashoffset="0"
            />
          </svg>
        </div>

        {/* ── main content row ── */}
        <div className="flex flex-col md:flex-row gap-10 md:gap-16">
          {/* left — text */}
          <div className="md:w-[58%]">
            <p className="font-sans text-[15px] md:text-base leading-[1.8] text-ink/70 max-w-155">
              {aboutContent.bio.map((part, i) =>
                part.highlight ? <H key={i}>{part.text}</H> : part.text,
              )}
            </p>
          </div>

          {/* right — stats */}
          <div className="md:w-[42%]"></div>
        </div>

        {/* ── timeline ── */}

        {/* ── skills tags ── */}
      </div>

      {/* ── decorative elements ── */}
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        {/* folded corner — sits at the logical end (top-right in LTR,
            top-left in RTL) and mirrors horizontally in RTL (.folded-corner) */}
        <div className="folded-corner hidden md:block absolute top-0 inset-e-0 w-16 h-16" />

        {/* sticky note */}
        <div
          className="hidden md:block absolute bottom-24 end-8 md:end-16 w-18 p-3 rotate-[4deg] opacity"
          style={{
            backgroundColor: "#FFF8DC",
            borderRadius: "2px",
            boxShadow: "2px 2px 0 rgba(0,0,0,0.04)",
          }}
        >
          <p className="font-hand text-[9px] text-[#8B7355] leading-tight">
            {aboutContent.stickyNote.map((line, i) => (
              <span key={line}>
                {line}
                {i < aboutContent.stickyNote.length - 1 && <br />}
              </span>
            ))}
          </p>
        </div>

        {/* hand-drawn arrow */}
        <span className="hidden md:block absolute top-36 left-[55%] text-2xl text-ink/30 rotate-30">
          ↴
        </span>

        {/* circles */}
        <div className="hidden md:block absolute bottom-12 left-[15%] w-10 h-10 rounded-full border border-ink/30" />
        <div className="hidden md:block absolute bottom-20 left-[20%] w-5 h-5 rounded-full border border-ink/30" />

        {/* coffee stain */}
        <div className="hidden md:block absolute bottom-8 right-1/3 w-8 h-7 rounded-[50%_40%_45%_55%/45%_50%_50%_55%] bg-accent/30" />

        {/* tiny cross marks */}
        <span className="hidden md:block absolute top-20 right-1/4 text-xs text-ink/30">
          ✕
        </span>
        <span className="hidden md:block absolute bottom-1/3 left-[70%] text-xs text-ink/30">
          ✕
        </span>

        {/* pencil dots */}
        <div className="hidden md:block absolute top-1/4 right-[60%]">
          <span className="block w-1 h-1 rounded-full bg-ink/30 mb-1" />
          <span className="block w-1 h-1 rounded-full bg-ink/30 mb-1" />
          <span className="block w-1 h-1 rounded-full bg-ink/30" />
        </div>
      </div>
    </section>
  );
}
