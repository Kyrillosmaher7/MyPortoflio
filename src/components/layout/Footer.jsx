import { Github, Linkedin, GraduationCap, Mail } from "lucide-react";
import { getProfile } from "../../services/profileService";
import { useAsyncData } from "../../hooks/useAsyncData";

import Waveform from "../ui/Waveform";
import "./Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();

  const { data: profile, isLoading, error } = useAsyncData(getProfile, []);

  if (isLoading) {
    return (
      <footer className="site-footer">
        <div className="container site-footer__inner">
          <p>Loading...</p>
        </div>
      </footer>
    );
  }

  if (error || !profile) {
    return (
      <footer className="site-footer">
        <div className="container site-footer__inner">
          <p>Failed to load footer data.</p>
        </div>
      </footer>
    );
  }

  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">

        <div className="site-footer__brand">
          <Waveform variant="divider" barCount={28} color="var(--cyan)" />
          <p className="mono-label">SIGNAL OUT</p>
        </div>

        <div className="site-footer__links">
          <a href={profile.links.github} target="_blank" rel="noopener noreferrer">
            <Github size={18} />
          </a>

          <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
            <Linkedin size={18} />
          </a>

          <a href={profile.links.scholar} target="_blank" rel="noopener noreferrer">
            <GraduationCap size={18} />
          </a>

          <a href={`mailto:${profile.email}`}>
            <Mail size={18} />
          </a>
        </div>

        <p className="site-footer__meta">
          © {year} {profile.name}. Built with React &amp; Framer Motion.
        </p>

      </div>
    </footer>
  );
}