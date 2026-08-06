import React from "react";
import "../App.css"; //in react the css file overide
import { Link, useNavigate } from "react-router-dom";

export default function LandingPage() {
  const router = useNavigate();
  return (
    <div className="landingPageContainer">
      <nav>
        <div className="navHeader">
          <h2>Zoom Call</h2>
        </div>
        <div className="navList">
          <p
            onClick={() => {
              router("/kdwj25");
            }}
          >
            Join as Guest
          </p>
          <p
            onClick={() => {
              router("/auth");
            }}
          >
            Register
          </p>
          <div
            onClick={() => {
              router("/auth");
            }}
            role="button"
          >
            <p>Login</p>
          </div>
        </div>
      </nav>

      <div className="landingMainContainer">
        <div>
          <h1>
            <span style={{ color: "#FF9839" }}>Connect</span> with your loved
            Ones
          </h1>
          <p>Cover the distance by ZoomCall</p>
          <div role="button">
            <Link to={"/auth"} className="link">
              Get Started
            </Link>
          </div>
        </div>
        <div>
          <img src="/mobile.png" />
        </div>
      </div>
    </div>
  );
}
