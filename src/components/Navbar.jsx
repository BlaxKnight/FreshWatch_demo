const PAGES = [
  { key: "dashboard", label: "Dashboard" },
  { key: "fridge", label: "My Fridge" },
  { key: "add", label: "Add Item" },
  { key: "history", label: "History" },
];

export default function Navbar({ page, onNavigate }) {
  return (
    <nav className="navbar">
      <span className="logo">FreshWatch</span>
      <div className="nav-links">
        {PAGES.map(({ key, label }) => (
          <button
            key={key}
            className={page === key ? "nav-link active" : "nav-link"}
            aria-current={page === key ? "page" : undefined}
            onClick={() => onNavigate(key)}
          >
            {label}
          </button>
        ))}
      </div>
    </nav>
  );
}
