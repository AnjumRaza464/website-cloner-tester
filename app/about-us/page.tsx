import Link from "next/link";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SkillBar from "@/components/SkillBar";
import Testimonials from "@/components/Testimonials";
import Accordion from "@/components/Accordion";
import Marquee from "@/components/Marquee";
import StatsStrip from "@/components/StatsStrip";
import { skills, awards, workAccordion, img } from "@/lib/mockData";

export const metadata = {
  title: "About us",
  description:
    "Meet UniKyn — a diverse studio of young, talented creatives blending strategy, technology and design to build brands that move.",
  alternates: { canonical: "/about-us" },
  openGraph: {
    title: "About UniKyn",
    description:
      "A diverse group of young and talented creatives building the next generation of ambitious companies.",
    url: "/about-us",
  },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="A diverse group of young and talented creatives"
        seed="about-hero"
      />

      <Marquee
        items={[
          "Branding",
          "Strategy",
          "AI Products",
          "Web Design",
          "Motion",
          "Growth",
        ]}
      />

      {/* WE MAKE ART + skills */}
      <section className="container-w py-20 md:py-28">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <Reveal>
            <div className="duotone-wrap grain overflow-hidden rounded-xl">
              <Image
                src={img("about-makeart")}
                alt="Studio at work"
                width={1000}
                height={1200}
                sizes="(max-width: 768px) 100vw, 50vw"
                className="duotone h-full w-full object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={120}>
            <span className="eyebrow">01 / What we do</span>
            <h2 className="display mt-4 text-4xl md:text-5xl">
              We make <span className="text-gradient">art.</span>
            </h2>
            <p className="mono-body mt-5 max-w-md text-sm text-muted">
              Apparently we had reached a great height in the atmosphere, for the
              sky was a dead black and the stars were rushing down. We turn that
              feeling into brands people remember.
            </p>

            <div className="mt-10">
              {skills.map((s) => (
                <SkillBar key={s.label} label={s.label} value={s.value} />
              ))}
            </div>

            <Link href="/portfolio" className="btn-outline mt-6">
              Read More
            </Link>
          </Reveal>
        </div>
      </section>

      <StatsStrip />

      {/* OUR AWARDS */}
      <section className="bg-bg-2 py-20 md:py-28">
        <div className="container-w">
          <Reveal className="text-center">
            <span className="eyebrow justify-center">02 / Recognition</span>
            <h2 className="display mt-4 text-4xl md:text-6xl">Our Awards</h2>
          </Reveal>

          <div className="mx-auto mt-14 max-w-3xl space-y-8 text-center">
            {awards.map((a, i) => (
              <Reveal key={a.title} delay={i * 40}>
                <h3 className="display text-xl text-fg md:text-2xl">
                  {a.title}
                </h3>
                <p className="mt-1 text-sm text-muted">{a.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* VIDEO / PARALLAX */}
      <section
        className="duotone-wrap grain relative flex h-[60vh] min-h-[380px] items-center justify-center overflow-hidden"
      >
        <Image
          src={img("about-video")}
          alt=""
          fill
          sizes="100vw"
          className="duotone object-cover"
        />
        <button
          aria-label="Play showreel"
          className="relative z-10 flex h-24 w-24 items-center justify-center rounded-full border-2 border-white/80 text-white transition hover:scale-110 hover:border-accent hover:text-accent"
        >
          <span className="absolute inset-0 rounded-full brand-gradient opacity-0 blur-xl transition hover:opacity-60" />
          <svg width="34" height="34" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5v14l11-7z" />
          </svg>
        </button>
      </section>

      {/* TESTIMONIALS */}
      <section className="container-w py-20 md:py-28">
        <Reveal className="mb-12 text-center">
          <span className="eyebrow justify-center">03 / Kind words</span>
          <h2 className="display mt-4 text-4xl md:text-5xl">
            What founders say
          </h2>
        </Reveal>
        <Testimonials />
      </section>

      {/* THE WAY WE WORK */}
      <section className="relative overflow-hidden bg-bg-2 py-20 md:py-28">
        <div className="mesh-bg" />
        <div className="container-w relative z-10 grid gap-12 md:grid-cols-2">
          <Reveal>
            <span className="eyebrow">04 / Process</span>
            <h2 className="display mt-4 text-4xl md:text-5xl">
              The way we <span className="text-gradient">work</span>
            </h2>
            <p className="mono-body mt-5 max-w-sm text-sm text-muted">
              One shared engine brings technology, agentic workflows, creative
              growth and strategy together under a single roof.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <Accordion items={workAccordion} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
