import React from "react";

export default function Hero() {
  return (
    <section className="hero container">
      <div className="hero-left">
        <h1>Konaseema — The Green Paradise</h1>
        <p>
          Explore temples, backwaters, mangroves, and coconut groves — a soulful
          escape in the heart of Andhra Pradesh.
        </p>
        <a className="btn-primary" href="/places">Explore Places</a>
      </div>

      <div className="hero-right">
        <img
          src="/images/hero.png"
          alt="Konaseema"
          className="hero-img"
        />
      </div>
    </section>
  );
}
