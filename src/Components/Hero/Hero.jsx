import "./Hero.css";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-content">

        <h1>
          Discover Music.
          <br />
          Share Moments.
          <br />
          Listen Together.
        </h1>

        <p>
          SanGit lets you stream your favorite music,
          build playlists, and enjoy real-time listening
          sessions with friends using Chordify.
        </p>

        <div className="hero-buttons">

          <Link to="/explore">
            <button className="primary-btn">
              Explore Music
            </button>
          </Link>

          <Link to="/chordify">
            <button className="secondary-btn">
              Start Chordify
            </button>
          </Link>

        </div>

      </div>

    </section>
  );
}

export default Hero;