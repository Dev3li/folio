
import {
  DEFAULT_LANGUAGE,
  LANGUAGES,
  normalizeLanguage,
} from "./i18n/config";

import ar from "@/locales/ar.json";
import en from "@/locales/en.json";

// --------------------------------------------------
// Site configuration
// --------------------------------------------------

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://3liaymn.vercel.app"
).replace(/\/+$/, "");

export const SITE_NAME = "Ali Ayman";

export const dictionaries = { en, ar };

export const OPENGRAPH_LOCALES = {
  en: "en_US",
  ar: "ar_EG",
} ;

// Social/profile portrait (1200x630 JPEG, ~61KB, converted from the source
// PNG). Served as a static public asset, so it is prerendered/cached by the
// CDN instead of being generated per request.
export const HOME_OG_IMAGE = {
  url: "/images/og/ali-ayman-og.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "Ali Ayman — Full-Stack Developer",
};

// Stable entity identifiers.
// These IDs identify the same entities across all localized pages.
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const PERSON_ID = `${SITE_URL}/#person`;

// --------------------------------------------------
// URL utilities
// --------------------------------------------------

export function absoluteUrl(path = "/") {
  if (/^https?:\/\//i.test(path)) {
    return path;
  }

  return `${SITE_URL}/${path.replace(/^\/+/, "")}`;
}

export function getCanonicalUrl(locale, path = "") {
  const normalized = normalizeLanguage(locale);

  return absoluteUrl(
    `/${normalized}${path ? `/${path.replace(/^\/+/, "")}` : ""}`,
  );
}

export function otherLocale(locale) {
  return normalizeLanguage(locale) === "en" ? "ar" : "en";
}

// path is locale-less, e.g. "" or "/project/ahl-elkhair-app".
export function languageAlternates(path = "") {
  const normalizedPath = path ? `/${path.replace(/^\/+/, "")}` : "";

  return {
    ...Object.fromEntries(
      LANGUAGES.map((locale) => [
        locale,
        absoluteUrl(`/${locale}${normalizedPath}`),
      ]),
    ),
    "x-default": absoluteUrl(
      `/${DEFAULT_LANGUAGE}${normalizedPath}`,
    ),
  };
}

// --------------------------------------------------
// Locale and project utilities
// --------------------------------------------------

export function getDictionary(locale) {
  return dictionaries[normalizeLanguage(locale)];
}

export function getProjects(locale) {
  const projects = getDictionary(locale)?.work?.projects;

  return Array.isArray(projects) ? projects : [];
}

