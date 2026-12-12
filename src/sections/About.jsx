import { profile } from "@/data/content";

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

const stats = [
  { value: "5+", label: "Years Building", icon: "✦" },
  { value: "25+", label: "Projects Completed", icon: "◈" },
  { value: "∞", label: "Ideas Explored", icon: "◇" },
  { value: "∞", label: "Problems Solved", icon: "⚡" },
];

const timeline = [
  { label: "Started Learning", year: "2021" },
  { label: "First Freelance Project", year: "2022" },
  { label: "Built Real Products", year: "2024" },
  { label: "Today — Frontend Engineer", year: "", current: true },
];

const skills = [
  "React",
  "TypeScript",
  "Next.js",
  "Accessibility",
  "Performance",
  "UI Engineering",
  "Design Systems",
];

export default function About() {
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
      <div className="hidden md:block absolute left-8 top-0 bottom-0 w-px bg-ink/5" />
      <div className="hidden md:block absolute left-[34px] top-0 bottom-0 w-px bg-[var(--color-accent)]/8" />

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* ── heading ── */}
        <div className="relative mb-12 md:mb-16">
          <p className="font-hand text-xs text-ink/25 mb-1 md:ml-1">
            // Since 2020
          </p>
          <div className="relative overflow-hidden inline-block">
            <h2 className="font-hand text-4xl md:text-5xl text-ink relative">
              About Me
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
            <p className="font-sans text-[15px] md:text-base leading-[1.8] text-ink/70 max-w-[620px]">
              {profile.bio.split("React").length > 1 ? (
                <>
                  I&apos;m a frontend engineer who enjoys building interfaces
                  that feel <H>intuitive</H>, performant, and thoughtfully
                  crafted. I care about clean architecture, smooth{" "}
                  <H>interactions</H>, <H>accessibility</H>, and creating
                  products that people genuinely enjoy using. I work with{" "}
                  <H>React</H>, modern CSS, and whatever tools get the job done
                  well — always with an eye for <H>detail</H> and
                  <H> performance</H>.
                </>
              ) : (
                profile.bio
              )}
            </p>
          </div>

          {/* right — stats */}
          <div className="md:w-[42%]">
            <div className="grid grid-cols-2 gap-4 md:gap-5">
              {stats.map((s, i) => (
                <div
                  key={s.label}
                  className="stat-card relative p-4 md:p-5 rounded-lg text-center transition-all duration-300"
                  style={{
                    background: "var(--color-paper)",
                    boxShadow: "2px 2px 10px rgba(0,0,0,0.04)",
                    transform: `rotate(${i % 2 === 0 ? "0.8deg" : "-0.6deg"})`,
                  }}
                >
                  <span className="block font-hand text-2xl md:text-3xl text-[var(--color-accent)] leading-none mb-1">
                    {s.value}
                  </span>
                  <span className="block font-hand text-[11px] md:text-xs text-ink-light/80">
                    {s.label}
                  </span>
                  <span className="absolute top-2 right-2.5 text-[8px] opacity-20 select-none">
                    {s.icon}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── timeline ── */}
        <div className="relative mt-16 md:mt-20 pl-8 md:pl-10">
          {/* vertical line */}
          <svg
            className="absolute left-0 top-2 bottom-2 w-[2px] pointer-events-none"
            style={{ overflow: "visible" }}
          >
            <line
              x1="1"
              y1="0"
              x2="1"
              y2="100%"
              stroke="var(--color-ink)"
              strokeWidth="1.5"
              strokeLinecap="round"
              style={{
                stroke: "var(--color-ink)",
                opacity: 0.15,
              }}
            />
          </svg>

          {/* dots + labels */}
          <div className="relative flex flex-col gap-6 md:gap-7">
            {timeline.map((item) => (
              <div
                key={item.label}
                className="relative flex items-center gap-4"
              >
                {/* dot */}
                <div
                  className={`absolute -left-[30px] md:-left-[34px] w-[10px] h-[10px] rounded-full border border-ink/20 
                    ${item.current ? "bg-[var(--color-accent)] border-[var(--color-accent)]" : "bg-paper"}`}
                  style={{
                    boxShadow: item.current
                      ? "0 0 0 4px var(--color-accent-light)"
                      : "none",
                  }}
                />
                {/* label */}
                <p className="font-sans text-sm md:text-[15px] text-ink/60 leading-snug">
                  {item.label}
                </p>
                {/* year annotation */}
                {item.year && (
                  <span className="font-hand text-[10px] text-ink/20 ml-auto">
                    {item.year}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ── skills tags ── */}
        <div className="relative mt-14 md:mt-18 flex flex-wrap gap-x-3 gap-y-2.5 max-w-xl">
          {skills.map((s, i) => (
            <span
              key={s}
              className="font-hand text-sm md:text-base px-3 py-1 rounded-sm border border-ink/10 text-ink/50 hover:text-ink hover:border-ink/25 transition-colors duration-300"
              style={{
                transform: `rotate(${i % 2 === 0 ? "-0.8deg" : "1.2deg"})`,
              }}
            >
              {s}
            </span>
          ))}
        </div>
      </div>

      {/* ── decorative elements ── */}
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        {/* folded corner (top right) */}
        <div
          className="hidden md:block absolute top-0 right-0 w-16 h-16"
          style={{
            background: `linear-gradient(225deg, var(--color-paper) 50%, rgba(44,44,44,0.04) 50%)`,
          }}
        />

        {/* sticky note */}
        <div
          className="hidden md:block absolute bottom-24 right-8 md:right-16 w-28 p-3 rotate-[4deg] opacity-[0.07]"
          style={{
            backgroundColor: "#FFF8DC",
            borderRadius: "2px",
            boxShadow: "2px 2px 0 rgba(0,0,0,0.04)",
          }}
        >
          <p className="font-hand text-[9px] text-[#8B7355] leading-tight">
            ideas →<br />
            code →<br />
            product
          </p>
        </div>

        {/* hand-drawn arrow */}
        <span className="hidden md:block absolute top-36 left-[55%] text-2xl text-ink/8 rotate-[30deg]">
          ↴
        </span>

        {/* circles */}
        <div className="hidden md:block absolute bottom-12 left-[15%] w-10 h-10 rounded-full border border-ink/6" />
        <div className="hidden md:block absolute bottom-20 left-[20%] w-5 h-5 rounded-full border border-ink/6" />

        {/* coffee stain */}
        <div className="hidden md:block absolute bottom-8 right-1/3 w-8 h-7 rounded-[50%_40%_45%_55%_/_45%_50%_50%_55%] bg-[var(--color-accent)]/6" />

        {/* browser wireframe */}
        <div className="hidden md:block absolute top-1/3 right-4 w-16 sketch-border opacity-[0.05]">
          <div className="flex items-center gap-1 px-1.5 py-1 border-b border-ink/10">
            <span className="w-1 h-1 rounded-full bg-ink/20" />
            <span className="w-1 h-1 rounded-full bg-ink/15" />
          </div>
          <div className="h-10 bg-ink/4" />
        </div>

        {/* paper clip */}
        <div className="hidden md:block absolute right-3 bottom-1/3 opacity-[0.06]">
          <div className="w-[7px] h-[22px] border border-ink/20 rounded-[4px_4px_0_0] border-b-0">
            <div className="absolute -bottom-[3px] left-1/2 -translate-x-1/2 w-[4px] h-[4px] rounded-full border border-ink/20" />
          </div>
        </div>

        {/* measurement ticks */}
        <div className="hidden md:block absolute left-0 top-[30%] flex flex-col gap-3 opacity-[0.04]">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex items-center gap-1">
              <span className="w-2 h-px bg-ink" />
              <span className="w-[3px] h-px bg-ink" />
              <span className="w-2 h-px bg-ink" />
            </div>
          ))}
        </div>

        {/* tiny cross marks */}
        <span className="hidden md:block absolute top-20 right-1/4 text-xs text-ink/8">
          ✕
        </span>
        <span className="hidden md:block absolute bottom-1/3 left-[12%] text-xs text-ink/6">
          ✕
        </span>

        {/* pencil dots */}
        <div className="hidden md:block absolute top-1/4 right-[60%]">
          <span className="block w-1 h-1 rounded-full bg-ink/8 mb-1" />
          <span className="block w-1 h-1 rounded-full bg-ink/6 mb-1" />
          <span className="block w-1 h-1 rounded-full bg-ink/4" />
        </div>
      </div>

      {/* stat-card hover styles */}
      <style>{`
        .stat-card:hover {
          transform: rotate(0deg) translateY(-4px) !important;
          box-shadow: 4px 4px 18px rgba(0,0,0,0.08) !important;
        }
      `}</style>
    </section>
  );
}
