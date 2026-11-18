import ItemCard from "./ItemCard.jsx";

export default function ItemList({ items, onRemove }) {
  if (items.length === 0) {
    return <p className="empty">No items here. Add something above to start tracking.</p>;
  }

  return (
    <ul className="item-list">
      {items.map((item) => (
        <ItemCard key={item.id} item={item} onRemove={onRemove} />
      ))}
    </ul>
  );
}
