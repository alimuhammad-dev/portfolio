import { useState } from "react";
import { profile } from "../data.js";
import EngineeringStack from "./EngineeringStack.jsx";
import Icon from "./Icon.jsx";

export default function Hero() {
  const [labOpen, setLabOpen] = useState(false);

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow hero-kicker">
          <span className="status-dot" aria-hidden="true" />
          Software Engineer <span className="kicker-divider" aria-hidden="true" /> Pakistan
        </p>
        <h1 id="hero-title">
          Ali Muhammad <em>Saeed<span>.</span></em>
        </h1>
        <p className="hero-description">
          I build React interfaces and Python APIs backed by PostgreSQL.
          I’m currently learning to integrate AI.
        </p>
        <div className="actions">
          <a className="button button-primary" href="#work">
            Explore my work <Icon name="arrowDown" size={17} />
          </a>
          <a className="button button-secondary" href={profile.github} target="_blank" rel="noopener">
            GitHub <Icon name="arrowUpRight" size={17} />
          </a>
        </div>
      </div>
      <div className="hero-lab" data-expanded={labOpen}>
        <button
          className="button button-secondary hero-lab-toggle"
          type="button"
          aria-expanded={labOpen}
          aria-controls="engineering-lab"
          onClick={() => setLabOpen((open) => !open)}
        >
          {labOpen ? "Hide Engineering Lab" : "Try the Engineering Lab"}
          <Icon name="chevron" size={18} />
        </button>
        <EngineeringStack />
      </div>
    </section>
  );
}
