import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">

        📖 AI Story World Generator

      </div>

      <ul className="nav-links">

        <li>
            <a href="#home">Home</a>
        </li>

        <li>
          <a href="#features">Features</a>
        </li>

        <li>
          <a href="#about">About</a>
        </li>

        <li>
          <a href="#contact">Contact</a>
        </li>

      </ul>

      <Link className="login-btn" to="/login">

        Login

      </Link>

    </nav>
  );
}

export default Navbar;