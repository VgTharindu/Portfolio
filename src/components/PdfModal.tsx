"use client";
import { useEffect } from "react";

export default function PdfModal({ file, title, download, onClose }: { file: string; title: string; download: string; onClose: () => void }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => { removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [onClose]);
  return (
    <div role="dialog" aria-modal="true" aria-label={title}
         className="fixed inset-0 z-50 grid place-items-center bg-black/75 p-4 backdrop-blur-sm" onClick={onClose}>
      <div className="glass flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-3">
          <p className="truncate font-semibold">{title}</p>
          <div className="flex shrink-0 gap-2">
            <a href={file} download={download} className="pill pill-primary pill-sm">⬇ Download</a>
            <button onClick={onClose} className="pill pill-ghost pill-sm" aria-label="Close">✕</button>
          </div>
        </div>
        <iframe src={file} title={title} className="h-full w-full bg-white" />
      </div>
    </div>
  );
}
