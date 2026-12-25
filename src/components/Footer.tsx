import { FaGithub, FaLinkedinIn, FaFacebookF, FaInstagram, FaXTwitter } from "react-icons/fa6";
import { FiMail } from "react-icons/fi";
import { site } from "@/data/content";

const icon: Record<string, React.ElementType> = { Email: FiMail, LinkedIn: FaLinkedinIn, GitHub: FaGithub, Facebook: FaFacebookF, Instagram: FaInstagram, X: FaXTwitter };

export default function Footer() {
  return (
    <footer>
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 text-sm md:flex-row">
        <div className="flex flex-col items-center gap-2 text-center md:flex-row md:gap-4 md:text-left">
          <span className="font-display text-xl font-bold">Vg<span className="grad-text">.dev</span></span>
          <p className="text-mute">© 2024 <a href={site.url} target="_blank" rel="noopener noreferrer" className="text-white">VgTharindu</a><span className="hidden md:inline"> · </span><span className="block whitespace-nowrap md:inline">Code with purpose, build with passion.</span></p>
        </div>
        <div className="flex gap-2">
          {site.socials.map(([t, , h]) => { const I = icon[t]; return (
            <a key={t} href={h} title={t} target={t === "Email" ? undefined : "_blank"} rel="noopener noreferrer"
               className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-lg transition hover:border-cyan hover:text-cyan"><I /></a>
          ); })}
        </div>
      </div>
    </footer>
  );
}
