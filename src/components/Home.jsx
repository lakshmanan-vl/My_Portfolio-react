import "../styles/Home.css";
import leoImage from "../assets/images/leo 2.png";

function Home() {
  return (
    <section id="Home" className="home">

      {/* Left Content */}
      <div className="home-content">

        <span className="hero-tag">
          🚀 Available for Opportunities
        </span>

        <h1>
          <span>Lakshmanan V</span>
        </h1>

        <h2>Python Full Stack Developer</h2>

        <p>
          Passionate Python Full Stack Developer with experience in
          building responsive and scalable web applications using
          React.js, JavaScript, Python, Django and MongoDB. I love
          creating modern digital experiences that are fast,
          user-friendly and impactful.
        </p>

        {/* Buttons */}
        <div className="hero-buttons">

          <a
            href="mailto:lakshmananv31-2004@gmail.com"
            className="btn-primary"
          >
            Hire Me
          </a>

          <a
            href="/Lakshmanan%20V%20Resume%202026.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            Download Resume
          </a>

        </div>

      </div>

      {/* Right Image */}
      <div className="home-img">

        <img
          src={leoImage}
          alt="Lakshmanan V"
        />

      </div>

    </section>
  );
}

export default Home;