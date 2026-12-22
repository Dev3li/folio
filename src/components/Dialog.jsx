"use client";

import { useEffect, useRef } from "react";

export default function Dialog({ open, onClose, whatsapp, dialogCommon }) {

  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    // showModal() puts the dialog in the top layer, so the navbar's
    // backdrop-filter no longer affects its position.
    <dialog
      ref={dialogRef}
      onClose={onClose}
      // A click whose target is the dialog itself landed on the backdrop.
      onClick={(e) => e.target === e.currentTarget && onClose()}
      aria-labelledby="coming-soon-title"
      className="m-auto overflow-hidden w-[calc(100%-3rem)] max-w-sm cursor-auto bg-transparent p-0 backdrop:bg-ink/20 backdrop:backdrop-blur-sm"
    >
      <div className="bg-paper sketch-border rounded-sm p-8 text-center shadow-xl">
        <h3 id="coming-soon-title" className="font-hand text-2xl text-ink mb-3">
          {dialogCommon.title}
        </h3>
        <p className="font-body text-sm text-ink-light mb-6 leading-relaxed">
          {dialogCommon.message}
        </p>
        <div className="flex flex-col gap-3">
          <button
            onClick={onClose}
            className="btn-ghost px-5 py-2 font-hand text-sm"
          >
            {dialogCommon.ok}
          </button>
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="btn-hand px-5 py-2 font-hand text-sm text-center no-underline"
          >
            {dialogCommon.whatsapp}
          </a>
        </div>
      </div>
    </dialog>
  );
}
