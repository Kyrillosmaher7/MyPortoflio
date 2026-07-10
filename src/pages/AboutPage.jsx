import { useAsyncData } from "../hooks/useAsyncData";
import { getProfile } from "../services/profileService";
import PageHeader from "../components/layout/PageHeader";
import SkillsSection from "../components/sections/SkillsSection";
import { CardSkeleton, ErrorState } from "../components/ui/Loader";
import Reveal from "../components/ui/Reveal";
import Button from "../components/ui/Button";
import { Download, Mail } from "lucide-react";
import "./AboutPage.css";

export default function AboutPage() {
  const { data: profile, isLoading, error } = useAsyncData(getProfile, []);

  return (
    <>
      <PageHeader
        eyebrow="About"
        title="A bit more about the work"
        sub="The research-industry split, the languages I work in, and what I'm looking for next."
      />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container about-page__grid">
          {isLoading && <CardSkeleton count={1} />}
          {error && <ErrorState message="Couldn't load profile data right now." />}

          {profile && (
            <>
              <div className="about-page__bio">
                {profile.bio.map((para, i) => (
                  <Reveal key={i} delay={i * 0.08} as="p" className="about-page__para">
                    {para}
                  </Reveal>
                ))}

                <Reveal delay={0.3} className="about-page__actions">
                  <Button href={profile.links.cv} variant="primary" icon={<Download size={15} />} target="_blank" rel="noopener noreferrer">
                    Download CV
                  </Button>
                  <Button href="/contact" variant="ghost" icon={<Mail size={15} />}>
                    Get in touch
                  </Button>
                </Reveal>
              </div>

              <Reveal delay={0.15} className="about-page__card">
                <p className="mono-label">QUICK FACTS</p>
                <dl className="about-page__facts">
                  <div>
                    <dt>Location</dt>
                    <dd>{profile.location}</dd>
                  </div>
                  <div>
                    <dt>Status</dt>
                    <dd>{profile.status}</dd>
                  </div>
                  <div>
                    <dt>Email</dt>
                    <dd>{profile.email}</dd>
                  </div>
                </dl>
                <div className="about-page__highlights">
                  {profile.highlights.map((h) => (
                    <div key={h.label} className="about-page__highlight">
                      <span className="about-page__highlight-value">{h.value}</span>
                      <span className="about-page__highlight-label">{h.label}</span>
                    </div>
                  ))}
                </div>
              </Reveal>
            </>
          )}
        </div>
      </section>

      <SkillsSection />
    </>
  );
}
