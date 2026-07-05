import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { IoArrowBackOutline, IoCheckmarkCircle } from "react-icons/io5";
import {
  formatCategory,
  getProjectBySlug,
  projects,
  site,
} from "@/lib/content";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const relatedProjects = projects
    .filter(
      (item) =>
        item.slug !== project.slug && item.category === project.category
    )
    .slice(0, 3);

  return (
    <article className="portfolio active project-detail">
      <header className="project-detail-header">
        <Link href="/portfolio" className="project-back-link">
          <IoArrowBackOutline />
          <span>Back to Portfolio</span>
        </Link>
        <h2 className="h2 article-title">{project.title}</h2>
        <p className="project-detail-category">
          {formatCategory(project.category)}
        </p>
      </header>

      <figure className="project-detail-banner">
        {project.videoSrc ? (
          <video controls playsInline poster={project.image}>
            <source src={project.videoSrc} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        ) : (
          <Image
            src={project.image}
            alt={project.alt}
            width={1200}
            height={675}
            priority
          />
        )}
      </figure>

      <section className="project-detail-summary content-card">
        <p>{project.summary}</p>
      </section>

      <section className="about-text project-detail-text">
        {project.description.map((paragraph) => (
          <p key={paragraph.slice(0, 48)}>{paragraph}</p>
        ))}
      </section>

      <section className="project-detail-grid">
        <div className="content-card project-detail-card">
          <h3 className="h3">What we deliver</h3>
          <ul className="project-deliverables">
            {project.deliverables.map((item) => (
              <li key={item}>
                <IoCheckmarkCircle />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="content-card project-detail-card">
          <h3 className="h3">Platforms</h3>
          <ul className="project-platforms">
            {project.platforms.map((platform) => (
              <li key={platform}>{platform}</li>
            ))}
          </ul>

          <Link href="/contact" className="form-btn project-cta">
            <span>Start a similar project</span>
          </Link>
        </div>
      </section>

      {relatedProjects.length > 0 && (
        <section className="project-related">
          <h3 className="h3">Related projects</h3>
          <ul className="project-list">
            {relatedProjects.map((item) => (
              <li className="project-item active" key={item.slug}>
                <Link href={`/portfolio/${item.slug}`}>
                  <figure className="project-img">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      width={400}
                      height={300}
                    />
                  </figure>
                  <h3 className="project-title">{item.title}</h3>
                  <p className="project-category">
                    {formatCategory(item.category)}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <p className="project-detail-note">
        Every project by {site.name} is crafted with storytelling, visual
        excellence, and fast turnaround in mind.
      </p>
    </article>
  );
}
