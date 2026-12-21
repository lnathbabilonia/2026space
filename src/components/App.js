import { useState, useEffect } from "react";
import emailjs from "@emailjs/browser";
import "./App.css";
import Space from "./space";
import houseBg from "../pictures/house-bg.jpg";

const UNLOCK_KEY = "our2026SpaceUnlocked";

export default function App() {
  const [password, setPassword] = useState("");
  const [isOpening, setIsOpening] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(() => {
    try {
      return sessionStorage.getItem(UNLOCK_KEY) === "true";
    } catch {
      return false;
    }
  });
  const [error, setError] = useState("");
  const [shake, setShake] = useState(false);

  useEffect(() => {
    document.title = "Our 2026 Space";
  }, []);

  useEffect(() => {
    try {
      if (isUnlocked) {
        sessionStorage.setItem(UNLOCK_KEY, "true");
      } else {
        sessionStorage.removeItem(UNLOCK_KEY);
      }
    } catch {
      // Ignore storage quota or private-mode errors
    }
  }, [isUnlocked]);

  const sendNotification = () => {
    const serviceId = "service_ourspace";
    const templateId = "template_x90dd9e";
    const publicKey = "ViChWu4brnOlDrT-W";

    const templateParams = {
      message: "The special someone has entered home!",
      time: new Date().toLocaleString(),
    };

    emailjs
      .send(serviceId, templateId, templateParams, publicKey)
      .then((response) => {
        console.log("Email sent successfully!", response.status);
      })
      .catch((err) => {
        console.error("Failed to send email.", err);
      });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (password.trim().toLowerCase() === "byutiful") {
      setError("");
      setIsOpening(true);
      sendNotification();

      try {
        sessionStorage.setItem(UNLOCK_KEY, "true");
      } catch {
        // Ignore storage errors
      }

      setTimeout(() => {
        setIsUnlocked(true);
        setIsOpening(false);
      }, 950);
    } else {
      setError("Oops! Check the clue and try again.");
      setShake(true);
      setTimeout(() => setShake(false), 450);
    }
  };

  if (isUnlocked) {
    return <Space />;
  }

  return (
    <div
      className="page-wrapper"
      style={{ backgroundImage: `url(${houseBg})` }}
    >
      {/* Floating Fireflies */}
      <div className="fireflies" aria-hidden="true">
        <span className="firefly" />
        <span className="firefly" />
        <span className="firefly" />
        <span className="firefly" />
        <span className="firefly" />
        <span className="firefly" />
      </div>

      {/* Top Ribbon */}
      <header className="top-bar">
        <div className="brand-pill">
          <span className="brand-dot" />
          Our 2026 Space
        </div>
      </header>

      {/* Gate & Password Positioned on the Road */}
      <main className="main-content">
        <div
          className={`road-station ${shake ? "shake" : ""} ${
            isOpening ? "opening" : ""
          }`}
        >
          <div className="gate-scene">
            <div className="gate-glow" />
            <div className="gate-frame">
              <div className={`gate-door gate-left ${isOpening ? "open" : ""}`}>
                <svg viewBox="0 0 60 80" className="gate-svg">
                  <rect x="4" y="14" width="12" height="62" rx="3" fill="#8c5a3c" />
                  <polygon points="4,14 10,4 16,14" fill="#8c5a3c" />
                  <rect x="22" y="10" width="12" height="66" rx="3" fill="#9c6644" />
                  <polygon points="22,10 28,2 34,10" fill="#9c6644" />
                  <rect x="40" y="14" width="12" height="62" rx="3" fill="#8c5a3c" />
                  <polygon points="40,14 46,4 52,14" fill="#8c5a3c" />
                  <rect x="2" y="28" width="54" height="7" rx="2" fill="#6f452d" />
                  <rect x="2" y="54" width="54" height="7" rx="2" fill="#6f452d" />
                  <circle cx="50" cy="44" r="3.5" fill="#f7d560" />
                </svg>
              </div>

              <div className={`gate-door gate-right ${isOpening ? "open" : ""}`}>
                <svg viewBox="0 0 60 80" className="gate-svg">
                  <rect x="8" y="14" width="12" height="62" rx="3" fill="#8c5a3c" />
                  <polygon points="8,14 14,4 20,14" fill="#8c5a3c" />
                  <rect x="26" y="10" width="12" height="66" rx="3" fill="#9c6644" />
                  <polygon points="26,10 32,2 38,10" fill="#9c6644" />
                  <rect x="44" y="14" width="12" height="62" rx="3" fill="#8c5a3c" />
                  <polygon points="44,14 50,4 56,14" fill="#8c5a3c" />
                  <rect x="4" y="28" width="54" height="7" rx="2" fill="#6f452d" />
                  <rect x="4" y="54" width="54" height="7" rx="2" fill="#6f452d" />
                  <circle cx="10" cy="44" r="3.5" fill="#f7d560" />
                </svg>
              </div>
            </div>
          </div>

          <form className="road-card" onSubmit={handleSubmit}>
            <p className="intro-text">A little something for you</p>

            <label htmlFor="password-input" className="input-label">
              Enter password to open the gate
            </label>

            <div className="input-row">
              <input
                id="password-input"
                type="text"
                placeholder="Type here..."
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError("");
                }}
                autoFocus
                autoComplete="off"
                disabled={isOpening}
              />
              <button type="submit" className="unlock-btn" disabled={isOpening}>
                {isOpening ? "Opening..." : "Open"}
              </button>
            </div>

            <div className="clue-badge">
              Clue: My <span className="clue-blank" /> Chellie ko
            </div>

            {error && <p className="error-text">{error}</p>}
          </form>
        </div>
      </main>
    </div>
  );
}