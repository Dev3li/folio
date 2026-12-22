
import { LANGUAGES } from "@/lib/i18n/config";
import {
  absoluteUrl,
  getProjects,
  languageAlternates,
  projectLastModified,
  siteLastModified,
} from "@/lib/seo";

export default function sitemap() {
  const homeLastModified = siteLastModified();

  const homeEntries = LANGUAGES.map((locale) => ({
    url: absoluteUrl(`/${locale}`),
    ...(homeLastModified && { lastModified: homeLastModified }),
    changeFrequency: "monthly",
    priority: 1,
    alternates: {
      languages: languageAlternates(""),
    },
  }));

  const projectEntries = LANGUAGES.flatMap((locale) =>
    getProjects(locale).map((project) => {
      const lastModified = projectLastModified(project);

      const images = project.images?.length
        ? project.images
        : [project.thumbnail].filter(Boolean);

      return {
        url: absoluteUrl(`/${locale}/project/${project.slug}`),
        ...(lastModified && { lastModified }),
        changeFrequency: "monthly",
        priority: 0.8,
        alternates: {
          languages: languageAlternates(`/project/${project.slug}`),
        },
        images: images.map((image) => absoluteUrl(image)),
      };
    }),
  );

  return [...homeEntries, ...projectEntries];
}
