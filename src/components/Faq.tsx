import { FiHelpCircle } from "react-icons/fi";
import SectionTitle from "./SectionTitle";
import Reveal from "./Reveal";
import { faqs, site } from "@/data/content";

// text shown in an answer -> where a click goes
const links: Record<string, string> = {
  [site.email]: `mailto:${site.email}`,
  "linkedin.com/in/vgtharindu": site.linkedin,
  "github.com/VgTharindu": site.github,
};
const pattern = new RegExp(`(${Object.keys(links).map((k) => k.replace(/[.]/g, "\\.")).join("|")})`);

function withLinks(text: string) {
  return text.split(pattern).map((part) =>
    links[part] ? (
      <a key={part} href={links[part]} target={part === site.email ? undefined : "_blank"} rel="noopener noreferrer" className="break-all text-cyan underline underline-offset-2 hover:text-white">{part}</a>
    ) : (
      part
    ),
  );
}

export default function Faq() {
  return (
    <section id="faq" className="scroll-mt-20">
      <div className="mx-auto max-w-7xl px-6 py-12 sm:py-16">
        <SectionTitle icon={<FiHelpCircle />} title="Frequently Asked Questions" sub="Quick answers about who I am and what I build." />
        <div className="grid items-start gap-4 md:grid-cols-2">
          {faqs.map(([q, a], i) => (
            <Reveal key={q} delay={(i % 2) * 90}>
              <article className="glass min-w-0 break-words p-5">
                <h3 className="font-semibold">{q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/80">{withLinks(a)}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
