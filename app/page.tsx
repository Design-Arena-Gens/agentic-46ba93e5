"use client";

import { FormEvent, useState } from "react";

const initialFormState = {
  name: "",
  email: "",
  company: "",
  topic: "",
  message: ""
};

type FormState = typeof initialFormState;

type Status = "idle" | "loading" | "success" | "error";

export default function Page() {
  const [form, setForm] = useState<FormState>(initialFormState);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  const updateField = (key: keyof FormState) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setForm((current) => ({ ...current, [key]: event.target.value }));
    };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("loading");
    setError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      if (!response.ok) {
        throw new Error("We couldn't send your message. Please try again.");
      }

      setStatus("success");
      setForm(initialFormState);
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Unexpected error. Please retry.");
    }
  };

  return (
    <main>
      <section className="contact-card">
        <div className="contact-header">
          <span className="badge">Let's build together</span>
          <h1>Design a conversation around your next big idea.</h1>
          <p className="lead">
            Share your vision, and we’ll translate it into delightful digital experiences. Our team responds within one business day.
          </p>
          <div className="contact-meta">
            <div className="meta-card">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 5c0-1.1046.8954-2 2-2h14c1.1046 0 2 .8954 2 2v14c0 1.1046-.8954 2-2 2H5c-1.1046 0-2-.8954-2-2V5z" />
                <path d="M7 7h10" />
                <path d="M7 12h5" />
                <path d="M7 17h8" />
              </svg>
              <div>
                <strong>Project consultations</strong>
                <span>Schedule a collaborative concept session</span>
              </div>
            </div>
            <div className="meta-card">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V6l-8-4-8 4v6c0 6 8 10 8 10z" />
                <path d="M9 11l2 2 4-4" />
              </svg>
              <div>
                <strong>Trusted delivery</strong>
                <span>Battle-tested process, transparent collaboration</span>
              </div>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <div className="form-row">
            <label>
              Full name
              <input
                type="text"
                name="name"
                placeholder="Ada Lovelace"
                value={form.name}
                onChange={updateField("name")}
                required
                autoComplete="name"
              />
            </label>
            <label>
              Work email
              <input
                type="email"
                name="email"
                placeholder="ada@lab.io"
                value={form.email}
                onChange={updateField("email")}
                required
                autoComplete="email"
              />
            </label>
          </div>

          <div className="form-row">
            <label>
              Company
              <input
                type="text"
                name="company"
                placeholder="Analytical Engines Co."
                value={form.company}
                onChange={updateField("company")}
                autoComplete="organization"
              />
            </label>
            <label>
              Project focus
              <select name="topic" value={form.topic} onChange={updateField("topic")} required>
                <option value="" disabled>
                  Choose one...
                </option>
                <option value="product-design">Product design</option>
                <option value="brand-identity">Brand identity</option>
                <option value="frontend-engineering">Frontend engineering</option>
                <option value="ux-research">UX research</option>
                <option value="other">Something else</option>
              </select>
            </label>
          </div>

          <label>
            Share your story
            <textarea
              name="message"
              placeholder="Tell us about the dream you’re chasing, the team you’re building for, and the outcomes you’re aiming to hit."
              value={form.message}
              onChange={updateField("message")}
              required
              minLength={12}
            />
          </label>

          <button type="submit" disabled={status === "loading"}>
            {status === "loading" ? "Sending..." : "Send message"}
          </button>

          {status === "success" && (
            <div className="feedback success">Thank you! We’ll be in touch within one business day.</div>
          )}

          {status === "error" && error && <div className="feedback error">{error}</div>}
        </form>
      </section>
    </main>
  );
}
