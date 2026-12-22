import {
  SITE_URL,
  absoluteUrl,
  contactEmail,
  dictionaries,
  getProjects,
  socialLinks,
} from "@/lib/seo";

export const dynamic = "force-static";

// Machine-readable summary for AI assistants/crawlers (llmstxt.org format),
// generated from the same locale dictionaries that drive the site, so it
// stays in sync with projects/skills automatically.
export function GET() {
  const { en, ar } = dictionaries;

  const projectLines = (locale, dict) =>
    getProjects(locale).map(
      (project) =>
        `- [${project.title}](${absoluteUrl(
          `/${locale}/project/${project.slug}`,
        )}): ${project.desc} Technologies: ${(project.tags ?? []).join(", ")}.`,
    );

  const skillLines = (dict) =>
    (dict.skills?.categories ?? []).map(
      (category) =>
        `- ${category.name}: ${(category.items ?? [])
          .map((item) => item.name)
          .join(", ")}`,
    );

  const serviceLines = (dict) =>
    (dict.services?.items ?? []).map(
      (service) => `- ${service.title}: ${service.desc}`,
    );

  const socials = en.connect?.socials ?? [];
  const profileLines = socials.map((social) => `- ${social.label}: ${social.url}`);
  if (!profileLines.length) {
    for (const url of socialLinks()) profileLines.push(`- ${url}`);
  }
  const email = contactEmail();

  const lines = [
    `# ${en.hero.name} — ${en.hero.role}`,
    "",
    `> ${en.meta.description}`,
    `> ${ar.meta.description}`,
    "",
    `Portfolio of ${en.hero.name}, a Full-Stack Developer based in Egypt who builds products end to end — from pixel-perfect interfaces to robust backend systems — with ${en.hero.techs.join(", ")}.`,
    "",
    "## Pages",
    "",
    `- [Portfolio (English)](${absoluteUrl("/en")}): ${en.meta.title}`,
    `- [Portfolio (Arabic)](${absoluteUrl("/ar")}): ${ar.meta.title}`,
    "",
    "## Projects (English)",
    "",
    ...projectLines("en", en),
    "",
    "## Projects (العربية)",
    "",
    ...projectLines("ar", ar),
    "",
    "## Skills",
    "",
    ...skillLines(en),
    "",
    "## Services",
    "",
    ...serviceLines(en),
    "",
    "## Profiles & Contact",
    "",
    ...profileLines,
    ...(email ? [`- Email: ${email.replace("mailto:", "")}`] : []),
    `- Website: ${SITE_URL}`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
    },
  });
}
