import { useEffect, useState } from "react";
import api, { setAuthToken } from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function UsersPage() {
  const { token } = useAuth();
  const [users, setUsers] = useState([]);

  useEffect(() => {
    if (!token) return;
    setAuthToken(token);
    api.get("/auth/users")
      .then((res) => setUsers(res.data || []))
      .catch(() => setUsers([]));
  }, [token]);

  return (
    <div>
      <div className="page-header">
        <h1>Usuarios</h1>
        <p className="muted">Listado general de usuarios registrados.</p>
      </div>

      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Correo</th>
              <th>Rol</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user._id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
