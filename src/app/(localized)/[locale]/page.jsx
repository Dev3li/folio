import Divider from "@/components/Divider";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import ScrollToTop from "@/components/ScrollToTop";
import About from "@/sections/About";
import Connect from "@/sections/Connect";
import Hero from "@/sections/hero/Hero";
import Services from "@/sections/Services";
import Skills from "@/sections/skills/Skills";
import Work from "@/sections/work/Work";
import { LANGUAGES } from "@/lib/i18n/config";
import {
  HOME_OG_IMAGE,
  OPENGRAPH_LOCALES,
  SITE_NAME,
  absoluteUrl,
  buildHomeJsonLd,
  dictionaries,
  languageAlternates,
  otherLocale,
} from "@/lib/seo";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  if (!LANGUAGES.includes(locale)) {
    notFound();
  }
  const { meta, hero } = dictionaries[locale];
  return {
    title: { absolute: meta.title },
    description: meta.description,
    alternates: {
      canonical: `/${locale}`,
      languages: languageAlternates(""),
    },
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
      images: [
        {
          ...HOME_OG_IMAGE,
          alt: `${hero.name} — ${hero.role}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: [HOME_OG_IMAGE.url],
    },
  };
}

export default async function HomePage({params}) {
  const { locale } = await params;
  if (!LANGUAGES.includes(locale)) {
    notFound();
  }
  const scrollToTopLabel = dictionaries[locale].a11y.scrollToTop;
  return (
    <>
      <JsonLd data={buildHomeJsonLd(locale)} />
      <main className="relative z-10 max-w-4xl mx-auto">
        <Hero locale={locale} />
        <Divider />
        <About locale={locale} />
        <Divider />
        <Skills  locale={locale} />
        <Divider />
        <Services locale={locale} />
        <Divider />
        <Work locale={locale} />
        <Divider />
        <Connect locale={locale} />
      </main>
      <Footer locale={locale} />
      <ScrollToTop ariaLabel={scrollToTopLabel} />
    </>
  );
}
