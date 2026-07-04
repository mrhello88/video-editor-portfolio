"use client";

import { useState } from "react";
import Image from "next/image";
import { IoChevronDown, IoEyeOutline } from "react-icons/io5";

const categories = ["All", "Web design", "Applications", "Web development"];

const projects = [
  {
    title: "Finance",
    category: "web development",
    image: "/assets/images/project-1.jpg",
    alt: "finance",
  },
  {
    title: "Orizon",
    category: "web development",
    image: "/assets/images/project-2.png",
    alt: "orizon",
  },
  {
    title: "Fundo",
    category: "web design",
    image: "/assets/images/project-3.jpg",
    alt: "fundo",
  },
  {
    title: "Brawlhalla",
    category: "applications",
    image: "/assets/images/project-4.png",
    alt: "brawlhalla",
  },
  {
    title: "DSM.",
    category: "web design",
    image: "/assets/images/project-5.png",
    alt: "dsm.",
  },
  {
    title: "MetaSpark",
    category: "web design",
    image: "/assets/images/project-6.png",
    alt: "metaspark",
  },
  {
    title: "Summary",
    category: "web development",
    image: "/assets/images/project-7.png",
    alt: "summary",
  },
  {
    title: "Task Manager",
    category: "applications",
    image: "/assets/images/project-8.jpg",
    alt: "task manager",
  },
  {
    title: "Arrival",
    category: "web development",
    image: "/assets/images/project-9.png",
    alt: "arrival",
  },
];

export default function PortfolioProjects() {
  const [selected, setSelected] = useState("All");
  const [selectOpen, setSelectOpen] = useState(false);

  const applyFilter = (value) => {
    setSelected(value);
    setSelectOpen(false);
  };

  return (
    <section className="projects">
      <ul className="filter-list">
        {categories.map((category) => (
          <li className="filter-item" key={category}>
            <button
              type="button"
              className={selected === category ? "active" : ""}
              onClick={() => applyFilter(category)}
            >
              {category}
            </button>
          </li>
        ))}
      </ul>

      <div className="filter-select-box">
        <button
          className={`filter-select ${selectOpen ? "active" : ""}`}
          type="button"
          onClick={() => setSelectOpen((prev) => !prev)}
        >
          <div className="select-value">{selected}</div>
          <div className="select-icon">
            <IoChevronDown />
          </div>
        </button>

        <ul className="select-list">
          {categories.map((category) => (
            <li className="select-item" key={category}>
              <button type="button" onClick={() => applyFilter(category)}>
                {category}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <ul className="project-list">
        {projects.map((project) => {
          const isActive =
            selected === "All" ||
            selected.toLowerCase() === project.category;

          return (
            <li
              className={`project-item ${isActive ? "active" : ""}`}
              key={project.title}
            >
              <a href="#">
                <figure className="project-img">
                  <div className="project-item-icon-box">
                    <IoEyeOutline />
                  </div>
                  <Image
                    src={project.image}
                    alt={project.alt}
                    width={400}
                    height={300}
                    loading="lazy"
                  />
                </figure>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-category">
                  {project.category
                    .split(" ")
                    .map((word) => word[0].toUpperCase() + word.slice(1))
                    .join(" ")}
                </p>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
