import { Link } from "react-router-dom";

function Footer() {

  return (

    <footer className="footer">

      <div>

        <h2>

          📖 AI Story World Generator

        </h2>

        <p>

          Create imaginative worlds
          powered by Artificial Intelligence.

        </p>

      </div>

      <div className="footer-links">

        <Link to="/">Home</Link>

        <Link to="/login">Login</Link>

        <Link to="/signup">Signup</Link>

      </div>

      <p className="copyright">

        © 2026 AI Story World Generator

      </p>

    </footer>

  );

}

export default Footer;