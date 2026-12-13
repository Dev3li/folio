import '@fontsource-variable/caveat';
import '@fontsource-variable/plus-jakarta-sans';
import '@fontsource-variable/cairo';
import './globals.css';

import { cookies } from 'next/headers';
import { Aref_Ruqaa, Marhey } from 'next/font/google';
import { Analytics } from "@vercel/analytics/next";
import CursorTrail from '@/components/CursorTrail';
import I18nProvider from '@/components/I18nProvider';
import Navbar from '@/components/Navbar';
import { directionOf, DEFAULT_LANGUAGE, LANGUAGE_COOKIE, normalizeLanguage } from '@/lib/i18n';
import ar from '@/locales/ar.json';
import en from '@/locales/en.json';

const dictionaries = { en, ar };

// Aref Ruqaa and Marhey are loaded for the hero name only (in Arabic),
// self-hosted at build time because an external CSS @import gets dropped
// by the build pipeline. Marhey (variable 300..700) is tried first on the
// hero name; Aref Ruqaa stays loaded as its fallback.
const arefRuqaa = Aref_Ruqaa({
  subsets: ['arabic', 'latin'],
  weight: ['400', '700'],
  variable: '--font-aref-ruqaa',
  display: 'swap',
});
const marhey = Marhey({
  subsets: ['arabic', 'latin'],
  variable: '--font-marhey',
  display: 'swap',
});

async function resolveLanguage() {
  const cookieStore = await cookies();
  return normalizeLanguage(cookieStore.get(LANGUAGE_COOKIE)?.value ?? DEFAULT_LANGUAGE);
}

export async function generateMetadata() {
  const language = await resolveLanguage();
  const { meta } = dictionaries[language];

  return {
    title: meta.title,
    description: meta.description,
    icons: {
      icon: [{ url: '/Component4.svg', type: 'image/svg+xml' }],
    },
  };
}

export default async function RootLayout({ children }) {
  const language = await resolveLanguage();

  return (
    <html
      lang={language}
      dir={directionOf(language)}
      className={`${arefRuqaa.variable} ${marhey.variable}`}
      suppressHydrationWarning
    >
      <body>
        <I18nProvider initialLanguage={language}>
          <CursorTrail />
          <Analytics />
          <Navbar />
          {children}
        </I18nProvider>
      </body>
    </html>
  );
}
