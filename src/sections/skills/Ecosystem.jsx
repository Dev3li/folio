/* Skills subsection (not its own section): the ecosystem categories
   are part of the skills story, rendered quietly inside the Skills
   section. This component stays in its own file — and its data in
   the `ecosystem` key of the locale files (en.json / ar.json),
   separate from the `skills` orbit data — so categories/items can
   be edited or added there without touching the Skills component.
   Items may be plain strings or objects with a `name`. */

import { getTranslation } from "@/lib/i18n/server";

function EcosystemGroup({ category }) {
  const items = Array.isArray(category.items) ? category.items : [];

  return (
    <div>
      <h4 className="flex items-center gap-1.5 font-hand text-lg leading-tight text-ink/70">
        <span
          className="text-[10px] text-[var(--color-accent)]"
          aria-hidden="true"
        >
          ✦
        </span>
        {category.name}
      </h4>

      {items.length > 0 && (
        <ul className="mt-3 space-y-1.5">
          {items.map((item, itemIndex) => (
            <li
              key={`${itemIndex}-${typeof item === "string" ? item : item.name}`}
              className="flex items-center gap-2 font-hand text-base leading-snug text-ink/55 transition-colors hover:text-ink/80"
            >
              <span
                className="h-1 w-1 shrink-0 rounded-full bg-[var(--color-accent)]/60"
                aria-hidden="true"
              />
              {typeof item === "string" ? item : item.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default async function Ecosystem({ locale }) {
  const  t  = await getTranslation(locale);

  const ecosystemContent = t("ecosystem", { returnObjects: true });
  const rawCategories = Array.isArray(ecosystemContent?.categories)
    ? ecosystemContent.categories
    : [];
  const categories = rawCategories.filter(
    (category) => category && (category.name || category.items?.length),
  );

  if (!categories.length) return null;

  return (
    <div className="mt-14 w-full md:mt-16">
      {/* quiet dashed separator from the orbit board above */}
      <div className="mb-8 flex items-center gap-3" aria-hidden="true">
        <span className="h-px flex-1 border-t border-dashed border-ink/15" />
        <span className="font-hand text-xs text-ink/25">✦</span>
        <span className="h-px flex-1 border-t border-dashed border-ink/15" />
      </div>

      <h3 className="flex items-center justify-center gap-2 text-center font-hand text-2xl text-ink/75">
        <span
          className="text-base text-[var(--color-accent)]"
          aria-hidden="true"
        >
          ✦
        </span>
        {ecosystemContent.title}
      </h3>

      <div className="mt-8 grid gap-x-8 gap-y-7 text-start sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((category, index) => (
          <EcosystemGroup
            key={category.id ?? `${category.name}-${index}`}
            category={category}
          />
        ))}
      </div>
    </div>
  );
}
