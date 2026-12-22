import JsonLd from "@/components/JsonLd";
import { LANGUAGES } from "@/lib/i18n/config";
import {
  OPENGRAPH_LOCALES,
  SITE_NAME,
  absoluteUrl,
  buildProjectJsonLd,
  getDictionary,
  getProject,
  getProjectSlugs,
  languageAlternates,
  otherLocale,
  truncateDescription,
} from "@/lib/seo";
import ProjectDetail from '@/views/project-detail/ProjectDetail';
import { notFound } from 'next/navigation';

export const dynamicParams = false;

export function generateStaticParams() {
  const slugs = getProjectSlugs();
  return LANGUAGES.flatMap((locale) =>
    slugs.map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  if (!LANGUAGES.includes(locale)) {
    notFound();
  }
  const project = getProject(locale, slug);
  if (!project) {
    notFound();
  }
  const dict = getDictionary(locale);
  const description = truncateDescription(
    project.desc || project.longDesc || "",
  );
  const socialTitle = `${project.title} | ${dict.hero.name}`;
  const canonical = `/${locale}/project/${slug}`;
  const images = project.thumbnail
    ? [
        {
          url: project.thumbnail,
          type: "image/webp",
          alt:
            locale === "ar"
              ? `لقطة شاشة من ${project.title}`
              : `${project.title} screenshot`,
        },
      ]
    : [];
  return {
    title: project.title,
    description,
    keywords: [
      ...new Set(
        [
          ...(project.tags ?? []),
          project.projectType,
          dict.hero.name,
          SITE_NAME,
        ].filter(Boolean),
      ),
    ],
    authors: [{ name: SITE_NAME, url: absoluteUrl(`/${locale}`) }],
    alternates: {
      canonical,
      languages: languageAlternates(`/project/${slug}`),
    },
    openGraph: {
      type: "website",
      title: socialTitle,
      description,
      url: absoluteUrl(canonical),
      siteName: SITE_NAME,
      locale: OPENGRAPH_LOCALES[locale],
      alternateLocale: [OPENGRAPH_LOCALES[otherLocale(locale)]],
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: project.thumbnail ? [project.thumbnail] : [],
    },
  };
}

export default async function ProjectPage({ params }) {
  const { locale, slug } = await params;
  if (!LANGUAGES.includes(locale)) {
    notFound();
  }
  const project = getProject(locale, slug);
  if (!project) {
    notFound();
  }
  return (
    <>
      <JsonLd data={buildProjectJsonLd(locale, project)} />
      <ProjectDetail slug={slug} locale={locale} />
    </>
  );
}
