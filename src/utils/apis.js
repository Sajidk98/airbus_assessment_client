const INVENTORY_BASE_URL = "http://localhost:8080/api/v1/inventory"
const ORDER_BASE_URL = "http://localhost:8080/api/v1/buy"

export const getInventory = async () => {
    const res = await fetch(INVENTORY_BASE_URL, {
        method: "GET",
        cache: "no-store",
    });
    if (!res.ok) throw new Error("Failed to load inventory items");
    return res.json();
};

export const buyItem = async (id) => {
    const res = await fetch(ORDER_BASE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
    });
    if (!res.ok) throw new Error("Failed to place order");
    return res;
};