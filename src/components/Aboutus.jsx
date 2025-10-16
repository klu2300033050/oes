import React from 'react';
import '../components/style.css';
import { Link, Outlet } from "react-router-dom";

const AboutUs = () => {
  return (
    <div className="about-container">
      <h2>About Our Online Examination System</h2>
      <p>
        Welcome to our comprehensive Online Examination System! We provide a modern, secure, and user-friendly platform 
        for conducting online exams, assessments, and evaluations. Our system supports both students and teachers with 
        advanced features for exam management, real-time monitoring, and detailed analytics.
      </p>

      <div className="about-grid">
        <div className="about-item">        
          <h3>For Students</h3>
          <p>Take exams online with real-time timer, question navigation, and instant results. Access your exam history and performance analytics.</p>
        </div>

        <div className="about-item">
          <h3>For Teachers</h3>
          <p>Create and manage exams easily. Monitor student performance, generate reports, and track progress with detailed analytics.</p>
        </div>
        
        <div className="about-item">
          <h3>Secure & Reliable</h3>
          <p>Our platform ensures exam integrity with secure authentication, time-bound sessions, and comprehensive result tracking.</p>
        </div>
        
        <div className="about-item">
          <h3>User-Friendly</h3>
          <p>Intuitive interface designed for ease of use. Both students and teachers can navigate the system effortlessly.</p>
        </div>
      </div>

      <div className="features-section">
        <h3>Key Features</h3>
        <ul className="features-list">
          <li>Multiple Choice Questions (MCQ) support</li>
          <li>Real-time exam timer and countdown</li>
          <li>Question navigation and review</li>
          <li>Instant result calculation and feedback</li>
          <li>Exam enrollment and management</li>
          <li>Performance analytics and reporting</li>
          <li>Role-based access control (Student/Teacher)</li>
          <li>Secure authentication and session management</li>
        </ul>
      </div>
    </div>
  );
};

export default AboutUs;