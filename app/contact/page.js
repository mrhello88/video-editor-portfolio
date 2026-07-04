import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/content";

export const metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <article className="contact active">
      <header>
        <h2 className="h2 article-title">Contact</h2>
      </header>

      <section className="about-text" style={{ marginBottom: "30px" }}>
        <p>
          Ready to launch a new channel, scale your brand, or create impactful
          digital content? {site.name} is your trusted creative partner for
          exceptional visual storytelling.
        </p>
        <p>
          Reach out at{" "}
          <a
            href={`mailto:${site.email}`}
            style={{ color: "var(--orange-yellow-crayola)" }}
          >
            {site.email}
          </a>{" "}
          or send a message below. We work with creators, brands, and businesses{" "}
          {site.location.toLowerCase()}.
        </p>
      </section>

      <ContactForm />
    </article>
  );
}
