import type { Product } from "../data/products";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="card">
      <img
        className="product-img"
        src={product.imageUrl}
        alt={product.name}
      />

      <div>
        <div className="card-title">{product.name}</div>
        <div className="muted small">{product.description}</div>
      </div>

      <div className="price">{product.price.toLocaleString()} грн</div>

      <div className="card-actions">
        <button className="btn modalbtn" type="button">
          Додати в кошик
        </button>
      </div>
    </article>
  );
}