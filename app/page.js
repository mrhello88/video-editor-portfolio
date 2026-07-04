import Image from "next/image";
import { aboutParagraphs, services, site } from "@/lib/content";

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

      <section className="service">
        <h3 className="h3 service-title">What we do</h3>

        <ul className="service-list">
          {services.map((service) => (
            <li className="service-item" key={service.title}>
              <div className="service-icon-box">
                <Image
                  src={service.icon}
                  alt={service.alt}
                  width={40}
                  height={40}
                />
              </div>

              <div className="service-content-box">
                <h4 className="h4 service-item-title">{service.title}</h4>
                <p className="service-item-text">{service.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
