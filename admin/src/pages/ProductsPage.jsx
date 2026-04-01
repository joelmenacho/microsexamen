import { useEffect, useState } from "react";
import api, { setAuthToken } from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function ProductsPage() {
  const { token, user } = useAuth();
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    title: "", description: "", price: "", stock: "", imageUrl: "", category: "general"
  });
  const [message, setMessage] = useState("");

  const loadProducts = async () => {
    const res = await api.get("/products");
    setProducts(res.data || []);
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const createProduct = async (e) => {
    e.preventDefault();
    setAuthToken(token);
    try {
      await api.post("/products", {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock)
      });
      setMessage("Producto creado correctamente.");
      setForm({ title: "", description: "", price: "", stock: "", imageUrl: "", category: "general" });
      loadProducts();
    } catch (error) {
      setMessage(error?.response?.data?.message || "No se pudo crear el producto.");
    }
  };

  const deleteProduct = async (id) => {
    setAuthToken(token);
    try {
      await api.delete(`/products/${id}`);
      loadProducts();
    } catch (error) {
      setMessage("No se pudo eliminar.");
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1>Productos</h1>
        <p className="muted">Gestión básica de productos del marketplace.</p>
      </div>

      {(user?.role === "SELLER" || user?.role === "ADMIN") && (
        <form className="panel-card form-grid" onSubmit={createProduct}>
          <input placeholder="Título" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          <input placeholder="Precio" type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required />
          <input placeholder="Stock" type="number" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} required />
          <input placeholder="URL imagen" value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} />
          <input placeholder="Categoría" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
          <textarea placeholder="Descripción" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <button className="btn btn-primary" type="submit">Crear producto</button>
        </form>
      )}

      {message && <div className="alert">{message}</div>}

      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>Título</th>
              <th>Precio</th>
              <th>Stock</th>
              <th>Categoría</th>
              <th>Acción</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product._id}>
                <td>{product.title}</td>
                <td>S/ {Number(product.price).toFixed(2)}</td>
                <td>{product.stock}</td>
                <td>{product.category}</td>
                <td>
                  {(user?.role === "SELLER" || user?.role === "ADMIN") && (
                    <button className="btn btn-secondary" onClick={() => deleteProduct(product._id)}>
                      Eliminar
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
