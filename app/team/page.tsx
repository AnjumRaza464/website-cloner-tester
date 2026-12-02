import Image from "next/image";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { team } from "@/lib/mockData";

export const metadata = {
  title: "Team",
  description:
    "The people behind UniKyn — developers, designers and animators building what comes next.",
  alternates: { canonical: "/team" },
  openGraph: {
    title: "The UniKyn team",
    description: "A team of creatives building what comes next.",
    url: "/team",
  },
};

export default function TeamPage() {
  return (
    <>
      <PageHero eyebrow="Team" title="Team of creatives" seed="team-hero" />

      <section className="container-w py-20 md:py-28">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow justify-center">The people</span>
          <h2 className="display mt-4 text-4xl md:text-5xl">
            Minds behind the magic
          </h2>
          <p className="mono-body mt-5 text-sm text-muted">
            Apparently we had reached a great height in the atmosphere that time
            — a diverse group of young and talented creatives building what comes
            next.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 md:grid-cols-3">
          {team.map((m, i) => (
            <Reveal key={m.name} delay={i * 80} className="group text-center">
              <div className="duotone-wrap grain relative mx-auto aspect-square w-56 max-w-full overflow-hidden rounded-full ring-1 ring-line transition duration-500 group-hover:ring-accent">
                <Image
                  src={m.photo}
                  alt={m.name}
                  fill
                  sizes="(max-width: 768px) 50vw, 224px"
                  className="duotone object-cover transition duration-700 group-hover:scale-110"
                />
              </div>
              <h3 className="display mt-6 text-lg transition group-hover:text-accent">
                {m.name}
              </h3>
              <p className="mt-1 text-sm tracking-[0.2em] text-muted uppercase">
                {m.role}
              </p>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
