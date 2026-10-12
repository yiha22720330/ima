
import { useEffect, useState } from "react";

const BIRTHDAY = new Date("2026-10-13T00:00:00+03:00").getTime();

function getTimeLeft() {
  const difference = BIRTHDAY - Date.now();

  if (difference <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      birthdayStarted: true,
    };
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
    birthdayStarted: false,
  };
}

function BirthdayCountdown() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="countdown-section">
      <p className="eyebrow">A SPECIAL DAY FOR SOMEONE SPECIAL</p>

      {timeLeft.birthdayStarted ? (
        <>
          <h2>Happy Birthday, Enate! 🎂</h2>
          <p className="countdown-message">
            Today is your day. May it be filled with love and happiness! 💗
          </p>
        </>
      ) : (
        <>
          <h2>Counting Down to Your Birthday 💕</h2>

          <p className="countdown-message">
            Every second brings us closer to your special day.
          </p>

          <div className="countdown-grid">
            <div className="countdown-box">
              <strong>{timeLeft.days}</strong>
              <span>Days</span>
            </div>

            <div className="countdown-box">
              <strong>{String(timeLeft.hours).padStart(2, "0")}</strong>
              <span>Hours</span>
            </div>

            <div className="countdown-box">
              <strong>{String(timeLeft.minutes).padStart(2, "0")}</strong>
              <span>Minutes</span>
            </div>

            <div className="countdown-box">
              <strong>{String(timeLeft.seconds).padStart(2, "0")}</strong>
              <span>Seconds</span>
            </div>
          </div>
        </>
      )}
    </section>
  );
}

export default BirthdayCountdown;
