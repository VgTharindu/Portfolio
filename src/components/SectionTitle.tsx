import Reveal from "./Reveal";
export default function SectionTitle({ icon, title, sub }: { icon: React.ReactNode; title: string; sub?: string }) {
  return (
    <Reveal className="mb-8">
    <div>
      <div className="flex items-center gap-3">
        <span className="shrink-0 text-2xl text-cyan sm:text-3xl">{icon}</span>
        <h2 className="font-display text-[length:min(1.875rem,calc((100vw-6rem)/12.8))] font-semibold tracking-tight lg:text-3xl">{title}</h2>
      </div>
      {sub && <p className="mt-2 text-mute">{sub}</p>}
      <div className="glow-line mt-3" />
    </div>
    </Reveal>
  );
}
