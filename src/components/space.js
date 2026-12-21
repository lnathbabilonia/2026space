import { useState, useEffect } from "react";
import "./space.css";
import doorBg from "../pictures/door-bg.jpg";
import Garden from "./garden";
import Home from "./home";

export default function Space() {
  const [currentView, setCurrentView] = useState(() => {
    return sessionStorage.getItem("our2026SpaceView") || "porch";
  });

  useEffect(() => {
    const titles = {
      porch: "Our 2026 Space — Welcome",
      garden: "Our 2026 Space — The Garden",
      home: "Our 2026 Space — Inside Home",
    };
    document.title = titles[currentView] || "Our 2026 Space";
    sessionStorage.setItem("our2026SpaceView", currentView);
  }, [currentView]);

  if (currentView === "garden") {
    return <Garden onBack={() => setCurrentView("porch")} />;
  }

  if (currentView === "home") {
    return <Home onBack={() => setCurrentView("porch")} />;
  }

  return (
    <div
      className="space-wrapper"
      style={{ backgroundImage: `url(${doorBg})` }}
    >
      {/* Top Navigation / Brand Header */}
      <header className="space-top-bar">
        <div className="space-brand-pill">
          <span className="space-brand-dot" />
          Our 2026 Space
        </div>
      </header>

      {/* Main Split Layout */}
      <main className="space-main-content">
        <div className="content-card">
          <span className="sub-header">WELCOME / FRONT PORCH</span>
          <h1 className="main-title">Come on in</h1>

          <div className="message-body">
            <p className="lead-paragraph">
              This is our little corner of the internet, made especially for you.
            </p>

            <p>
              Wander out to the garden or leave your shoes by the door—take your
              time. There is room here for music, resting, a little bit of our memories this year and a special message.
            </p>

            <p className="closing-note">
              I hope you will feel at home when you come inside.
            </p>
          </div>

          <div className="action-row">
            <button
              className="garden-button"
              onClick={() => setCurrentView("garden")}
            >
              ← Go to the Garden
            </button>
            <button
              className="enter-button"
              onClick={() => setCurrentView("home")}
            >
              Step Inside →
            </button>
          </div>
        </div>

        <div className="porch-spacer" />
      </main>
    </div>
  );
}