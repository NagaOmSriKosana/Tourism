import React from "react";
import { useParams, Link } from "react-router-dom";
import { places } from "../data/places";
import Gallery from "../components/Gallery";

export default function PlaceDetails(){
  const { id } = useParams();
  const place = places.find(p => p.id === id);
  if(!place) return (
    <div className="container">
      <h2>Place not found</h2>
      <Link to="/places">Back to places</Link>
    </div>
  );

  return (
    <div className="container">
      <h1>{place.title}</h1>
      <p style={{color:"var(--muted)"}}>{place.description}</p>

      <div style={{marginTop:12, display:"flex",gap:20,flexWrap:"wrap"}}>
        <div style={{flex:"1 1 320px"}}>
          <img src={place.image} alt={place.title} style={{width:"100%",borderRadius:12}}/>
        </div>
        <div style={{flex:"1 1 320px"}}>
          <p><strong>Best time:</strong> {place.best_time}</p>
          <p><strong>Timings:</strong> {place.timings}</p>
          <p><strong>How to Reach:</strong> {place.how_to_reach}</p>
        </div>
      </div>

      <h3 style={{marginTop:20}}>Gallery</h3>
      <Gallery images={place.gallery} />
      <div style={{marginTop:18}}>
        <Link to="/places">← Back to places</Link>
      </div>
    </div>
  );
}
