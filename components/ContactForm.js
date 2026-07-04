"use client";

import { useState } from "react";
import { IoPaperPlane } from "react-icons/io5";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    message: "",
  });

  const isValid =
    formData.fullname.trim() !== "" &&
    formData.email.trim() !== "" &&
    formData.message.trim() !== "" &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <section className="contact-form">
      <h3 className="h3 form-title">Start a project</h3>

      <form action="#" className="form" onSubmit={handleSubmit}>
        <div className="input-wrapper">
          <input
            type="text"
            name="fullname"
            className="form-input"
            placeholder="Full name"
            required
            value={formData.fullname}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            className="form-input"
            placeholder="Email address"
            required
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        <textarea
          name="message"
          className="form-input"
          placeholder="Tell us about your project"
          required
          value={formData.message}
          onChange={handleChange}
        />

        <button className="form-btn" type="submit" disabled={!isValid}>
          <IoPaperPlane />
          <span>Send Message</span>
        </button>
      </form>
    </section>
  );
}
