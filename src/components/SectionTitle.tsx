import Reveal from "./Reveal";
export default function SectionTitle({ icon, title, sub }: { icon: React.ReactNode; title: string; sub?: string }) {
  return (
    <Reveal className="mb-8">
    <div>
      <div className="flex items-center gap-3">
        <span className="text-3xl text-cyan">{icon}</span>
        <h2 className="font-display text-3xl font-semibold tracking-tight">{title}</h2>
      </div>
      {sub && <p className="mt-2 text-mute">{sub}</p>}
      <div className="glow-line mt-3" />
    </div>
    </Reveal>
  );
}
