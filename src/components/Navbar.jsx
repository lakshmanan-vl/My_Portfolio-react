import "../styles/Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        Lakshmanan<span></span>
      </div>

      <ul className="nav-links">
        <li>
          <a href="#Home">Home</a>
        </li>

        <li>
          <a href="#About">About</a>
        </li>

        <li>
          <a href="#Skills">Skills</a>
        </li>

        <li>
          <a href="#Projects">Projects</a>
        </li>

        {/* <li>
          <a href="#Education">Education</a>
        </li> */}
        <li>
          <a href="#Experience">Experience</a>
        </li>

        <li>
          <a href="#Contact">Contact</a>
        </li>
      </ul>

      {/* <a href="/resume.pdf" className="resume-btn-nav">
        Resume
      </a> */}

    </nav>
  );
}

export default Navbar;