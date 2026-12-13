"use client";

import { useTranslation } from "react-i18next";

const accentColors = {
  sage: {
    text: "text-[#617A55]",
    hover: "hover:bg-[#E5EEDC]/70",
    dot: "bg-[#90A955]",
  },
  terracotta: {
    text: "text-[#A66F4D]",
    hover: "hover:bg-[#F2D8C5]/60",
    dot: "bg-[#D4A373]",
  },
  blue: {
    text: "text-[#58778B]",
    hover: "hover:bg-[#E1EDF4]/70",
    dot: "bg-[#8CAFC3]",
  },
  lavender: {
    text: "text-[#78658B]",
    hover: "hover:bg-[#EAE2F1]/70",
    dot: "bg-[#A994C2]",
  },
  yellow: {
    text: "text-[#92743D]",
    hover: "hover:bg-[#FFF1C1]/70",
    dot: "bg-[#D9B86C]",
  },
};

function ServiceItem({ service }) {
  const colors = accentColors[service.accent] ?? accentColors.sage;

  return (
    <article
      className={`
        group relative grid grid-cols-[42px_1fr] gap-4
        px-4 py-6 md:grid-cols-[55px_1fr_1.2fr]
        md:items-center md:gap-6 md:px-7
        transition-colors duration-300
        ${colors.hover}
      `}
    >
      {/* Number */}
      <span
        className={`font-mono text-xs md:text-sm opacity-60 ${colors.text}`}
      >
        {service.number}
      </span>

      {/* Title */}
      <div className="min-w-0">
        <div className="flex items-center gap-3">
          <span className={`font-hand text-2xl md:text-3xl ${colors.text}`}>
            {service.icon}
          </span>

          <h3 className="font-hand text-xl font-semibold text-ink md:text-2xl">
            {service.title}
          </h3>
        </div>

        <p className="mt-1 ps-8 font-hand text-xs text-ink-light md:text-sm">
          {service.subtitle}
        </p>
      </div>

      {/* Description and tags */}
      <div className="col-start-2 mt-2 md:col-start-auto md:mt-0">
        <p className="max-w-lg font-sans text-xs leading-6 text-ink-light md:text-sm">
          {service.desc}
        </p>

        <div className="mt-3 flex flex-wrap gap-2">
          {service.tags.map((tag) => (
            <span
              key={tag}
              className="border-b border-[#D4A373]/40 pb-0.5 font-hand text-xs text-ink/65"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Hover marker */}
      <span
        className={`
          absolute end-3 top-1/2 h-1.5 w-1.5
          -translate-y-1/2 rounded-full opacity-0
          transition-opacity duration-300
          group-hover:opacity-100 ${colors.dot}
        `}
      />
    </article>
  );
}

export default function Services() {
  const { t } = useTranslation();
  const servicesContent = t("services", { returnObjects: true });
  const services = servicesContent.items;

  return (
    <section id="services" className="px-6 py-24 md:px-12 md:py-32">
      <div className="mx-auto max-w-5xl">
        {/* Section heading */}
        <header className="mb-12 flex flex-col gap-4 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--color-accent)]">
              {servicesContent.eyebrow}
            </span>

            <h2 className="mt-3 font-hand text-4xl text-ink md:text-6xl">
              <span className="washi">
                <span className="sketch-underline">
                  {servicesContent.title}
                </span>
              </span>
            </h2>
          </div>

          <p className="max-w-xs font-hand text-base leading-relaxed text-ink-light md:text-lg">
            {servicesContent.intro}
          </p>
        </header>

        {/* Paper sheet */}
        <div className="relative rotate-[-0.3deg] border border-[#D8CBB9] bg-[#FAF6F0] shadow-[4px_7px_20px_rgba(44,44,44,0.07)]">
          {/* Paper texture */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage:
                "radial-gradient(#8B7355 0.5px, transparent 0.5px)",
              backgroundSize: "7px 7px",
            }}
          />

          {/* Paper top */}
          <div className="relative flex items-center justify-between border-b border-dashed border-[#D8CBB9] px-5 py-4 md:px-7">
            <span className="font-hand text-sm text-ink-light">
              {servicesContent.sheet.note}
            </span>

            <span className="font-mono text-[9px] tracking-widest text-ink-light">
              {servicesContent.sheet.stamp}
            </span>
          </div>

          {/* Services */}
          <div className="relative divide-y divide-dashed divide-[#D8CBB9]">
            {services.map((service) => (
              <ServiceItem key={service.number} service={service} />
            ))}
          </div>

          {/* Paper footer */}
          <div className="relative flex items-center justify-between border-t border-dashed border-[#D8CBB9] px-5 py-4 md:px-7">
            <span className="font-hand text-xs text-ink-light">
              {servicesContent.sheet.footer}
            </span>

            <span className="font-hand text-sm text-[var(--color-accent)]">
              {servicesContent.sheet.signature}
            </span>
          </div>

          {/* Paper tape */}
          <span className="absolute -top-3 left-1/2 h-7 w-20 -translate-x-1/2 rotate-[-3deg] bg-[#D4A373]/35 shadow-sm" />
        </div>
      </div>
    </section>
  );
}
