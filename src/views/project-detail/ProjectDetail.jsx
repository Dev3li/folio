import { getTranslation } from "@/lib/i18n/server";
import { notFound } from "next/navigation";
import ProjectHero from "./components/ProjectHero";
import HeroImageSection from "./components/HeroImageSection";
import OverviewSection from "./components/OverviewSection";
import TechStackSection from "./components/TechStackSection";
import HighlightsSection from "./components/HighlightsSection";
import FeaturesSection from "./components/FeaturesSection";
import AuthenticationSection from "./components/AuthenticationSection";
import AuthorizationSection from "./components/AuthorizationSection";
import AccountActivationSection from "./components/AccountActivationSection";
import SecuritySection from "./components/SecuritySection";
import ArchitectureSection from "./components/ArchitectureSection";
import GallerySection from "./components/GallerySection";
import BottomCta from "./components/BottomCta";

// Server Component: fetches the project and composes the sections.
// All interactivity lives in the Client Components under
// ./project-detail/components (ZoomableImage / ImageLightbox),
// which receive plain serializable props (strings/arrays).
export default async function ProjectDetail({ slug, locale }) {
  const t = await getTranslation(locale);
  const projects = t("work.projects", { returnObjects: true });
  const project = Array.isArray(projects)
    ? projects.find((item) => item.slug === slug)
    : null;

  const label = (key, fallback) =>
    t(`projectDetail.${key}`, { defaultValue: fallback });

  if (!project) {
    // Real 404 (not a soft-404 rendered with 200) for unknown slugs.
    notFound();
  }

  const {
    title,
    desc,
    longDesc,
    thumbnail,
    images = [],
    demo,
    github,
    tags = [],
    features = [],
    projectType,
    year,
    role,
    highlights = [],
    authentication,
    authorization,
    accountActivation,
    security,
    architecture,
  } = project;

  const heroImage = thumbnail || images[0] || "";
  const allImages = [
    ...new Set([heroImage, ...images].filter(Boolean)),
  ];
  const lightboxAlts = allImages.map((_, index) =>
    t("a11y.screenshot", { title, index: index + 1 }),
  );
  const galleryAlts = images
    .slice(1)
    .map((_, index) => t("a11y.screenshot", { title, index: index + 2 }));

  const lightboxLabels = {
    enlargeLabel: label("enlargeImage", "Enlarge image"),
    previousLabel: label("previousImage", "Previous image"),
    nextLabel: label("nextImage", "Next image"),
    closeLabel: label("closeImageViewer", "Close image viewer"),
  };

  return (
    <article className="project-detail min-h-screen bg-[var(--color-paper)] pt-14">
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-12 md:py-20">
        <ProjectHero
          projectType={projectType}
          year={year}
          title={title}
          description={desc || longDesc}
          role={role}
          backLabel={t("projectDetail.back")}
          roleLabel={label("myRole", "My Role")}
          demo={demo}
          github={github}
          liveDemoLabel={t("projectDetail.liveDemo")}
          viewSourceLabel={t("projectDetail.viewSource")}
          demoOnRequestLabel={label(
            "demoOnRequest",
            "Demo available on request",
          )}
          privateProjectLabel={label("privateProject", "Private project")}
        />

        <HeroImageSection
          src={heroImage}
          alt={title}
          images={allImages}
          initialIndex={Math.max(0, allImages.indexOf(heroImage))}
          lightboxAlts={lightboxAlts}
          {...lightboxLabels}
        />

        <OverviewSection
          longDesc={longDesc}
          title={label("overview", "Overview")}
          subtitle={label(
            "overviewSubtitle",
            "A closer look at the project and its purpose.",
          )}
        />

        <TechStackSection
          tags={tags}
          title={label("techStack", "Technology Stack")}
          subtitle={label(
            "techStackSubtitle",
            "Tools and technologies used to build this project.",
          )}
        />

        <HighlightsSection
          highlights={highlights}
          title={label("highlights", "Key Highlights")}
          subtitle={label(
            "highlightsSubtitle",
            "The main engineering and product aspects of this project.",
          )}
        />

        <FeaturesSection
          features={features}
          title={label("features", "Features")}
          subtitle={label(
            "featuresSubtitle",
            "What users can do with this application.",
          )}
        />

        <AuthenticationSection
          authentication={authentication}
          labels={{
            title: label("authentication", "Authentication"),
            subtitle: label(
              "authenticationSubtitle",
              "How users securely access their accounts.",
            ),
            provider: label("provider", "Authentication Provider"),
            methods: label("methods", "Login Methods"),
            authenticationFeatures: label(
              "authenticationFeatures",
              "Authentication Flow",
            ),
          }}
        />

        <AuthorizationSection
          authorization={authorization}
          labels={{
            title: label("authorization", "Authorization & RBAC"),
            subtitle: label(
              "authorizationSubtitle",
              "A role-based permission system that controls access to application features and data.",
            ),
            permissions: label("permissions", "Permission Management"),
          }}
        />

        <AccountActivationSection
          accountActivation={accountActivation}
          labels={{
            title: label("accountActivation", "Account Activation"),
            subtitle: label(
              "accountActivationSubtitle",
              "A structured onboarding and approval workflow for user accounts.",
            ),
            activationWorkflow: label(
              "activationWorkflow",
              "Activation Workflow",
            ),
          }}
        />

        <SecuritySection
          security={security}
          labels={{
            title: label("security", "Security & Data Protection"),
            subtitle: label(
              "securitySubtitle",
              "Security is enforced at the database level, not just in the user interface.",
            ),
            database: label("database", "Database"),
            backend: label("backend", "Backend"),
            securityPractices: label(
              "securityPractices",
              "Security Practices",
            ),
          }}
        />

        <ArchitectureSection
          architecture={architecture}
          labels={{
            title: label("architecture", "Architecture"),
            subtitle: label(
              "architectureSubtitle",
              "An overview of the technologies and architectural building blocks.",
            ),
            frontend: label("frontend", "Frontend"),
            backend: label("backend", "Backend"),
          }}
        />

        <GallerySection
          images={images}
          allImages={allImages}
          alts={galleryAlts}
          lightboxAlts={lightboxAlts}
          labels={{
            title: label("gallery", "Project Gallery"),
            subtitle: label(
              "gallerySubtitle",
              "A visual look at the application.",
            ),
          }}
          {...lightboxLabels}
        />

        <BottomCta
          title={label("endTitle", "Interested in this project?")}
          subtitle={
            demo || github
              ? label("endSubtitle", "Explore the live project or source code.")
              : ""
          }
          demo={demo}
          github={github}
          liveDemoLabel={t("projectDetail.liveDemo")}
          viewSourceLabel={t("projectDetail.viewSource")}
          demoOnRequestLabel={label(
            "demoOnRequest",
            "Demo available on request",
          )}
          privateProjectLabel={label("privateProject", "Private project")}
        />
      </div>
    </article>
  );
}
