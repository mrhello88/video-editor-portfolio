"use client";

import { useState } from "react";
import Image from "next/image";
import {
  IoChevronDown,
  IoMailOutline,
  IoGlobeOutline,
  IoVideocamOutline,
  IoLogoYoutube,
  IoLogoInstagram,
  IoLogoTiktok,
  IoLogoFacebook,
} from "react-icons/io5";
import { site } from "@/lib/content";

export default function Sidebar() {
  const [active, setActive] = useState(false);

  return (
    <aside className={`sidebar ${active ? "active" : ""}`}>
      <div className="sidebar-info">
        <figure className="avatar-box">
          <Image
            src={site.profileImage}
            alt={site.name}
            width={80}
            height={80}
            priority
          />
        </figure>

        <div className="info-content">
          <h1 className="name" title={site.name}>
            {site.name}
          </h1>
          <p className="title">{site.title}</p>
        </div>

        <button
          className="info_more-btn"
          type="button"
          onClick={() => setActive((prev) => !prev)}
        >
          <span>Show Contacts</span>
          <IoChevronDown />
        </button>
      </div>

      <div className="sidebar-info_more">
        <div className="separator" />

        <ul className="contacts-list">
          <li className="contact-item">
            <div className="icon-box">
              <IoMailOutline />
            </div>
            <div className="contact-info">
              <p className="contact-title">Email</p>
              <a href={`mailto:${site.email}`} className="contact-link">
                {site.email}
              </a>
            </div>
          </li>

          <li className="contact-item">
            <div className="icon-box">
              <IoVideocamOutline />
            </div>
            <div className="contact-info">
              <p className="contact-title">Focus</p>
              <span className="contact-link">Video & Digital Content</span>
            </div>
          </li>

          <li className="contact-item">
            <div className="icon-box">
              <IoGlobeOutline />
            </div>
            <div className="contact-info">
              <p className="contact-title">Location</p>
              <address>{site.location}</address>
            </div>
          </li>
        </ul>

        <div className="separator" />

        <ul className="social-list">
          <li className="social-item">
            <a href="#" className="social-link" aria-label="YouTube">
              <IoLogoYoutube />
            </a>
          </li>
          <li className="social-item">
            <a href="#" className="social-link" aria-label="Instagram">
              <IoLogoInstagram />
            </a>
          </li>
          <li className="social-item">
            <a href="#" className="social-link" aria-label="TikTok">
              <IoLogoTiktok />
            </a>
          </li>
          <li className="social-item">
            <a href="#" className="social-link" aria-label="Facebook">
              <IoLogoFacebook />
            </a>
          </li>
        </ul>
      </div>
    </aside>
  );
}
