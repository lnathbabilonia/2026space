import { useState } from "react";
import "./garden.css";
import gardenBg from "../pictures/garden-bg.jpg";
import janImg from "../flowers/january.jpg";
import febImg from "../flowers/february.jpg";
import marImg from "../flowers/march.jpg";
import aprImg from "../flowers/april.jpg";
import mayImg from "../flowers/may.jpg";
import junImg from "../flowers/june.jpg";
import julImg from "../flowers/july.jpg";
import augImg from "../flowers/august.jpg";
import sepImg from "../flowers/september.jpg";
import octImg from "../flowers/october.jpg";
import novImg from "../flowers/november.jpg";
import decImg from "../flowers/december.jpg"

// 12 Months Birth Flowers data
const flowerMonths = [
  {
    month: "January",
    flower: "Yellow Tulips and Lilies",
    meaning: "Joy, sunshine, and cheerful",
    emoji: "🌷",
    description: "Wishing you a very Happy Birthday!",
    image: janImg
  },
  {
    month: "February",
    flower: "Red Bouquet",
    meaning: "Deep love, romance, and devotion",
    emoji: "💐",
    description: "Happy Valentines Day to my Chellie ❤️",
    image: febImg
  },
  {
    month: "March",
    flower: "Gerberas & Butterfly",
    meaning: "Remembrance, warmth, and cherished memories",
    emoji: "🦋",
    description: "To remember the loved ones we hold close in our hearts.",
    image: marImg
  },
  {
    month: "April",
    flower: "Blue Tiger Lilies",
    meaning: "Homecoming, warmth, and belonging",
    emoji: "🌼",
    description: "Miss you so much my Chellie ko",
    image: aprImg
  },
  {
    month: "May",
    flower: "Blue Tulips",
    meaning: "Tranquility, serenity, and inner peace",
    emoji: "🌷",
    description: "I'm always here to cheer you up.",
    image: mayImg
  },
  {
    month: "June",
    flower: "Red Rose Bracelet",
    meaning: "Romance, devotion, and falling for you",
    emoji: "🌹",
    description: "Kasalanan bang mahulog sa'yo? 🎶",
    image: junImg
  },
  {
    month: "July",
    flower: "Smiling Sunflower",
    meaning: "Happiness, warmth, and positivity",
    emoji: "🌻",
    description: "Smile always, it brings out the best in you.",
    image: julImg
  },
  {
    month: "August",
    flower: "White Hibiscus",
    meaning: "Warmth, joy, and gentle grace",
    emoji: "🌺",
    description: "Your presence makes everything lighter",
    image: augImg
  },
  {
    month: "September",
    flower: "Puffy Daisies",
    meaning: "Love, patience, and gentle charm",
    emoji: "🌸",
    description: "A lot of memories for knowing you in 1 year.",
    image: sepImg
  },
  {
    month: "October",
    flower: "Cherry Blossom Keychain",
    meaning: "Everyday companionship, sweetness, and beauty",
    emoji: "🌸",
    description: "A boquet you can bring everyday.",
    image: octImg
  },
  {
    month: "November",
    flower: "Little Hyacinths",
    meaning: "Gratitude, sincerity, and appreciation",
    emoji: "🌼",
    description: "I notice and appreciate the small things you do for me.",
    image: novImg
  },
  {
    month: "December",
    flower: "Rose Flower with Dudu",
    meaning: "Comfort, presence and companionship",
    emoji: "🤍",
    description: "Whenever you miss me, you can hug me through Dudu.",
    image: decImg
  }
];

export default function Garden({ onBack }) {
  const [activeCard, setActiveCard] = useState(null);

  return (
    <div
      className="garden-wrapper"
      style={{ backgroundImage: `url(${gardenBg})` }}
    >
      {/* Sparkles / Floating Petals */}
      <div className="garden-sparkles" aria-hidden="true">
        <span className="sparkle" />
        <span className="sparkle" />
        <span className="sparkle" />
        <span className="sparkle" />
        <span className="sparkle" />
        <span className="sparkle" />
      </div>

      {/* Top Navigation */}
      <header className="garden-top-bar">
        <div className="garden-brand-pill">
          <span className="garden-brand-dot" />
          Our 2026 Space
        </div>

        <button className="back-porch-btn" onClick={onBack}>
          ← Back to Porch
        </button>
      </header>

      {/* Main Container */}
      <main className="garden-container">
        {/* Quote Hero Banner */}
        <div className="quote-banner">
          <span className="garden-sub-header">THE GARDEN</span>
          <blockquote className="garden-quote">
            “If I had a flower every time I thought of you, <br className="desktop-break" />
            I could walk in my garden forever.”
          </blockquote>
        </div>

        {/* 12 Flower Cards Grid */}
        <div className="flowers-grid">
          {flowerMonths.map((item, index) => (
            <div
              key={index}
              className={`flower-card ${activeCard === index ? "flipped" : ""}`}
              onClick={() => setActiveCard(activeCard === index ? null : index)}
            >
              <div className="card-inner">
                {/* Front Side */}
                <div className="card-front">
                  <div className="card-image-container">
                    <img
                      src={item.image}
                      alt={item.flower}
                      onError={(e) => {
                        // Fallback placeholder if image isn't added yet
                        e.target.style.display = "none";
                      }}
                    />
                    <div className="month-badge">{item.month}</div>
                  </div>
                  <div className="card-content">
                    <div className="flower-header">
                      <h3>{item.flower}</h3>
                      <span className="flower-emoji">{item.emoji}</span>
                    </div>
                    <p className="meaning-tag">{item.meaning}</p>
                    <span className="flip-hint">Tap to read more ✨</span>
                  </div>
                </div>

                {/* Back Side (Details) */}
                <div className="card-back">
                  <div className="back-header">
                    <span className="back-month">{item.month}</span>
                    <h3>{item.flower}</h3>
                  </div>
                  <div className="back-divider" />
                  <p className="back-description">{item.description}</p>
                  <div className="meaning-box">
                    <strong>Symbolizes:</strong>
                    <p>{item.meaning}</p>
                  </div>
                  <span className="flip-back-hint">Tap to flip back ↩</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}