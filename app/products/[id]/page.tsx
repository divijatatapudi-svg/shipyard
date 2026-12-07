import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProduct, products } from "../../data/products";
import ReviewsLoader from "./ReviewsLoader";

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

type ProductPageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    return {
      title: "Product not found | ShipYard",
      description: "This product could not be found in the ShipYard collection.",
    };
  }

  return {
    title: `${product.name} | ShipYard`,
    description: product.description,
    openGraph: {
      title: `${product.name} | ShipYard`,
      description: product.description,
      images: [{ url: `/shipyard${product.image}`, alt: `${product.name} product photograph` }],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <main className="detail-page">
      <div className="detail-shell">
        <Link className="back-link" href="/">â† Back to collection</Link>
        <article className="detail-card">
          <div className="detail-image-wrap">
            <Image
              className="detail-image"
              src={`/shipyard${product.image}`}
              alt={`${product.name} by ${product.brand}`}
              width={1200}
              height={900}
              sizes="(max-width: 720px) 100vw, 50vw"
              priority
            />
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
        <ReviewsLoader />
      </div>
    </main>
  );
}
