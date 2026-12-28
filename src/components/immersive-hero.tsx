import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Globe2,
  Microscope,
  Layers3,
  Pause,
  Play,
} from "lucide-react";

export function ImmersiveHero() {
  const [paused, setPaused] = useState(false);
  return (
    <section
      className="immersive-hero"
      data-paused={paused}
      aria-labelledby="alliance-hero-heading"
    >
      <div className="immersive-art" aria-hidden="true">
        <img
          className="immersive-scene scene-network"
          src="/visuals/alliance-network.webp"
          alt=""
          width={1672}
          height={941}
          fetchPriority="high"
          decoding="async"
        />
        <img
          className="immersive-scene scene-lab"
          src="/visuals/alliance-lab.webp"
          alt=""
          width={1672}
          height={941}
          fetchPriority="low"
          decoding="async"
        />
      </div>
      <div className="immersive-shade" aria-hidden="true" />
      <div className="container immersive-layout">
        <div className="immersive-copy">
          <p className="immersive-kicker">An international research and innovation network</p>
          <h1 id="alliance-hero-heading">
            Ideas without borders.
            <br />
            Innovation with purpose.
          </h1>
          <p className="immersive-intro">
            Connecting research, engineering and global collaboration to advance knowledge and turn
            innovation into meaningful solutions.
          </p>
          <div className="hero-actions">
            <Link to="/about" className="button orange">
              Discover the Alliance <ArrowUpRight size={18} />
            </Link>
            <Link to="/research" className="immersive-text-link">
              Explore our research <ArrowRight size={17} />
            </Link>
          </div>
        </div>
        <div className="immersive-bottom">
          <nav className="immersive-pathways" aria-label="Explore our areas of focus">
            <Link to="/research">
              <Microscope size={27} strokeWidth={1.5} />
              <span>Research &amp; innovation</span>
              <ArrowRight size={18} />
            </Link>
            <Link to="/programmes">
              <Layers3 size={27} strokeWidth={1.5} />
              <span>Knowledge exchange</span>
              <ArrowRight size={18} />
            </Link>
            <Link to="/network">
              <Globe2 size={27} strokeWidth={1.5} />
              <span>Global collaboration</span>
              <ArrowRight size={18} />
            </Link>
          </nav>
          <div className="immersive-controls">
            <a href="#discover" className="scroll-discover">
              Explore below <ChevronDown size={18} />
            </a>
            <button
              className="motion-control"
              type="button"
              onClick={() => setPaused(!paused)}
              aria-pressed={paused}
              aria-label={paused ? "Resume background animation" : "Pause background animation"}
            >
              {paused ? <Play size={16} /> : <Pause size={16} />}
              {paused ? "Resume motion" : "Pause motion"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
