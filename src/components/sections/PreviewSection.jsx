import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Reveal from "../ui/Reveal";
import "./PreviewSection.css";

/**
 * PreviewSection
 * Generic "section with a few cards + a link to the full page"
 * block, reused for Publications/Production/Repositories previews
 * on the homepage so each lives in full on its own route too.
 */
export default function PreviewSection({
  eyebrow,
  title,
  sub,
  viewAllHref,
  viewAllLabel = "View all",
  children,
}) {
  return (
    <section className="section preview-section">
      <div className="container">
        <Reveal className="preview-section__head">
          <div>
            <p className="section-eyebrow">{eyebrow}</p>
            <h2 className="section-title">{title}</h2>
            {sub && <p className="section-sub">{sub}</p>}
          </div>
          <Link to={viewAllHref} className="preview-section__view-all">
            {viewAllLabel} <ArrowRight size={15} />
          </Link>
        </Reveal>

        <div className="preview-section__grid">{children}</div>
      </div>
    </section>
  );
}
