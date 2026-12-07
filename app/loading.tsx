export default function Loading() {
  return (
    <main className="route-state" aria-busy="true" aria-live="polite">
      <section className="route-state__card">
        <p className="eyebrow">ShipYard</p>
        <div className="route-state__skeleton route-state__skeleton--title" />
        <div className="route-state__skeleton" />
        <div className="route-state__skeleton route-state__skeleton--short" />
        <p className="route-state__message">Preparing your next coastal find…</p>
      </section>
    </main>
  );
}