"use client";

import { useState } from "react";
import Image from "next/image";
import { IoCloseOutline } from "react-icons/io5";

const testimonials = [
  {
    name: "Daniel lewis",
    avatar: "/assets/images/avatar-1.png",
    date: "2021-06-14",
    dateLabel: "14 June, 2021",
    text: "Richard was hired to create a corporate identity. We were very pleased with the work done. She has a lot of experience and is very concerned about the needs of client. Lorem ipsum dolor sit amet, ullamcous cididt consectetur adipiscing elit, seds do et eiusmod tempor incididunt ut laborels dolore magnarels alia.",
  },
  {
    name: "Jessica miller",
    avatar: "/assets/images/avatar-2.png",
    date: "2021-06-14",
    dateLabel: "14 June, 2021",
    text: "Richard was hired to create a corporate identity. We were very pleased with the work done. She has a lot of experience and is very concerned about the needs of client. Lorem ipsum dolor sit amet, ullamcous cididt consectetur adipiscing elit, seds do et eiusmod tempor incididunt ut laborels dolore magnarels alia.",
  },
  {
    name: "Emily evans",
    avatar: "/assets/images/avatar-3.png",
    date: "2021-06-14",
    dateLabel: "14 June, 2021",
    text: "Richard was hired to create a corporate identity. We were very pleased with the work done. She has a lot of experience and is very concerned about the needs of client. Lorem ipsum dolor sit amet, ullamcous cididt consectetur adipiscing elit, seds do et eiusmod tempor incididunt ut laborels dolore magnarels alia.",
  },
  {
    name: "Henry william",
    avatar: "/assets/images/avatar-4.png",
    date: "2021-06-14",
    dateLabel: "14 June, 2021",
    text: "Richard was hired to create a corporate identity. We were very pleased with the work done. She has a lot of experience and is very concerned about the needs of client. Lorem ipsum dolor sit amet, ullamcous cididt consectetur adipiscing elit, seds do et eiusmod tempor incididunt ut laborels dolore magnarels alia.",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(null);

  return (
    <>
      <section className="testimonials">
        <h3 className="h3 testimonials-title">Testimonials</h3>

        <ul className="testimonials-list has-scrollbar">
          {testimonials.map((item) => (
            <li className="testimonials-item" key={item.name}>
              <div
                className="content-card"
                role="button"
                tabIndex={0}
                onClick={() => setActive(item)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    setActive(item);
                  }
                }}
              >
                <figure className="testimonials-avatar-box">
                  <Image
                    src={item.avatar}
                    alt={item.name}
                    width={60}
                    height={60}
                  />
                </figure>

                <h4 className="h4 testimonials-item-title">{item.name}</h4>

                <div className="testimonials-text">
                  <p>{item.text}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <div className={`modal-container ${active ? "active" : ""}`}>
        <div className="overlay" onClick={() => setActive(null)} />

        <section className="testimonials-modal">
          <button
            className="modal-close-btn"
            type="button"
            onClick={() => setActive(null)}
            aria-label="Close modal"
          >
            <IoCloseOutline />
          </button>

          <div className="modal-img-wrapper">
            <figure className="modal-avatar-box">
              <Image
                src={active?.avatar || testimonials[0].avatar}
                alt={active?.name || testimonials[0].name}
                width={80}
                height={80}
              />
            </figure>

            <Image
              src="/assets/images/icon-quote.svg"
              alt="quote icon"
              width={40}
              height={40}
            />
          </div>

          <div className="modal-content">
            <h4 className="h3 modal-title">
              {active?.name || testimonials[0].name}
            </h4>

            <time dateTime={active?.date || testimonials[0].date}>
              {active?.dateLabel || testimonials[0].dateLabel}
            </time>

            <div>
              <p>{active?.text || testimonials[0].text}</p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
