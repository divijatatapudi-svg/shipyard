import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <div className="not-found-card" role="main">
        <p className="eyebrow">ShipYard 404</p>
        <h1>Product not found</h1>
        <p>We could not find that part of the collection. It may have drifted beyond the harbor.</p>
        <Link className="back-link" href="/">Return to the homepage</Link>
      </div>
    </main>
  );
}
