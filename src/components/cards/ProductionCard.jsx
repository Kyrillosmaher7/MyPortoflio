import { ArrowUpRight, Lock } from "lucide-react";
import Tag from "../ui/Tag";
import "./Cards.css";

export default function ProductionCard({ project }) {
  const { title, organization, period, summary, role, impact, stack, links, confidential } = project;

  return (
    <article className="card prod-card">
      <div className="card__top-row">
        <span className="mono-label">{role}</span>
        {confidential && (
          <span className="prod-card__confidential">
            <Lock size={12} /> NDA
          </span>
        )}
      </div>

      <h3 className="card__title">{title}</h3>
      <p className="pub-card__meta">
        {organization} &middot; {period}
      </p>

      <p className="card__desc">{summary}</p>

      {impact?.length > 0 && (
        <ul className="prod-card__impact">
          {impact.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      )}

      {stack?.length > 0 && (
        <div className="card__tags">
          {stack.map((tech) => (
            <Tag key={tech} tone="cyan">
              {tech}
            </Tag>
          ))}
        </div>
      )}

      <div className="card__links">
        {links?.caseStudy && links.caseStudy !== "#" ? (
          <a href={links.caseStudy} target="_blank" rel="noopener noreferrer" className="card__link">
            <ArrowUpRight size={14} /> Case study
          </a>
        ) : (
          <span className="card__link card__link--disabled">
            {confidential ? "Details under NDA" : "Case study coming soon"}
          </span>
        )}
      </div>
    </article>
  );
}
