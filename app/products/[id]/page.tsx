import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products } from "../../data/products";

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <main className="detail-page">
      <div className="detail-shell">
        <Link className="back-link" href="/">← Back to collection</Link>
        <article className="detail-card">
          <div className="detail-visual" aria-label={`${product.name} product category`}>
            <span>{product.category}</span>
          </div>
          <div className="detail-content">
            <p className="detail-brand">{product.brand}</p>
            <h1>{product.name}</h1>
            <p className="detail-price">{currencyFormatter.format(product.price)}</p>
            <p className="detail-description">{product.description}</p>
            <dl>
              <div><dt>Category</dt><dd>{product.category}</dd></div>
              <div><dt>Brand</dt><dd>{product.brand}</dd></div>
              <div><dt>Availability</dt><dd>{product.availability}</dd></div>
              {product.material && <div><dt>Material</dt><dd>{product.material}</dd></div>}
              {product.rating && <div><dt>Rating</dt><dd>{product.rating} / 5</dd></div>}
            </dl>
          </div>
        </article>
      </div>
    </main>
  );
}
