import { getTranslation } from "@/lib/i18n/server";


export default async function Connect({locale}) {
  const t  = await getTranslation(locale);
  const connectContent = t("connect", { returnObjects: true });
  const socials = connectContent.socials;

  return (
    <section
      id="connect"
      className="overflow-hidden px-6 py-24 md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-5xl">
        {/* Heading */}
        <header className="mb-12 text-center">
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--color-accent)]">
            {connectContent.eyebrow}
          </span>

          <h2 className="mt-4 font-hand text-4xl leading-tight text-ink md:text-6xl">
            <span className="washi">
              <span className="sketch-underline">{connectContent.title}</span>
            </span>
          </h2>
        </header>

        {/* Paper invitation */}
        <div className="relative mx-auto max-w-3xl rotate-[-0.3deg] border border-[#D8CBB9] bg-[#FAF6F0] px-7 py-12 shadow-[4px_7px_20px_rgba(44,44,44,0.07)] md:px-16 md:py-16">
          {/* Paper texture */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.10]"
            style={{
              backgroundImage:
                "radial-gradient(#8B7355 0.5px, transparent 0.5px)",
              backgroundSize: "8px 8px",
            }}
          />

          {/* Tape */}
          <span className="absolute -top-3 left-1/2 h-7 w-20 -translate-x-1/2 rotate-[-3deg] bg-[#D4A373]/35 shadow-sm" />

          <div className="relative">
            {/* Small intro */}
            <div className="mb-8 flex items-center gap-3">
              <span className="h-px w-8 bg-[#D4A373]/60" />
              <span className="font-hand text-sm text-ink-light">
                {connectContent.note}
              </span>
            </div>

            {/* Main message */}
            <h3 className="max-w-2xl font-hand text-3xl leading-snug text-ink md:text-5xl">
              {connectContent.message}
            </h3>

            <p className="mt-7 max-w-2xl font-sans text-sm leading-8 text-ink-light md:text-base">
              {connectContent.body}
            </p>

            <p className="mt-4 max-w-2xl font-hand text-lg leading-relaxed text-[#8B7355]">
              {connectContent.signoff}
            </p>

            {/* Contact CTA */}
            <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <a
                href={connectContent.cta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-hand group inline-flex items-center gap-4 px-7 py-4 font-hand text-xl text-ink transition-all duration-300 hover:-translate-y-1"
              >
                <span>{connectContent.cta.label}</span>
                <span className="arrow dir-arrow transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>

              <span className="font-hand text-sm text-ink-light">
                {connectContent.ctaNote}
              </span>
            </div>

            {/* Signature */}
            <div className="mt-14 flex items-end justify-between border-t border-dashed border-[#D8CBB9] pt-6">
              <div>
                <p className="font-hand text-sm text-ink-light">
                  {connectContent.closing}
                </p>
                {/* <p className="hero-name mt-1  text-2xl text-[var(--color-accent)]">
                  {connectContent.signature}
                </p> */}
              </div>

              <span className="rotate-[-12deg] font-hand text-3xl text-[#D4A373]/50">
                ✳
              </span>
            </div>
          </div>
        </div>

        {/* Social links */}
        <div className="mx-auto mt-12 max-w-3xl">
          <div className="flex flex-col items-center justify-between gap-5 sm:flex-row">
            <p className="font-hand text-base text-ink-light">
              {connectContent.socialsLabel}
            </p>

            <div className="flex flex-wrap justify-center gap-x-6 gap-y-3">
              {socials.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 border-b border-transparent pb-1 font-hand text-base text-ink/65 transition-all duration-300 hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                >
                  {social.label}
                  <span className="text-xs opacity-0 transition-opacity group-hover:opacity-100">
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
