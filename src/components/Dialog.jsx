"use client";

import { useTranslation } from "react-i18next";

export default function Dialog({ open, onClose, whatsapp }) {
  const { t } = useTranslation();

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
          {t("dialog.title")}
        </h3>
        <p className="font-body text-sm text-ink-light mb-6 leading-relaxed">
          {t("dialog.message")}
        </p>
        <div className="flex flex-col gap-3">
          <button
            onClick={onClose}
            className="btn-ghost px-5 py-2 font-hand text-sm"
          >
            {t("dialog.ok")}
          </button>
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="btn-hand px-5 py-2 font-hand text-sm text-center no-underline"
          >
            {t("dialog.whatsapp")}
          </a>
        </div>
      </div>
    </div>
  );
}
