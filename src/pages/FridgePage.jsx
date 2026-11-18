import { useState } from "react";
import FilterBar from "../components/FilterBar.jsx";
import ItemList from "../components/ItemList.jsx";
import { getStatus } from "../utils/dateUtils.js";

export default function FridgePage({ items, onRemove }) {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const counts = {
    all: items.length,
    fresh: items.filter((i) => getStatus(i.expiry) === "fresh").length,
    soon: items.filter((i) => getStatus(i.expiry) === "soon").length,
    expired: items.filter((i) => getStatus(i.expiry) === "expired").length,
  };

  const visibleItems = items
    .filter((i) => filter === "all" || getStatus(i.expiry) === filter)
    .filter((i) => i.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => a.expiry.localeCompare(b.expiry));

  return (
    <section>
      <h2>My Fridge</h2>
      <FilterBar
        filter={filter}
        onFilterChange={setFilter}
        search={search}
        onSearchChange={setSearch}
        counts={counts}
      />
      <ItemList items={visibleItems} onRemove={onRemove} />
    </section>
  );
}
