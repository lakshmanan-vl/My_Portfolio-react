import projectsData from "../data/projectsData";
import "../styles/Projects.css";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

function Projects() {
  return (
    <section id="Projects" className="projects">

      <div className="projects-header">
        <span className="section-tag">My Work</span>

        <h1>Featured Projects</h1>

        <p>
          Explore some of my projects built using React.js,
          JavaScript, Python, Django, MongoDB, and modern
          web technologies.
        </p>
      </div>

      <div className="projects-container">

        {projectsData.map((project) => (
          <div className="project-card" key={project.id}>

            <div className="project-image">
              <img
                src={project.image}
                alt={project.title}
              />
            </div>

            <div className="project-content">

              <h2>{project.title}</h2>

              <p>{project.description}</p>

              <div className="tech-stack">
                {project.technologies.map((tech, index) => (
                  <span key={index}>
                    {tech}
                  </span>
                ))}
              </div>

              <div className="project-links">

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaGithub />
                  GitHub
                </a>

                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaExternalLinkAlt />
                  Live Demo
                </a>

              </div>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Projects;