import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import api, { setAuthToken } from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function CartPage() {
  const { token, user } = useAuth();
  const [cart, setCart] = useState({ items: [] });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const total = useMemo(
    () => cart.items.reduce((sum, item) => sum + Number(item.price) * Number(item.qty), 0),
    [cart]
  );

  const loadCart = async () => {
    if (!token) return;
    setAuthToken(token);
    try {
      const res = await api.get("/cart");
      setCart(res.data);
    } catch (error) {
      setMessage("No se pudo cargar el carrito.");
    }
  };

  useEffect(() => {
    loadCart();
  }, [token]);

  const updateQty = async (productId, qty) => {
    setAuthToken(token);
    await api.put(`/cart/item/${productId}`, { qty });
    loadCart();
  };

  const removeItem = async (productId) => {
    setAuthToken(token);
    await api.delete(`/cart/item/${productId}`);
    loadCart();
  };

  const createOrder = async () => {
    if (!user) {
      navigate("/login");
      return;
    }
    setAuthToken(token);
    try {
      await api.post("/orders", {
        customerName: user.name,
        customerEmail: user.email,
        shippingAddress: "Dirección demo - QATUA",
        items: cart.items.map((item) => ({
          productId: item.productId,
          title: item.title,
          price: item.price,
          qty: item.qty,
          imageUrl: item.imageUrl,
          sellerId: "seller-demo"
        }))
      });
      await api.delete("/cart/clear");
      setMessage("Orden creada correctamente.");
      loadCart();
    } catch (error) {
      setMessage(error?.response?.data?.message || "No se pudo crear la orden.");
    }
  };

  if (!token) {
    return <div className="empty-state">Debes iniciar sesión para ver tu carrito.</div>;
  }

  return (
    <section>
      <div className="section-title">
        <h2>Mi carrito</h2>
      </div>
      {message && <div className="alert">{message}</div>}
      {cart.items.length === 0 ? (
        <div className="empty-state">Tu carrito está vacío.</div>
      ) : (
        <div className="cart-list">
          {cart.items.map((item) => (
            <div className="card cart-item" key={item.productId}>
              <div>
                <h3>{item.title}</h3>
                <p className="muted">S/ {Number(item.price).toFixed(2)}</p>
              </div>
              <div className="cart-actions">
                <input
                  type="number"
                  min="1"
                  value={item.qty}
                  onChange={(e) => updateQty(item.productId, Number(e.target.value))}
                />
                <button className="btn btn-secondary" onClick={() => removeItem(item.productId)}>Quitar</button>
              </div>
            </div>
          ))}
          <div className="card checkout-box">
            <h3>Total: S/ {total.toFixed(2)}</h3>
            <button className="btn btn-primary full" onClick={createOrder}>Crear orden</button>
          </div>
        </div>
      )}
    </section>
  );
}
