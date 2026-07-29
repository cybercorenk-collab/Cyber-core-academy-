import React from "react";
import "./index.css";

export default function App() {
  return (
    <div>
      <header id="nav" className="wrap">
        <div className="nav-inner">
          <a className="logo" href="/"> <span className="dot" />CyberCore</a>
          <nav aria-label="Primary">
            <div className="nav-links">
              <a href="#courses">Courses</a>
              <a href="#about">About</a>
              <a href="#pricing">Pricing</a>
            </div>
          </nav>
        </div>
      </header>

      <main className="wrap">
        <section className="hero">
          <div className="hero-grid">
            <div className="hero-copy">
              <div className="eyebrow">Now enrolling</div>
              <h1>CyberCore Academy — Master Cybersecurity & AI Skills</h1>
              <p className="sub">Hands-on labs and guided cohorts.</p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#waitlist">Join waitlist</a>
                <a className="btn btn-secondary" href="#courses">See curriculum</a>
              </div>
            </div>
            <aside className="terminal" aria-label="terminal preview">
              <div className="terminal-bar"><span></span><span></span><span></span><span className="path">/demo</span></div>
              <div className="terminal-body"><div className="line"><span className="prompt">$</span> Booting labs…</div></div>
            </aside>
          </div>
        </section>
      </main>
    </div>
  );
}
