import "./StatusBadge.css";

const TONE_MAP = {
  Published: "signal",
  "Under Review": "cyan",
  Draft: "dim",
};

export default function StatusBadge({ status }) {
  const tone = TONE_MAP[status] || "dim";
  return (
    <span className={`status-badge status-badge--${tone}`}>
      <span className="status-badge__dot" />
      {status}
    </span>
  );
}
