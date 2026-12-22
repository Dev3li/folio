import { LANGUAGES } from "@/lib/i18n/config";
import {
  absoluteUrl,
  getProjects,
  languageAlternates,
  projectLastModified,
  siteLastModified,
} from "@/lib/seo";

// Canonical, crawlable URLs only: localized homes + localized projects.
// The root "/" is a redirect, and _chat is a private (non-routable) folder.
export default function sitemap() {
  const homeLastModified = siteLastModified();
  const homeEntries = LANGUAGES.map((locale) => ({
    url: absoluteUrl(`/${locale}`),
    lastModified: homeLastModified,
    changeFrequency: "monthly",
    priority: 1,
    alternates: {
      languages: languageAlternates(""),
    },
  }));

  const projectEntries = LANGUAGES.flatMap((locale) =>
    getProjects(locale).map((project) => ({
      url: absoluteUrl(`/${locale}/project/${project.slug}`),
      lastModified: projectLastModified(project),
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: {
        languages: languageAlternates(`/project/${project.slug}`),
      },
      images: (project.images?.length
        ? project.images
        : [project.thumbnail].filter(Boolean)
      ).map((image) => absoluteUrl(image)),
    })),
  );

  return [...homeEntries, ...projectEntries];
}
