export default function Marquee({
  items,
}: {
  items: string[];
}) {
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-line bg-bg py-6">
      <div className="marquee-track">
        {row.map((t, i) => (
          <span
            key={i}
            className="display mx-6 text-2xl text-muted md:text-3xl"
          >
            {t}
            <span className="ml-6 text-accent">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
