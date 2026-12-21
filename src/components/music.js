import { useState, useRef, useEffect } from "react";
import "./music.css";
import musicBg from "../pictures/music-bg.jpg";
import ngitiTrack from "../music/ngiti.mp3";
import ginintuangTrack from "../music/ginintuang.mp3";
import lilthingsTrack from "../music/lilthings.mp3";
import sasabihinTrack from "../music/sasabihin.mp3";
import litratoTrack from "../music/litrato.mp3";
import langgaTrack from "../music/langga.mp3";
import duloTrack from "../music/dulo.mp3";
import ikawTrack from "../music/ikaw.mp3";

const tracks = [
  {
    id: 1,
    title: "Ngiti",
    artist: "The Juans",
    note: "I always remember your singing when I cry",
    src: ngitiTrack,
  },
  {
    id: 2,
    title: "Ginintuang Tanawin",
    artist: "Wilbert Ross",
    note: "Golden Scenery of Tomorrow OST",
    src: ginintuangTrack,
  },
  {
    id: 3,
    title: "Lil Things",
    artist: "Wilbert Ross",
    note: "Love every little things bout you 🎵",
    src: lilthingsTrack,
  },
  {
    id: 4,
    title: "Sasabihin Ko Na",
    artist: "Wilbert Ross",
    note: "My favorite song of Wilbert Ross",
    src: sasabihinTrack,
  },
  {
    id: 5,
    title: "Litrato",
    artist: "Wilbert Ross",
    note: "Hindi po ako natakot sa Pee Mak ah",
    src: litratoTrack,
  },
  {
    id: 6,
    title: "Langga",
    artist: "Wilbert Ross",
    note: "Handa kong isigaw sa mundo na mahal kita, langga 🎵",
    src: langgaTrack,
  },
  {
    id: 7,
    title: "Dulo ng Pahina",
    artist: "Wilbert Ross",
    note: "Mapapangako sa 'yo walang hanggang pagmamahal ibibigay ko 🎵",
    src: duloTrack,
  },
  {
    id: 8,
    title: "Ikaw ang Musika",
    artist: "Wilbert Ross",
    note: "I remember the ending of Golden Scenery when I hear this",
    src: ikawTrack,
  },
];

function formatTime(seconds) {
  if (!seconds || isNaN(seconds)) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

export default function Music({ onBack }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef(null);

  const currentTrack = tracks[currentIndex];

  // Load new track only when currentIndex changes
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.load();
  }, [currentIndex]);

  // Handle play/pause and transitions without restart
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.play().catch(() => setIsPlaying(false));
    } else {
      audio.pause();
    }
  }, [isPlaying, currentIndex]);

  const togglePlay = () => {
    setIsPlaying((prev) => !prev);
  };

  const selectTrack = (index) => {
    if (index === currentIndex) {
      togglePlay();
    } else {
      setCurrentIndex(index);
      setIsPlaying(true);
    }
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % tracks.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + tracks.length) % tracks.length);
    setIsPlaying(true);
  };

  const handleSeek = (e) => {
    const audio = audioRef.current;
    if (!audio) return;
    const newTime = Number(e.target.value);
    audio.currentTime = newTime;
    setCurrentTime(newTime);
  };

  return (
    <div
      className="music-wrapper"
      style={{ backgroundImage: `url(${musicBg})` }}
    >
      <audio
        ref={audioRef}
        src={currentTrack.src}
        onTimeUpdate={(e) => setCurrentTime(e.target.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.target.duration)}
        onEnded={handleNext}
      />

      {/* Top Navigation */}
      <header className="music-top-bar">
        <div className="music-brand-pill">
          <span className="music-brand-dot" />
          Our 2026 Space
        </div>

        <button className="music-back-btn" onClick={onBack}>
          ← Back to Living Room
        </button>
      </header>

      <main className="music-container">
        {/* Note Banner */}
        <section className="music-note-card">
          <span className="music-sub-header">DOOR 1 / MUSIC ROOM</span>
          <h1 className="music-title">Our 2026 Soundtrack</h1>
          <p className="music-note-text">
            This year, we always spent our time watching <strong>Wilbea films</strong>—
            laughing, unwinding, and letting the stories play out together. Here
            are 8 songs that bring me right back to those cozy moments with you.
          </p>
        </section>

        {/* Player + Playlist Layout */}
        <div className="music-layout">
          {/* Now Playing Card */}
          <section className="now-playing-card">
            <div className={`vinyl-disc ${isPlaying ? "spinning" : ""}`}>
              <div className="vinyl-center">🎵</div>
            </div>

            <span className="now-playing-label">
              {isPlaying ? "NOW PLAYING" : "PAUSED"}
            </span>
            <h2 className="track-title">{currentTrack.title}</h2>
            <p className="track-artist">{currentTrack.artist}</p>
            <p className="track-note">“{currentTrack.note}”</p>

            {/* Progress Bar */}
            <div className="progress-area">
              <input
                type="range"
                min="0"
                max={duration || 0}
                value={currentTime}
                onChange={handleSeek}
                className="progress-slider"
                aria-label="Seek track"
              />
              <div className="time-row">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>

            {/* Controls */}
            <div className="player-controls">
              <button
                className="control-btn"
                onClick={handlePrev}
                aria-label="Previous track"
              >
                ⏮
              </button>
              <button
                className="play-btn"
                onClick={togglePlay}
                aria-label={isPlaying ? "Pause" : "Play"}
              >
                {isPlaying ? "⏸" : "▶"}
              </button>
              <button
                className="control-btn"
                onClick={handleNext}
                aria-label="Next track"
              >
                ⏭
              </button>
            </div>
          </section>

          {/* 8-Track Playlist */}
          <section className="playlist-card">
            <h3 className="playlist-heading">Playlist (8 Tracks)</h3>
            <ul className="track-list">
              {tracks.map((track, index) => {
                const isActive = index === currentIndex;
                return (
                  <li key={track.id}>
                    <button
                      className={`track-item ${isActive ? "active" : ""}`}
                      onClick={() => selectTrack(index)}
                    >
                      <span className="track-number">
                        {isActive && isPlaying ? "♫" : index + 1}
                      </span>
                      <div className="track-info">
                        <span className="item-title">{track.title}</span>
                        <span className="item-artist">{track.artist}</span>
                      </div>
                      <span className="item-status">
                        {isActive ? (isPlaying ? "Playing" : "Paused") : "Play"}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>
      </main>
    </div>
  );
}