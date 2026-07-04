import { IoBookOutline, IoVideocamOutline } from "react-icons/io5";
import {
  expertiseSkills,
  shortFormServices,
  youtubeServices,
} from "@/lib/content";

function Timeline({ title, icon: Icon, items }) {
  return (
    <section className="timeline">
      <div className="title-wrapper">
        <div className="icon-box">
          <Icon />
        </div>
        <h3 className="h3">{title}</h3>
      </div>

      <ol className="timeline-list">
        {items.map((item) => (
          <li className="timeline-item" key={item.title}>
            <h4 className="h4 timeline-item-title">{item.title}</h4>
            <span>{item.period}</span>
            <p className="timeline-text">{item.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export const metadata = {
  title: "Services",
};

export default function ServicesPage() {
  return (
    <article className="resume active">
      <header>
        <h2 className="h2 article-title">Our Services</h2>
      </header>

      <Timeline
        title="YouTube Services"
        icon={IoVideocamOutline}
        items={youtubeServices}
      />

      <Timeline
        title="Short-Form Content"
        icon={IoBookOutline}
        items={shortFormServices}
      />

      <section className="skill">
        <h3 className="h3 skills-title">Our expertise</h3>

        <ul className="skills-list content-card">
          {expertiseSkills.map((skill) => (
            <li className="skills-item" key={skill.name}>
              <div className="title-wrapper">
                <h5 className="h5">{skill.name}</h5>
                <data value={skill.value}>{skill.value}%</data>
              </div>

              <div className="skill-progress-bg">
                <div
                  className="skill-progress-fill"
                  style={{ width: `${skill.value}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
