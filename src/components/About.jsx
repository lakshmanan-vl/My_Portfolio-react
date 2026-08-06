import "../styles/About.css";

function About() {
  return (
    <section id="About" className="about">

      <div className="about-image">
        <img
          src="/src/assets/images/pro3.png"
          alt="Lakshmanan V"
        />
      </div>

      <div className="about-content">

        <span className="section-tag">
          About Me
        </span>

        <h1>
          Python Full Stack Developer
        </h1>

        <p>
          Hello! I'm <strong>Lakshmanan V</strong>, a passionate
          Python Full Stack Developer with expertise in building
          responsive and scalable web applications using React.js,
          Python, Django, Node.js, Express.js, SQL,  MongoDB, JavaScript, HTML, and CSS.
        </p>

        <p>
          I enjoy transforming ideas into real-world applications,
          creating modern user interfaces, developing secure backend
          systems, and delivering high-quality software solutions.
        </p>

        <p>
          Currently focused on enhancing my skills in full stack
          development and contributing to innovative projects.
        </p>

        <div className="about-details">

          <div className="detail-card">
            <h3>Name</h3>
            <p>Lakshmanan V</p>
          </div>

          <div className="detail-card">
            <h3>Email</h3>
            <p>lakshmananv3102004@gmail.com</p>
          </div>

          <div className="detail-card">
            <h3>Location</h3>
            <p>Bengaluru, India</p>
          </div>

          <div className="detail-card">
            <h3>Role</h3>
            <p>Python Full Stack Developer</p>
          </div>

        </div>

        <a
          href="/resume.pdf"
          className="about-btn"
        >
          Download Resume
        </a>

      </div>

    </section>
  );
}

export default About;