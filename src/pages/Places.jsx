import React from "react";
import { places } from "../data/places";
import PlacesList from "../components/PlacesList";

export default function Places(){
  return (
    <div className="container">
      <h1 className="page-title">Places to Visit</h1>
      <PlacesList places={places} />
    </div>
  );
}
