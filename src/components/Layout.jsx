import React, { useState, useEffect } from "react";
import { Link, Outlet, useNavigate, useLocation } from "react-router-dom";
import { logout, getCurrentUser } from "../services/authService";
import "./ExamPortal.css";

const Layout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem("token"));
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userRole = localStorage.getItem("userRole");
    if (token) {
      setIsAuthenticated(true);
      // Get user info - you might want to call an API here
      setUser({
        name: localStorage.getItem("userName") || "Prakash",
        role: userRole || "ADMIN"
      });
    }
  }, []);

  const handleLogout = () => {
    logout();
    setIsAuthenticated(false);
    setUser(null);
    navigate("/login");
  };

  const sidebarItems = [
    { path: "/app/profile", icon: "👤", label: "Profile" },
    { path: "/app/categories", icon: "📁", label: "Categories" },
    { path: "/app/quizzes", icon: "📝", label: "Quizzes" },
    { path: "/app/questions", icon: "❓", label: "Questions" },
    { path: "/app/results", icon: "📊", label: "Results" }
  ];

  if (!isAuthenticated) {
    return <Outlet />;
  }

  return (
    <div className="exam-portal-layout">
      {/* Header */}
      <header className="exam-header">
        <div className="exam-header-left">
          <button className="sidebar-toggle">☰</button>
          <h1>Exam-Portal</h1>
        </div>
        <div className="exam-header-right">
          <span className="user-name">{user?.name}</span>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>
      </header>

      {/* Sidebar */}
      <aside className="exam-sidebar">
        <nav className="sidebar-nav">
          {sidebarItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`sidebar-item ${location.pathname === item.path ? 'active' : ''}`}
            >
              <span className="sidebar-icon">{item.icon}</span>
              <span className="sidebar-label">{item.label}</span>
            </Link>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="exam-main">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
