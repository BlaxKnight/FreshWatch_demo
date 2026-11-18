import AddItemForm from "../components/AddItemForm.jsx";

export default function AddItemPage({ onAdd }) {
  return (
    <section>
      <h2>Add Item</h2>
      <p className="subtitle">Enter the item and the expiry date printed on the package.</p>
      <AddItemForm onAdd={onAdd} />
    </section>
  );
}
