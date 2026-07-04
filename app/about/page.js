import { aboutParagraphs, site } from "@/lib/content";
import ServiceTabs from "@/components/ServiceTabs";

export const metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <article className="about active">
      <header>
        <h2 className="h2 article-title">About {site.name}</h2>
      </header>

      <section className="about-text">
        {aboutParagraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 40)}>{paragraph}</p>
        ))}
      </section>

      <ServiceTabs />
    </article>
  );
}
