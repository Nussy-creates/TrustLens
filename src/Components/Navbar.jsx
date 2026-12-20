import { useEffect, useState } from "react";
import "./Navbar.css";

function ShieldMark({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 115"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="shieldBlue" x1="10" y1="0" x2="90" y2="115">
          <stop stopColor="#B8F0FF" />
          <stop offset="0.5" stopColor="#278BFF" />
          <stop offset="1" stopColor="#5545FF" />
        </linearGradient>
      </defs>

      <path
        d="M50 5 L91 22 V54 C91 79 73 99 50 110 C27 99 9 79 9 54 V22 Z"
        stroke="url(#shieldBlue)"
        strokeWidth="6"
        fill="#102B61"
        fillOpacity=".65"
      />

      <path d="M29 35 H71 V45 H55 V83 H45 V45 H29 Z" fill="#D9F7FF" />
    </svg>
  );
}

function Navbar() {
  const [introFinished, setIntroFinished] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIntroFinished(true);
    }, 2400);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {!introFinished && (
        <div className="logo-intro">
          <div className="intro-content">
            <ShieldMark className="intro-shield" />
            <h1>TrustLens</h1>
            <p>INTELLIGENCE. TRUST. SECURITY.</p>
          </div>
        </div>
      )}

      <nav className={`navbar ${introFinished ? "intro-done" : ""}`}>
        <a href="#home" className="navbar-logo">
          <ShieldMark className="logo-icon" />
          <span>TrustLens</span>
        </a>

        <div className="navbar-links">
          <a href="#home">Home</a>
          <a href="#investigate">Investigate</a>
          <a href="#about">About</a>
        </div>

        <a href="#investigate" className="navbar-button">
          Start Investigating
        </a>
      </nav>
    </>
  );
}

export default Navbar;
