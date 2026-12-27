const categories = ["all", "dinner", "brunch", "drinks"];

export default function FilterBar({
  filter,
  onChange,
}: {
  filter: string;
  onChange: (category: string) => void;
}) {
  return (
    <div className="filters">
      {categories.map((c) => (
        <button
          key={c}
          onClick={() => onChange(c)}
          aria-pressed={filter === c}
          className={filter === c ? "filter-btn active" : "filter-btn"}
        >
          {c}
        </button>
      ))}
    </div>
  );
}