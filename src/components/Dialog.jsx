import { dialogContent } from "@/data/content";

export default function Dialog({ open, onClose, whatsapp }) {
  if (!open) return null;

  return (
    <div
      className=" inset-0 z-100 h-screen flex items-center justify-center p-6"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-ink/20 backdrop-blur-sm" />
      <div
        className="relative bg-paper sketch-border rounded-sm p-8 max-w-sm w-full text-center shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="font-hand text-2xl text-ink mb-3">
          {dialogContent.title}
        </h3>
        <p className="font-body text-sm text-ink-light mb-6 leading-relaxed">
          {dialogContent.message}
        </p>
        <div className="flex flex-col gap-3">
          <button
            onClick={onClose}
            className="btn-ghost px-5 py-2 font-hand text-sm"
          >
            {dialogContent.ok}
          </button>
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="btn-hand px-5 py-2 font-hand text-sm text-center no-underline"
          >
            {dialogContent.whatsapp}
          </a>
        </div>
      </div>
    </div>
  );
}
