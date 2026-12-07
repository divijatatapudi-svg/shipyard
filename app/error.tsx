"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="route-state" role="alert">
      <section className="route-state__card">
        <p className="eyebrow">ShipYard</p>
        <h1>Something went off course.</h1>
        <p>We could not load this page just now. Please try again.</p>
        <button className="route-state__button" type="button" onClick={() => reset()}>
          Try again
        </button>
      </section>
    </main>
  );
}