import { FileText, ExternalLink, Github } from "lucide-react";
import Tag from "../ui/Tag";
import StatusBadge from "../ui/StatusBadge";
import "./Cards.css";

export default function PublicationCard({ publication }) {
  const { type, status, title, venue, year, authors, abstract, tags, links } = publication;

  return (
    <article className="card pub-card">
      <div className="card__top-row">
        <span className="mono-label">{type}</span>
        <StatusBadge status={status} />
      </div>

      <h3 className="card__title">{title}</h3>

      <p className="pub-card__meta">
        {venue} &middot; {year}
      </p>

      <p className="pub-card__authors">{authors.join(", ")}</p>

      <p className="card__desc">{abstract}</p>

      {tags?.length > 0 && (
        <div className="card__tags">
          {tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
      )}

      <div className="card__links">
        {links.pdf && (
          <a href={links.pdf} target="_blank" rel="noopener noreferrer" className="card__link">
            <FileText size={14} /> PDF
          </a>
        )}
        {links.doi && (
          <a href={links.doi} target="_blank" rel="noopener noreferrer" className="card__link">
            <ExternalLink size={14} /> DOI
          </a>
        )}
        {links.code && (
          <a href={links.code} target="_blank" rel="noopener noreferrer" className="card__link">
            <Github size={14} /> Code
          </a>
        )}
        {!links.pdf && !links.doi && !links.code && (
          <span className="card__link card__link--disabled">Links coming soon</span>
        )}
      </div>
    </article>
  );
}
