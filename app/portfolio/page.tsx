import PageHero from "@/components/PageHero";
import PortfolioGrid from "@/components/PortfolioGrid";

export const metadata = { title: "Portfolio" };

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
