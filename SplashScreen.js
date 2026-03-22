import React, { useEffect } from "react";
import "./SplashScreen.css";

const SplashScreen = ({ onFinish }) => {

  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 3000);

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="splash-container">
      <img src="/ProjPulse_AI_Logo.png" alt="ProjPulse AI Logo" className="logo"/>
    </div>
  );
};

export default SplashScreen;