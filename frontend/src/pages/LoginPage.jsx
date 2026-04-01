import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api, { setAuthToken } from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/login", form);
      login(res.data);
      setAuthToken(res.data.token);
      setMessage("Inicio de sesión correcto.");
      navigate("/");
    } catch (error) {
      setMessage(error?.response?.data?.message || "No se pudo iniciar sesión.");
    }
  };

  return (
    <div className="form-wrapper">
      <form className="card form-card" onSubmit={handleSubmit}>
        <h2>Iniciar sesión</h2>
        <input name="email" type="email" placeholder="Correo" onChange={handleChange} required />
        <input name="password" type="password" placeholder="Contraseña" onChange={handleChange} required />
        <button className="btn btn-primary full" type="submit">Ingresar</button>
        {message && <p className="muted">{message}</p>}
      </form>
    </div>
  );
}
