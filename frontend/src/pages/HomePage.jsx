import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import api, { setAuthToken } from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState("");
  const { token, user } = useAuth();

  useEffect(() => {
    api.get("/products")
      .then((res) => setProducts(res.data))
      .catch(() => setProducts([]));
  }, []);

  const addToCart = async (product) => {
    if (!token) {
      setMessage("Debes iniciar sesión como cliente para usar el carrito.");
      return;
    }
    setAuthToken(token);
    try {
      await api.post("/cart/add", {
        productId: product._id,
        title: product.title,
        price: product.price,
        imageUrl: product.imageUrl,
        qty: 1
      });
      setMessage("Producto agregado al carrito.");
    } catch (error) {
      setMessage(error?.response?.data?.message || "No se pudo agregar al carrito.");
    }
  };

  return (
    <section>
      <div className="hero">
        <div>
          <p className="eyebrow">Marketplace QATUA</p>
          <h1>Compra productos de forma simple, rápida y moderna.</h1>
          <p className="muted">
            MVP del examen con microservicios, carrito y órdenes desplegable en AWS.
          </p>
        </div>
        <div className="hero-box">
          <h3>Stack</h3>
          <ul>
            <li>Frontend React</li>
            <li>Gateway + microservicios</li>
            <li>MongoDB + Docker</li>
          </ul>
        </div>
      </div>

      {message && <div className="alert">{message}</div>}

      <div className="section-title">
        <h2>Productos</h2>
        <p className="muted">
          {user ? `Sesión activa: ${user.name}` : "Explora el catálogo del marketplace"}
        </p>
      </div>

      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} onAdd={addToCart} />
        ))}
      </div>
    </section>
  );
}
