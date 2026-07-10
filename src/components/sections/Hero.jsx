import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import Waveform from "../ui/Waveform";
import Button from "../ui/Button";
import "./Hero.css";

import { useAsyncData } from "../../hooks/useAsyncData";
import { getProfile } from "../../services/profileService";

export default function Hero() {
  const { data: profile, isLoading } = useAsyncData(getProfile, []);

  if (isLoading || !profile) return null;

  return (
    <section className="hero">
      <div className="container hero__inner">

        <motion.p
          className="section-eyebrow"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {profile.status}
        </motion.p>

        <motion.h1
          className="hero__title"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
        >
          {profile.name}
        </motion.h1>

        <motion.p
          className="hero__role mono-label"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          {profile.role}
        </motion.p>

        <motion.p
          className="hero__tagline"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.22 }}
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          className="hero__actions"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Button
            href="/publications"
            variant="primary"
            icon={<ArrowRight size={15} />}
          >
            View research
          </Button>

          <Button
            href={profile.links.cv}
            variant="ghost"
            icon={<Download size={15} />}
            target="_blank"
            rel="noopener noreferrer"
          >
            Download CV
          </Button>
        </motion.div>

        <motion.div
          className="hero__waveform"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <Waveform variant="hero" />
        </motion.div>

        <div className="hero__highlights">
          {profile.highlights.map((h, i) => (
            <motion.div
              key={h.label}
              className="hero__highlight"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 + i * 0.07 }}
            >
              <span className="hero__highlight-value">{h.value}</span>
              <span className="hero__highlight-label">{h.label}</span>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}