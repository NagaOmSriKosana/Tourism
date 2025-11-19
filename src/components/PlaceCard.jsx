import React from "react";
import { Link } from "react-router-dom";

export default function PlaceCard({ place }) {
  return (
    <article className="place-card">
      <img src={place.image} alt={place.title} />
      <div className="meta">
        <h3>{place.title}</h3>
        <p>{place.short}</p>

        <div className="card-footer">
          <Link to={`/places/${place.id}`} className="read-more">Read more →</Link>
          <span className="best-time">{place.best_time}</span>
        </div>
      </div>
    </article>
  );
}
