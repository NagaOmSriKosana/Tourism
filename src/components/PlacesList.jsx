import React from "react";
import PlaceCard from "./PlaceCard";

export default function PlacesList({ places }){
  return (
    <section className="container">
      <div className="card-grid">
        {places.map(p => <PlaceCard key={p.id} place={p} />)}
      </div>
    </section>
  );
}
