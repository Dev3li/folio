import SkillsOrbitBoard from "./SkillsOrbitBoard";
import Ecosystem from "./Ecosystem";
import { getTranslation } from "@/lib/i18n/server";

export default async function Skills({ locale }) {
  const  t  = await getTranslation(locale);

  const skillsContent = t("skills", {
    returnObjects: true,
  });

  const rawCategories = Array.isArray(skillsContent.categories)
    ? skillsContent.categories
    : [];

  
const skillCategories = rawCategories.map((category) => ({
  ...category,

  items: Array.isArray(category.items)
    ? category.items.map((skill) => ({
        ...skill,

        ariaLabel: t("a11y.skillLevel", {
          name: skill.name,
          level: Math.min(5, Math.max(0, Number(skill.level) || 0)),
          category: category.name,
        }),
      }))
    : [],
}));


  const totalTools = skillCategories.reduce(
    (sum, category) => sum + category.items.length,
    0,
  );

  return (
    <section
      id="skills"
      className="relative overflow-hidden px-6 py-24 md:px-12 md:py-32"
    >
      {/* Section Heading */}
      <div className="mb-12 flex flex-col gap-5 md:mb-16 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="mb-1 font-hand text-xs text-ink/45">
            {skillsContent.eyebrow}
          </p>

          <h2 className="font-hand text-4xl leading-none md:text-5xl">
            <span className="sketch-underline">{skillsContent.title}</span>
          </h2>
        </div>

        <p className="max-w-[250px] font-hand text-sm leading-relaxed text-ink-light md:text-end">
          {skillsContent.intro.line1}
          <br />
          {skillsContent.intro.line2}{" "}
          <span className="text-[var(--color-accent)]">↳</span>
        </p>
      </div>

      {/* Interactive Board */}
      <div className="relative flex flex-col items-center">
        <SkillsOrbitBoard
          categories={skillCategories}
          content={skillsContent}
          totalTools={totalTools}
        />

        {/* Ecosystem */}
        <Ecosystem locale={locale} />
      </div>
    </section>
  );
}
