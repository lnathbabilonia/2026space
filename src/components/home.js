import { useState, useEffect } from "react";
import "./home.css";
import homeBg from "../pictures/home-bg.jpg";
import Music from "./music";
import Bedroom from "./bedroom";
import Gallery from "./gallery";
import Letter from "./letter";

const rooms = [
  {
    id: "music",
    door: "Door 1",
    name: "Music Room",
    icon: "🎵",
    subtitle: "Our songs & shared soundtrack",
  },
  {
    id: "bedroom",
    door: "Door 2",
    name: "Bedroom",
    icon: "🌙",
    subtitle: "A simple words at the end of the day",
  },
  {
    id: "gallery",
    door: "Door 3",
    name: "Memory Gallery",
    icon: "🖼️",
    subtitle: "Snapshots & favorite moments",
  },
  {
    id: "letters",
    door: "Door 4",
    name: "Letter Room",
    icon: "✉️",
    subtitle: "Notes, letters & words for you",
  },
];

export default function Home({ onBack }) {
  const [selectedRoom, setSelectedRoom] = useState(() => {
    return sessionStorage.getItem("our2026SpaceRoom") || null;
  });

  useEffect(() => {
    if (selectedRoom) {
      sessionStorage.setItem("our2026SpaceRoom", selectedRoom);
    } else {
      sessionStorage.removeItem("our2026SpaceRoom");
    }
  }, [selectedRoom]);

  const handleBackToPorch = () => {
    sessionStorage.removeItem("our2026SpaceRoom");
    onBack();
  };

  if (selectedRoom === "music") {
    return <Music onBack={() => setSelectedRoom(null)} />;
  }

  if (selectedRoom === "bedroom") {
    return <Bedroom onBack={() => setSelectedRoom(null)} />;
  }

  if (selectedRoom === "gallery") {
    return <Gallery onBack={() => setSelectedRoom(null)} />;
  }

  if (selectedRoom === "letters") {
    return <Letter onBack={() => setSelectedRoom(null)} />;
  }

  return (
    <div
      className="home-wrapper"
      style={{ backgroundImage: `url(${homeBg})` }}
    >
      {/* Top Navigation */}
      <header className="home-top-bar">
        <div className="home-brand-pill">
          <span className="home-brand-dot" />
          Our 2026 Space
        </div>

        <button className="home-back-btn" onClick={handleBackToPorch}>
          ← Back to Porch
        </button>
      </header>

      {/* Main Interior Content */}
      <main className="home-main">
        <div className="home-card">
          <span className="home-sub-header">INSIDE / LIVING ROOM</span>
          <h1 className="home-title">Make yourself at home</h1>
          <p className="home-intro">
            Kick off your shoes and stay awhile. Pick a door below to explore
            every corner of our 2026 space.
          </p>

          {/* 4 Room Doors */}
          <div className="rooms-grid">
            {rooms.map((room) => (
              <button
                key={room.id}
                className={`room-door-btn ${
                  selectedRoom === room.id ? "active" : ""
                }`}
                onClick={() => setSelectedRoom(room.id)}
              >
                <span className="door-tag">{room.door}</span>
                <div className="door-header">
                  <span className="door-icon" aria-hidden="true">
                    {room.icon}
                  </span>
                  <span className="door-name">{room.name}</span>
                </div>
                <span className="door-subtitle">{room.subtitle}</span>
              </button>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}