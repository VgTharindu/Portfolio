import { FiUser, FiBriefcase } from "react-icons/fi";
import { FaGraduationCap } from "react-icons/fa";
import SectionTitle from "./SectionTitle";
import Reveal from "./Reveal";
import Bold from "./Bold";
import { about as a, experience as e } from "@/data/content";

export default function About() {
  return (
    <section id="about" className="scroll-mt-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 max-lg:[&>*]:min-w-0 sm:py-16 lg:grid-cols-[1.1fr_.9fr_1fr]">
        <div>
          <SectionTitle icon={<FiUser />} title="About Me" />
          <Reveal delay={80}><div className="space-y-4 leading-relaxed text-white/85">
            {a.paras.map((p) => <p key={p}><Bold text={p} /></p>)}
          </div></Reveal>
          <div className="mt-6 grid gap-x-4 gap-y-2 text-sm sm:grid-cols-2">
            {a.info.map(([i, k, v]) => (
              <div key={k} className="flex items-start gap-2"><span>{i}</span><span><span className="text-mute">{k}</span> {v}</span></div>
            ))}
          </div>
        </div>

        {/* glowing code window in place of the 3D illustration */}
        <Reveal delay={120} className="relative self-center"><div className="relative">
          <div className="absolute -inset-6 rounded-full bg-sky/20 blur-3xl" aria-hidden />
          <div className="glass float-y relative -rotate-2 overflow-hidden shadow-[0_0_50px_rgba(47,107,255,.35)]">
            <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
              <i className="h-3 w-3 rounded-full bg-[#ff5f57]" /><i className="h-3 w-3 rounded-full bg-[#febc2e]" /><i className="h-3 w-3 rounded-full bg-[#28c840]" />
              <span className="ml-2 text-xs text-mute">tharindu.json</span>
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-[11px] sm:text-[12px] leading-5 text-[#7fe3ff]">{a.json}</pre>
          </div>
        </div></Reveal>

        <div id="experience" className="scroll-mt-24">
          <SectionTitle icon={<FaGraduationCap />} title="Education & Work Experience" />
          <Reveal delay={100}><ol className="relative space-y-8 border-l border-sky/40 pl-8">
            <li className="relative">
              <span className="absolute -left-[41px] top-1 grid h-5 w-5 place-items-center rounded-full border-2 border-amber bg-night"><i className="h-2 w-2 rounded-full bg-amber" /></span>
              <p className="text-sm font-medium text-amber">{e.date}</p>
              <h3 className="mt-1 flex items-center gap-2 text-lg font-semibold"><FiBriefcase className="text-sky" /> {e.role}</h3>
              <p className="text-sm text-mute">{e.company}</p>
              <p className="mt-2 text-sm leading-relaxed text-white/80">{e.desc}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">{e.tags.map((t) => <span key={t} className="stack-tag">{t}</span>)}</div>
              <p className="mt-3 text-sm">{e.badge}</p>
            </li>
            <li className="relative">
              <span className="absolute -left-[41px] top-1 grid h-5 w-5 place-items-center rounded-full border-2 border-amber bg-night"><i className="h-2 w-2 rounded-full bg-amber" /></span>
              <p className="text-sm font-medium text-amber">{a.edu.years}</p>
              <h3 className="mt-1 text-lg font-semibold">{a.edu.degree}</h3>
              <p className="text-sm text-mute">{a.edu.school}</p>
              <p className="stack-tag mt-3 inline-block">{a.edu.badge}</p>
            </li>
          </ol></Reveal>
        </div>
      </div>
    </section>
  );
}
