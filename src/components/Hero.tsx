"use client";
import { useEffect, useState } from "react";
import { FiCode, FiBox, FiLayers } from "react-icons/fi";
import PdfModal from "./PdfModal";
import { roles, site } from "@/data/content";

function useTyping(words: string[]) {
  const [text, setText] = useState("");
  useEffect(() => {
    let w = 0, i = 0, del = false, t: ReturnType<typeof setTimeout>;
    const tick = () => {
      const word = words[w];
      i += del ? -1 : 1;
      setText(word.slice(0, i));
      let wait = del ? 40 : 85;
      if (!del && i === word.length) { del = true; wait = 1400; }
      else if (del && i === 0) { del = false; w = (w + 1) % words.length; wait = 300; }
      t = setTimeout(tick, wait);
    };
    tick();
    return () => clearTimeout(t);
  }, [words]);
  return text;
}

const stats = [[FiCode, "4+", "Years of Learning"], [FiBox, "10+", "Projects Built"], [FiLayers, "5+", "Tech Stack"]] as const;

export default function Hero() {
  const typed = useTyping(roles);
  const [cv, setCv] = useState(false);
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-10 lg:pt-32">
      <div className="hero-bg" aria-hidden />
      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-8 px-6 lg:grid-cols-[1.1fr_.9fr]">
        <div>
          <p className="rise font-display text-4xl font-semibold sm:text-5xl">Hi, I&apos;m</p>
          <h1 style={{ animationDelay: "90ms" }} className="rise font-display grad-text -mt-1 pb-2 text-6xl font-bold leading-[1.05] tracking-tight sm:text-7xl xl:text-8xl">Vg Tharindu<span className="mt-2 block text-base font-medium leading-snug tracking-normal text-white [text-shadow:0_1px_8px_rgba(5,10,40,.9)] sm:text-lg" style={{ WebkitTextFillColor: "currentColor" }}>VG Tharindu Sampath, Software Engineer</span></h1>
          <p style={{ animationDelay: "180ms" }} className="rise mt-3 h-8 text-xl font-medium text-white/95 sm:text-2xl"><span className="text-amber">&gt;</span> {typed}<span className="animate-pulse text-amber">|</span></p>
          <p style={{ animationDelay: "270ms" }} className="rise font-script mt-6 text-3xl sm:text-5xl"><span className="text-white/90">Code with purpose, </span><span className="text-sky">build with passion</span></p>
          <p style={{ animationDelay: "360ms" }} className="rise mt-5 max-w-lg leading-relaxed text-white/85">
            <strong className="font-semibold text-amber">Aspiring Software Engineer</strong>. Passionate IT Student | Exploring the Boundless World of Technology
          </p>
          <div style={{ animationDelay: "450ms" }} className="rise mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="pill pill-primary">View My Work →</a>
            <a href="#contact" className="pill pill-ghost">Get In Touch</a>
            <button className="pill pill-ghost" onClick={() => setCv(true)}>📄 View &amp; Download CV</button>
          </div>
          <div style={{ animationDelay: "540ms" }} className="rise mt-10 flex flex-wrap gap-8">
            {stats.map(([Icon, n, l]) => (
              <div key={l} className="flex items-center gap-3">
                <Icon className="text-3xl text-sky" />
                <div><div className="text-xl font-bold leading-none">{n}</div><div className="mt-1 text-xs text-mute">{l}</div></div>
              </div>
            ))}
          </div>
        </div>

        {/* portrait with glowing ring */}
        <div style={{ animationDelay: "200ms" }} className="rise-pop relative mx-auto h-[520px] w-full max-w-[520px] sm:h-[600px]">
          <div className="dots absolute -left-6 top-6 h-24 w-24 opacity-60" aria-hidden />
          <div className="ring spin-slow left-1/2 top-[8%] h-[78%] w-[78%] -translate-x-1/2 opacity-90" aria-hidden />
          <div className="absolute left-1/2 top-[14%] h-[66%] w-[66%] -translate-x-1/2 rounded-full bg-gradient-to-b from-sky/35 to-violet/25 blur-2xl" aria-hidden />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/hero-cutout.webp" alt="VG Tharindu Sampath, software engineer from Sri Lanka" fetchPriority="high" className="portrait absolute inset-x-0 bottom-0 mx-auto h-[100%] w-auto max-w-none" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/signature.png" alt="Tharindu signature" className="sign pointer-events-none absolute -right-4 bottom-16 hidden w-[300px] xl:block" />
        </div>
      </div>
      {cv && <PdfModal file={site.cv} title="My CV - Tharindu Sampath" download="Tharindu_Sampath_CV.pdf" onClose={() => setCv(false)} />}
    </section>
  );
}
