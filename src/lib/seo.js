import {
  DEFAULT_LANGUAGE,
  LANGUAGES,
  normalizeLanguage,
} from "./i18n/config";
import ar from "@/locales/ar.json";
import en from "@/locales/en.json";

// Single source of truth for SEO data. The production URL can be overridden
// with NEXT_PUBLIC_SITE_URL (e.g. when a custom domain is attached on Vercel).
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://3liaymn.vercel.app"
).replace(/\/$/, "");

export const SITE_NAME = "Ali Ayman";

export const dictionaries = { en, ar };

export const OPENGRAPH_LOCALES = {
  en: "en_US",
  ar: "ar_EG",
};

export function otherLocale(locale) {
  return normalizeLanguage(locale) === "en" ? "ar" : "en";
}

export function absoluteUrl(path = "/") {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function getDictionary(locale) {
  return dictionaries[normalizeLanguage(locale)];
}

export function getProjects(locale) {
  const projects = getDictionary(locale)?.work?.projects;
  return Array.isArray(projects) ? projects : [];
}

export function getProject(locale, slug) {
  return getProjects(locale).find((project) => project.slug === slug) ?? null;
}

export function getProjectSlugs() {
  return [
    ...new Set(
      LANGUAGES.flatMap((locale) =>
        getProjects(locale).map((project) => project.slug),
      ),
    ),
  ];
}

// path is locale-less, e.g. "" for home or "/project/ahl-elkhair-app".
export function languageAlternates(path = "") {
  const languages = {};
  for (const locale of LANGUAGES) {
    languages[locale] = absoluteUrl(`/${locale}${path}`);
  }
  languages["x-default"] = absoluteUrl(`/${DEFAULT_LANGUAGE}${path}`);
  return languages;
}

// Sitemap lastModified derived from the project's year (only date precision
// available in the content data) instead of a fabricated/moving `new Date()`.
export function projectLastModified(project) {
  const year = Number(project?.year);
  if (Number.isInteger(year) && year >= 2000 && year <= 2100) {
    return `${year}-01-01`;
  }
  return "2026-01-01";
}

export function siteLastModified() {
  const years = getProjectSlugs()
    .map((slug) => Number(getProject(DEFAULT_LANGUAGE, slug)?.year))
    .filter((year) => Number.isInteger(year));
  const latest = years.length ? Math.max(...years) : 2026;
  return `${latest}-01-01`;
}

// Project descriptions in the locale files exceed the ~160 character sweet
// spot for meta descriptions; trim at a word boundary without editing content.
export function truncateDescription(text = "", maxLength = 160) {
  const clean = String(text).replace(/\s+/g, " ").trim();
  if (clean.length <= maxLength) return clean;
  const cut = clean.slice(0, maxLength - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > 0 ? cut.slice(0, lastSpace) : cut).trim()}…`;
}

const HOME_KEYWORDS = {
  en: [
    "Ali Ayman",
    "Full-Stack Developer",
    "Software Engineer",
    "Next.js Developer",
    "React Developer",
    "TypeScript",
    "Node.js",
    "Supabase",
    "PostgreSQL",
    "Tailwind CSS",
    "Web Developer Egypt",
  ],
  ar: [
    "علي أيمن",
    "مطور Full-Stack",
    "مهندس برمجيات",
    "مطور Next.js",
    "مطور React",
    "TypeScript",
    "Node.js",
    "Supabase",
    "PostgreSQL",
    "Tailwind CSS",
    "مطور ويب مصر",
  ],
};

export function homeKeywords(locale) {
  return HOME_KEYWORDS[normalizeLanguage(locale)];
}

// External profiles only (GitHub/LinkedIn/Facebook) for schema.org sameAs.
export function socialLinks() {
  const socials = en?.connect?.socials ?? [];
  return socials
    .map((social) => social?.url)
    .filter((url) => typeof url === "string" && url.startsWith("http"));
}

export function contactEmail() {
  const email = (en?.connect?.socials ?? []).find((social) =>
    social?.url?.startsWith("mailto:"),
  );
  return email?.url ?? null;
}

function personId() {
  return `${SITE_URL}/#person`;
}

function personNode(locale, { minimal = false } = {}) {
  const dict = getDictionary(locale);
  const node = {
    "@type": "Person",
    name: dict?.hero?.name ?? SITE_NAME,
    jobTitle: dict?.hero?.role ?? "Full-Stack Developer",
    url: absoluteUrl(`/${normalizeLanguage(locale)}`),
  };
  if (minimal) return node;
  const email = contactEmail();
  const knowsAbout = (dict?.skills?.categories ?? []).flatMap(
    (category) => category?.items?.map((item) => item?.name) ?? [],
  );
  return {
    ...node,
    "@id": personId(),
    ...(email ? { email } : {}),
    sameAs: socialLinks(),
    ...(knowsAbout.length ? { knowsAbout } : {}),
  };
}

export function buildHomeJsonLd(locale) {
  const normalized = normalizeLanguage(locale);
  const dict = getDictionary(normalized);
  const website = {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: LANGUAGES,
    author: { "@id": personId() },
  };
  return {
    "@context": "https://schema.org",
    "@graph": [
      personNode(normalized),
      {
        "@type": "ProfilePage",
        "@id": `${absoluteUrl(`/${normalized}`)}#profilepage`,
        url: absoluteUrl(`/${normalized}`),
        name: dict.meta.title,
        description: dict.meta.description,
        inLanguage: normalized,
        mainEntity: { "@id": personId() },
        isPartOf: { "@id": website["@id"] },
      },
      website,
    ],
  };
}

export function buildProjectJsonLd(locale, project) {
  const normalized = normalizeLanguage(locale);
  const dict = getDictionary(normalized);
  const canonical = absoluteUrl(`/${normalized}/project/${project.slug}`);
  const homeLabel = normalized === "ar" ? "الرئيسية" : "Home";
  const sameAs = [project.github, project.demo].filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${canonical}#project`,
        name: project.title,
        description: project.desc || project.longDesc,
        url: canonical,
        inLanguage: normalized,
        genre: project.projectType,
        keywords: (project.tags ?? []).join(", "),
        author: personNode(normalized, { minimal: true }),
        creator: personNode(normalized, { minimal: true }),
        ...(project.thumbnail
          ? { image: absoluteUrl(project.thumbnail) }
          : {}),
        ...(sameAs.length ? { sameAs } : {}),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonical}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: homeLabel,
            item: absoluteUrl(`/${normalized}`),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: project.title,
            item: canonical,
          },
        ],
      },
      {
        "@type": "WebPage",
        "@id": `${canonical}#webpage`,
        url: canonical,
        name: `${project.title} | ${dict.hero.name}`,
        inLanguage: normalized,
        isPartOf: { "@id": `${SITE_URL}/#website` },
      },
    ],
  };
}
