import { useEffect, useState } from "react";
import api, { setAuthToken } from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function DashboardPage() {
  const { token } = useAuth();
  const [stats, setStats] = useState({ products: 0, orders: 0, users: 0 });

  useEffect(() => {
    if (!token) return;
    setAuthToken(token);
    Promise.all([
      api.get("/products"),
      api.get("/orders/admin").catch(() => ({ data: [] })),
      api.get("/auth/users").catch(() => ({ data: [] }))
    ]).then(([products, orders, users]) => {
      setStats({
        products: products.data?.length || 0,
        orders: orders.data?.length || 0,
        users: users.data?.length || 0
      });
    });
  }, [token]);

  return (
    <div>
      <div className="page-header">
        <h1>Dashboard</h1>
        <p className="muted">Resumen general del marketplace QATUA.</p>
      </div>
      <div className="stats-grid">
        <div className="panel-card stat-card"><strong>{stats.products}</strong><span>Productos</span></div>
        <div className="panel-card stat-card"><strong>{stats.orders}</strong><span>Órdenes</span></div>
        <div className="panel-card stat-card"><strong>{stats.users}</strong><span>Usuarios</span></div>
      </div>
    </div>
  );
}
