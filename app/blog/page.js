import Image from "next/image";

const posts = [
  {
    title: "Design conferences in 2022",
    image: "/assets/images/blog-1.jpg",
    category: "Design",
    date: "2022-02-23",
    dateLabel: "Fab 23, 2022",
    text: "Veritatis et quasi architecto beatae vitae dicta sunt, explicabo.",
  },
  {
    title: "Best fonts every designer",
    image: "/assets/images/blog-2.jpg",
    category: "Design",
    date: "2022-02-23",
    dateLabel: "Fab 23, 2022",
    text: "Sed ut perspiciatis, nam libero tempore, cum soluta nobis est eligendi.",
  },
  {
    title: "Design digest #80",
    image: "/assets/images/blog-3.jpg",
    category: "Design",
    date: "2022-02-23",
    dateLabel: "Fab 23, 2022",
    text: "Excepteur sint occaecat cupidatat no proident, quis nostrum exercitationem ullam corporis suscipit.",
  },
  {
    title: "UI interactions of the week",
    image: "/assets/images/blog-4.jpg",
    category: "Design",
    date: "2022-02-23",
    dateLabel: "Fab 23, 2022",
    text: "Enim ad minim veniam, consectetur adipiscing elit, quis nostrud exercitation ullamco laboris nisi.",
  },
  {
    title: "The forgotten art of spacing",
    image: "/assets/images/blog-5.jpg",
    category: "Design",
    date: "2022-02-23",
    dateLabel: "Fab 23, 2022",
    text: "Maxime placeat, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    title: "Design digest #79",
    image: "/assets/images/blog-6.jpg",
    category: "Design",
    date: "2022-02-23",
    dateLabel: "Fab 23, 2022",
    text: "Optio cumque nihil impedit uo minus quod maxime placeat, velit esse cillum.",
  },
];

export const metadata = {
  title: "Blog | vCard - Personal Portfolio",
};

export default function BlogPage() {
  return (
    <article className="blog active">
      <header>
        <h2 className="h2 article-title">Blog</h2>
      </header>

      <section className="blog-posts">
        <ul className="blog-posts-list">
          {posts.map((post) => (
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
                    <span className="dot" />
                    <time dateTime={post.date}>{post.dateLabel}</time>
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
