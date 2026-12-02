import Link from "next/link";
import { notFound } from "next/navigation";
import ProjectGallery from "@/components/ProjectGallery";
import { portfolio } from "@/lib/mockData";

export function generateStaticParams() {
  return portfolio.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/portfolio/[slug]">) {
  const { slug } = await params;
  const project = portfolio.find((p) => p.slug === slug);
  if (!project) return { title: "Project" };
  return {
    title: project.title,
    description: project.excerpt,
    alternates: { canonical: `/portfolio/${project.slug}` },
    openGraph: {
      title: project.title,
      description: project.excerpt,
      url: `/portfolio/${project.slug}`,
      images: [project.cover],
    },
  };
}

export default async function ProjectPage({
  params,
}: PageProps<"/portfolio/[slug]">) {
  const { slug } = await params;
  const project = portfolio.find((p) => p.slug === slug);
  if (!project) notFound();

  const idx = portfolio.findIndex((p) => p.slug === slug);
  const next = portfolio[(idx + 1) % portfolio.length];

  return (
    <article className="pt-28">
      <div className="container-w py-10">
        <Link
          href="/portfolio"
          className="text-xs uppercase tracking-[0.3em] text-muted transition hover:text-accent"
        >
          ← Back to portfolio
        </Link>
        <h1 className="display mt-5 text-5xl md:text-7xl">{project.title}</h1>
        <span className="eyebrow mt-4">{project.category}</span>
      </div>

      {/* gallery with lightbox */}
      <ProjectGallery images={project.gallery} title={project.title} />

      {/* about + category */}
      <section className="border-y border-line bg-bg-2 py-16">
        <div className="container-w grid gap-10 md:grid-cols-3">
          <div className="md:col-span-2">
            <h2 className="display text-2xl md:text-3xl">About this project</h2>
            <p className="mono-body mt-5 max-w-2xl text-sm leading-relaxed text-muted">
              {project.description} Lorem ipsum dolor sit amet, ut per homero
              fabulas propriae, atqui quodsi ut cum. Vix congue iuvaret iracundia
              et, mollis alienum mediocritatem ea ius, altera labore alienum pro
              ad.
            </p>
          </div>
          <div>
            <h3 className="display text-sm tracking-[0.25em] text-accent-2">
              Category
            </h3>
            <p className="mt-3 text-sm text-muted">{project.category}</p>
            <h3 className="display mt-8 text-sm tracking-[0.25em] text-accent-2">
              Client
            </h3>
            <p className="mt-3 text-sm text-muted">UniKyn Studio</p>
            <h3 className="display mt-8 text-sm tracking-[0.25em] text-accent-2">
              Year
            </h3>
            <p className="mt-3 text-sm text-muted">2026</p>
          </div>
        </div>
      </section>

      {/* next project */}
      <Link
        href={`/portfolio/${next.slug}`}
        className="group block py-16 text-center transition hover:bg-bg-2"
      >
        <span className="text-xs uppercase tracking-[0.3em] text-muted">
          Next project
        </span>
        <p className="display mt-3 text-3xl transition group-hover:text-accent md:text-5xl">
          {next.title}
        </p>
      </Link>
    </article>
  );
}
