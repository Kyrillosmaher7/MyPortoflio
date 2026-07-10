import "./FilterBar.css";

export default function FilterBar({ options, active, onChange }) {
  return (
    <div className="filter-bar" role="tablist" aria-label="Filter">
      {options.map((opt) => (
        <button
          key={opt}
          role="tab"
          aria-selected={active === opt}
          className={`filter-bar__btn ${active === opt ? "filter-bar__btn--active" : ""}`}
          onClick={() => onChange(opt)}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}
