import React from "react";
import { Link } from "react-router-dom";
import Hero from "../../assets/images/hero.jpg";
import "./Landing.css";
const Landing = () => {
  return (
    <div className="hero">
      <div className="intro-text">
        {/* Main title */}
        <h1 className="app-title">Task Management System</h1>
        <h1>
          <span className="tagline1">Organize work and life</span> <br />
          <span className="tagline2">finally.</span>
        </h1>
        <p>
          Keep track of your tasks and stay productive. <br />
          Add, update, and manage your to-dos all in one place.
        </p>
        <Link className="btn red" to="/register">
          Register Now!
        </Link>
        <Link className="btn blue" to="/login">
          Login
        </Link>
      </div>
      <div className="">
        <img src={Hero} alt="heroimage" width={"100%"} height={515} />
      </div>
    </div>
  );
};

export default Landing;
