import Image from "next/image";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import { site, img } from "@/lib/mockData";

export const metadata = {
  title: "Contact Us",
  description:
    "Start a project with UniKyn. Tell us about your idea and we'll help turn it into a unicorn.",
  alternates: { canonical: "/contact-us" },
  openGraph: {
    title: "Contact UniKyn",
    description: "Got a wild idea? Let's make it a unicorn.",
    url: "/contact-us",
  },
};

export default function ContactPage() {
  return (
    <div className="pt-28">
      {/* intro */}
      <section className="container-w py-16 md:py-24">
        <div className="grid gap-12 md:grid-cols-2">
          <Reveal>
            <span className="eyebrow">Contact</span>
            <h1 className="display mt-4 text-5xl md:text-7xl">
              Don&apos;t be <span className="text-gradient">shy</span>
            </h1>
            <p className="mono-body mt-6 max-w-md text-sm text-muted">
              Apparently we had reached a great height in the atmosphere that
              time, for the sky was a dead black and the stars were rushing down.
              By the time we figured out what was going on, it was too late — so
              reach out early.
            </p>
          </Reveal>

          <Reveal delay={120} className="grid grid-cols-2 gap-8 self-center">
            {[
              { h: "Studio", lines: [site.address1, site.address2] },
              { h: "Say hello", lines: [site.phone, site.email] },
            ].map((c) => (
              <div key={c.h}>
                <h2 className="display text-sm tracking-[0.25em] text-accent-2">
                  {c.h}
                </h2>
                <div className="mt-3 space-y-1 text-sm text-muted">
                  {c.lines.map((l) => (
                    <p key={l}>{l}</p>
                  ))}
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* map */}
      <section className="duotone-wrap grain relative h-[42vh] min-h-[300px] overflow-hidden">
        <Image
          src={img("contact-map")}
          alt="Map"
          fill
          sizes="100vw"
          className="duotone object-cover"
        />
        <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent shadow-[0_0_30px_rgba(240,43,155,0.8)]">
            <span className="h-2 w-2 rounded-full bg-white" />
          </span>
        </div>
      </section>

      {/* form */}
      <section className="container-w py-20 md:py-28">
        <Reveal className="mx-auto max-w-3xl">
          <ContactForm />
        </Reveal>
      </section>
    </div>
  );
}
