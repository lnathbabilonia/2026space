import { useState, useEffect } from "react";
import "./gallery.css";
import galleryBg from "../pictures/gallery-bg.jpg";

// 1. Import your photos from src/gallery/
import photo01 from "../gallery/01.jpg";
import photo02 from "../gallery/02.jpg";
import photo03 from "../gallery/03.jpg";
import photo04 from "../gallery/04.jpg";
import photo05 from "../gallery/05.jpg";
import photo06 from "../gallery/06.jpg";
import photo07 from "../gallery/07.jpg";
import photo08 from "../gallery/08.jpg";
import photo09 from "../gallery/09.jpg";
import photo10 from "../gallery/10.jpg";
import photo11 from "../gallery/11.jpg";
import photo12 from "../gallery/12.jpg";


// 2. Import your highlight video from src/videos/
import highlightVideo from "../videos/2026-video.mp4";

const memories = [
  {
    id: 1,
    month: "January 2026",
    caption: "Art in Island on Chellie's Birthday",
    src: photo01,
  },
  {
    id: 2,
    month: "February 2026",
    caption: "Our Valentine's Date on Intramuros",
    src: photo02,
  },
  {
    id: 3,
    month: "March 2026",
    caption: "First time meeting Oma",
    src: photo03,
  },
  {
    id: 4,
    month: "April 2026",
    caption: "Fanstay World on my Birthday",
    src: photo04,
  },
  {
    id: 5,
    month: "May 2026",
    caption: "Chellie's Going Home",
    src: photo05,
  },
  {
    id: 6,
    month: "June 2026",
    caption: "AWS Anniversary Dinner",
    src: photo06,
  },

    {
    id: 7,
    month: "July 2026",
    caption: "Congrats for your promotion",
    src: photo07,
  },

    {
    id: 8,
    month: "August 2026",
    caption: "Start of our Palawan trip",
    src: photo08,
  },

    {
    id: 9,
    month: "September 2026",
    caption: "First ever picture of my new phone",
    src: photo09,
  },

 {
    id: 10,
    month: "October 2026",
    caption: "AWS Sportsfest 2026",
    src: photo10,
  },

 {
    id: 11,
    month: "November 2026",
    caption: "Oma Birthday Celebration",
    src: photo11,
  },


  {
    id: 12,
    month: "December 2026",
    caption: "AWS CHristmas Party",
    src: photo12,
  },
  // Add more imported photos here as you go
];

export default function Gallery({ onBack }) {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  // Close lightbox on Escape key press
  useEffect(() => {
    if (!selectedPhoto) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedPhoto(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedPhoto]);

  return (
    <div
      className="gallery-wrapper"
      style={{ backgroundImage: `url(${galleryBg})` }}
    >
      {/* Top Navigation */}
      <header className="gallery-top-bar">
        <div className="gallery-brand-pill">
          <span className="gallery-brand-dot" />
          Our 2026 Space
        </div>

        <button className="gallery-back-btn" onClick={onBack}>
          ← Back to Living Room
        </button>
      </header>

      <main className="gallery-container">
        {/* Intro Banner */}
        <section className="gallery-intro-card">
          <span className="gallery-sub-header">DOOR 3 / MEMORY GALLERY</span>
          <h1 className="gallery-title">Our 2026 in Frames</h1>
          <p className="gallery-intro-text">
            Few of our favorite moments captured this year. <br></br>
            Looking forward to lifetime supply of Chellie's image.<br></br>
            You may tap any photo to take a closer look
          </p>
        </section>

        {/* Polaroid Photo Grid */}
        <section className="polaroid-grid">
          {memories.map((item) => (
            <button
              key={item.id}
              className="polaroid-card"
              onClick={() => setSelectedPhoto(item)}
            >
              <div className="polaroid-image-wrap">
                <img
                  src={item.src}
                  alt={item.caption}
                  className="polaroid-image"
                  loading="lazy"
                />
              </div>
              <div className="polaroid-meta">
                <span className="polaroid-month">{item.month}</span>
                <p className="polaroid-caption">{item.caption}</p>
              </div>
            </button>
          ))}
        </section>

        {/* Bottom Highlight Video Section */}
        <section className="highlight-video-card">
          <span className="gallery-sub-header">2026 HIGHLIGHT REEL</span>
          <h2 className="highlight-title">Our Palawan Adventures</h2>
          <p className="highlight-subtitle">
            Hope you like the simple video and sorry for the delay, I want this video to be special.
          </p>

          <div className="video-frame">
            <video
              className="highlight-video"
              controls
              playsInline
              preload="metadata"
            >
              <source src={highlightVideo} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </section>
      </main>

      {/* Lightbox Modal when a photo is clicked */}
      {selectedPhoto && (
        <div
          className="lightbox-overlay"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="lightbox-close"
              onClick={() => setSelectedPhoto(null)}
              aria-label="Close photo"
            >
              ✕
            </button>
            <img
              src={selectedPhoto.src}
              alt={selectedPhoto.caption}
              className="lightbox-image"
            />
            <div className="lightbox-caption-box">
              <span className="polaroid-month">{selectedPhoto.month}</span>
              <p className="lightbox-caption">{selectedPhoto.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}