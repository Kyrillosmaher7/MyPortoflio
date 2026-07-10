import { useState } from "react";
import {
  Mail,
  Github,
  Linkedin,
  GraduationCap,
  FileBadge2,
  Send,
  CheckCircle2,
} from "lucide-react";

import { getProfile } from "../services/profileService";
import { useAsyncData } from "../hooks/useAsyncData";
import { submitContactForm } from "../services/contactService";

import PageHeader from "../components/layout/PageHeader";
import Reveal from "../components/ui/Reveal";
import "./ContactPage.css";

const INITIAL_FORM = { name: "", email: "", subject: "", message: "" };

export default function ContactPage() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

const { data: profile, isLoading, error } = useAsyncData(getProfile, []);

  function handleChange(e) {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");

    try {
      const result = await submitContactForm(form);

      if (result?.success) {
        setStatus("sent");
        setForm(INITIAL_FORM);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  // ---------------- SAFE PROFILE ----------------
  const safeProfile = profile ?? {
    email: "",
    links: {
      github: "",
      linkedin: "",
      scholar: "",
      orcid: "",
    },
    location: "",
  };

  // ---------------- LOADING / ERROR STATES ----------------
  if (isLoading) {
    return (
      <>
        <PageHeader eyebrow="Contact" title="Let's talk" sub="Loading profile..." />
        <section className="section">
          <div className="container">Loading...</div>
        </section>
      </>
    );
  }

  if (error) {
    return (
      <>
        <PageHeader eyebrow="Contact" title="Let's talk" sub="Something went wrong" />
        <section className="section">
          <div className="container">
            Failed to load contact profile.
          </div>
        </section>
      </>
    );
  }

  // ---------------- UI ----------------
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's talk"
        sub="Open to MSc/PhD opportunities, research collaborations, and applied speech ML roles. The form below is wired up and ready — it just needs a backend to land on."
      />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container contact-page__grid">

          {/* LEFT SIDE LINKS */}
          <Reveal className="contact-page__links">
            <p className="mono-label">DIRECT CHANNELS</p>

            <ul className="contact-page__list">
              <li>
                <a href={`mailto:${safeProfile.email}`}>
                  {
                    console.log(safeProfile.email)
                  }
                  <Mail size={16} /> {safeProfile.email}
                </a>
              </li>

              <li>
                <a
                  href={safeProfile.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github size={16} /> GitHub
                </a>
              </li>

              <li>
                <a
                  href={safeProfile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin size={16} /> LinkedIn
                </a>
              </li>

              <li>
                <a
                  href={safeProfile.links.scholar}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GraduationCap size={16} /> Google Scholar
                </a>
              </li>

              <li>
                <a
                  href={safeProfile.links.orcid}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FileBadge2 size={16} /> ORCID
                </a>
              </li>
            </ul>

            <p className="contact-page__location">
              {safeProfile.location}
            </p>
          </Reveal>

          {/* RIGHT SIDE FORM */}
          <Reveal delay={0.1} className="contact-page__form-wrap">

            {status === "sent" ? (
              <div className="contact-page__success">
                <CheckCircle2 size={28} />
                <h3>Message captured</h3>
                <p>
                  Thanks for reaching out! Your message has been captured successfully.
                  I will get back to you as soon as possible.
                  Look out for a reply in your inbox, and feel free to connect with me on LinkedIn or GitHub in the meantime.
                </p>
              </div>
            ) : (
              <form className="contact-page__form" onSubmit={handleSubmit}>

                <div className="contact-page__field">
                  <label htmlFor="name">Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                  />
                </div>

                <div className="contact-page__field">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                  />
                </div>

                <div className="contact-page__field">
                  <label htmlFor="subject">Subject</label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    required
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="MSc/PhD opportunity, collaboration, role…"
                  />
                </div>

                <div className="contact-page__field">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me a bit about what you have in mind…"
                  />
                </div>

                {status === "error" && (
                  <p className="contact-page__error">
                    Something went wrong sending this. Please try again or email me directly.
                  </p>
                )}

                <button
                  type="submit"
                  className="btn btn--primary"
                  disabled={status === "sending"}
                >
                  <span>
                    {status === "sending" ? "Sending…" : "Send message"}
                  </span>
                  <Send size={15} />
                </button>

              </form>
            )}

          </Reveal>
        </div>
      </section>
    </>
  );
}