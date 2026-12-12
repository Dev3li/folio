"use client";

import { useState } from "react";
import { socials } from "@/data/content";
import Dialog from "@/components/Dialog";

export default function Connect() {
  const [showComingSoon, setShowComingSoon] = useState(false);
  const whatsapp = "https://wa.me/201013795711";

  return (
    <section id="connect" className="px-6 md:px-12 py-24 md:py-32">
      <h2 className="font-hand text-4xl md:text-5xl mb-8">
        <span className="washi">
          <span className="sketch-underline">Let&apos;s Work Together</span>
        </span>
      </h2>

      <p className="font-hand text-xl text-ink/60 max-w-lg leading-relaxed mb-8">
        Have a project in mind or just want to say hello? I&apos;m always open
        to new ideas and collaborations.
      </p>

      <button
        // onClick={() => setShowComingSoon(true)}
        className="btn-hand px-10 py-4 font-hand text-xl text-ink mb-12"
      >
        Chat with me <span className="arrow">→</span>
      </button>

      <div className="flex flex-wrap gap-3 max-w-xl">
        {socials.map((s) => (
          <a
            key={s.label}
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-5 py-2.5 sketch-border font-hand text-base hover:bg-[var(--color-accent-light)] transition-colors"
          >
            {s.label}
          </a>
        ))}
      </div>

      <Dialog
        open={showComingSoon}
        onClose={() => setShowComingSoon(false)}
        whatsapp={whatsapp}
      />
    </section>
  );
}
