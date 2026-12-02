import CountUp from "@/components/CountUp";
import Reveal from "@/components/Reveal";

const stats = [
  { to: 120, suffix: "+", label: "Projects shipped" },
  { to: 45, suffix: "", label: "Happy clients" },
  { to: 18, suffix: "", label: "Awards won" },
  { to: 9, suffix: "", label: "Years building" },
];

export default function StatsStrip() {
  return (
    <section className="relative overflow-hidden border-y border-line bg-bg-2 py-16">
      <div className="mesh-bg" />
      <div className="container-w relative z-10 grid grid-cols-2 gap-8 md:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 90} className="text-center">
            <p className="display text-5xl text-gradient md:text-6xl">
              <CountUp to={s.to} suffix={s.suffix} />
            </p>
            <p className="mt-2 text-xs uppercase tracking-[0.25em] text-muted">
              {s.label}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
