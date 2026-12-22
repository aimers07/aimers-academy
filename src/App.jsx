
import React from 'react';

export default function App() {
  return (
    <main className="app">
      <nav className="navbar">
        <div className="brand">
          <span className="brand-icon">A</span>
          <span>AIMERS</span>
        </div>
        <span className="nav-label">LEARNING PLATFORM</span>
      </nav>

      <section className="hero">
        <div className="eyebrow">
          YOUR LEARNING JOURNEY STARTS HERE
        </div>

        <h1>
          Learn Better.
          <br />
          <span>Achieve More.</span>
        </h1>

        <p>
          Welcome to AIMERS. A focused learning
          experience designed to help you move
          closer to your goals.
        </p>

        <div className="hero-footer">
          <span>01 / LEARN</span>
          <span>02 / PRACTICE</span>
          <span>03 / SUCCEED</span>
        </div>
      </section>

      <footer>
        © 2026 AIMERS. ALL RIGHTS RESERVED.
      </footer>
    </main>
  );
}
