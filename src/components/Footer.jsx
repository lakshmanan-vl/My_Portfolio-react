import "../styles/Footer.css";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowUp,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-about">
          <h2>
            Lakshmanan<span>.</span>
          </h2>

          <p>
            Python Full Stack Developer passionate about
            building modern, scalable and user-friendly
            web applications using React.js, Python,
            Django and MongoDB.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>

          <a href="#Home">Home</a>
          <a href="#About">About</a>
          <a href="#Skills">Skills</a>
          <a href="#Projects">Projects</a>
          <a href="#Experience">Experience</a>
          {/* <a href="#Education">Education</a> */}
          <a href="#Contact">Contact</a>
        </div>

        <div className="footer-contact">
          <h3>Contact</h3>

          <p>📧 lakshmananv3102004@gmail.com</p>

          <p>📍 Bengaluru, India</p>

          <div className="footer-social">

            <a
              href="https://github.com/lakshmanan-vl"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub />
            </a>

            <a
              href="https://linkedin.com/in/your-linkedin"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin />
            </a>

            <a
              href="mailto:lakshmananv3102004@gmail.com"
            >
              <FaEnvelope />
            </a>

          </div>
        </div>

      </div>

      <div className="footer-bottom">

        <p>
          © 2026 Lakshmanan V. All Rights Reserved.
        </p>

        <a href="#Home" className="scroll-top">
          <FaArrowUp />
        </a>

      </div>

    </footer>
  );
}

export default Footer;