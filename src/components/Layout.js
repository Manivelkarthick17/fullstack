import React from "react";
import { Link } from "react-router-dom";
import "../theme.css";

function Layout({ children, right, links = [] }) {
  return (
    <div className="app-shell">
      <header className="site-header">
        <nav className="nav" style={{ borderBottom: "1px solid rgba(2,6,23,0.06)" }}>
          <div className="brand">
            <span className="brand-badge">CR</span>
            <span style={{ fontWeight: 900 }}>CarRent</span>
          </div>
          <ul className="nav-links">
            {links.map((l) => (
              <li key={l.to}>
                {l.href ? (
                  <a className="nav-link" href={l.href}>{l.label}</a>
                ) : (
                  <Link className="nav-link" to={l.to}>{l.label}</Link>
                )}
              </li>
            ))}
          </ul>
          {right}
        </nav>
      </header>

      <main className="app-main">
        <div className="container">
          {children}
          <section style={{ marginTop: 24, textAlign: "center" }}>
            <div style={{ fontWeight: 700 }}>Your journey starts here</div>
            <div className="muted" style={{ fontSize: 14 }}>Affordable rentals, easy booking, friendly support.</div>
          </section>
        </div>
      </main>

      <footer className="site-footer">
        <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
          <div>
            <div style={{ fontWeight: 800 }}>CarRent</div>
            <div className="muted" style={{ fontSize: 13 }}>Affordable rentals. Easy booking.</div>
          </div>
          <div className="muted">© {new Date().getFullYear()} CarRent • All rights reserved</div>
        </div>
      </footer>
    </div>
  );
}

export default Layout;


