import { useState, useRef, useEffect } from "react";
import "./bedroom.css";
import bedroomBg from "../pictures/bedroom-bg.jpg";

import goodnight from "../voices/goodnight.mp3";
import sweetdreams from "../voices/sweetdreams.mp3";

const voiceNotes = [
  {
    id: "gn-1",
    category: "Good Night",
    title: "Good Night to Chellie",
    subtitle: "Good job for today",
    icon: "🌙",
    src: goodnight
  },
  {
    id: "sd-1",
    category: "Sweet Dreams",
    title: "Sweet Dreams to Chellie",
    subtitle: "Hope you have a good rest",
    icon: "☁️",
    src: sweetdreams
  },
];

export default function Bedroom({ onBack }) {
  const [activeId, setActiveId] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const activeNote = voiceNotes.find((note) => note.id === activeId);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !activeNote?.src) return;
    audio.load();
  }, [activeId, activeNote]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !activeNote?.src) return;

    if (isPlaying) {
      audio.play().catch(() => setIsPlaying(false));
    } else {
      audio.pause();
    }
  }, [isPlaying, activeId, activeNote]);

  const handleToggleVoice = (note) => {
    if (!note.src) {
      setActiveId(note.id);
      setIsPlaying(false);
      return;
    }

    if (activeId === note.id) {
      setIsPlaying((prev) => !prev);
    } else {
      setActiveId(note.id);
      setIsPlaying(true);
    }
  };

  return (
    <div
      className="bedroom-wrapper"
      style={{ backgroundImage: `url(${bedroomBg})` }}
    >
      <audio
        ref={audioRef}
        src={activeNote?.src || ""}
        onEnded={() => setIsPlaying(false)}
      />

      {/* Top Navigation */}
      <header className="bedroom-top-bar">
        <div className="bedroom-brand-pill">
          <span className="bedroom-brand-dot" />
          Our 2026 Space
        </div>

        <button className="bedroom-back-btn" onClick={onBack}>
          ← Back to Living Room
        </button>
      </header>

      <main className="bedroom-container">
        {/* Nighttime Note */}
        <section className="bedroom-note-card">
          <span className="bedroom-sub-header">DOOR 2 / BEDROOM</span>
          <h1 className="bedroom-title">Rest easy tonight</h1>
          <p className="bedroom-note-text">
            Whenever the night feels a little too quiet or you’re getting ready
            to sleep, come in here. I left a few short voice notes by the
            bedside lamp—just press play, close your eyes, and let the day fade
            away.
          </p>
        </section>

        {/* 4 Short Voice Notes */}
        <section className="voices-grid">
          {voiceNotes.map((note) => {
            const isCurrent = activeId === note.id;
            const playingThis = isCurrent && isPlaying;

            return (
              <button
                key={note.id}
                className={`voice-card ${isCurrent ? "active" : ""}`}
                onClick={() => handleToggleVoice(note)}
              >
                <div className="voice-top">
                  <span className="voice-tag">{note.category}</span>
                  <span className="voice-icon" aria-hidden="true">
                    {note.icon}
                  </span>
                </div>

                <h2 className="voice-title">{note.title}</h2>
                <p className="voice-subtitle">{note.subtitle}</p>

                <div className="voice-footer">
                  <span className={`voice-play-pill ${playingThis ? "playing" : ""}`}>
                    {playingThis ? "⏸ Playing..." : "▶ Play Voice"}
                  </span>
                  {!note.src && isCurrent && (
                    <span className="voice-missing-hint">Add MP3 in code</span>
                  )}
                </div>
              </button>
            );
          })}
        </section>
      </main>
    </div>
  );
}