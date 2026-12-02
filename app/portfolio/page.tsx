import PageHero from "@/components/PageHero";
import PortfolioGrid from "@/components/PortfolioGrid";

export const metadata = {
  title: "Portfolio",
  description:
    "Selected work from UniKyn — branding, web, motion and art projects for ambitious companies.",
  alternates: { canonical: "/portfolio" },
  openGraph: {
    title: "UniKyn portfolio",
    description: "Selected work — branding, web, motion and art.",
    url: "/portfolio",
  },
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero eyebrow="Portfolio" title="Selected work" seed="portfolio-hero" />
      <section className="container-w py-20 md:py-28">
        <PortfolioGrid />
      </section>
    </>
  );
}
