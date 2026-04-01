import { useEffect, useState } from "react";
import api, { setAuthToken } from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function OrdersPage() {
  const { token } = useAuth();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (!token) return;
    setAuthToken(token);
    api.get("/orders/my")
      .then((res) => setOrders(res.data))
      .catch(() => setOrders([]));
  }, [token]);

  if (!token) {
    return <div className="empty-state">Debes iniciar sesión para ver tus órdenes.</div>;
  }

  return (
    <section>
      <div className="section-title">
        <h2>Mis órdenes</h2>
      </div>
      <div className="order-list">
        {orders.length === 0 ? (
          <div className="empty-state">Aún no tienes órdenes registradas.</div>
        ) : (
          orders.map((order) => (
            <div className="card order-item" key={order._id}>
              <div className="card-row">
                <strong>Orden #{order._id.slice(-6)}</strong>
                <span className="badge">{order.status}</span>
              </div>
              <p className="muted">Total: S/ {Number(order.total).toFixed(2)}</p>
              <p className="muted">Items: {order.items.length}</p>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
