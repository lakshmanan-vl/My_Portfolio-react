import "../styles/Contact.css";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
} from "react-icons/fa";

function Contact() {
  return (
    <section id="Contact" className="contact">

      <div className="contact-header">
        <span className="section-tag">
          Contact Me
        </span>

        <h1>Let's Work Together</h1>

        <p>
          I'm open to internships, freelance projects,
          and full-time opportunities as a Python Full
          Stack Developer.
        </p>
      </div>

      <div className="contact-container">

        <div className="contact-info">

          <div className="contact-card">
            <FaEnvelope />
            <div>
              <h3>Email</h3>
              <p>lakshmananv3102004@gmail.com</p>
            </div>
          </div>

          <div className="contact-card">
            <FaPhone />
            <div>
              <h3>Phone</h3>
              <p>+91 XXXXX XXXXX</p>
            </div>
          </div>

          <div className="contact-card">
            <FaMapMarkerAlt />
            <div>
              <h3>Location</h3>
              <p>Bengaluru, India</p>
            </div>
          </div>

        </div>

        <form className="contact-form">

          <input
            type="text"
            placeholder="Your Name"
          />

          <input
            type="email"
            placeholder="Your Email"
          />

          <input
            type="text"
            placeholder="Subject"
          />

          <textarea
            rows="6"
            placeholder="Your Message"
          ></textarea>

          <button type="submit">
            Send Message
          </button>

        </form>

      </div>

      <div className="social-links">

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

    </section>
  );
}

export default Contact;