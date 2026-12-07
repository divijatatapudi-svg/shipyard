"use client";

import { useMemo, useState } from "react";

type Review = {
  id: number;
  name: string;
  rating: number;
  date: string;
  title: string;
  body: string;
};

const sampleReviews: Review[] = [
  { id: 1, name: "Morgan L.", rating: 5, date: "2026-08-18", title: "A thoughtful everyday pick", body: "The finish and details feel considered. It has quickly become part of my regular routine." },
  { id: 2, name: "Avery K.", rating: 4, date: "2026-07-29", title: "Well made", body: "The quality is good and it looks just like the product photos. Delivery was straightforward." },
  { id: 3, name: "Riley S.", rating: 5, date: "2026-09-04", title: "Great coastal essential", body: "Practical, attractive, and easy to use. I would happily recommend it." },
  { id: 4, name: "Jordan P.", rating: 4, date: "2026-06-12", title: "A solid choice", body: "A useful addition to my gear. The materials and overall design are impressive." },
];

export default function Reviews() {
  const [sortBy, setSortBy] = useState<"recent" | "highest">("recent");
  const [visibleCount, setVisibleCount] = useState(2);

  const sortedReviews = useMemo(() => {
    return [...sampleReviews].sort((a, b) =>
      sortBy === "highest"
        ? b.rating - a.rating || b.date.localeCompare(a.date)
        : b.date.localeCompare(a.date),
    );
  }, [sortBy]);

  return (
    <section className="reviews" aria-labelledby="reviews-title">
      <div className="reviews-heading">
        <div>
          <p className="eyebrow">From the ShipYard community</p>
          <h2 id="reviews-title">Customer notes</h2>
          <p className="reviews-disclaimer">Sample reviews shown for this project demonstration.</p>
        </div>
        <label className="reviews-sort">
          Sort by
          <select value={sortBy} onChange={(event) => setSortBy(event.target.value as "recent" | "highest")}>
            <option value="recent">Most recent</option>
            <option value="highest">Highest rated</option>
          </select>
        </label>
      </div>

      <div className="reviews-list">
        {sortedReviews.slice(0, visibleCount).map((review) => (
          <article className="review-card" key={review.id}>
            <div className="review-card__top">
              <strong>{review.name}</strong>
              <span className="review-stars" aria-label={`${review.rating} out of 5 stars`}>
                {"â˜…".repeat(review.rating)}{"â˜†".repeat(5 - review.rating)}
              </span>
            </div>
            <p className="review-date">{new Date(`${review.date}T12:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</p>
            <h3>{review.title}</h3>
            <p>{review.body}</p>
          </article>
        ))}
      </div>

      {visibleCount < sortedReviews.length && (
        <button className="reviews-more" type="button" onClick={() => setVisibleCount(sortedReviews.length)}>
          Show all {sortedReviews.length} sample reviews
        </button>
      )}
    </section>
  );
}
