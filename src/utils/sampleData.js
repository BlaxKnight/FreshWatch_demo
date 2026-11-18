// Builds a few demo items with dates relative to today.
function daysFromNow(n) {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
}

export function getSampleItems() {
  const base = Date.now();
  return [
    { id: base + 1, name: "Milk", quantity: 1, expiry: daysFromNow(1) },
    { id: base + 2, name: "Yogurt", quantity: 4, expiry: daysFromNow(2) },
    { id: base + 3, name: "Chicken", quantity: 1, expiry: daysFromNow(-1) },
    { id: base + 4, name: "Cheese", quantity: 1, expiry: daysFromNow(12) },
    { id: base + 5, name: "Eggs", quantity: 10, expiry: daysFromNow(9) },
  ];
}
