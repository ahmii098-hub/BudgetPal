import React from "react";
import { useNavigate } from "react-router-dom";
import "./LandingPage.css";

const LandingPage = () => {
  const navigate = useNavigate();

  const goSignup = () => navigate("/signup");  // fixed naming
  const goLogin = () => navigate("/login");    // fixed naming
  const AboutUs = () => navigate("/about");

  return (
    <div className="landing-wrapper">
      <nav className="Logo-BudgetPal">
        <div className="logo-area">
          <img src="LearnLogo.png" alt="Logo" />
          <h1 className="logo-text">BudgetPal</h1>
        </div>

        <div className="landButtons">
          <button onClick={goLogin} className="log">LOGIN</button>
        </div>
      </nav>

      <section className="hero-section">
        <h2 className="hero-title">Smart Budgeting Starts Here</h2>
        <p className="hero-subtitle">
          Track expenses, manage your money, and achieve your financial goals with ease.
        </p>

        <div className="hero-buttons">
          <button className="primary-btn" onClick={goSignup}>Get Started</button>
          <button className="secondary-btn" onClick={AboutUs}>Learn More</button>
        </div>
      </section>

      <section className="features-section">
        <div className="feature-card">
          <h3>📊 Expense Tracking</h3>
          <p>Monitor where your money goes in real-time.</p>
        </div>

        <div className="feature-card">
          <h3>💰 Smart Saving</h3>
          <p>Set goals and let BudgetPal guide your spending.</p>
        </div>

        <div className="feature-card">
          <h3>📈 Monthly Reports</h3>
          <p>Visual charts to understand your financial habits.</p>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
