export default function Divider() {
  return (
    <div className="flex items-center gap-3 px-6 md:px-12 max-w-4xl mx-auto">
      <span className="flex-1 h-[1px] bg-ink/8" />
      <span className="font-hand text-xs text-ink/20 select-none">✦</span>
      <span className="flex-1 h-[1px] bg-ink/8" />
    </div>
  );
}
