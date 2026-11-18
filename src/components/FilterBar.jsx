const FILTERS = [
  { key: "all", label: "All" },
  { key: "fresh", label: "Fresh" },
  { key: "soon", label: "Expiring soon" },
  { key: "expired", label: "Expired" },
];

export default function FilterBar({ filter, onFilterChange, search, onSearchChange, counts }) {
  return (
    <div className="filter-bar">
      <div className="filters">
        {FILTERS.map(({ key, label }) => (
          <button
            key={key}
            className={filter === key ? "chip active" : "chip"}
            onClick={() => onFilterChange(key)}
          >
            {label} ({counts[key]})
          </button>
        ))}
      </div>
      <input
        type="search"
        placeholder="Search items"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        aria-label="Search items"
      />
    </div>
  );
}
