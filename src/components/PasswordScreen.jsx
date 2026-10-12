
import { useState } from "react";

function PasswordScreen({ onUnlock }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showHeart, setShowHeart] = useState(false);

  // Temporary password for learning and testing.
  const SECRET_PASSWORD = "abate";

  function handleSubmit(event) {
    event.preventDefault();

   if (password.trim().toLowerCase() === SECRET_PASSWORD.toLowerCase()) {
      setError("");
      setShowHeart(true);
    } else {
      setError(" siterign des milegnin sim tsafi");
      setShowHeart(false);
    }
  }

  return (
    <main className="password-page">
      <div className="password-card">
        <p className="eyebrow"></p>

        <div className="password-decoration" aria-hidden="true">
          ♡
        </div>

        <h1>yene mist</h1>

        <p className="password-description">
  siterign des milegnin sim tsafi
</p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="secret-password">
            siterign des milegnin sim tsafi
          </label>

          <input
            id="secret-password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Enter our secret phrase..."
            autoComplete="off"
          />

          <button className="unlock-button" type="submit">
            Unlock my surprise
          </button>
        </form>

        {error && (
          <p className="password-error" role="alert">
            {error}
          </p>
        )}

        {showHeart && (
          <div className="heart-reveal">
            <p>afekrishalehu 💕</p>

            <button
              className="heart-button"
              type="button"
              onClick={onUnlock}
              aria-label="Open your birthday surprise"
            >
              ♥
            </button>

            <p className="heart-hint">
              lib kirtsun nikiw
            </p>
          </div>
        )}
      </div>

      <footer>enate afekrishalehu</footer>
    </main>
  );
}

export default PasswordScreen;
