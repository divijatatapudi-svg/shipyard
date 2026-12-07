"use client";

import dynamic from "next/dynamic";

const Reviews = dynamic(() => import("./Reviews"), {
  loading: () => (
    <section className="reviews reviews--loading" aria-busy="true" aria-label="Loading reviews">
      <div className="reviews-skeleton reviews-skeleton--title" />
      <div className="reviews-skeleton" />
      <div className="reviews-skeleton" />
      <p>Loading customer reviewsâ€¦</p>
    </section>
  ),
});

export default function ReviewsLoader() {
  return <Reviews />;
}
