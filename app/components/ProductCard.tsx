import Link from "next/link";
import type { Product } from "../data/products";

type ProductCardProps = {
  product: Product;
};

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link className="product-card" href={`/products/${product.id}`} aria-label={`View ${product.name}`}>
      <div className="product-card__top" aria-hidden="true">
        <span>{product.category}</span>
        <span className="product-card__availability">{product.availability}</span>
      </div>
      <div className="product-card__content">
        <p className="product-card__brand">{product.brand}</p>
        <h3>{product.name}</h3>
        <p className="product-card__description">{product.description}</p>
        <div className="product-card__footer">
          <strong>{currencyFormatter.format(product.price)}</strong>
          <span>View details <span aria-hidden="true">→</span></span>
        </div>
      </div>
    </Link>
  );
}
