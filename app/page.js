import Image from "next/image";
import Testimonials from "@/components/Testimonials";

const services = [
  {
    icon: "/assets/images/icon-design.svg",
    alt: "design icon",
    title: "Web design",
    text: "The most modern and high-quality design made at a professional level.",
  },
  {
    icon: "/assets/images/icon-dev.svg",
    alt: "Web development icon",
    title: "Web development",
    text: "High-quality development of sites at the professional level.",
  },
  {
    icon: "/assets/images/icon-app.svg",
    alt: "mobile app icon",
    title: "Mobile apps",
    text: "Professional development of applications for iOS and Android.",
  },
  {
    icon: "/assets/images/icon-photo.svg",
    alt: "camera icon",
    title: "Photography",
    text: "I make high-quality photos of any category at a professional level.",
  },
];

const clients = [
  "/assets/images/logo-1-color.png",
  "/assets/images/logo-2-color.png",
  "/assets/images/logo-3-color.png",
  "/assets/images/logo-4-color.png",
  "/assets/images/logo-5-color.png",
  "/assets/images/logo-6-color.png",
];

export default function AboutPage() {
  return (
    <article className="about active">
      <header>
        <h2 className="h2 article-title">About me</h2>
      </header>

      <section className="about-text">
        <p>
          I&apos;m Creative Director and UI/UX Designer from Sydney, Australia,
          working in web development and print media. I enjoy turning complex
          problems into simple, beautiful and intuitive designs.
        </p>

        <p>
          My job is to build your website so that it is functional and
          user-friendly but at the same time attractive. Moreover, I add
          personal touch to your product and make sure that is eye-catching and
          easy to use. My aim is to bring across your message and identity in
          the most creative way. I created web design for many famous brand
          companies.
        </p>
      </section>

      <section className="service">
        <h3 className="h3 service-title">What i&apos;m doing</h3>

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

      <Testimonials />

      <section className="clients">
        <h3 className="h3 clients-title">Clients</h3>

        <ul className="clients-list has-scrollbar">
          {clients.map((logo, index) => (
            <li className="clients-item" key={logo}>
              <a href="#">
                <Image
                  src={logo}
                  alt={`client logo ${index + 1}`}
                  width={120}
                  height={50}
                />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
