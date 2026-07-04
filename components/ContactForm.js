"use client";

import { useState } from "react";
import { IoPaperPlane } from "react-icons/io5";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState("idle");
  const [feedback, setFeedback] = useState("");

  const isValid =
    formData.fullname.trim() !== "" &&
    formData.email.trim() !== "" &&
    formData.message.trim() !== "" &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status !== "idle") {
      setStatus("idle");
      setFeedback("");
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!isValid || status === "loading") return;

    setStatus("loading");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to send message.");
      }

      setStatus("success");
      setFeedback(data.message || "Your message has been sent successfully.");
      setFormData({ fullname: "", email: "", message: "" });
    } catch (error) {
      setStatus("error");
      setFeedback(error.message || "Something went wrong. Please try again.");
    }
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

        {feedback && (
          <p
            className={`form-feedback ${status === "error" ? "form-feedback-error" : "form-feedback-success"}`}
          >
            {feedback}
          </p>
        )}

        <button
          className="form-btn"
          type="submit"
          disabled={!isValid || status === "loading"}
        >
          <IoPaperPlane />
          <span>{status === "loading" ? "Sending..." : "Send Message"}</span>
        </button>
      </form>
    </section>
  );
}
