import React from "react";
import Hero from "../components/Hero";
import { places } from "../data/places";
import PlacesList from "../components/PlacesList";

export default function Home(){
  const top = places.slice(0,6);
  return (
    <>
      <Hero />
      <section className="container" style={{paddingTop:20}}>
        <h2 className="page-title">Top Places</h2>
        <PlacesList places={top} />
      </section>
    </>
  );
}
