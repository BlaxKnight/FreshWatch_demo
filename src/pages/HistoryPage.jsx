export default function HistoryPage({ history, onClear }) {
  const used = history.filter((h) => h.outcome === "used").length;
  const thrown = history.length - used;
  const savedPercent = history.length ? Math.round((used / history.length) * 100) : 0;

  return (
    <section>
      <h2>History</h2>
      <p className="subtitle">
        {history.length
          ? `You used ${savedPercent}% of your items before they expired.`
          : "Items you use or throw away will appear here."}
      </p>

      <div className="stats">
        <div className="stat fresh"><strong>{used}</strong><span>Used in time</span></div>
        <div className="stat expired"><strong>{thrown}</strong><span>Thrown away</span></div>
      </div>

      <ul className="item-list">
        {history.map((h) => (
          <li key={h.id} className={`item ${h.outcome === "used" ? "fresh" : "expired"}`}>
            <div className="item-info">
              <strong>{h.name}</strong>
              <span>{h.date}</span>
            </div>
            <span className="item-status">{h.outcome === "used" ? "Used" : "Thrown away"}</span>
          </li>
        ))}
      </ul>

      {history.length > 0 && (
        <button className="secondary" onClick={onClear}>Clear history</button>
      )}
    </section>
  );
}
