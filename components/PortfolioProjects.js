"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { IoChevronDown, IoEyeOutline } from "react-icons/io5";
import {
  formatCategory,
  portfolioCategories,
  projects,
} from "@/lib/content";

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
        {portfolioCategories.map((category) => (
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
          {portfolioCategories.map((category) => (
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
              key={project.slug}
            >
              <Link href={`/portfolio/${project.slug}`}>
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
                  {formatCategory(project.category)}
                </p>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
