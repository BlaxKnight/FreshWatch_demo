import { useState } from "react";
import Navbar from "./components/Navbar.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import FridgePage from "./pages/FridgePage.jsx";
import AddItemPage from "./pages/AddItemPage.jsx";
import HistoryPage from "./pages/HistoryPage.jsx";
import useLocalStorage from "./hooks/useLocalStorage.js";
import { getSampleItems } from "./utils/sampleData.js";

export default function App() {
  const [page, setPage] = useState("dashboard");
  const [items, setItems] = useLocalStorage("freshwatch-items", []);
  const [history, setHistory] = useLocalStorage("freshwatch-history", []);

  const addItem = (item) => {
    setItems([...items, { ...item, id: Date.now() }]);
    setPage("fridge");
  };

  // outcome is "used" or "thrown"; the item moves from the fridge to history
  const removeItem = (item, outcome) => {
    setItems(items.filter((i) => i.id !== item.id));
    const date = new Date().toISOString().slice(0, 10);
    setHistory([{ id: Date.now(), name: item.name, outcome, date }, ...history]);
  };

  const pages = {
    dashboard: (
      <DashboardPage
        items={items}
        onRemove={removeItem}
        onNavigate={setPage}
        onLoadSample={() => setItems(getSampleItems())}
      />
    ),
    fridge: <FridgePage items={items} onRemove={removeItem} />,
    add: <AddItemPage onAdd={addItem} />,
    history: <HistoryPage history={history} onClear={() => setHistory([])} />,
  };

  return (
    <div className="app">
      <Navbar page={page} onNavigate={setPage} />
      <main>{pages[page]}</main>
    </div>
  );
}
