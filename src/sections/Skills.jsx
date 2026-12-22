"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import Ecosystem from "./skills/Ecosystem";

/* ── layout ──────────────────────────────────────────────────
   Orbits are generated dynamically from the categories/items in
   the locale files (en.json / ar.json): every category gets its
   own ring, radii are spread evenly between the outer and inner
   bounds, and planets are distributed evenly around their ring
   with a per-ring start angle so icons on different rings never
   sit on the same spoke. Adding a skill — or a whole new
   category — in the locale files is enough to display it; no
   code change is needed here.                                  */
const ORBIT_STYLES = [
  { dash: "1.4 2.6", width: 0.3, speed: 90 },
  { dash: "0.45 1.5", width: 0.45, speed: 55 },
  { dash: "3.2 2.4", width: 0.28, speed: 72 },
];

// Rounded so the SSR markup matches the client exactly (Math.cos can
// differ in the last float digits between Node and the browser).
const round = (value) => Math.round(value * 100) / 100;

const toPoint = (angle, radius) => {
  const radians = (angle * Math.PI) / 180;
  return {
    x: round(50 + radius * Math.cos(radians)),
    y: round(50 + radius * Math.sin(radians)),
  };
};

const distribute = (count, startAngle) =>
  Array.from(
    { length: count },
    (_, i) => startAngle + (i * 360) / Math.max(count, 1),
  );

const clampLevel = (level) =>
  Math.min(5, Math.max(0, Number(level) || 0));

function getOrbit(
  categoryIndex,
  categoryCount,
  itemCount,
  placedPoints = [],
  previousRingAngles = [],
) {
  const spread = categoryCount <= 1 ? 0.5 : categoryIndex / (categoryCount - 1);
  const style = ORBIT_STYLES[categoryIndex % ORBIT_STYLES.length];
  const radius = round(43 - spread * 17);
  const labelAngle = (180 + categoryIndex * 115) % 360;
  const preferredStart = (categoryIndex * 47) % 360;

  let angles = distribute(itemCount, preferredStart);

  if (itemCount > 0 && placedPoints.length > 0) {
    // Rotate this ring to the start angle that keeps its planets as far
    // as possible from planets already placed on other rings (and from
    // this ring's own nameplate), so any item/category count stays
    // readable instead of overlapping on a shared spoke.
    const labelPoint = toPoint(labelAngle, radius);
    let best = null;

    for (let start = 0; start < 360; start += 1) {
      const candidateAngles = distribute(itemCount, start);
      let minDistance = Infinity;

      for (const angle of candidateAngles) {
        const point = toPoint(angle, radius);
        for (const placed of [...placedPoints, labelPoint]) {
          minDistance = Math.min(
            minDistance,
            Math.hypot(point.x - placed.x, point.y - placed.y),
          );
        }
      }

      const preferredDistance = Math.min(
        Math.abs(start - preferredStart),
        360 - Math.abs(start - preferredStart),
      );

      if (
        !best ||
        minDistance > best.minDistance + 1e-9 ||
        (Math.abs(minDistance - best.minDistance) < 1e-9 &&
          preferredDistance < best.preferredDistance)
      ) {
        best = { angles: candidateAngles, minDistance, preferredDistance };
      }
    }

    angles = best.angles;
  }

  // Clock-hand stagger: if a planet ended up almost on the same spoke
  // as a planet on the neighbouring (previous) ring, nudge just that
  // planet a few degrees (2° steps, at most 14°) until it points at
  // least 14° away from its closest neighbour — like clock hands
  // reading different times instead of lining up.
  if (previousRingAngles.length > 0) {
    const angularGap = (a, b) => Math.abs(((a - b + 540) % 360) - 180);
    const nearestGap = (angle) =>
      Math.min(...previousRingAngles.map((other) => angularGap(angle, other)));

    angles = angles.map((angle) => {
      let current = angle;

      for (let step = 0; step < 7; step += 1) {
        const gap = nearestGap(current);
        if (gap >= 14) break;

        const clockwise = nearestGap(current + 2);
        const counterClockwise = nearestGap(current - 2);
        if (Math.max(clockwise, counterClockwise) <= gap) break;

        current += clockwise >= counterClockwise ? 2 : -2;
      }

      return current;
    });
  }

  return {
    radius,
    angles,
    labelAngle,
    ...style,
    reverse: categoryIndex % 2 === 1,
  };
}

