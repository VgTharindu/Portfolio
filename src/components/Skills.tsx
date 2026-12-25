import { FiZap } from "react-icons/fi";
import { FaJava, FaServer, FaSyncAlt } from "react-icons/fa";
import {
  SiJavascript, SiReact, SiNextdotjs, SiPhp, SiLaravel, SiMysql, SiPostgresql, SiSharp, SiHtml5, SiCss,
  SiBootstrap, SiTailwindcss, SiGit, SiGithub, SiPostman, SiDocker, SiLinux, SiDbeaver, SiXampp,
  SiSupabase, SiCloudinary, SiRailway,
} from "react-icons/si";
import SectionTitle from "./SectionTitle";
import Reveal from "./Reveal";
import { techStack, tools } from "@/data/content";

const icons: Record<string, [React.ElementType, string]> = {
  "Java": [FaJava, "#f89820"], "JavaScript": [SiJavascript, "#f7df1e"], "React.js": [SiReact, "#61dafb"], "Next.js": [SiNextdotjs, "#ffffff"],
  "PHP": [SiPhp, "#8892bf"], "Laravel": [SiLaravel, "#ff2d20"], "MySQL": [SiMysql, "#4aa3df"], "PostgreSQL": [SiPostgresql, "#6b9fe0"],
  "C#": [SiSharp, "#a179dc"], "HTML": [SiHtml5, "#e34f26"], "CSS": [SiCss, "#2d9cf0"], "Bootstrap": [SiBootstrap, "#9b6bff"],
  "Tailwind CSS": [SiTailwindcss, "#38bdf8"],
  "Git": [SiGit, "#f05032"], "GitHub": [SiGithub, "#ffffff"], "Postman": [SiPostman, "#ff6c37"], "Docker": [SiDocker, "#2496ed"],
  "Linux": [SiLinux, "#fcc624"], "Agile / Scrum": [FaSyncAlt, "#22d3ff"], "DBeaver": [SiDbeaver, "#c9a97a"], "XAMPP": [SiXampp, "#fb7a24"],
  "WAMP": [FaServer, "#f2a33a"], "Supabase": [SiSupabase, "#3ecf8e"], "Cloudinary": [SiCloudinary, "#6b82ff"], "Railway": [SiRailway, "#c7b8ff"],
};

function Tiles({ names }: { names: string[] }) {
  return (
    <div className="grid grid-cols-3 gap-2 sm:gap-3 xl:grid-cols-4">
      {names.map((name, i) => {
        const [Icon, color] = icons[name];
        return (
          <Reveal key={name} delay={(i % 4) * 70} className="h-full">
            <div className="skill-tile glass flex h-full flex-col items-center gap-2 px-1 py-3.5 text-center sm:gap-2.5 sm:px-3 sm:py-5">
              <Icon className="skill-icon text-3xl sm:text-4xl" style={{ color }} />
              <p className="text-xs font-medium sm:text-sm">{name}</p>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-20">
      <div className="mx-auto grid max-w-7xl items-start gap-10 px-6 py-12 max-lg:[&>*]:min-w-0 sm:py-16 lg:grid-cols-[1.35fr_.65fr]">
        <div>
          <SectionTitle icon={<FiZap />} title="My Skills" sub="Technologies and tools I work with to bring ideas to life." />
          <h3 className="mb-3 text-sm font-medium text-mute">Technologies</h3>
          <Tiles names={techStack} />
          <h3 className="mb-3 mt-8 text-sm font-medium text-mute">Tools &amp; Workflow</h3>
          <Tiles names={tools} />
        </div>

        {/* floating code window */}
        <div className="relative hidden h-[420px] lg:sticky lg:top-28 lg:block" aria-hidden>
          <div className="absolute inset-4 rounded-full bg-violet/25 blur-3xl" />
          <div className="glass float-y absolute inset-x-2 top-10 rotate-[-7deg] p-4 shadow-[0_0_60px_rgba(139,61,255,.4)]">
            <div className="mb-4 flex gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" /><i className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" /><i className="h-2.5 w-2.5 rounded-full bg-[#28c840]" /></div>
            {[70, 45, 82, 36, 60, 52, 74, 40].map((w, i) => (
              <div key={i} className="mb-2.5 flex gap-2" style={{ paddingLeft: i % 3 ? 18 : 0 }}>
                <i className="h-2 rounded-full" style={{ width: `${w * .45}%`, background: ["#22d3ff", "#8b3dff", "#ff5c8a", "#2f6bff"][i % 4] }} />
                <i className="h-2 rounded-full bg-white/25" style={{ width: `${w * .3}%` }} />
              </div>
            ))}
          </div>
          <SiReact className="float-y absolute -left-2 top-4 rounded-2xl border border-cyan/40 bg-night/80 p-3 text-6xl text-[#61dafb] shadow-[0_0_30px_rgba(34,211,255,.4)]" />
          <SiJavascript className="float-y absolute -right-1 top-24 rounded-2xl border border-yellow-400/40 bg-night/80 p-3 text-6xl text-[#f7df1e] shadow-[0_0_30px_rgba(247,223,30,.25)]" />
          <SiGit className="float-y absolute bottom-10 right-8 rounded-2xl border border-orange-400/40 bg-night/80 p-3 text-6xl text-[#f05032] shadow-[0_0_30px_rgba(240,80,50,.3)]" />
        </div>
      </div>
    </section>
  );
}
