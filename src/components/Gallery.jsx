import React from "react";

export default function Gallery({ images }){
  if(!images || !images.length) return null;
  return (
    <div className="gallery container">
      {images.map((src,i)=>(<img key={i} src={src} alt={`gallery-${i}`} />))}
    </div>
  );
}
