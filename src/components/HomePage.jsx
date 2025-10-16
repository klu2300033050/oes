import React, { useState, useEffect } from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";
import { logout, getCurrentUser } from "../services/authService";
import { FaUserCircle } from "react-icons/fa";
import "./style.css";

const HomePage = () => {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem("token"));
  const [userRole, setUserRole] = useState(localStorage.getItem("userRole"));
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const handleStorageChange = () => {
      setIsAuthenticated(!!localStorage.getItem("token"));
      setUserRole(localStorage.getItem("userRole"));
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const handleLogout = () => {
    logout();
    setIsAuthenticated(false);
    setUserRole(null);
    setDropdownOpen(false);
    navigate("/login");
  };

  const toggleDropdown = () => {
    setDropdownOpen((prev) => !prev);
  };

  // Apply role-based theme class to container
  const roleClass = userRole === 'teacher' ? 'teacher-theme' : 'student-theme';

  return (
    <div className={`container ${roleClass}`}>
      {/* Header */}
      <div className="header">
        <h1>Online Examination System</h1>
        <div className="header-right">
          {isAuthenticated ? (
            <div className="profile-menu">
              <span className="user-role">{userRole?.toUpperCase()}</span>
              <FaUserCircle
                className="profile-icon"
                size={28}
                onClick={toggleDropdown}
              />
              {dropdownOpen && (
                <div className="dropdown">
                  <Link to="/app/dashboard" onClick={() => setDropdownOpen(false)}>Dashboard</Link>
                  {userRole === 'student' ? (
                    <>
                      <Link to="/app/enrolled-exams" onClick={() => setDropdownOpen(false)}>My Exams</Link>
                      <Link to="/app/results" onClick={() => setDropdownOpen(false)}>Results</Link>
                    </>
                  ) : (
                    <>
                      <Link to="/app/teacher-dashboard" onClick={() => setDropdownOpen(false)}>Teacher Panel</Link>
                      <Link to="/app/create-exam" onClick={() => setDropdownOpen(false)}>Create Exam</Link>
                    </>
                  )}
                  <button onClick={handleLogout}>Logout</button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link to="/login"><button>Login</button></Link>
              <Link to="/signup"><button>Sign Up</button></Link>
            </>
          )}
        </div>
      </div>

      {/* Sidebar */}
      <div className="sidebar">
        <ul>
          <li>
            <Link to="/app/about-us">About Us</Link>
          </li>
          {isAuthenticated ? (
            <>
              <li>
                <Link to="/app/dashboard">Dashboard</Link>
              </li>
              {userRole === 'student' ? (
                <>
                  <li>
                    <Link to="/app/available-exams">Available Exams</Link>
                  </li>
                  <li>
                    <Link to="/app/enrolled-exams">Enrolled Exams</Link>
                  </li>
                  <li>
                    <Link to="/app/results">My Results</Link>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <Link to="/app/teacher-dashboard">Teacher Dashboard</Link>
                  </li>
                  <li>
                    <Link to="/app/create-exam">Create Exam</Link>
                  </li>
                  <li>
                    <Link to="/app/manage-exams">Manage Exams</Link>
                  </li>
                </>
              )}
            </>
          ) : (
            <li>
              <Link to="/login">Login to Access Exams</Link>
            </li>
          )}
        </ul>
      </div>

      {/* Main Content */}
      <div className="main">
        <Outlet />
      </div>

      {/* Footer */}
      <div className="footer">@ copyright Online Examination System</div>
    </div>
  );
};

export default HomePage;
