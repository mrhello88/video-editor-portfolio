"use client";

import { useState } from "react";
import Image from "next/image";
import {
  IoChevronDown,
  IoMailOutline,
  IoPhonePortraitOutline,
  IoCalendarOutline,
  IoLocationOutline,
  IoLogoFacebook,
  IoLogoTwitter,
  IoLogoInstagram,
} from "react-icons/io5";

export default function Sidebar() {
  const [active, setActive] = useState(false);

  return (
    <aside className={`sidebar ${active ? "active" : ""}`}>
      <div className="sidebar-info">
        <figure className="avatar-box">
          <Image
            src="/assets/images/my-avatar.png"
            alt="Richard hanrick"
            width={80}
            height={80}
          />
        </figure>

        <div className="info-content">
          <h1 className="name" title="Richard hanrick">
            Richard hanrick
          </h1>
          <p className="title">Web developer</p>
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
              <a href="mailto:richard@example.com" className="contact-link">
                richard@example.com
              </a>
            </div>
          </li>

          <li className="contact-item">
            <div className="icon-box">
              <IoPhonePortraitOutline />
            </div>
            <div className="contact-info">
              <p className="contact-title">Phone</p>
              <a href="tel:+12133522795" className="contact-link">
                +1 (213) 352-2795
              </a>
            </div>
          </li>

          <li className="contact-item">
            <div className="icon-box">
              <IoCalendarOutline />
            </div>
            <div className="contact-info">
              <p className="contact-title">Birthday</p>
              <time dateTime="1982-06-23">June 23, 1982</time>
            </div>
          </li>

          <li className="contact-item">
            <div className="icon-box">
              <IoLocationOutline />
            </div>
            <div className="contact-info">
              <p className="contact-title">Location</p>
              <address>Sacramento, California, USA</address>
            </div>
          </li>
        </ul>

        <div className="separator" />

        <ul className="social-list">
          <li className="social-item">
            <a href="#" className="social-link" aria-label="Facebook">
              <IoLogoFacebook />
            </a>
          </li>
          <li className="social-item">
            <a href="#" className="social-link" aria-label="Twitter">
              <IoLogoTwitter />
            </a>
          </li>
          <li className="social-item">
            <a href="#" className="social-link" aria-label="Instagram">
              <IoLogoInstagram />
            </a>
          </li>
        </ul>
      </div>
    </aside>
  );
}
