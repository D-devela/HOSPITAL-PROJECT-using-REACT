import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../IMAGES/download.svg";
function Navbar() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);

  const toggleTheme = () => {
    document.body.classList.toggle("dark");
    setDark(!dark);
  };

  return (
    <nav className="navbar">
      <h1 className="logo"><img src={logo} alt="" /></h1>

      <ul className={`nav-links ${open ? "open" : ""}`}>
        <Link to="/" onClick={() => setOpen(false)}>Home</Link>
        <Link to="/about" onClick={() => setOpen(false)}>About</Link>
        <Link to="/services" onClick={() => setOpen(false)}>Services</Link>
        <Link to="/doctors" onClick={() => setOpen(false)}>Doctors</Link>
        <Link to="/appointment" onClick={() => setOpen(false)}>Appointment</Link>
        <Link to="/contact" onClick={() => setOpen(false)}>Contact</Link>
      </ul>

      <div className="nav-actions">
        <button className="theme-btn" onClick={toggleTheme}>
          {dark ? "☀️" : "🌙"}
        </button>
        <button className="hamburger" onClick={() => setOpen(!open)}>
          ☰
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
