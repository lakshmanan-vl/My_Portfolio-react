import experienceData from "../data/experienceData";
import "../styles/Experience.css";

function Experience() {
  return (
    <section id="Experience" className="experience">

      <div className="experience-header">
        <span className="section-tag">
          Experience
        </span>

        <h1>Work Experience</h1>

        <p>
          My professional experience in Full Stack Web
          Development and software engineering projects.
        </p>
      </div>

      <div className="experience-container">

        {experienceData.map((exp) => (
          <div className="experience-card" key={exp.id}>

            <div className="experience-top">
              <span className="experience-date">
                {exp.duration}
              </span>
            </div>

            <h2>{exp.role}</h2>

            <h3>{exp.company}</h3>

            <p className="location">
              📍 {exp.location}
            </p>

            <p className="description">
              {exp.description}
            </p>

            <div className="responsibilities">
              <h4>Responsibilities</h4>

              <ul>
                {exp.responsibilities.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="tech-stack">
              <h4>Technologies</h4>

              <div className="tech-tags">
                {exp.technologies.map((tech, index) => (
                  <span key={index}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Experience;