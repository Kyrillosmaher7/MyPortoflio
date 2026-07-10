import { Star, GitFork, ExternalLink, Github } from "lucide-react";
import Tag from "../ui/Tag";
import "./Cards.css";

export default function RepoCard({ repo }) {
  const { name, description, language, stars, forks, topics, url, homepage } = repo;

  return (
    <article className="card repo-card">
      <div className="card__top-row">
        <span className="mono-label repo-card__lang">
          <span className="repo-card__lang-dot" /> {language}
        </span>
        <div className="repo-card__stats">
          <span>
            <Star size={13} /> {stars}
          </span>
          <span>
            <GitFork size={13} /> {forks}
          </span>
        </div>
      </div>

      <h3 className="card__title card__title--mono">{name}</h3>
      <p className="card__desc">{description}</p>

      {topics?.length > 0 && (
        <div className="card__tags">
          {topics.map((topic) => (
            <Tag key={topic}>{topic}</Tag>
          ))}
        </div>
      )}

      <div className="card__links">
        <a href={url} target="_blank" rel="noopener noreferrer" className="card__link">
          <Github size={14} /> Repository
        </a>
        {homepage && (
          <a href={homepage} target="_blank" rel="noopener noreferrer" className="card__link">
            <ExternalLink size={14} /> Live demo
          </a>
        )}
      </div>
    </article>
  );
}
