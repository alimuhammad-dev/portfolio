import { profile, skills } from "../data.js";
import Icon from "./Icon.jsx";
import SectionHeading from "./SectionHeading.jsx";
import Tags from "./Tags.jsx";

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <SectionHeading id="about-title" label="About & skills">
        How I <em>build.</em>
      </SectionHeading>
      <div className="about-layout">
        <div className="about-copy">
          <p className="about-lead">I’m a BS Software Engineering graduate from SZABIST Islamabad.</p>
          <p>Across two internships, I turned Figma designs into responsive React applications and delivered production web features. At United Sol, I worked with a 12-developer team and shipped 11 pages for one website.</p>
          <p>I build backends with Python and FastAPI and model data with PostgreSQL and SQLModel. I’ve also integrated the Gemini API and tracked token usage.</p>
          <p>At Edversity, I’m studying retrieval-augmented generation as part of my Forward Deployed Engineer training. I’m interested in translating business requirements into software, from spotting duplicate items at checkout to scoping a procurement workflow.</p>
          <a className="text-link" href={profile.linkedin} target="_blank" rel="noopener">
            Connect on LinkedIn <Icon name="arrowUpRight" size={17} />
          </a>
        </div>
        <div id="skills" className="skills">
          {skills.map(({ title, status, items, icon }) => (
            <article key={title} className="skill-group">
              <span className="skill-icon"><Icon name={icon} size={19} /></span>
              <h3>{title}</h3>
              <p>{status}</p>
              <Tags items={items} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
