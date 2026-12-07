import Image from "next/image";
import Link from "next/link";
import type { Product } from "../data/products";

type ProductCardProps = {
  product: Product;
  priority?: boolean;
};

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export default function ProductCard({ product, priority = false }: ProductCardProps) {
  return (
    <Link className="product-card" href={`/products/${product.id}`} aria-label={`View ${product.name}`}>
      <div className="product-card__image-wrap">
        <Image
          className="product-card__image"
          src={`/shipyard${product.image}`}
          alt={`${product.name} by ${product.brand}`}
          width={720}
          height={540}
          sizes="(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 25vw"
          priority={priority}
        />
      </div>
      <div className="product-card__top">
        <span>{product.category}</span>
        <span className="product-card__availability">{product.availability}</span>
      </div>
      <div className="product-card__content">
        <p className="product-card__brand">{product.brand}</p>
        <h3>{product.name}</h3>
        <p className="product-card__description">{product.description}</p>
        <div className="product-card__footer">
          <strong>{currencyFormatter.format(product.price)}</strong>
          <span>View details <span aria-hidden="true">â†’</span></span>
        </div>
      </div>
    </Link>
  );
}
