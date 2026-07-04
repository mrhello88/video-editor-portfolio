"use client";

import { useState } from "react";
import Image from "next/image";
import { IoChevronDown } from "react-icons/io5";
import { services } from "@/lib/content";

export default function ServiceTabs() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleItem = (index) => {
    setOpenIndex((current) => (current === index ? -1 : index));
  };

  return (
    <section className="service">
      <h3 className="h3 service-title">What we do</h3>

      <div className="service-faq">
        {services.map((service, index) => {
          const isOpen = openIndex === index;

          return (
            <div
              className={`service-faq-item ${isOpen ? "active" : ""}`}
              key={service.title}
            >
              <button
                type="button"
                className="service-faq-trigger"
                aria-expanded={isOpen}
                onClick={() => toggleItem(index)}
              >
                <div className="service-faq-heading">
                  <div className="service-icon-box">
                    <Image
                      src={service.icon}
                      alt=""
                      width={28}
                      height={28}
                    />
                  </div>
                  <h4 className="h4 service-item-title">{service.title}</h4>
                </div>
                <IoChevronDown className="service-faq-icon" />
              </button>

              <div
                className="service-faq-content"
                hidden={!isOpen}
              >
                <ul className="service-points">
                  {service.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
