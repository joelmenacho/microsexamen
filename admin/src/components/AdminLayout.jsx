import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { setAuthToken } from "../services/api";

export default function AdminLayout() {
  const { user, logout } = useAuth();

  const onLogout = () => {
    setAuthToken("");
    logout();
  };

  return (
    <div className="admin-shell">
      <aside className="sidebar">
        <div className="logo">QATUA Admin</div>
        <nav className="sidebar-nav">
          <NavLink to="/">Dashboard</NavLink>
          <NavLink to="/products">Productos</NavLink>
          <NavLink to="/orders">Órdenes</NavLink>
          <NavLink to="/users">Usuarios</NavLink>
        </nav>
        <div className="sidebar-footer">
          <small>{user?.name} ({user?.role})</small>
          <button className="btn btn-secondary full" onClick={onLogout}>Salir</button>
        </div>
      </aside>
      <section className="admin-content">
        <Outlet />
      </section>
    </div>
  );
}
