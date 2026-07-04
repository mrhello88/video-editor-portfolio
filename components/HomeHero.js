import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/content";

const stats = [
  { value: "End-to-End", label: "Content Solutions" },
  { value: "AI + Human", label: "Creative Workflow" },
  { value: "Worldwide", label: "Creators & Brands" },
];

export default function HomeHero() {
  return (
    <section className="home-hero">
      <div className="home-hero-glow" aria-hidden="true" />

      <div className="home-hero-content">
        <p className="home-hero-badge">{site.title}</p>

        <h2 className="home-hero-title">
          We transform ideas into
          <span> engaging visual stories</span>
        </h2>

        <p className="home-hero-text">
          {site.name} is a full-service creative agency specializing in premium
          video production, content creation, graphic design, and AI-powered
          digital solutions for creators, brands, and businesses worldwide.
        </p>

        <div className="home-hero-actions">
          <Link href="/portfolio" className="home-btn home-btn-primary">
            View Portfolio
          </Link>
          <Link href="/contact" className="home-btn home-btn-secondary">
            Start a Project
          </Link>
        </div>

        <ul className="home-hero-stats">
          {stats.map((stat) => (
            <li key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="home-hero-media">
        <div className="home-hero-image-wrap">
          <Image
            src={site.profileImage}
            alt={site.name}
            width={420}
            height={520}
            priority
            className="home-hero-image"
          />
        </div>
        <div className="home-hero-card">
          <p className="home-hero-card-label">Trusted Creative Partner</p>
          <p className="home-hero-card-text">
            YouTube, TikTok, Instagram, Facebook & more
          </p>
        </div>
      </div>
    </section>
  );
}
