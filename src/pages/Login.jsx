import "../styles/login.css";
import { Link } from "react-router-dom";

function Login() {
  return (
    <div className="login-page">

      <div className="login-card">

        <h1>📖 AI Story World Generator</h1>

        <h2>Welcome Back 👋</h2>

        <p>
          Continue creating magical stories with AI.
        </p>

        <form>

          <label>Email</label>

          <input
            type="email"
            placeholder="Enter your email"
          />

          <label>Password</label>

          <input
            type="password"
            placeholder="Enter your password"
          />

          <div className="login-options">

            <label>

              <input type="checkbox"/>

              Remember Me

            </label>

            <a href="#">Forgot Password?</a>

          </div>

          <button>

            Login

          </button>

        </form>

        <div className="divider">

          OR

        </div>

        <button className="google-btn">

          Continue with Google

        </button>

        <p className="signup-text">

          Don't have an account?

          <Link to="/signup">

            Sign Up

          </Link>

        </p>

      </div>

    </div>
  );
}

export default Login;