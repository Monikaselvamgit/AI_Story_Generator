import "../styles/signup.css";
import { Link } from "react-router-dom";

function Signup() {
  return (
    <div className="signup-page">

      <div className="signup-card">

        <h1>📖 AI Story World Generator</h1>

        <h2>Create Your Account ✨</h2>

        <p>
          Start creating magical worlds with AI.
        </p>

        <form>

          <label>Full Name</label>

          <input
            type="text"
            placeholder="Enter your full name"
          />

          <label>Email</label>

          <input
            type="email"
            placeholder="Enter your email"
          />

          <label>Password</label>

          <input
            type="password"
            placeholder="Create a password"
          />

          <label>Confirm Password</label>

          <input
            type="password"
            placeholder="Confirm password"
          />

          <button>
            Create Account
          </button>

        </form>

        <div className="divider">
          OR
        </div>

        <button className="google-btn">
          Continue with Google
        </button>

        <p className="login-text">
          Already have an account?

          <Link to="/login">
            Login
          </Link>

        </p>

      </div>

    </div>
  );
}

export default Signup;