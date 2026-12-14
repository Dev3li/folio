"use client";

import { useCallback, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import SketchImage from "@/components/SketchImage";

function Section({ title, subtitle, children, className = "" }) {
  return (
    <section className={`mb-16 md:mb-20 ${className}`}>
      <div className="mb-7">
        <h2 className="font-hand text-3xl md:text-4xl mb-2">
          <span className="sketch-underline">{title}</span>
        </h2>
        {subtitle && (
          <p className="text-ink-light leading-relaxed max-w-2xl">{subtitle}</p>
        )}
      </div>
      {children}
    </section>
  );
}

function InfoCard({ title, description, index }) {
  return (
    <div className="sketch-border p-5 md:p-6 h-full bg-[var(--color-paper)]">
      {index !== undefined && (
        <span className="font-hand text-sm text-ink-light mb-4 block">
          {String(index + 1).padStart(2, "0")}
        </span>
      )}
      <h3 className="font-hand text-xl md:text-2xl mb-2">{title}</h3>
      <p className="text-sm md:text-base leading-relaxed text-ink/65">
        {description}
      </p>
    </div>
  );
}

function ItemList({ items = [], className = "" }) {
  if (!Array.isArray(items) || !items.length) return null;

  return (
    <ul className={`sketch-dots space-y-3 ${className}`}>
      {items.map((item, index) => (
        <li
          key={`${index}-${typeof item === "string" ? item : item.id || item.name}`}
          className="font-hand text-base md:text-lg text-ink/70 leading-relaxed"
        >
          {typeof item === "string" ? item : item.name || item.title}
        </li>
      ))}
    </ul>
  );
}

function ImageLightbox({
  images,
  index,
  alt,
  onClose,
  onPrevious,
  onNext,
  previousLabel,
  nextLabel,
  closeLabel,
}) {
  const hasMultiple = images.length > 1;

  return (
    <div
      className="fixed inset-0 z-[200] bg-ink/95"
      role="dialog"
      aria-modal="true"
      aria-label={closeLabel}
      onClick={onClose}
    >
      <div
        className="relative h-full w-full"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Opened image intentionally has no grayscale/filter classes,
            so it is shown in its original colors (unlike SketchImage). */}
        <Image
          src={images[index]}
          alt={alt}
          fill
          sizes="100vw"
          preload
          fetchPriority="high"
          className="object-contain"
        />

        <button
          type="button"
          onClick={onClose}
          aria-label={closeLabel}
          className="absolute end-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-ink font-hand text-xl text-paper shadow-lg transition hover:scale-105"
        >
          ✕
        </button>

        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={onPrevious}
              aria-label={previousLabel}
              className="absolute start-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-ink font-hand text-2xl text-paper shadow-lg transition hover:scale-105 md:start-6"
            >
              <span className="dir-arrow">←</span>
            </button>
            <button
              type="button"
              onClick={onNext}
              aria-label={nextLabel}
              className="absolute end-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-ink font-hand text-2xl text-paper shadow-lg transition hover:scale-105 md:end-6"
            >
              <span className="dir-arrow">→</span>
            </button>
            <div
              className="absolute bottom-5 left-1/2 z-10 -translate-x-1/2 font-hand text-lg text-white"
              dir="ltr"
            >
              {index + 1} / {images.length}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default function ProjectDetail() {
  const { t } = useTranslation();
  const projects = t("work.projects", { returnObjects: true });
  const { slug } = useParams();

  const project = Array.isArray(projects)
    ? projects.find((item) => item.slug === slug)
    : null;

  const label = (key, fallback) =>
    t(`projectDetail.${key}`, { defaultValue: fallback });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [lightboxIndex, setLightboxIndex] = useState(null);
  const heroImageSrc = project?.thumbnail || project?.images?.[0] || "";
  const allImages = [
    ...new Set([heroImageSrc, ...(project?.images || [])].filter(Boolean)),
  ];
  const lightboxCount = allImages.length;

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const showPreviousImage = useCallback(() => {
    setLightboxIndex((index) =>
      index === null || lightboxCount < 2
        ? index
        : (index - 1 + lightboxCount) % lightboxCount,
    );
  }, [lightboxCount]);
  const showNextImage = useCallback(() => {
    setLightboxIndex((index) =>
      index === null || lightboxCount < 2
        ? index
        : (index + 1) % lightboxCount,
    );
  }, [lightboxCount]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setLightboxIndex(null);
        return;
      }
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;

      const isRtl = document.documentElement.dir === "rtl";
      const forward = (event.key === "ArrowRight") !== isRtl;
      setLightboxIndex((index) => {
        if (index === null || lightboxCount < 2) return index;
        return forward
          ? (index + 1) % lightboxCount
          : (index - 1 + lightboxCount) % lightboxCount;
      });
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, lightboxCount]);

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6">
        <h1 className="font-hand text-4xl mb-4">
          {t("projectDetail.notFound")}
        </h1>
        <Link
          href="/"
          className="btn-ghost font-hand text-lg text-[var(--color-accent)]"
        >
          <span className="dir-arrow">←</span> {t("projectDetail.backHome")}
        </Link>
      </div>
    );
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

  const heroImage = thumbnail || images[0];

  const hasGallery = images.length > 1;

  const currentLightboxIndex =
    lightboxIndex === null
      ? null
      : Math.min(
          Math.max(lightboxIndex, 0),
          Math.max(allImages.length - 1, 0),
        );

  return (
    <article className="min-h-screen bg-[var(--color-paper)] pt-14">
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-12 md:py-20">
        {/* Back Navigation */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-hand text-lg text-ink-light hover:text-ink transition-colors mb-12"
        >
          <span className="dir-arrow">←</span>
          {t("projectDetail.back")}
        </Link>

        {/* Project Hero */}
        <header className="mb-16 md:mb-20">
          <div className="flex flex-wrap items-center gap-3 mb-5">
            {projectType && (
              <span className="font-hand text-sm px-3 py-1 sketch-border">
                {projectType}
              </span>
            )}
            {year && (
              <span className="font-hand text-sm text-ink-light">{year}</span>
            )}
          </div>

          <h1 className="font-hand text-5xl md:text-7xl leading-tight mb-5">
            {title}
          </h1>

          <p className="text-lg md:text-xl text-ink/65 leading-relaxed max-w-3xl mb-8">
            {desc || longDesc}
          </p>

          <div className="flex flex-wrap items-center gap-3 mb-9">
            {role && (
              <span className="font-hand text-base text-ink-light">
                {label("myRole", "My Role")}: {role}
              </span>
            )}
          </div>

          {/* Project Links */}
          <div className="flex flex-wrap gap-4">
            {demo && (
              <a
                href={demo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-hand px-6 py-3 font-hand text-lg text-ink"
              >
                {t("projectDetail.liveDemo")}
                <span className="arrow dir-arrow">→</span>
              </a>
            )}

            {github && (
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost px-4 py-3 font-hand text-lg text-ink-light hover:text-ink"
              >
                {t("projectDetail.viewSource")}
              </a>
            )}
          </div>
        </header>

        {/* Main Screenshot */}
        {heroImage && (
          <div className="mb-20 sketch-border overflow-hidden">
            <button
              type="button"
              onClick={() =>
                setLightboxIndex(Math.max(0, allImages.indexOf(heroImage)))
              }
              aria-label={label("enlargeImage", "Enlarge image")}
              className="block w-full cursor-zoom-in"
            >
              <SketchImage
                src={heroImage}
                alt={title}
                wrapperClassName="h-64 w-full md:h-[480px]"
                sizes="(max-width: 768px) 100vw, 1152px"
                preload
                fetchPriority="high"
                className="object-cover"
              />
            </button>
          </div>
        )}

        {/* Project Overview */}
        {longDesc && (
          <Section
            title={label("overview", "Overview")}
            subtitle={label(
              "overviewSubtitle",
              "A closer look at the project and its purpose.",
            )}
          >
            <div className="max-w-3xl">
              <p className="text-base md:text-lg leading-[1.9] text-ink/70">
                {longDesc}
              </p>
            </div>
          </Section>
        )}

        {/* Technology Stack */}
        {tags.length > 0 && (
          <Section
            title={label("techStack", "Technology Stack")}
            subtitle={label(
              "techStackSubtitle",
              "Tools and technologies used to build this project.",
            )}
          >
            <div className="flex flex-wrap gap-3">
              {tags.filter(Boolean).map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-2 font-hand text-base md:text-lg sketch-border"
                >
                  {tag}
                </span>
              ))}
            </div>
          </Section>
        )}

        {/* Highlights */}
        {highlights.length > 0 && (
          <Section
            title={label("highlights", "Key Highlights")}
            subtitle={label(
              "highlightsSubtitle",
              "The main engineering and product aspects of this project.",
            )}
          >
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {highlights.map((item, index) => (
                <InfoCard
                  key={item.title}
                  title={item.title}
                  description={item.description}
                  index={index}
                />
              ))}
            </div>
          </Section>
        )}

        {/* Features */}
        {features.length > 0 && (
          <Section
            title={label("features", "Features")}
            subtitle={label(
              "featuresSubtitle",
              "What users can do with this application.",
            )}
          >
            <div className="grid md:grid-cols-2 gap-x-12 gap-y-4">
              <ItemList items={features} />
            </div>
          </Section>
        )}

        {/* Authentication */}
        {authentication && (
          <Section
            title={label("authentication", "Authentication")}
            subtitle={label(
              "authenticationSubtitle",
              "How users securely access their accounts.",
            )}
          >
            <div className="sketch-border p-6 md:p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <p className="font-hand text-sm text-ink-light mb-2">
                    {label("provider", "Authentication Provider")}
                  </p>
                  <h3 className="font-hand text-2xl md:text-3xl mb-4">
                    {authentication.provider}
                  </h3>

                  {authentication.methods?.length > 0 && (
                    <>
                      <p className="font-hand text-sm text-ink-light mb-3">
                        {label("methods", "Login Methods")}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {authentication.methods.map((method) => (
                          <span
                            key={method}
                            className="px-3 py-1.5 sketch-border font-hand"
                          >
                            {method}
                          </span>
                        ))}
                      </div>
                    </>
                  )}
                </div>

                <div>
                  <h3 className="font-hand text-xl mb-4">
                    {label("authenticationFeatures", "Authentication Flow")}
                  </h3>
                  <ItemList items={authentication.features} />
                </div>
              </div>
            </div>
          </Section>
        )}

        {/* Authorization / RBAC */}
        {authorization && (
          <Section
            title={label("authorization", "Authorization & RBAC")}
            subtitle={label(
              "authorizationSubtitle",
              "A role-based permission system that controls access to application features and data.",
            )}
          >
            {authorization.strategy && (
              <p className="font-hand text-lg text-ink-light mb-6">
                {authorization.strategy}
              </p>
            )}

            {authorization.roles?.length > 0 && (
              <div className="grid sm:grid-cols-2 gap-4 mb-10">
                {authorization.roles.map((roleItem, index) => (
                  <InfoCard
                    key={roleItem.id}
                    title={roleItem.name}
                    description={roleItem.description}
                    index={index}
                  />
                ))}
              </div>
            )}

            {authorization.permissions?.length > 0 && (
              <div className="sketch-border p-6 md:p-8">
                <h3 className="font-hand text-2xl mb-5">
                  {label("permissions", "Permission Management")}
                </h3>
                <ItemList items={authorization.permissions} />
              </div>
            )}
          </Section>
        )}

        {/* Account Activation */}
        {accountActivation && (
          <Section
            title={label("accountActivation", "Account Activation")}
            subtitle={label(
              "accountActivationSubtitle",
              "A structured onboarding and approval workflow for user accounts.",
            )}
          >
            <div className="sketch-border p-6 md:p-8">
              <p className="text-base md:text-lg leading-relaxed text-ink/70 mb-7">
                {accountActivation.description}
              </p>

              <h3 className="font-hand text-xl mb-5">
                {label("activationWorkflow", "Activation Workflow")}
              </h3>

              <ItemList items={accountActivation.features} />
            </div>
          </Section>
        )}

        {/* Security */}
        {security && (
          <Section
            title={label("security", "Security & Data Protection")}
            subtitle={label(
              "securitySubtitle",
              "Security is enforced at the database level, not just in the user interface.",
            )}
          >
            <div className="grid sm:grid-cols-2 gap-4 mb-6">
              {security.database && (
                <div className="sketch-border p-5">
                  <p className="font-hand text-sm text-ink-light mb-2">
                    {label("database", "Database")}
                  </p>
                  <h3 className="font-hand text-2xl">{security.database}</h3>
                </div>
              )}

              {security.backend && (
                <div className="sketch-border p-5">
                  <p className="font-hand text-sm text-ink-light mb-2">
                    {label("backend", "Backend")}
                  </p>
                  <h3 className="font-hand text-2xl">{security.backend}</h3>
                </div>
              )}
            </div>

            <div className="sketch-border p-6 md:p-8">
              <h3 className="font-hand text-xl mb-5">
                {label("securityPractices", "Security Practices")}
              </h3>
              <ItemList items={security.features} />
            </div>
          </Section>
        )}

        {/* Architecture */}
        {architecture && (
          <Section
            title={label("architecture", "Architecture")}
            subtitle={label(
              "architectureSubtitle",
              "An overview of the technologies and architectural building blocks.",
            )}
          >
            <div className="grid md:grid-cols-2 gap-5">
              {architecture.frontend?.length > 0 && (
                <div className="sketch-border p-6 md:p-8">
                  <h3 className="font-hand text-2xl mb-5">
                    {label("frontend", "Frontend")}
                  </h3>
                  <ItemList items={architecture.frontend} />
                </div>
              )}

              {architecture.backend?.length > 0 && (
                <div className="sketch-border p-6 md:p-8">
                  <h3 className="font-hand text-2xl mb-5">
                    {label("backend", "Backend")}
                  </h3>
                  <ItemList items={architecture.backend} />
                </div>
              )}
            </div>
          </Section>
        )}

        {/* Gallery */}
        {hasGallery && (
          <Section
            title={label("gallery", "Project Gallery")}
            subtitle={label(
              "gallerySubtitle",
              "A visual look at the application.",
            )}
          >
            <div className="grid sm:grid-cols-2 gap-5">
              {images.slice(1).map((img, index) => (
                <div
                  key={`${img}-${index}`}
                  className="sketch-border overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(Math.max(0, allImages.indexOf(img)))
                    }
                    aria-label={label("enlargeImage", "Enlarge image")}
                    className="block w-full cursor-zoom-in"
                  >
                    <SketchImage
                      src={img}
                      alt={t("a11y.screenshot", {
                        title,
                        index: index + 2,
                      })}
                      wrapperClassName="h-52 w-full md:h-72"
                      sizes="(max-width: 768px) 100vw, 576px"
                      className="object-cover"
                    />
                  </button>
                </div>
              ))}
            </div>
          </Section>
        )}

        {/* Bottom CTA */}
        <div className="border-t border-ink/10 pt-10 mt-16 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="font-hand text-3xl mb-2">
              {label("endTitle", "Interested in this project?")}
            </h2>
            <p className="text-ink-light">
              {label("endSubtitle", "Explore the live project or source code.")}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {demo && (
              <a
                href={demo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-hand px-5 py-3 font-hand text-lg text-ink"
              >
                {t("projectDetail.liveDemo")}
              </a>
            )}
            {github && (
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost px-4 py-3 font-hand text-lg text-ink"
              >
                {t("projectDetail.viewSource")}
              </a>
            )}
          </div>
        </div>
      </div>

      {currentLightboxIndex !== null && allImages[currentLightboxIndex] && (
        <ImageLightbox
          images={allImages}
          index={currentLightboxIndex}
          alt={t("a11y.screenshot", {
            title,
            index: currentLightboxIndex + 1,
          })}
          onClose={closeLightbox}
          onPrevious={showPreviousImage}
          onNext={showNextImage}
          previousLabel={label("previousImage", "Previous image")}
          nextLabel={label("nextImage", "Next image")}
          closeLabel={label("closeImageViewer", "Close image viewer")}
        />
      )}
    </article>
  );
}
