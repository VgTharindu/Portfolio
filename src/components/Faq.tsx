import { FiHelpCircle } from "react-icons/fi";
import SectionTitle from "./SectionTitle";
import Reveal from "./Reveal";
import { faqs } from "@/data/content";

export default function Faq() {
  return (
    <section id="faq" className="scroll-mt-20">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <SectionTitle icon={<FiHelpCircle />} title="Frequently Asked Questions" sub="Quick answers about who I am and what I build." />
        <div className="grid items-start gap-4 md:grid-cols-2">
          {faqs.map(([q, a], i) => (
            <Reveal key={q} delay={(i % 2) * 90}>
              <article className="glass p-5">
                <h3 className="font-semibold">{q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/80">{a}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
