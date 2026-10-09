"use client";

import { useId, type FormEvent } from "react";

const contactEmail = "krishdodiya0212@gmail.com";

export default function ContactForm() {
  const formId = useId();
  const helpId = `${formId}-help`;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const fields = new FormData(form);
    const name = String(fields.get("name") ?? "").trim();
    const email = String(fields.get("email") ?? "").trim();
    const projectType = String(fields.get("projectType") ?? "");
    const location = String(fields.get("location") ?? "").trim();
    const message = String(fields.get("message") ?? "").trim();
    const subject = `Project enquiry: ${projectType}`;
    const body = [
      "Hello Bhagwandas & Sons,",
      "",
      message,
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      `Project type: ${projectType}`,
      ...(location ? [`Project location: ${location}`] : []),
    ].join("\n");

    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} aria-describedby={helpId}>
      <div className="form-grid">
        <div className="form-field">
          <label htmlFor={`${formId}-name`}>Your name (required)</label>
          <input
            className="form-input"
            id={`${formId}-name`}
            name="name"
            type="text"
            autoComplete="name"
            maxLength={100}
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor={`${formId}-email`}>Email address (required)</label>
          <input
            className="form-input"
            id={`${formId}-email`}
            name="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor={`${formId}-type`}>Project type</label>
          <select
            className="form-input"
            id={`${formId}-type`}
            name="projectType"
            defaultValue="General construction"
          >
            <option>General construction</option>
            <option>Interior finishing</option>
            <option>Construction management</option>
            <option>Other</option>
          </select>
        </div>
        <div className="form-field">
          <label htmlFor={`${formId}-location`}>Project location (optional)</label>
          <input
            className="form-input"
            id={`${formId}-location`}
            name="location"
            type="text"
            autoComplete="off"
            placeholder="City or area"
            maxLength={150}
          />
        </div>
      </div>
      <div className="form-field">
        <label htmlFor={`${formId}-message`}>Tell us about your project (required)</label>
        <textarea
          className="form-input"
          id={`${formId}-message`}
          name="message"
          rows={5}
          maxLength={1200}
          placeholder="Share the work you need, your timeline and any other useful details."
          required
        />
      </div>
      <button className="button button-primary" type="submit">
        Prepare enquiry email <span aria-hidden="true">↗</span>
      </button>
      <p className="form-help" id={helpId}>
        Opens a draft in your email app. Send the email to submit your enquiry.
        {" "}You can also email us at{" "}
        <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
      </p>
    </form>
  );
}
