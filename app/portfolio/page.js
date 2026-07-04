import PortfolioProjects from "@/components/PortfolioProjects";

export const metadata = {
  title: "Portfolio | vCard - Personal Portfolio",
};

export default function PortfolioPage() {
  return (
    <article className="portfolio active">
      <header>
        <h2 className="h2 article-title">Portfolio</h2>
      </header>

      <PortfolioProjects />
    </article>
  );
}
