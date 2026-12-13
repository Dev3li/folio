"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { navContent } from "@/data/content";
import Dialog from "./Dialog";


export default function Navbar() {
  const [showComingSoon, setShowComingSoon] = useState(false);

  const pathname = usePathname();

  const isHome = pathname === "/";
  const whatsapp = navContent.whatsapp;

  const close = () => setMenuOpen(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-paper/85 backdrop-blur-sm border-b border-ink/10">
      <div className="max-w-4xl mx-auto px-6 md:px-12 h-14 flex items-center justify-between">
        <a
          href={isHome ? "#home" : "/"}
          className="font-hand text-xl text-ink no-underline"
        >
          {navContent.logo}
        </a>
        {isHome && (
          <div className="flex items-center gap-1 font-hand text-sm">
            <button
              onClick={() => setShowComingSoon(true)}
              className="btn-hand px-3 py-1.5 font-hand text-sm text-ink ml-2 no-underline"
            >
              {navContent.askAi}
            </button>
          </div>
        )}


</div>

      <Dialog
        open={showComingSoon}
        onClose={() => setShowComingSoon(false)}
        whatsapp={whatsapp}
      />
    </nav>
  );
}
