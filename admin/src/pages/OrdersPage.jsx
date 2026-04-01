import { useEffect, useState } from "react";
import api, { setAuthToken } from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function OrdersPage() {
  const { token, user } = useAuth();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (!token) return;
    setAuthToken(token);
    const endpoint = user?.role === "ADMIN" ? "/orders/admin" : "/orders/seller";
    api.get(endpoint)
      .then((res) => setOrders(res.data || []))
      .catch(() => setOrders([]));
  }, [token, user]);

  return (
    <div>
      <div className="page-header">
        <h1>Órdenes</h1>
        <p className="muted">Vista de órdenes del sistema.</p>
      </div>

      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Cliente</th>
              <th>Total</th>
              <th>Estado</th>
              <th>Items</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order._id}>
                <td>{order._id.slice(-6)}</td>
                <td>{order.customerName || "Cliente"}</td>
                <td>S/ {Number(order.total).toFixed(2)}</td>
                <td>{order.status}</td>
                <td>{order.items.length}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
