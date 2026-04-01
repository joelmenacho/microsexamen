import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api, { setAuthToken } from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/login", form);
      const role = res.data?.user?.role;
      if (role !== "ADMIN" && role !== "SELLER") {
        setMessage("Solo ADMIN o SELLER pueden ingresar al panel.");
        return;
      }
      login(res.data);
      setAuthToken(res.data.token);
      navigate("/");
    } catch (error) {
      setMessage(error?.response?.data?.message || "No se pudo iniciar sesión.");
    }
  };

  return (
    <div className="login-wrapper">
      <form className="panel-card login-card" onSubmit={handleSubmit}>
        <h2>Panel administrativo</h2>
        <input
          type="email"
          placeholder="Correo"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
        />
        <button className="btn btn-primary full" type="submit">Ingresar</button>
        {message && <p className="muted">{message}</p>}
      </form>
    </div>
  );
}
