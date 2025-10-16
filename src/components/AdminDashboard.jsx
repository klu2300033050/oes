import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './AdminStyles.css';

const AdminDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [currentUser, setCurrentUser] = useState({
    name: 'Prakash',
    role: 'ADMIN'
  });
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userRole');
    navigate('/login');
  };

  return (
    <div className="admin-container">
      {/* Header */}
      <div className="admin-header">
        <div className="admin-header-left">
          <button 
            className="sidebar-toggle"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            ☰
          </button>
          <h1>Exam-Portal</h1>
        </div>
        <div className="admin-header-right">
          <span className="admin-user-name">{currentUser.name}</span>
          <button className="admin-logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      <div className="admin-layout">
        {/* Sidebar */}
        <div className={`admin-sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
          <div className="sidebar-menu">
            <Link to="/admin/profile" className="sidebar-item">
              <span className="sidebar-icon">👤</span>
              {sidebarOpen && <span>Profile</span>}
            </Link>
            <Link to="/admin/report-card" className="sidebar-item">
              <span className="sidebar-icon">📊</span>
              {sidebarOpen && <span>Report Card</span>}
            </Link>
            <Link to="/admin/categories" className="sidebar-item">
              <span className="sidebar-icon">📁</span>
              {sidebarOpen && <span>Categories</span>}
            </Link>
            <Link to="/admin/quizzes" className="sidebar-item">
              <span className="sidebar-icon">📝</span>
              {sidebarOpen && <span>Quizzes</span>}
            </Link>
            <Link to="/admin/questions" className="sidebar-item">
              <span className="sidebar-icon">❓</span>
              {sidebarOpen && <span>Questions</span>}
            </Link>
            <Link to="/admin/programming" className="sidebar-item">
              <span className="sidebar-icon">💻</span>
              {sidebarOpen && <span>Programming</span>}
            </Link>
            <Link to="/admin/aptitude" className="sidebar-item">
              <span className="sidebar-icon">🧠</span>
              {sidebarOpen && <span>Aptitude</span>}
            </Link>
          </div>
        </div>

        {/* Main Content */}
        <div className="admin-main">
          <div className="admin-welcome">
            <h2>Welcome to Admin Dashboard</h2>
            <p>Manage your exam portal from here</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
