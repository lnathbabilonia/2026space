import "./letter.css";
import letterBg from "../pictures/letter-bg.jpg";

export default function Letter({ onBack }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div
      className="letter-wrapper"
      style={{ backgroundImage: `url(${letterBg})` }}
    >
      {/* Top Navigation */}
      <header className="letter-top-bar">
        <div className="letter-brand-pill">
          <span className="letter-brand-dot" />
          Our 2026 Space
        </div>

        <button className="letter-back-btn" onClick={onBack}>
          ← Back to Living Room
        </button>
      </header>

      {/* Main Letter Stationery */}
      <main className="letter-container">
        <article className="letter-paper">
          <div className="letter-header">
            <span className="letter-sub-header">DOOR 4 / LETTER ROOM</span>
            <h1 className="letter-title">A Letter for Our 2026</h1>
            <p className="letter-date">December 2026</p>
            <div className="letter-divider">
              <span className="wax-seal" aria-hidden="true">
                ✉️
              </span>
            </div>
          </div>

          <div className="letter-body">
            <p className="letter-salutation">To my Byutiful Chellie ko,</p>

            <p>
              Having you in my life will always be one of the greatest blessing that I
              will have. 
            </p>

            <p>
              As this year comes to a close, I want to say something to you in a form of a letter
              from my heart. As I look back, from the start to the end of this year, the
              first thought that comes to my mind was simply, thank you.
            </p>

            <p>
              Thank you for the overflowing memories this year. Every trip, every picture, every
              call, every random day that turned into something unforgettable. Whenever I scroll to my gallery,
              it is always full of memories, back then my gallery and my life was just simple, there is no special thing
              added each day or each month. But whenever I scroll today, I always smile and very thankful to you because 
              at all the times I see you or our pictures together, I remember something during that time. Whether
              it be happy or sad. I'm always thankful to you as you give so so so so much color to my life. Thank you
              for being one of the greatest blessing to my life.
            </p>

            <p>
              Thank you for the fun year. I have spend super lot of Chellie time from January to December. Thank you
              for all the laughter even if it comes out of nowhere, the jokes you only understand 😆 Sorry slow sometimes
              and di po kasi ako masyado green-minded, pero si byutiful Chellie so much, jokeeee lang puuuu. For the spending
              time in the dorm or at home, and adventures that didn't always go as expected but always ended being worth it.
              You always make the simpliest moments feels like a celebration. 
            </p>

            <p>
              Thank you also for the sad moments. There will never be a year that is perfect for us. Sometimes we may encounter
              issues, pagtatalo, pagtatampo, even a moment that we cry because of our actions. It might be weird, but thank you
              also for this experience. Thank you for the lessons that you teach me, every sad part of our adventure always become
              a lesson for me. Getting to know your dislikes and bad habit of mine is one of the things I will be thankful for you. 
            </p>

            <p>
              Thank you for your patience when I wasn't on my best. Thank you for your kindness, for your loving care that you do 
              without asking anything in return and exactly just being yourself. You never made me feel like I had to be someone 
              else. You are happy to be with me, even if I cannot treat you or gave you something. In this, I will always be grateful.
            </p>

            <p>
              Thank you for your trust in me. Thank you for always believing in me when I always doubted myself. Thank you for 
              being open with me, and for letting me be a part of your life, even when it wasn't easy. I promise to keep earning 
              it, and to always be someone you can rely on.
            </p>

            <p>
              Last year, I was hoping that mapakilala mo na ako sa parents mo po. Pero I can't still believe it that I can meet
              your parents, your family physically na agad. Thank you for accepting me, though kinakabahan ako if they will accept
              me na, but I'll do what I can do po my byutiful Chellie ko.
            </p>

            <p>
              In this Christmas, I hope I can give you happiness and make your heart feels full as you do to me. I hope you have a
              good laugh, and be surrounded with happy things. Out of all the gifts I receive this year, being with you is the greatest
              treausre I can always be proud of. 
            </p>

            <p>
              As we step on another year, grabe 2027 na ang ganda mo padin forever. Kasi you are my byutiful Chellie ko. Getting back to
              the topic, I am not praying for a perfect 2027. I pray for real one, with more laughter, more memories, more adventures and
              more sadness. Yes even the sadness, because I know that there will be sad and hard days for both of us but as long as I'm
              with you, it will be easy for us. To collect more jokes from my Chellie ko na di ko maintindihan kasi puro green things, jokee.
              More pickup lines ko na always korny and just simply being together.  If I could wish something, It will always be a lifetime supply 
              of memories with my byutiful Chellie ko. More trips and more
              photos.
            </p>

            <p>
              So thank you for 2026, for every memory, every laugh, and every moment we shared, whether it made us smile or cry. I'm so 
              excited for what comes next, and even more excited to go through it with you.
            </p>

            <p>
              Chellie ko, I wish you a merry Christmas and Happy New Year. Again, will be forever grateful for being one of the greatest 
              blessings on my life. Ay ayaten ka unay, Chellie ko ❤️‍
            </p>


            <div className="letter-closing">
              <p className="closing-phrase">Always yours,</p>
              <p className="letter-signature">Your Babi</p>
            </div>
          </div>

          <div className="letter-footer">
            <button className="scroll-top-btn" onClick={scrollToTop}>
              ↑ Back to Top
            </button>
          </div>
        </article>
      </main>
    </div>
  );
}