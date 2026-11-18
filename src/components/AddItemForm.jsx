import { useState } from "react";

export default function AddItemForm({ onAdd }) {
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [expiry, setExpiry] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !expiry) return;
    onAdd({ name: name.trim(), quantity: Number(quantity), expiry });
  };

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <label>
        Item name
        <input
          type="text"
          placeholder="e.g. Milk"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </label>
      <label>
        Quantity
        <input
          type="number"
          min="1"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />
      </label>
      <label>
        Expiry date
        <input type="date" value={expiry} onChange={(e) => setExpiry(e.target.value)} required />
      </label>
      <button type="submit">Add to fridge</button>
    </form>
  );
}
