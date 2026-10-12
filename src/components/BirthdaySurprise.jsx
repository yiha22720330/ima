
import { useState } from "react";

function BirthdaySurprise() {
  const [isOpened, setIsOpened] = useState(false);

  return (
    <section className="surprise-section">
      <p className="eyebrow">A LITTLE SOMETHING FOR YOU</p>

      <h2>I Have a Surprise for You, Enate 💝</h2>

      <p className="surprise-description">
        There is one more little gift waiting just for you.
      </p>

      <div
        className={`gift-box ${isOpened ? "gift-opened" : ""}`}
        aria-hidden="true"
      >
        <div className="gift-lid">
          <span>♥</span>
        </div>

        <div className="gift-body">
          <div className="gift-ribbon-vertical" />
          <div className="gift-ribbon-horizontal" />
        </div>

        {isOpened && (
          <div className="gift-sparkles">
            💖 ✨ 💗
          </div>
        )}
      </div>

      <button
        className="surprise-button"
        type="button"
        onClick={() => setIsOpened(!isOpened)}
      >
        {isOpened ? "Close Your Surprise 💌" : "Open Your Surprise 🎁"}
      </button>

      {isOpened && (
        <article className="surprise-message">
          <h3>To My Precious Enate ❤️</h3>

          <p>
            If I could give you one thing in this world,
            I would give you the ability to see yourself
            through my eyes. Then you would understand how
            beautiful, precious, and special you truly are.
          </p>

          <p>
            On your birthday and every day after it, I wish
            you endless happiness, beautiful memories, success
            in your dreams, and a heart full of peace.
          </p>

          <p>
            You are the reason behind so many of my smiles.
            This little website is only a small reminder of
            the love and happiness you bring into my life.
          </p>

          <p className="surprise-signature">
            Happy Birthday, My Love! 💕
          </p>
        </article>
      )}
    </section>
  );
}

export default BirthdaySurprise;
