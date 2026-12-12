"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Dialog from "./Dialog";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#journey", label: "Path" },
  { href: "#connect", label: "Connect" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showComingSoon, setShowComingSoon] = useState(false);

  const pathname = usePathname();

  const isHome = pathname === "/";
  const whatsapp = "https://wa.me/YOUR_NUMBER";

  const close = () => setMenuOpen(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-paper/85 backdrop-blur-sm border-b border-ink/10">
      <div className="max-w-4xl mx-auto px-6 md:px-12 h-14 flex items-center justify-between">
        <a
          href={isHome ? "#home" : "/"}
          className="font-hand text-xl text-ink no-underline"
        >
          AA
        </a>

        {/* links */}
        {isHome && (
          <div className="hidden md:flex items-center gap-1 font-hand text-sm">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="px-3 py-1.5 text-ink-light hover:text-ink hover:bg-ink/5 no-underline transition-colors rounded-sm"
              >
                {l.label}
              </a>
            ))}
            <button
              onClick={() => setShowComingSoon(true)}
              className="btn-hand px-3 py-1.5 font-hand text-sm text-ink ml-2 no-underline"
            >
              Chat
            </button>
          </div>
        )}

        {/* in project detalise and chat page to return the home */}
        {!isHome && (
          <div className="hidden md:flex items-center gap-3 font-hand text-sm">
            <Link
              href="/"
              className="btn-hand px-3 py-1.5 font-hand text-sm text-ink no-underline"
            >
              ← Portfolio
            </Link>
          </div>
        )}

        {/* Open and close button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex z-99 flex-col items-center justify-center w-8 h-8 gap-1.25"
          aria-label="Menu"
        >
          <span
            className={`block w-5 h-[2px] bg-ink origin-center ${
              menuOpen ? "rotate-45 translate-y-[7px]" : ""
            }`}
          />
          <span
            className={`block w-5 h-[2px] bg-ink ${
              menuOpen ? "opacity-0 scale-x-0" : ""
            }`}
          />
          <span
            className={`block w-5 h-[2px] bg-ink origin-center ${
              menuOpen ? "-rotate-45 -translate-y-[7px]" : ""
            }`}
          />
        </button>
      </div>

      {/* black area to close */}
      {menuOpen && (
        <div
          className="fixed inset-0 bg-ink/20 backdrop-blur-sm md:hidden h-screen"
          onClick={close}
        />
      )}
      {/* menu */}
      {menuOpen && (
        <div className="fixed top-0 right-0 h-screen z-90 w-64 bg-paper border-l-2 border-ink/10 md:hidden">
          <div className="flex items-center gap-3 px-6 pt-4 pb-5 border-b border-ink/8">
            <a
              href={isHome ? "#home" : "/"}
              onClick={close}
              className="font-hand text-xl text-ink no-underline"
            >
              AA
            </a>
          </div>

          <div className="px-6 py-5 flex flex-col gap-1">
            {isHome ? (
              <>
                {links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={close}
                    className="font-hand text-lg py-2 text-ink-light hover:text-ink no-underline transition-colors"
                  >
                    {l.label}
                  </a>
                ))}
                <div className="h-[1px] bg-ink/8 my-4" />
                <button
                  onClick={() => {
                    close();
                    setShowComingSoon(true);
                  }}
                  className="btn-hand px-4 py-2 font-hand text-base text-ink no-underline self-start"
                >
                  Chat
                </button>
              </>
            ) : (
              <Link
                href="/"
                onClick={close}
                className="font-hand text-lg py-2 text-ink-light hover:text-ink no-underline"
              >
                ← Home
              </Link>
            )}
          </div>
        </div>
      )}

      <Dialog
        open={showComingSoon}
        onClose={() => setShowComingSoon(false)}
        whatsapp={whatsapp}
      />
    </nav>
  );
}
