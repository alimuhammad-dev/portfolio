import { useState } from "react";
import { profile } from "../data.js";
import EngineeringStack from "./EngineeringStack.jsx";
import Icon from "./Icon.jsx";
import ResumeLink from "./ResumeLink.jsx";

export default function Hero() {
  const [labOpen, setLabOpen] = useState(false);

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow hero-kicker">
          <span className="status-dot" aria-hidden="true" />
          Rawalpindi, Pakistan
        </p>
        <h1 id="hero-title">
          Ali Muhammad <em>Saeed<span>.</span></em>
        </h1>
        <p className="hero-role">Software Engineer | Forward Deployed Engineer Trainee</p>
        <p className="hero-description">
          I build full-stack applications and AI-powered tools that solve business problems. Currently training as a Forward Deployed Engineer at Edversity.
        </p>
        <p className="hero-tools">Python · FastAPI · React · PostgreSQL · Applied AI</p>
        <div className="actions">
          <a className="button button-primary" href="#work">
            Explore Projects <Icon name="arrowDown" size={17} />
          </a>
          <ResumeLink className="button button-secondary">Download Resume <Icon name="download" size={16} /></ResumeLink>
        </div>
        <div className="hero-links">
          <a href="#contact">Contact Me <Icon name="arrowDown" size={16} /></a>
          <a href={profile.github} target="_blank" rel="noopener">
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
