import Image from "next/image";
import Link from "next/link";
import Magnetic from "@/components/Magnetic";
import { site, pool, portfolio } from "@/lib/mockData";

export default function Footer() {
  const insta = portfolio.slice(0, 6);
  return (
    <footer className="relative mt-auto border-t border-line bg-bg-2">
      {/* closing CTA band */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="mesh-bg" />
        <div className="container-w relative z-10 flex flex-col items-center gap-8 py-24 text-center md:py-32">
          <span className="eyebrow">Let&apos;s build</span>
          <h2 className="display max-w-4xl text-5xl leading-[0.95] md:text-8xl">
            Got a wild idea? <span className="text-gradient">Let&apos;s make it a unicorn.</span>
          </h2>
          <Magnetic strength={0.5}>
            <Link
              href="/contact-us"
              className="group inline-flex items-center gap-4 text-2xl font-bold text-fg transition md:text-3xl"
            >
              <span className="display">Start a project</span>
              <span className="flex h-14 w-14 items-center justify-center rounded-full brand-gradient text-xl transition group-hover:scale-110">
                →
              </span>
            </Link>
          </Magnetic>
        </div>
      </section>

      <div className="container-w grid grid-cols-1 gap-12 py-16 md:grid-cols-4">
        {/* brand / contact */}
        <div className="md:col-span-1">
          <Image
            src="/unikyn-logo.png"
            alt="UniKyn"
            width={400}
            height={133}
            className="h-9 w-auto"
          />
          <p className="serif-italic mt-5 text-base">
            The thing we love most is building <br /> what others only imagine.
          </p>
          <div className="mt-6 space-y-1 text-sm text-muted">
            <p>{site.address1}</p>
            <p>{site.address2}</p>
            <p>{site.phone}</p>
            <a
              href={`mailto:${site.email}`}
              className="text-accent-2 hover:text-accent"
            >
              {site.email}
            </a>
          </div>
          <div className="mt-6 flex gap-3">
            {site.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-xs text-muted transition hover:border-accent hover:text-accent"
                aria-label={s.label}
              >
                {s.label[0]}
              </a>
            ))}
          </div>
        </div>

        {/* latest news */}
        <div>
          <h3 className="display mb-6 text-sm tracking-[0.25em] text-accent-2">
            Latest News
          </h3>
          <ul className="space-y-5">
            {[
              { t: "We're building in stealth", d: "Dec 02, 2026" },
              { t: "A new epoch for venture studios", d: "Nov 18, 2026" },
              { t: "How agentic workflows ship faster", d: "Oct 29, 2026" },
            ].map((n) => (
              <li key={n.t} className="group">
                <Link href="#" className="block">
                  <p className="text-sm text-fg transition group-hover:text-accent">
                    {n.t}
                  </p>
                  <span className="text-xs text-muted">{n.d}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* instagram grid */}
        <div className="md:col-span-2">
          <h3 className="display mb-6 text-sm tracking-[0.25em] text-accent-2">
            Instagram
          </h3>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-6 md:grid-cols-3 lg:grid-cols-6">
            {insta.map((p, i) => (
              <Link
                key={p.slug}
                href={`/portfolio/${p.slug}`}
                aria-label={`View project: ${p.title}`}
                className="duotone-wrap relative aspect-square overflow-hidden rounded-sm"
              >
                <Image
                  src={pool[i % pool.length]}
                  alt={p.title}
                  fill
                  sizes="(max-width: 768px) 16vw, 120px"
                  className="duotone object-cover transition duration-500 hover:scale-110"
                />
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-w flex flex-col items-center justify-between gap-2 py-5 text-xs text-muted md:flex-row">
          <p>© 2026 UniKyn. All rights reserved.</p>
          <p className="serif-italic text-accent-2">Where unicorns are born.</p>
        </div>
      </div>
    </footer>
  );
}
