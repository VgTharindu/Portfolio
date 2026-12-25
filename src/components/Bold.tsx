// turns **text** into <strong>
export default function Bold({ text }: { text: string }) {
  return <>{text.split("**").map((t, i) => (i % 2 ? <strong key={i} className="font-semibold text-ink">{t}</strong> : t))}</>;
}
