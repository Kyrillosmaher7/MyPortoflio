import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "../ui/Reveal";
import Waveform from "../ui/Waveform";
import "./ContactCta.css";

export default function ContactCta() {
  return (
    <section className="section contact-cta">
      <div className="container">
        <Reveal className="contact-cta__panel">
          <Waveform variant="divider" barCount={50} color="var(--cyan)" />
          <h2 className="contact-cta__title">Have a research fit, role, or just a question?</h2>
          <p className="contact-cta__sub">
            Whether it's an MSc/PhD opportunity, a collaboration, or a production speech
            problem you're stuck on — I read every message.
          </p>
          <Link to="/contact" className="contact-cta__link">
            Get in touch <ArrowRight size={16} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
