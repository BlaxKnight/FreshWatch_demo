import ItemList from "../components/ItemList.jsx";
import { getStatus } from "../utils/dateUtils.js";

export default function DashboardPage({ items, onRemove, onNavigate, onLoadSample }) {
  const count = (status) => items.filter((i) => getStatus(i.expiry) === status).length;
  const needAttention = items.filter((i) => getStatus(i.expiry) !== "fresh");

  let message = "Everything in your fridge looks fresh.";
  if (items.length === 0) message = "Your fridge is empty. Add your first item to start tracking.";
  else if (count("expired") > 0) message = "Some items have expired. Time to clear them out.";
  else if (count("soon") > 0) message = "Some items need to be used within 3 days.";

  return (
    <section>
      <h2>Dashboard</h2>
      <p className="subtitle">{message}</p>

      <div className="stats">
        <div className="stat fresh"><strong>{count("fresh")}</strong><span>Fresh</span></div>
        <div className="stat soon"><strong>{count("soon")}</strong><span>Expiring soon</span></div>
        <div className="stat expired"><strong>{count("expired")}</strong><span>Expired</span></div>
      </div>

      <div className="actions">
        <button className="primary" onClick={() => onNavigate("add")}>Add item</button>
        {items.length === 0 && (
          <button className="secondary" onClick={onLoadSample}>Load sample data</button>
        )}
      </div>

      {needAttention.length > 0 && (
        <>
          <h3>Needs attention</h3>
          <ItemList
            items={[...needAttention].sort((a, b) => a.expiry.localeCompare(b.expiry))}
            onRemove={onRemove}
          />
        </>
      )}
    </section>
  );
}
