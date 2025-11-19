import React from "react";
import { Link } from "react-router-dom";

export default function Header(){
  return (
    <header className="header">
      <div className="container inner">
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <img src="/favicon.svg" alt="logo" />
          <div style={{fontWeight:700}}>Konaseema Tourism</div>
        </div>

        <nav className="nav">
          <Link to="/">Home</Link>
          <Link to="/places">Places</Link>
          <Link to="/about">About</Link>
        </nav>
      </div>
    </header>
  );
}
