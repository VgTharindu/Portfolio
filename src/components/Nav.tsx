"use client";
import { useEffect, useState } from "react";
import { FiHome, FiUser, FiBriefcase, FiZap, FiFolder, FiMail, FiDownload } from "react-icons/fi";
import PdfModal from "./PdfModal";
import { site } from "@/data/content";

const links = [
  ["Home", "top", FiHome], ["About", "about", FiUser], ["Experience", "experience", FiBriefcase],
  ["Skills", "skills", FiZap], ["Projects", "projects", FiFolder], ["Contact", "contact", FiMail],
] as const;

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [cv, setCv] = useState(false);
  const [active, setActive] = useState("top");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => {
      setScrolled(scrollY > 20);
      let cur = "top";
      for (const [, id] of links) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) cur = id;
      }
      setActive(cur);
    };
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition ${open ? "bg-[#050a2b]/95 backdrop-blur-xl" : scrolled ? "bg-[#050a2b]/75 backdrop-blur-xl" : ""}`}>
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#top" className="font-display text-2xl font-bold tracking-tight">Vg<span className="grad-text">.dev</span></a>
        <ul className="hidden items-center gap-1 text-sm lg:flex">
          {links.map(([l, id, Icon]) => (
            <li key={id}>
              <a href={`#${id}`} className={`flex items-center gap-2 rounded-full px-4 py-2 transition ${active === id ? "border border-cyan/60 bg-sky/20 text-white shadow-[0_0_18px_rgba(34,211,255,.35)]" : "border border-transparent text-white/85 hover:text-white"}`}>
                <Icon /> {l}
              </a>
            </li>
          ))}
        </ul>
        <div className="hidden lg:block"><button onClick={() => setCv(true)} className="pill pill-violet pill-sm"><FiDownload /> Download CV</button></div>
        <button aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)} className="-mr-2 grid h-11 w-11 place-items-center text-2xl lg:hidden">{open ? "✕" : "☰"}</button>
      </nav>
      {open && (
        <ul className="glass mx-4 mb-3 !bg-[#070d36] flex max-h-[calc(100svh-6rem)] flex-col gap-1 overflow-y-auto p-3 lg:hidden">
          {links.map(([l, id, Icon]) => (
            <li key={id}><a onClick={() => setOpen(false)} href={`#${id}`} className="flex items-center gap-3 rounded-xl px-4 py-3 hover:bg-white/10"><Icon /> {l}</a></li>
          ))}
          <li><button onClick={() => { setOpen(false); setCv(true); }} className="pill pill-violet mt-2 w-full"><FiDownload /> Download CV</button></li>
        </ul>
      )}
      {cv && <PdfModal file={site.cv} title="My CV - Tharindu Sampath" download="Tharindu_Sampath_CV.pdf" onClose={() => setCv(false)} />}
    </header>
  );
}