function LevelPips({ level, className = "" }) {
  const clampedLevel = clampLevel(level);

  return (
    <span className={`flex items-center gap-1 ${className}`} aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className={`h-1 w-1 rounded-full md:h-1.5 md:w-1.5 ${
            i < clampedLevel ? "bg-[var(--color-accent)]" : "bg-ink/15"
          }`}
        />
      ))}
    </span>
  );
}

function OrbitLegend({ categories }) {
  return (
    <div className="mt-9 md:hidden flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
      {categories.map((category) => (
        <span
          key={category.id}
          className="flex items-center gap-1.5 font-hand text-sm text-ink/60"
        >
          <span className="text-[10px] text-[var(--color-accent)]">✦</span>
          {category.name}
          <span className="font-hand text-[10px] text-ink/40">
            {category.items.length}
          </span>
        </span>
      ))}
    </div>
  );
}

export default function Skills({locale}) {

  const { t } = useTranslation();
  const skillsContent = t("skills", { returnObjects: true });
  const rawCategories = Array.isArray(skillsContent.categories)
    ? skillsContent.categories
    : [];
  const skillCategories = rawCategories.map((category) => ({
    ...category,
    items: Array.isArray(category.items) ? category.items : [],
  }));
  const categoryOrbits = [];
  const placedPoints = [];
  let previousRingAngles = [];
  skillCategories.forEach((category, index) => {
    const orbit = getOrbit(
      index,
      skillCategories.length,
      category.items.length,
      placedPoints,
      previousRingAngles,
    );
    categoryOrbits.push(orbit);
    orbit.angles.forEach((angle) =>
      placedPoints.push(toPoint(angle, orbit.radius)),
    );
    previousRingAngles = orbit.angles.map(
      (angle) => ((angle % 360) + 360) % 360,
    );
  });
  const totalTools = skillCategories.reduce(
    (sum, category) => sum + category.items.length,
    0,
  );
  const [active, setActive] = useState(null);

  const select = (skill, category) =>
    setActive({
      name: skill.name,
      level: clampLevel(skill.level),
      category: category.name,
      categoryId: category.id,
    });

  const activeCategoryIndex = active
    ? skillCategories.findIndex((category) => category.id === active.categoryId)
    : -1;
  const activeCategory =
    activeCategoryIndex >= 0 ? skillCategories[activeCategoryIndex] : null;
  const activeOrbit =
    activeCategoryIndex >= 0 ? categoryOrbits[activeCategoryIndex] : null;
  const activeIndex = activeCategory
    ? activeCategory.items.findIndex((item) => item.name === active.name)
    : -1;
  const activePoint =
    activeCategory && activeOrbit && activeIndex >= 0
      ? toPoint(activeOrbit.angles[activeIndex], activeOrbit.radius)
      : null;

  return (
    <section
      id="skills"
      className="relative px-6 md:px-12 py-24 md:py-32 overflow-hidden"
    >
      {/* ── heading ── */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-12 md:mb-16">
        <div>
          <p className="font-hand text-xs text-ink/45 mb-1">
            {skillsContent.eyebrow}
          </p>
          <h2 className="font-hand text-4xl md:text-5xl leading-none">
            <span className="sketch-underline">{skillsContent.title}</span>
          </h2>
        </div>

        <p className="font-hand text-sm text-ink-light leading-relaxed max-w-[250px] md:text-end">
          {skillsContent.intro.line1}
          <br />
          {skillsContent.intro.line2}{" "}
          <span className="text-[var(--color-accent)]">↳</span>
        </p>
      </div>

      <div className="relative flex flex-col items-center">
        {/* ── orbit board ── */}
        <div className="relative aspect-square w-full max-w-[360px] sm:max-w-[420px] md:max-w-[540px] lg:max-w-[580px]">
          {/* soft paper glow behind the board */}
          <div
            className="pointer-events-none absolute inset-0 rounded-full"
            style={{
              background:
                "radial-gradient(circle at center, rgba(212, 163, 115, 0.12), transparent 64%)",
            }}
            aria-hidden="true"
          />

          {/* rings */}
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full"
            viewBox="0 0 100 100"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <filter
                id="skills-rough"
                x="-10%"
                y="-10%"
                width="120%"
                height="120%"
              >
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.9"
                  numOctaves="2"
                  seed="7"
                  result="noise"
                />
                <feDisplacementMap
                  in="SourceGraphic"
                  in2="noise"
                  scale="0.35"
                  xChannelSelector="R"
                  yChannelSelector="G"
                />
              </filter>
            </defs>

            <g filter="url(#skills-rough)">
              {skillCategories.map((category, i) => {
                const orbit = categoryOrbits[i];
                const lit = active?.categoryId === category.id;

                return (
                  <circle
                    key={category.id}
                    cx="50"
                    cy="50"
                    r={orbit.radius}
                    pathLength="100"
                    strokeDasharray={orbit.dash}
                    strokeWidth={orbit.width}
                    className="orbit-spin"
                    style={{
                      stroke: lit
                        ? "var(--color-accent)"
                        : "rgba(44, 44, 44, 0.3)",
                      transition: "stroke 300ms ease",
                      animationDuration: `${orbit.speed}s`,
                      animationDirection: orbit.reverse ? "reverse" : "normal",
                    }}
                  />
                );
              })}

              {/* aim line from the core to the active planet */}
              {activePoint ? (
                <line
                  x1="50"
                  y1="50"
                  x2={activePoint.x}
                  y2={activePoint.y}
                  stroke="var(--color-accent)"
                  strokeWidth="0.24"
                  strokeDasharray="0.5 1.6"
                  strokeOpacity="0.5"
                  className="aim-line"
                />
              ) : null}

              {/* decorative innermost ring around the core */}
              <circle
                cx="50"
                cy="50"
                r="17.5"
                pathLength="100"
                stroke="rgba(212, 163, 115, 0.42)"
                strokeWidth="0.22"
                strokeDasharray="0.6 2.4"
                className="orbit-spin"
                style={{
                  animationDuration: "44s",
                  animationDirection: "reverse",
                }}
              />

              {/* faint crosshair through the core */}
              <line
                x1="50"
                y1="5"
                x2="50"
                y2="95"
                stroke="rgba(44, 44, 44, 0.06)"
                strokeWidth="0.18"
                strokeDasharray="0.6 1.8"
              />
              <line
                x1="5"
                y1="50"
                x2="95"
                y2="50"
                stroke="rgba(44, 44, 44, 0.06)"
                strokeWidth="0.18"
                strokeDasharray="0.6 1.8"
              />

              {/* outer tick ring */}
              <circle
                cx="50"
                cy="50"
                r="48"
                pathLength="100"
                stroke="rgba(44, 44, 44, 0.16)"
                strokeWidth="0.16"
                strokeDasharray="0.18 1.7"
                className="orbit-spin"
                style={{ animationDuration: "140s" }}
              />
            </g>
          </svg>

          {/* category nameplates that sit on the orbit lines */}
          {skillCategories.map((category, categoryIndex) => {
            const orbit = categoryOrbits[categoryIndex];
            const point = toPoint(orbit.labelAngle, orbit.radius);

            return (
              <span
                key={category.id}
                className="pointer-events-none absolute hidden -translate-x-1/2 -translate-y-1/2 items-center gap-1 whitespace-nowrap bg-[var(--color-paper)] px-1.5 font-hand text-xs text-ink/55 md:flex"
                style={{ left: `${point.x}%`, top: `${point.y}%` }}
              >
                <span className="text-[9px] text-accent">✦</span>
                {category.name}
                <span className="text-[9px] text-ink/25">
                  {category.items.length}
                </span>
              </span>
            );
          })}

          {/* centre medallion */}
          <div className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
            <div
              className="relative flex h-[84px] w-[84px] flex-col items-center justify-center rounded-full px-1.5 text-center sketch-circle transition-colors duration-300 md:h-[124px] md:w-[124px]"
              style={{
                backgroundColor: active
                  ? "var(--color-accent-light)"
                  : "var(--color-paper)",
                boxShadow: "2px 3px 0 rgba(44, 44, 44, 0.05)",
              }}
            >
              {active ? (
                <div
                  key={active.name}
                  className="core-swap flex flex-col items-center gap-1"
                >
                  <span className="font-hand text-[8px] uppercase tracking-[0.16em] text-ink/50 md:text-[9px]">
                    {activeCategory?.name ?? active.category}
                  </span>
                  <span className="max-w-[66px] font-hand text-[11px] leading-[1.05] text-ink md:max-w-[98px] md:text-[15px]">
                    {active.name}
                  </span>
                  <LevelPips level={active.level} className="mt-0.5" />
                </div>
              ) : (
                <>
                  <span className="font-hand text-2xl leading-none text-[var(--color-accent)] md:text-3xl">
                    ✦
                  </span>
                  <span className="mt-1 font-hand text-sm leading-none text-ink/70 md:text-base">
                    {skillsContent.coreTitle}
                  </span>
                  <span className="mt-1 font-hand text-[9px] tracking-wide text-ink/35 md:text-[10px]">
                    {totalTools} {skillsContent.toolsLabel}
                  </span>
                </>
              )}
            </div>
          </div>

          {/* planets */}
          {skillCategories.map((category, categoryIndex) => {
            const orbit = categoryOrbits[categoryIndex];
            const angles = orbit.angles;

            return category.items.map((skill, index) => {
              const point = toPoint(angles[index], orbit.radius);
              const isActive = active?.name === skill.name;
              const level = clampLevel(skill.level);

              return (
                <button
                  key={`${category.id}-${skill.name}`}
                  type="button"
                  onMouseEnter={() => select(skill, category)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => select(skill, category)}
                  onBlur={() => setActive(null)}
                  onClick={() => select(skill, category)}
                  aria-label={t("a11y.skillLevel", { name: skill.name, level, category: category.name })}
                  className="group absolute z-10 -translate-x-1/2 -translate-y-1/2 rounded-full p-1 outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
                  style={{ left: `${point.x}%`, top: `${point.y}%` }}
                >
                  <span
                    className={`relative flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-paper)] sketch-circle transition-all duration-300 sm:h-10 sm:w-10 md:h-12 md:w-12 ${
                      isActive
                        ? "-translate-y-1 shadow-[2px_5px_14px_rgba(44,44,44,0.14)]"
                        : "shadow-[1px_2px_0_rgba(44,44,44,0.06)] group-hover:-translate-y-0.5 group-focus-visible:-translate-y-1"
                    }`}
                  >
                    {/* comfort-level arc */}
                    <svg
                      className="pointer-events-none absolute -inset-[4px] h-[calc(100%+8px)] w-[calc(100%+8px)] -rotate-90 md:-inset-[5px] md:h-[calc(100%+10px)] md:w-[calc(100%+10px)]"
                      viewBox="0 0 100 100"
                      fill="none"
                      aria-hidden="true"
                    >
                      <circle
                        cx="50"
                        cy="50"
                        r="45"
                        stroke="rgba(44, 44, 44, 0.12)"
                        strokeWidth="3"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="45"
                        pathLength="100"
                        stroke="var(--color-accent)"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeDasharray={`${level * 20} 100`}
                        style={{
                          opacity: isActive ? 1 : 0.8,
                          transition: "opacity 300ms ease",
                        }}
                      />
                    </svg>

                    <img
                      src={skill.icon}
                      alt=""
                      loading="lazy"
                      draggable="false"
                      className={`pointer-events-none h-4.5 w-4.5 select-none object-contain transition-all duration-300 sm:h-6 sm:w-6 md:h-7 md:w-7 ${
                        isActive
                          ? "scale-105 opacity-100 grayscale-0"
                          : "opacity-90 grayscale group-hover:grayscale-[0.4]"
                      }`}
                    />

                    {/* tiny live dot on the active planet */}
                    <span
                      className={`pointer-events-none absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full bg-[var(--color-accent)] transition-all duration-300 ${
                        isActive ? "scale-100 opacity-100" : "scale-0 opacity-0"
                      }`}
                      aria-hidden="true"
                    />
                  </span>
                </button>
              );
            });
          })}
        </div>

        <OrbitLegend categories={skillCategories} />

        {/* ── legend / key ── */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-center">
          <span className="flex items-center gap-2 font-hand text-xs text-ink/55">
            <svg
              width="26"
              height="8"
              viewBox="0 0 26 8"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="5"
                cy="4"
                r="3.4"
                stroke="rgba(44, 44, 44, 0.22)"
                strokeWidth="1.4"
              />
              <path
                d="M5 0.6a3.4 3.4 0 0 1 3.4 3.4"
                stroke="var(--color-accent)"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
            {skillsContent.legend.arc}
          </span>
          <span className="font-hand text-xs text-ink/25">✦</span>
          <span className="font-hand text-xs text-ink/50">
            {skillsContent.legend.hint}
          </span>
        </div>

        {/* ── ecosystem subsection (own component + data, part of Skills) ── */}
        <Ecosystem locale={locale} />
      </div>
    </section>
  );
}
