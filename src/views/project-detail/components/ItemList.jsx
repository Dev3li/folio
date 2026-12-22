export default function ItemList({ items = [], className = "" }) {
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
