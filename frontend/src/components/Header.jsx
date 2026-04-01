import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { setAuthToken } from "../services/api";

export default function Header() {
  const { user, logout } = useAuth();

  const onLogout = () => {
    setAuthToken("");
    logout();
  };

  return (
    <header className="header">
      <div className="header-inner container">
        <Link to="/" className="brand">QATUA</Link>
        <nav className="nav">
          <NavLink to="/">Inicio</NavLink>
          <NavLink to="/cart">Carrito</NavLink>
          <NavLink to="/orders">Mis órdenes</NavLink>
        </nav>
        <div className="actions">
          {user ? (
            <>
              <span className="user-chip">{user.name} ({user.role})</span>
              <button className="btn btn-secondary" onClick={onLogout}>Salir</button>
            </>
          ) : (
            <>
              <Link className="btn btn-secondary" to="/login">Login</Link>
              <Link className="btn btn-primary" to="/register">Registro</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
