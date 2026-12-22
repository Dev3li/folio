import "@fontsource-variable/caveat";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/cairo";
import "@/app/globals.css";

import { Aref_Ruqaa, Marhey } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import CursorTrail from "@/components/CursorTrail";
import Navbar from "@/components/Navbar";
import { directionOf, LANGUAGES } from "@/lib/i18n/config";
import {
  HOME_OG_IMAGE,
  OPENGRAPH_LOCALES,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
  homeKeywords,
  otherLocale,
} from "@/lib/seo";
import ar from "@/locales/ar.json";
import en from "@/locales/en.json";
import { notFound } from "next/navigation";
import { getTranslation } from "@/lib/i18n/server";

const dictionaries = { en, ar };

// Aref Ruqaa and Marhey are loaded for the hero name only (in Arabic),
// self-hosted at build time because an external CSS @import gets dropped
// by the build pipeline. Marhey (variable 300..700) is tried first on the
// hero name; Aref Ruqaa stays loaded as its fallback. Their variables are
// applied to <html> only on the Arabic locale (see RootLayout), and
// preload is off: next/font would otherwise preload these files on English
// pages too, where no element ever uses them. With preload off the browser
// fetches them only when the Arabic hero actually renders. The arabic
// subset alone is enough because the Arabic hero name has no Latin glyphs.
const arefRuqaa = Aref_Ruqaa({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-aref-ruqaa",
  display: "swap",
  preload: false,
});
const marhey = Marhey({
  subsets: ["arabic"],
  variable: "--font-marhey",
  display: "swap",
  preload: false,
});

export const dynamicParams = false;

// themeColor lives in viewport in Next 16 (deprecated inside metadata).
// #FAF6F0 is --color-paper in globals.css.
export const viewport = {
  themeColor: "#FAF6F0",
};

export async function generateStaticParams() {
  return LANGUAGES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }) {
  const { locale } = await params;
  if (!LANGUAGES.includes(locale)) {
    notFound();
  }
  const { meta, hero } = dictionaries[locale];
  const authorName = hero?.name ?? SITE_NAME;
  // Canonical/hreflang are intentionally NOT set here: every route defines
  // its own below (home, project) so children never inherit the home URL.
  return {
    metadataBase: new URL(SITE_URL),
    applicationName: authorName,
    title: {
      default: meta.title,
      template:
        locale === "ar" ? "%s | علي أيمن" : `%s | ${SITE_NAME}`,
    },
    description: meta.description,
    keywords: homeKeywords(locale),
    authors: [{ name: authorName, url: absoluteUrl(`/${locale}`) }],
    creator: authorName,
    publisher: authorName,
    category: locale === "ar" ? "تقنية" : "Technology",
    openGraph: {
      type: "profile",
      title: meta.title,
      description: meta.description,
      url: absoluteUrl(`/${locale}`),
      siteName: SITE_NAME,
      locale: OPENGRAPH_LOCALES[locale],
      alternateLocale: [OPENGRAPH_LOCALES[otherLocale(locale)]],
      profile: {
        firstName: "Ali",
        lastName: "Ayman",
        username: "Dev3li",
      },
      // Default social image (static, prerendered asset). Routes with their
      // own image (projects) override this entirely.
      images: [HOME_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: [HOME_OG_IMAGE.url],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    icons: {
      icon: [{ url: "/Component4.svg", type: "image/svg+xml" }],
    },
    // Google Search Console ownership verification (HTML tag method).
    verification: {
      google: "k4SmIoh9tOCO-XU1ht_YNrrr5ehxoEdCLDV5547mUgI",
    },
  };
}

export default async function RootLayout({ children, params }) {
  const { locale } = await params;
  const t = await getTranslation(locale)
  const navContent = t('nav',{returnObjects: true})
  const dialogCommon = t("dialog", { returnObjects: true });

  if (!LANGUAGES.includes(locale)) {
    notFound();
  }

  return (
    <html
      lang={locale}
      dir={directionOf(locale)}
      className={
        locale === "ar" ? `${arefRuqaa.variable} ${marhey.variable}` : undefined
      }
      suppressHydrationWarning
    >
      <body>
        {/* Machine-readable summary for AI crawlers/assistants (llms.txt). */}
        <link
          rel="alternate"
          type="text/plain"
          href="/llms.txt"
          title="llms.txt — AI summary of this site"
        />
        <CursorTrail />
        <Analytics />
        <Navbar navContent={navContent} locale={locale} dialogCommon={dialogCommon}/>
        {children}
      </body>
    </html>
  );
}
