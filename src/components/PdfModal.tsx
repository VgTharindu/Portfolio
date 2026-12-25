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
         className="fixed inset-0 z-50 grid place-items-center bg-black/75 p-2 backdrop-blur-sm sm:p-4" onClick={onClose}>
      <div className="glass flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between gap-3 border-b border-white/10 px-3 py-3 sm:px-5">
          <p className="truncate font-semibold">{title}</p>
          <div className="flex shrink-0 gap-2">
            {/* many phone browsers cannot show a PDF inside the page */}
            <a href={file} target="_blank" rel="noopener noreferrer" className="pill pill-ghost pill-sm lg:hidden">Open</a>
            <a href={file} download={download} className="pill pill-primary pill-sm">⬇ Download</a>
            <button onClick={onClose} className="pill pill-ghost pill-sm" aria-label="Close">✕</button>
          </div>
        </div>
        <iframe src={file} title={title} className="h-full w-full bg-white" />
      </div>
    </div>
  );
}
