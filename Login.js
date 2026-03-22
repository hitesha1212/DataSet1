import React from "react";
import "./Login.css";

// Firebase
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../firebase";

import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const handleGoogleLogin = async () => {
    try {
      provider.setCustomParameters({
        prompt: "select_account"
      });

      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      console.log("Login Success ✅", user);

      localStorage.setItem("user", JSON.stringify({
        name: user.displayName,
        email: user.email,
        photo: user.photoURL
      }));

      navigate("/dashboard");

    } catch (error) {
      console.error("Login Error ❌", error.message);
    }
  };

  return (
    <div className="login-page">

      <div className="login-card">

        {/* 🔥 SVG WAVE */}
        <div className="top-shape">
          <svg viewBox="0 0 500 150" preserveAspectRatio="none">
            <path
              d="M0,60 C150,120 350,0 500,60 L500,0 L0,0 Z"
              style={{ fill: "#ff7a3d" }}
            />
            <path
              d="M0,80 C150,140 350,20 500,80 L500,0 L0,0 Z"
              style={{ fill: "#fbb07a", opacity: 0.8 }}
            />
          </svg>
        </div>

        <div className="login-content">

          <img 
            src="/ProjPulse_AI_Logo.png"
            alt="ProjPulse AI"
            className="logo-big"
          />

          <p>Turn ideas into progress</p>

          {/* 🔥 GOOGLE BUTTON */}
          <button className="google-btn" onClick={handleGoogleLogin}>
            <img
              src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
              alt="google"
              className="google-icon"
            />
            Sign in with Google
          </button>

          {/* 🔥 FOOTER */}
          <p className="login-footer">
            By signing in, you agree to our <span>Terms of Service</span> & <span>Privacy Policy</span>
          </p>

        </div>

      </div>

    </div>
  );
}

export default Login;