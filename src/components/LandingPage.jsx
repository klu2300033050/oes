import React from "react";
import { Link } from "react-router-dom";
import "./style.css";

const LandingPage = () => {
  return (
    <div className="landing-page">
      <div className="landing-hero">
        <h1>Welcome to Online Examination System</h1>
        <p className="hero-subtitle">
          A modern, secure platform for conducting online exams and assessments
        </p>
        
        <div className="auth-buttons">
          <Link to="/login" className="btn-primary btn-large">
            Login
          </Link>
          <Link to="/signup" className="btn-secondary btn-large">
            Sign Up
          </Link>
        </div>
      </div>

      <div className="features-section">
        <h2>Why Choose Our Platform?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🎓</div>
            <h3>For Students</h3>
            <ul>
              <li>Take exams with real-time timer</li>
              <li>Instant results and feedback</li>
              <li>Track your progress over time</li>
              <li>Easy question navigation</li>
            </ul>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">👨‍🏫</div>
            <h3>For Teachers</h3>
            <ul>
              <li>Create exams with multiple choice questions</li>
              <li>Monitor student performance</li>
              <li>Generate detailed reports</li>
              <li>Manage exam schedules</li>
            </ul>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3>Secure & Reliable</h3>
            <ul>
              <li>Secure authentication</li>
              <li>Time-bound exam sessions</li>
              <li>Comprehensive result tracking</li>
              <li>Responsive design</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="cta-section">
        <h2>Ready to Get Started?</h2>
        <p>Join thousands of students and teachers already using our platform</p>
        <div className="cta-buttons">
          <Link to="/signup" className="btn-primary btn-large">
            Sign Up as Student
          </Link>
          <Link to="/signup" className="btn-secondary btn-large">
            Sign Up as Teacher
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
