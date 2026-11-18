import { getStatus, describeDays } from "../utils/dateUtils.js";

export default function ItemCard({ item, onRemove }) {
  const status = getStatus(item.expiry);
  const outcome = status === "expired" ? "thrown" : "used";

  return (
    <li className={`item ${status}`}>
      <div className="item-info">
        <strong>{item.name}</strong>
        <span>
          Qty {item.quantity} · {item.expiry}
        </span>
      </div>
      <span className="item-status">{describeDays(item.expiry)}</span>
      <button className="remove" onClick={() => onRemove(item, outcome)}>
        {outcome === "thrown" ? "Throw away" : "Used it"}
      </button>
    </li>
  );
}
