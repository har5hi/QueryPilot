import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";
import {
  FaRobot,
  FaEnvelope,
  FaLock,
  FaArrowRight,
} from "react-icons/fa";
import "./Login.css";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await loginUser({
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);

      alert("Login Successful!");
      navigate("/dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Login Failed");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-left">
        <div className="logo-circle">
          <FaRobot />
        </div>

        <h1>QueryPilot</h1>

        <h3>AI-Powered SQL Assistant</h3>

        <p>
          Convert plain English into SQL, manage databases, and explore your
          data with the power of AI.
        </p>
      </div>

      <div className="auth-card">

        <h2>Welcome Back 👋</h2>

        <p>Login to continue using QueryPilot.</p>

        <form onSubmit={handleLogin}>

          <div className="input-box">
            <FaEnvelope className="input-icon" />

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-box">
            <FaLock className="input-icon"/>

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
              required
            />
          </div>

          <button className="auth-btn">

            Login

            <FaArrowRight />

          </button>

        </form>

        <div className="bottom-link">

          Don't have an account?

          <span onClick={()=>navigate("/register")}>

            Create Account

          </span>

        </div>

      </div>
    </div>
  );
}