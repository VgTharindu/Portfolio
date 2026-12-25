"use client";
import { useState } from "react";
import { FiFolder } from "react-icons/fi";
import Reveal from "./Reveal";
import PdfModal from "./PdfModal";
import SectionTitle from "./SectionTitle";
import { projects } from "@/data/content";

type Letter = { file: string; title: string; download: string };

export default function Projects() {
  const [pdf, setPdf] = useState<Letter | null>(null);
  const [more, setMore] = useState<string | null>(null);
    return (
    <section id="projects" className="scroll-mt-20">
      <div className="mx-auto max-w-7xl px-6 py-12 sm:py-16">
        <div>
          <SectionTitle icon={<FiFolder />} title="My Projects" sub="A selection of projects built while learning and growing. Click links to explore each project." />
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.name} delay={(i % 3) * 90} className="h-full">
            <article className={`h-full glass group flex flex-col overflow-hidden transition hover:-translate-y-1 hover:border-cyan/50 ${p.featured ? "glass-feat" : ""}`}>
              <div className="relative aspect-[16/9] overflow-hidden bg-night">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.image} alt={`${p.name}, a project by VG Tharindu Sampath`} loading="lazy" decoding="async" className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105" />
                <span className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold ${p.status === "Completed" ? "bg-cyan/90 text-night" : "bg-violet text-white"}`}>{p.status}</span>
                {p.featured && <span className="feat-pill absolute right-3 top-3">★ Featured</span>}
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-semibold">{p.name}</h3>
                <p className={`mt-2 text-sm leading-relaxed text-white/75 ${more === p.name ? "" : "line-clamp-3"}`}>{p.desc}</p>
                {p.desc.length > 160 && (
                  <button onClick={() => setMore(more === p.name ? null : p.name)} className="mt-1 self-start py-1 text-xs text-cyan">{more === p.name ? "Show less" : "Read more"}</button>
                )}
                <div className="mt-3 flex flex-1 flex-wrap content-start gap-1.5">{p.stack.map((s) => <span key={s} className="stack-tag">{s}</span>)}</div>
                <div className="proj-actions mt-4">
                  {p.github && <a className="proj-btn proj-btn-gh" href={p.github} target="_blank" rel="noopener noreferrer">⬡ GitHub</a>}
                  {p.live && <a className="proj-btn proj-btn-live" href={p.live} target="_blank" rel="noopener noreferrer">↗ Live Demo</a>}
                  {p.linkedin && <a className="proj-btn proj-btn-li" href={p.linkedin} target="_blank" rel="noopener noreferrer">in LinkedIn Post</a>}
                  {p.letter && <button className="proj-btn proj-btn-letter" onClick={() => setPdf(p.letter!)}>📜 Appreciation Letter</button>}
                </div>
              </div>
            </article>
            </Reveal>
          ))}
        </div>
      </div>
      {pdf && <PdfModal {...pdf} onClose={() => setPdf(null)} />}
    </section>
  );
}
