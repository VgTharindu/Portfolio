"use client";
import { useState } from "react";
import { FiSend, FiMail, FiLinkedin, FiGithub, FiMapPin } from "react-icons/fi";
import Reveal from "./Reveal";
import { site } from "@/data/content";

export default function Contact() {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    try {
      const r = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...data, access_key: site.w3fKey, subject: "New message from Portfolio", from_name: "Portfolio Contact Form" }),
      });
      const j = await r.json();
      if (j.success) { setState("ok"); form.reset(); } else setState("error");
    } catch { setState("error"); }
  }

  const field = "mt-1.5 w-full rounded-xl border border-sky/30 bg-[#0a1245]/60 px-4 py-3 text-white outline-none transition max-lg:text-base placeholder:text-white/35 focus:border-cyan";
  const items = [
    [FiMail, "Email", site.email, `mailto:${site.email}`],
    [FiLinkedin, "LinkedIn", "linkedin.com/in/vgtharindu", "https://www.linkedin.com/in/vgtharindu"],
    [FiGithub, "GitHub", "github.com/VgTharindu", site.github],
    [FiMapPin, "Location", "Sri Lanka", ""],
  ] as const;
  return (
    <section id="contact" className="scroll-mt-20">
      <div className="mx-auto max-w-7xl px-6 pb-4 pt-12 sm:pt-16">
        <Reveal><div className="glass relative isolate grid gap-10 overflow-hidden p-5 sm:p-8 lg:grid-cols-2 lg:p-12">
          <div className="contact-bg" aria-hidden />
          <div className="relative z-10 min-w-0">
            <FiSend className="mb-4 text-6xl text-cyan drop-shadow-[0_0_18px_rgba(34,211,255,.7)]" />
            <h2 className="whitespace-nowrap font-display text-[length:min(2.25rem,calc((100vw-5.75rem)/14))] font-semibold lg:text-[length:min(2.25rem,2.8vw)]">Let&apos;s Build Something Together</h2>
            <p className="mt-4 max-w-md leading-relaxed text-white/80">Open to internship opportunities, collaborations, and exciting projects. Whether you have a question or just want to say hi — my inbox is always open!</p>
            <div className="mt-6 space-y-3">
              {items.map(([Icon, l, v, h]) => {
                const inner = (<><span className="grid h-10 w-10 place-items-center rounded-full bg-sky/20 text-cyan"><Icon /></span><span className="min-w-0 flex-1 break-words text-[13px] sm:text-base"><span className="block text-xs text-mute">{l}</span>{v}</span>{h && <span className="text-mute">→</span>}</>);
                return h ? (
                  <a key={l} href={h} target={l === "Email" ? undefined : "_blank"} rel="noopener noreferrer" className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 transition hover:border-cyan/50">{inner}</a>
                ) : (
                  <div key={l} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">{inner}</div>
                );
              })}
            </div>
          </div>
          <form onSubmit={onSubmit} className="relative z-10 min-w-0 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm text-mute">Name<input name="name" required placeholder="Your name" className={field} /></label>
              <label className="block text-sm text-mute">Email<input name="email" type="email" required placeholder="you@email.com" className={field} /></label>
            </div>
            <label className="block text-sm text-mute">Subject<input name="topic" placeholder="Internship / Collaboration / Just saying hi" className={field} /></label>
            <label className="block text-sm text-mute">Message<textarea name="message" required rows={5} placeholder="Hey Tharindu, I'd love to..." className={field} /></label>
            <input type="hidden" name="botcheck" />
            <button className="pill pill-primary" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send Message →"}</button>
            <p role="status" className="text-sm">
              {state === "ok" && <span className="text-green-300">Message sent. I&apos;ll reply to your email soon.</span>}
              {state === "error" && <span className="text-rose-300">Message not sent. Check your connection and try again, or email me directly.</span>}
            </p>
          </form>
        </div></Reveal>
      </div>
    </section>
  );
}
