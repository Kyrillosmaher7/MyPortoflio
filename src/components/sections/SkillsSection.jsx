import { useAsyncData } from "../../hooks/useAsyncData";
import { getSkills } from "../../services/profileService";
import { CardSkeleton, ErrorState } from "../ui/Loader";
import Reveal from "../ui/Reveal";
import Tag from "../ui/Tag";
import "./SkillsSection.css";

const GROUP_META = {
  research: { label: "Research Focus", tone: "signal" },
  ml_frameworks: { label: "ML Frameworks", tone: "cyan" },
  languages_tools: { label: "Languages & Tools", tone: "default" },
  data_infra: { label: "Data & Infra", tone: "cyan" },
  soft: { label: "Beyond the Code", tone: "default" },
};

export default function SkillsSection() {
  const { data: skills, isLoading, error } = useAsyncData(getSkills, []);

  return (
    <section className="section skills-section">
      <div className="container">
        <Reveal>
          <p className="section-eyebrow">Stack</p>
          <h2 className="section-title">Skills &amp; tools</h2>
          <p className="section-sub">
            What I actually reach for, day to day — from modeling and training to taking
            something from notebook to production.
          </p>
        </Reveal>

        {isLoading && <CardSkeleton count={3} />}
        {error && <ErrorState message="Couldn't load skills right now." />}

        {skills && (
          <div className="skills-section__groups">
            {Object.entries(skills).map(([key, items], i) => {
              const meta = GROUP_META[key] || { label: key, tone: "default" };
              return (
                <Reveal key={key} delay={i * 0.06} className="skills-section__group">
                  <h3 className="skills-section__group-title">{meta.label}</h3>
                  <div className="skills-section__tags">
                    {items.map((item) => (
                      <Tag key={item} tone={meta.tone}>
                        {item}
                      </Tag>
                    ))}
                  </div>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
