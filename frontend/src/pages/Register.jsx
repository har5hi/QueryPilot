import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../services/authService";

import {
  FaRobot,
  FaUser,
  FaEnvelope,
  FaLock,
  FaArrowRight,
} from "react-icons/fa";

import "./Login.css";

export default function Register() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name:"",
    email:"",
    password:"",
  });

  const handleChange=(e)=>{

    setFormData({

      ...formData,

      [e.target.name]:e.target.value

    });

  };

  const handleRegister=async(e)=>{

    e.preventDefault();

    try{

      await registerUser(formData);

      alert("Registration Successful!");

      navigate("/");

    }

    catch(err){

      alert(err.response?.data?.message || "Registration Failed");

    }

  };

  return (

    <div className="auth-page">

      <div className="auth-left">

        <div className="logo-circle">

          <FaRobot/>

        </div>

        <h1>QueryPilot</h1>

        <h3>AI-Powered SQL Assistant</h3>

        <p>

          Create your account and start querying databases in natural language.

        </p>

      </div>

      <div className="auth-card">

        <h2>Create Account ✨</h2>

        <p>Join QueryPilot today.</p>

        <form onSubmit={handleRegister}>

          <div className="input-box">

            <FaUser className="input-icon"/>

            <input

              type="text"

              name="name"

              placeholder="Full Name"

              value={formData.name}

              onChange={handleChange}

              required

            />

          </div>

          <div className="input-box">

            <FaEnvelope className="input-icon"/>

            <input

              type="email"

              name="email"

              placeholder="Email"

              value={formData.email}

              onChange={handleChange}

              required

            />

          </div>

          <div className="input-box">

            <FaLock className="input-icon"/>

            <input

              type="password"

              name="password"

              placeholder="Password"

              value={formData.password}

              onChange={handleChange}

              required

            />

          </div>

          <button className="auth-btn">

            Register

            <FaArrowRight/>

          </button>

        </form>

        <div className="bottom-link">

          Already have an account?

          <span onClick={()=>navigate("/")}>

            Login

          </span>

        </div>

      </div>

    </div>

  );

}