export function getProject(locale, slug) {
  return (
    getProjects(locale).find((project) => project.slug === slug) ?? null
  );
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

// --------------------------------------------------
// Content dates
// --------------------------------------------------

// Only return actual modification dates.
// Never generate fabricated lastModified values.
function validDate(value) {
  if (!value) return undefined;

  const date = new Date(value);

  return Number.isNaN(date.getTime()) ? undefined : date;
}

export function projectLastModified(project) {
  return validDate(project?.updatedAt);
}

export function siteLastModified() {
  const dates = LANGUAGES.flatMap((locale) =>
    getProjects(locale)
      .map((project) => validDate(project.updatedAt))
      .filter(Boolean),
  );

  if (!dates.length) return undefined;

  return new Date(
    Math.max(...dates.map((date) => date.getTime())),
  );
}

// --------------------------------------------------
// Metadata utilities
// --------------------------------------------------

export function truncateDescription(text = "", maxLength = 160) {
  const clean = String(text).replace(/\s+/g, " ").trim();

  if (clean.length <= maxLength) return clean;

  const cut = clean.slice(0, maxLength - 1);
  const lastSpace = cut.lastIndexOf(" ");

  return `${(
    lastSpace > 0 ? cut.slice(0, lastSpace) : cut
  ).trim()}…`;
}


const HOME_KEYWORDS = {
  en: [
    "Ali Ayman",
    "Ali Ayman Mohamed",

    // Professional Identity
    "Full-Stack Developer",
    "Software Engineer",
    "Web Developer",
    "Software Developer",
    "Freelance Software Developer",

    // Software Companies & Services
    "Software Company Egypt",
    "Software Development Company Egypt",
    "Web Development Company Egypt",
    "Website Design Company Egypt",
    "IT Company Egypt",
    "Digital Solutions Company",
    "Software Development Services",
    "Custom Software Development",
    "Business Software Solutions",
    "Web Application Development",
    "Enterprise Software Development",

    // Technologies
    "Next.js Developer",
    "React Developer",
    "TypeScript Developer",
    "Node.js Developer",
    "Supabase Developer",
    "JavaScript Developer",

    // Location
    "Software Company Assiut",
    "Software Development Egypt",
    "Web Developer Egypt",
    "Web Development Assiut",
  ],

  ar: [
    "علي أيمن",
    "علي أيمن محمد",

    // الهوية المهنية
    "مطور Full-Stack",
    "مهندس برمجيات",
    "مطور مواقع",
    "مطور تطبيقات ويب",
    "مبرمج مواقع",
    "مطور برمجيات",

    // شركات البرمجيات والخدمات
    "شركة برمجيات",
    "شركة برمجة في مصر",
    "شركات برمجيات مصر",
    "شركة تطوير مواقع",
    "شركة تصميم مواقع",
    "شركة تطوير تطبيقات",
    "شركة حلول تقنية",
    "شركة حلول رقمية",
    "خدمات تطوير البرمجيات",
    "خدمات البرمجة",
    "تطوير أنظمة مخصصة",
    "برمجة مواقع للشركات",
    "تصميم وتطوير مواقع",
    "أنظمة إدارة الأعمال",
    "حلول برمجية للشركات",
    "تطوير تطبيقات الويب",

    // التقنيات
    "مطور Next.js",
    "مطور React",
    "مطور TypeScript",
    "مطور Node.js",
    "مطور Supabase",
    "مطور JavaScript",

    // الموقع الجغرافي
    "شركة برمجيات مصر",
    "شركة برمجة أسيوط",
    "مطور ويب مصر",
    "مطور مواقع أسيوط",
    "خدمات برمجة مصر",
  ],
};


export function homeKeywords(locale) {
  return HOME_KEYWORDS[normalizeLanguage(locale)];
}

// --------------------------------------------------
// Social and contact utilities
// --------------------------------------------------

export function socialLinks() {
  const socials = en?.connect?.socials ?? [];

  return [
    ...new Set(
      socials
        .map((social) => social?.url?.trim())
        .filter((url) => {
          if (!url) return false;

          try {
            const parsed = new URL(url);

            return ["https:", "http:"].includes(parsed.protocol);
          } catch {
            return false;
          }
        }),
    ),
  ];
}

export function contactEmail() {
  const socials = en?.connect?.socials ?? [];

  const email = socials.find((social) =>
    social?.url?.startsWith("mailto:"),
  )?.url;

  if (!email) return null;

  return email.replace(/^mailto:/i, "").split("?")[0] || null;
}

// --------------------------------------------------
// Structured data utilities
// --------------------------------------------------

function personNode(locale, { minimal = false } = {}) {
  const normalized = normalizeLanguage(locale);
  const dict = getDictionary(normalized);

  const node = {
    "@type": "Person",
    "@id": PERSON_ID,
    name: dict?.hero?.name ?? SITE_NAME,
    jobTitle: dict?.hero?.role ?? "Full-Stack Developer",
    url: absoluteUrl(`/${normalized}`),
    image: absoluteUrl(HOME_OG_IMAGE.url),
  };

  if (minimal) return node;

  const knowsAbout = [
    ...new Set(
      (dict?.skills?.categories ?? []).flatMap((category) =>
        (category?.items ?? [])
          .map((item) => item?.name)
          .filter(Boolean),
      ),
    ),
  ];

  const email = contactEmail();

  return {
    ...node,
    ...(dict?.meta?.description
      ? { description: dict.meta.description }
      : {}),
    ...(email ? { email } : {}),
    sameAs: socialLinks(),
    ...(knowsAbout.length ? { knowsAbout } : {}),
  };
}

function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: LANGUAGES,
    author: {
      "@id": PERSON_ID,
    },
  };
}

// --------------------------------------------------
// Homepage structured data
// --------------------------------------------------

export function buildHomeJsonLd(locale) {
  const normalized = normalizeLanguage(locale);
  const dict = getDictionary(normalized);
  const canonical = absoluteUrl(`/${normalized}`);

  const website = websiteNode();

  return {
    "@context": "https://schema.org",
    "@graph": [
      personNode(normalized),

      {
        "@type": "ProfilePage",
        "@id": `${canonical}#profilepage`,
        url: canonical,
        name: dict?.meta?.title ?? SITE_NAME,
        description: dict?.meta?.description,
        inLanguage: normalized,
        mainEntity: {
          "@id": PERSON_ID,
        },
        isPartOf: {
          "@id": WEBSITE_ID,
        },
      },

      website,
    ],
  };
}

// --------------------------------------------------
// Project structured data
// --------------------------------------------------

export function buildProjectJsonLd(locale, project) {
  const normalized = normalizeLanguage(locale);
  const dict = getDictionary(normalized);

  const canonical = absoluteUrl(
    `/${normalized}/project/${project.slug}`,
  );

  const homeLabel =
    normalized === "ar" ? "الرئيسية" : "Home";

  const projectImage = project.thumbnail
    ? absoluteUrl(project.thumbnail)
    : null;

  const modifiedAt = projectLastModified(project);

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

        ...(modifiedAt
          ? { dateModified: modifiedAt.toISOString() }
          : {}),

        ...(project.projectType
          ? { genre: project.projectType }
          : {}),

        ...(project.tags?.length
          ? { keywords: project.tags.join(", ") }
          : {}),

        ...(projectImage
          ? { image: projectImage }
          : {}),

        author: {
          "@id": PERSON_ID,
        },

        creator: {
          "@id": PERSON_ID,
        },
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
        name: `${project.title} | ${dict?.hero?.name ?? SITE_NAME}`,
        inLanguage: normalized,
        isPartOf: {
          "@id": WEBSITE_ID,
        },
        mainEntity: {
          "@id": `${canonical}#project`,
        },
      },
    ],
  };
}
