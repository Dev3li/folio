"use client";

import { socials } from "@/data/content";

const WHATSAPP_URL = "https://wa.me/201013795711";

export default function Connect() {
  return (
    <section
      id="connect"
      className="overflow-hidden px-6 py-24 md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-5xl">
        {/* Heading */}
        <header className="mb-12 text-center">
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--color-accent)]">
            The next conversation starts here
          </span>

          <h2 className="mt-4 font-hand text-4xl leading-tight text-ink md:text-6xl">
            <span className="washi">
              <span className="sketch-underline">Let's Talk</span>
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
                A little note from me
              </span>
            </div>

            {/* Main message */}
            <h3 className="max-w-2xl font-hand text-3xl leading-snug text-ink md:text-5xl">
              A question, an idea, or just saying hello?
            </h3>

            <p className="mt-7 max-w-2xl font-sans text-sm leading-8 text-ink-light md:text-base">
              You don't need a project brief or a big reason to reach out.
              Whether you need help with something, have a question, want to
              discuss an idea, or simply talk tech — my inbox is open.
            </p>

            <p className="mt-4 max-w-2xl font-hand text-lg leading-relaxed text-[#8B7355]">
              No pressure, no formalities. Just send me a message. I'd be happy
              to hear from you.
            </p>

            {/* Contact CTA */}
            <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-hand group inline-flex items-center gap-4 px-7 py-4 font-hand text-xl text-ink transition-all duration-300 hover:-translate-y-1"
              >
                <span>Say Hello</span>
                <span className="arrow transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>

              <span className="font-hand text-sm text-ink-light">
                Usually just one message away.
              </span>
            </div>

            {/* Signature */}
            <div className="mt-14 flex items-end justify-between border-t border-dashed border-[#D8CBB9] pt-6">
              <div>
                <p className="font-hand text-sm text-ink-light">
                  Looking forward to hearing from you.
                </p>
                <p className="mt-1 font-hand text-2xl text-[var(--color-accent)]">
                  Ali Ayman
                </p>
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
              Or find me around the web
            </p>

            <div className="flex flex-wrap justify-center gap-x-6 gap-y-3">
              {socials.map((social) => (
                <a
                  key={social.label}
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
