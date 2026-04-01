import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function RegisterPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "CUSTOMER"
  });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/auth/register", form);
      setMessage("Registro exitoso. Ahora inicia sesión.");
      setTimeout(() => navigate("/login"), 1200);
    } catch (error) {
      setMessage(error?.response?.data?.message || "No se pudo registrar.");
    }
  };

  return (
    <div className="form-wrapper">
      <form className="card form-card" onSubmit={handleSubmit}>
        <h2>Crear cuenta</h2>
        <input name="name" placeholder="Nombre" onChange={handleChange} required />
        <input name="email" type="email" placeholder="Correo" onChange={handleChange} required />
        <input name="password" type="password" placeholder="Contraseña" onChange={handleChange} required />
        <select name="role" onChange={handleChange} value={form.role}>
          <option value="CUSTOMER">Cliente</option>
          <option value="SELLER">Seller</option>
          <option value="ADMIN">Admin</option>
        </select>
        <button className="btn btn-primary full" type="submit">Registrar</button>
        {message && <p className="muted">{message}</p>}
      </form>
    </div>
  );
}
