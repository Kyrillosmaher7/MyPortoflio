import { Link } from "react-router-dom";
import Waveform from "../components/ui/Waveform";

export default function NotFoundPage() {
  return (
    <section className="section" style={{ textAlign: "center", paddingTop: "6rem" }}>
      <div className="container">
        <p className="section-eyebrow" style={{ justifyContent: "center" }}>
          404 · No Signal
        </p>
        <h1 style={{ fontSize: "var(--step-4)", marginBottom: "1rem" }}>
          This page didn't transcribe.
        </h1>
        <p className="section-sub" style={{ margin: "0 auto 2rem" }}>
          The route you're looking for doesn't exist — or the model's confidence dropped to zero.
        </p>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: "2rem" }}>
          <Waveform variant="divider" barCount={36} color="var(--alert)" />
        </div>
        <Link to="/" className="btn btn--primary" style={{ display: "inline-flex" }}>
          <span>Back to home</span>
        </Link>
      </div>
    </section>
  );
}
