import Link from "next/link";
import ProductCard from "./components/ProductCard";
import { products } from "./data/products";

export default function Home() {
  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <Link className="brand" href="/" aria-label="ShipYard home">
            <span className="brand-mark" aria-hidden="true">SY</span>
            <span>ShipYard</span>
          </Link>
          <nav aria-label="Main navigation">
            <Link href="/">Collection</Link>
            <span>Est. 2026</span>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-inner">
            <p className="eyebrow">Coastal essentials, thoughtfully chosen</p>
            <h1 id="hero-title">Gear for life along the water.</h1>
            <p>Built for mornings at the marina, weekends outdoors, and every everyday journey in between.</p>
            <a className="hero-link" href="#catalog">Explore the collection <span aria-hidden="true">↓</span></a>
          </div>
        </section>

        <section className="catalog" id="catalog" aria-labelledby="catalog-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">The ShipYard collection</p>
              <h2 id="catalog-title">Made for every tide</h2>
            </div>
            <p>{products.length} curated products</p>
          </div>
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <Link className="brand brand--footer" href="/">ShipYard</Link>
        <p>Coastal goods for everyday adventures.</p>
        <p>© 2026 ShipYard</p>
      </footer>
    </>
  );
}
