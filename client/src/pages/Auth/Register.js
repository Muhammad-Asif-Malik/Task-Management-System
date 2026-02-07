import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./AuthStyles.css";
import AuthServices from "../../Services/AuthServices";
import { toast } from "react-hot-toast";

const Register = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");

  const navigate = useNavigate();

  // frontend email regex: anything before @, at least 1 letter after @, ends with .com
  const emailRegex = /^[^@]+@[a-zA-Z]+\.com$/;

  const registerHandler = async (e) => {
    e.preventDefault();

    // Frontend validation (optional, improves UX)
    if (!username || !email || !password) {
      return toast.error("Please provide all fields");
    }

    if (!emailRegex.test(email)) {
      return toast.error("Please enter a valid email like example@domain.com");
    }

    if (password.length < 6) {
      return toast.error("Password must be at least 6 characters long");
    }

    try {
      const data = { email, password, username };
      const res = await AuthServices.registerUser(data);

      // Success message from backend
      toast.success(res?.data?.message || "User registered successfully");
      navigate("/login");
    } catch (err) {
      // Make sure we pass a string to toast.error
      const errorMsg =
        err?.response?.data?.message || err?.message || "Something went wrong";
      toast.error(errorMsg);
      console.log(err);
    }
  };

  return (
    <div className="form-container">
      <div className="form">
        <div className="mb-3">
          <i className="fa-solid fa-circle-user"></i>
        </div>
        <div className="mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Enter username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        <div className="mb-3">
          <input
            type="email"
            className="form-control"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="mb-3">
          <input
            type="password"
            className="form-control"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <div className="form-bottom">
          <p className="text-center">
            Already a user? <Link to="/login">Login</Link>
          </p>
          <button className="login-btn" onClick={registerHandler}>
            REGISTER
          </button>
        </div>
      </div>
    </div>
  );
};

export default Register;
