export default function ProductCard({ product, onAdd }) {
  return (
    <article className="card product-card">
      <img
        src={product.imageUrl || "https://via.placeholder.com/400x250?text=QATUA"}
        alt={product.title}
        className="product-image"
      />
      <div className="card-body">
        <span className="badge">{product.category || "general"}</span>
        <h3>{product.title}</h3>
        <p className="muted">{product.description || "Sin descripción"}</p>
        <div className="card-row">
          <strong className="price">S/ {Number(product.price || 0).toFixed(2)}</strong>
          <span className="muted">Stock: {product.stock ?? 0}</span>
        </div>
        <button className="btn btn-primary full" onClick={() => onAdd(product)}>
          Agregar al carrito
        </button>
      </div>
    </article>
  );
}
