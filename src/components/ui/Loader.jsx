import "./Loader.css";

export function CardSkeleton({ count = 3 }) {
  return (
    <div className="skeleton-grid">
      {Array.from({ length: count }).map((_, i) => (
        <div className="skeleton-card" key={i}>
          <div className="skeleton-line skeleton-line--title" />
          <div className="skeleton-line skeleton-line--sub" />
          <div className="skeleton-line" />
          <div className="skeleton-line skeleton-line--short" />
        </div>
      ))}
    </div>
  );
}

export function SignalLoader({ label = "Loading" }) {
  return (
    <div className="signal-loader">
      <span className="signal-loader__dot" />
      <span className="signal-loader__dot" />
      <span className="signal-loader__dot" />
      <span className="mono-label signal-loader__label">{label}</span>
    </div>
  );
}

export function ErrorState({ message = "Couldn't load this data." }) {
  return (
    <div className="error-state">
      <span className="mono-label">// ERR</span>
      <p>{message}</p>
    </div>
  );
}
