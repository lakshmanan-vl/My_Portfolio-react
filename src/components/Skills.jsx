import "../styles/Skills.css";

function Skills() {
  const skills = {
    frontend: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Bootstrap",
      "React.js",
      "Responsive Design",
    ],

    backend: [
      "Python",
      "Django",
      "Node.js",
      "REST API",
      "Authentication",
      "CRUD Operations",
    ],

    database: [
      "MongoDB",
      "MySQL",
    ],

    tools: [
      "Git",
      "GitHub",
      "VS Code",
      "Postman",
      "Vite",
      "Netlify",
      "Render",
    ],
  };

  return (
    <section id="Skills" className="skills-page">

      <div className="skills-banner">
        <span className="section-tag">
          My Skills
        </span>

        <h1>Technical Skills</h1>

        <p>
          Technologies and tools I use to build modern,
          scalable and responsive web applications.
        </p>
      </div>

      <div className="skills-container">

        <div className="skill-category">
          <h2>Frontend Development</h2>

          <div className="skill-list">
            {skills.frontend.map((skill, index) => (
              <span key={index}>{skill}</span>
            ))}
          </div>
        </div>

        <div className="skill-category">
          <h2>Backend Development</h2>

          <div className="skill-list">
            {skills.backend.map((skill, index) => (
              <span key={index}>{skill}</span>
            ))}
          </div>
        </div>

        <div className="skill-category">
          <h2>Database</h2>

          <div className="skill-list">
            {skills.database.map((skill, index) => (
              <span key={index}>{skill}</span>
            ))}
          </div>
        </div>

        <div className="skill-category">
          <h2>Tools & Platforms</h2>

          <div className="skill-list">
            {skills.tools.map((skill, index) => (
              <span key={index}>{skill}</span>
            ))}
          </div>
        </div>

      </div>

    </section>
  );
}

export default Skills;