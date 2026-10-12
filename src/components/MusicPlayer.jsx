
import { useRef, useState } from "react";

function MusicPlayer() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [error, setError] = useState("");

  async function toggleMusic() {
    const audio = audioRef.current;

    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    try {
      setError("");
      await audio.play();
      setIsPlaying(true);
    } catch {
      setError(
        "Music could not play. Check that the MP3 file exists in public/music."
      );
    }
  }

  return (
    <section className="music-player">
      <div className="music-icon" aria-hidden="true">
        {isPlaying ? "🎶" : "🎵"}
      </div>

      <p className="eyebrow">tuhe le anchi new yene gibija new musica </p>

      <h2>enate</h2>

      <p className="music-description">
        minm binager minm bizefin gin wiste yalegnin fikir ligelist ayichilim
        afekrishalehu 💕
      </p>

      <audio
        ref={audioRef}
        src="/music/romantic-song.mp3"
        loop
        onEnded={() => setIsPlaying(false)}
        onPause={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
        onError={() => {
          setIsPlaying(false);
        }}
      />

      <button
        className="music-button"
        type="button"
        onClick={toggleMusic}
      >
        {isPlaying ? "⏸ Pause Music" : "▶ Play Music"}
      </button>

      {error && <p className="music-error">{error}</p>}
    </section>
  );
}

export default MusicPlayer;
