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
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted transition hover:border-accent hover:bg-accent/10 hover:text-accent"
                aria-label={s.label}
                title={s.label}
              >
                <SocialIcon name={s.label} />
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

function SocialIcon({ name }: { name: string }) {
  const key = name.toLowerCase();
  if (key.includes("linkedin"))
    return (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M4.98 3.5a2.5 2.5 0 1 1-.02 5 2.5 2.5 0 0 1 .02-5zM3 9h4v12H3V9zm6 0h3.8v1.64h.05c.53-.95 1.83-1.95 3.76-1.95 4.02 0 4.76 2.5 4.76 5.76V21h-4v-5.3c0-1.27-.03-2.9-1.77-2.9-1.77 0-2.04 1.38-2.04 2.8V21H9V9z" />
      </svg>
    );
  if (key.includes("facebook"))
    return (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.25-1.5 1.54-1.5H17V3.7c-.28-.04-1.25-.12-2.37-.12-2.35 0-3.96 1.43-3.96 4.07v2.25H8v3.1h2.67V21h2.83z" />
      </svg>
    );
  if (key.includes("instagram"))
    return (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" stroke="none" />
      </svg>
    );
  if (key.includes("dribbble"))
    return (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
        <circle cx="12" cy="12" r="9" />
        <path d="M5 7c3.6 3 9.3 4 14 1.9M3.6 13.2c5-1.1 10.2 1 13 5.1M9 3.6c3.1 4.1 5.2 9.3 5.6 16" strokeLinecap="round" />
      </svg>
    );
  // fallback: first letter
  return <span className="text-xs">{name[0]}</span>;
}
