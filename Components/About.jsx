import React from "react";
import "./About.css";

const About = () => {
  return (
    <div className="about">
      <div className="about-container">

        <div className="about-header">
          <h1>About BudgetPal</h1>
          <p>Your personal finance companion, simple and modern.</p>
        </div>

        <div className="about-intro">
          <div className="about-avatar">

            <img src="/LearnLogo.png" alt="BudgetPal Logo" />
          </div>
          <div className="about-content">
            <p>
              BudgetPal is a smart and modern personal finance companion designed to help you stay in control of your money.
              Whether you want to manage your expenses, track income, set financial goals, or simply understand your spending
              habits — BudgetPal brings everything together in one clean and user-friendly dashboard.
            </p>
          </div>
        </div>

        <h2>Key Features</h2>
        <div className="about-cards">
          <div className="about-card">
            <h3>Expense & Income Tracking</h3>
            <p>Record, categorize, and monitor every transaction to get a clear picture of where your money comes from and where it goes.</p>
          </div>
          <div className="about-card">
            <h3>Smart Budget Planning</h3>
            <p>Create category-based monthly budgets and receive alerts when you're close to overspending.</p>
          </div>
          <div className="about-card">
            <h3>Visual Analytics</h3>
            <p>View your spending patterns through interactive charts, graphs, and monthly summaries.</p>
          </div>
          <div className="about-card">
            <h3>Goal Management</h3>
            <p>Set savings goals and track your progress over time with motivational insights.</p>
          </div>
          <div className="about-card">
            <h3>Secure LocalStorage System</h3>
            <p>Your data stays on your device — private, secure, and always accessible.</p>
          </div>
        </div>

        <h2>Why Choose BudgetPal?</h2>
        <p>
          BudgetPal focuses on simplicity and clarity. Instead of overwhelming you with complex tools, it gives you a smooth experience
          where you can focus on what truly matters — improving your financial habits. It’s designed for students, families, professionals,
          and anyone who wants stress-free money management.
        </p>

        <h2>Our Mission</h2>
        <p>
          Our mission is to help individuals build better financial discipline through simple, accessible, and effective tools.
          We aim to make financial awareness easy for everyone — no jargon, no complications, just pure simplicity.
        </p>

        <h2>Coming Soon</h2>
        <div className="about-cards">
          <div className="about-card">
            <h3>Cloud backup & multi-device sync</h3>
          </div>
          <div className="about-card">
            <h3>AI-powered spending suggestions</h3>
          </div>
          <div className="about-card">
            <h3>Export reports to PDF and Excel</h3>
          </div>
          <div className="about-card">
            <h3>Custom categories & color themes</h3>
          </div>
        </div>


        <h2>Contact Us</h2>
        <p>
          Have questions or feedback? We'd love to hear from you! Reach out anytime at
          <strong> contact@budgetpal.com</strong>.
        </p>
        <div className="contact-cta">
          <button className="btn btn-primary">Email Us</button>
          <button className="btn btn-ghost">Support Center</button>
        </div>
      </div>
    </div>
  );
};

export default About;
