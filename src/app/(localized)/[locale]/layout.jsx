import "@fontsource-variable/caveat";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/cairo";
import "@/app/globals.css";

import { Aref_Ruqaa, Marhey } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import CursorTrail from "@/components/CursorTrail";
import Navbar from "@/components/Navbar";
import { directionOf, LANGUAGES } from "@/lib/i18n/config";
import ar from "@/locales/ar.json";
import en from "@/locales/en.json";
import { notFound } from "next/navigation";
import { getTranslation } from "@/lib/i18n/server";

const dictionaries = { en, ar };

// Aref Ruqaa and Marhey are loaded for the hero name only (in Arabic),
// self-hosted at build time because an external CSS @import gets dropped
// by the build pipeline. Marhey (variable 300..700) is tried first on the
// hero name; Aref Ruqaa stays loaded as its fallback.
const arefRuqaa = Aref_Ruqaa({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-aref-ruqaa",
  display: "swap",
});
const marhey = Marhey({
  subsets: ["arabic", "latin"],
  variable: "--font-marhey",
  display: "swap",
});

export const dynamicParams = false;

export async function generateStaticParams() {
  return LANGUAGES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }) {
  const { locale } = await params;
  if (!LANGUAGES.includes(locale)) {
    notFound();
  }
  const { meta } = dictionaries[locale];
  return {
    title: meta.title,
    description: meta.description,
    icons: {
      icon: [{ url: "/Component4.svg", type: "image/svg+xml" }],
    },
  };
}

export default async function RootLayout({ children, params }) {
  const { locale } = await params;
  const t = await getTranslation(locale)
  const navContent = t('nav',{returnObjects: true})

  if (!LANGUAGES.includes(locale)) {
    notFound();
  }

  return (
    <html
      lang={locale}
      dir={directionOf(locale)}
      className={`${arefRuqaa.variable} ${marhey.variable}`}
      suppressHydrationWarning
    >
      <body>
        <CursorTrail />
        <Analytics />
        <Navbar navContent={navContent} locale={locale} />
        {children}
      </body>
    </html>
  );
}
