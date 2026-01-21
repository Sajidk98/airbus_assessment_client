import { useEffect, useState } from "react";

import { getInventory, buyItem } from "./utils/apis"
import "./App.css";
import Alert from "./components/Alert";

function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentOrderId, setOrderId] = useState(null);
  const [alert, setAlert] = useState({ type: "", message: "" });

  useEffect(() => {
    getInventory()
      .then(data => setItems(data))
      .catch(err => console.log(err))
      .finally(() => setLoading(false));
  }, []);

  async function handleBuy(id) {
    try {
      setOrderId(id); // only this button shows loader
      await buyItem(id);
      try {
        const updated = await getInventory(); // refetch inventory
        setItems(() => updated);
      } catch {
        setAlert({ type: "error", message: "Failed to fetch items." });
      }
      setAlert({ type: "success", message: "Order placed successfully!" });
    } catch {
      setAlert({ type: "error", message: "Failed to place order." });
    } finally {
      setOrderId(null);
    }
  }

  if (loading) return <p>Loading...</p>;

  return (
    <div className="container">
      <Alert
        type={alert.type}
        message={alert.message}
        onClose={() => setAlert({ type: "", message: "" })}
      />
      <h2>Product List</h2>
      <div className="list">
        {items.map(item => (
          <div className="card" key={item.id}>
            <h3>{item.name}</h3>
            <p>Stock Remaining: {item.stock}</p>
            <button
              onClick={() => handleBuy(item.id)}
              disabled={item.stock === 0 || currentOrderId === item.id}
            >
              {item.stock === 0
                ? "Out of Stock"
                : currentOrderId === item.id
                  ? "Ordering..."
                  : "Buy Now"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
