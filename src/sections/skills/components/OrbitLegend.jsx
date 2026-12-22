export default function OrbitLegend({ categories }) {
  return (
    <div className="mt-9 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 md:hidden">
      {categories.map((category) => (
        <span
          key={category.id}
          className="flex items-center gap-1.5 font-hand text-sm text-ink/60"
        >
          <span className="text-[10px] text-[var(--color-accent)]">✦</span>

          {category.name}

          <span className="font-hand text-[10px] text-ink/40">
            {category.items.length}
          </span>
        </span>
      ))}
    </div>
  );
}
