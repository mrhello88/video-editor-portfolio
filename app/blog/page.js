import Image from "next/image";
import { blogPosts } from "@/lib/content";

export const metadata = {
  title: "Insights",
};

export default function BlogPage() {
  return (
    <article className="blog active">
      <header>
        <h2 className="h2 article-title">Insights</h2>
      </header>

      <section className="blog-posts">
        <ul className="blog-posts-list">
          {blogPosts.map((post) => (
            <li className="blog-post-item" key={post.title}>
              <a href="#">
                <figure className="blog-banner-box">
                  <Image
                    src={post.image}
                    alt={post.title}
                    width={400}
                    height={250}
                    loading="lazy"
                  />
                </figure>

                <div className="blog-content">
                  <div className="blog-meta">
                    <p className="blog-category">{post.category}</p>
                  </div>

                  <h3 className="h3 blog-item-title">{post.title}</h3>
                  <p className="blog-text">{post.text}</p>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
