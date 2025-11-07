import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Auth.css";

const Signup = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();

    // Store new user in localStorage
    localStorage.setItem("user", JSON.stringify({ username, password }));
    localStorage.setItem("loggedIn", "true");

    navigate("/");
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h1>Create Account 🧘‍♀️</h1>
        <p>Sign up for your MindMirror journey</p>

        <form onSubmit={handleSignup}>
          <input
            type="text"
            placeholder="Choose a Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Create a Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Sign Up</button>
        </form>

        <p className="switch-text">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
