import "../styles/Home.css";

function Home() {
  return (
    <section id="Home" className="home">
      <div className="home-content">
        <span className="hero-tag">
          🚀 Available for Opportunities
        </span>

      <h1>
  <span>Lakshmanan V</span>
</h1> 

        <h2>Python Full Stack Developer</h2>

        <p>
          Passionate Python Full Stack Developer with experience
          in building responsive and scalable web applications
          using React.js, JavaScript, Python, Django and MongoDB.
          I love creating modern digital experiences that are
          fast, user-friendly and impactful.
        </p>

        <div className="hero-buttons">
          <a href="#lakshmananv31-2004@gmail.com" className="btn-primary">
            Hire Me
          </a>

          <a href="/public/Lakshmanan V Resume 2026.pdf" className="btn-secondary">
            Download Resume
          </a>
        </div>

        
      </div>

      <div className="home-img">
        <img
          src="/src/assets/images/profile2.png"
          alt="Lakshmanan V"
        />
      </div>
    </section>
  );
}

export default Home;