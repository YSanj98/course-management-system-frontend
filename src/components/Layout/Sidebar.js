import React from "react";
import { Nav, Card } from "react-bootstrap";
import { Link, useLocation } from "react-router-dom";
import {
  FaTachometerAlt,
  FaBook,
  FaUsers,
  FaClipboardList,
  FaGraduationCap,
} from "react-icons/fa";
import "./Sidebar.css";

const Sidebar = () => {
  const location = useLocation();

  const navItems = [
    {
      path: "/",
      label: "Dashboard",
      icon: FaTachometerAlt,
      description: "Overview & Analytics",
    },
    {
      path: "/courses",
      label: "Courses",
      icon: FaBook,
      description: "Manage Course Catalog",
    },
    {
      path: "/students",
      label: "Students",
      icon: FaUsers,
      description: "Student Records",
    },
    {
      path: "/registrations",
      label: "Registrations",
      icon: FaClipboardList,
      description: "Course Enrollments",
    },
  ];

  return (
    <div className="sidebar">
      {/* Sidebar Header */}
      <div className="sidebar-header">
        <div className="header-content">
          <div className="logo-section">
            <div className="logo-icon">
              <FaGraduationCap />
            </div>
            <div className="logo-text">
              <h3>University CMS</h3>
              <span>Management System</span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <div className="sidebar-nav">
        <nav className="nav-menu">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`nav-item ${isActive ? "active" : ""}`}
              >
                <div className="nav-icon">
                  <Icon />
                </div>
                <div className="nav-content">
                  <span className="nav-label">{item.label}</span>
                  <span className="nav-description">{item.description}</span>
                </div>
                {isActive && <div className="active-indicator" />}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Sidebar Footer */}
      <div className="sidebar-footer">
        <div className="footer-content">
          <div className="system-info">
            <div className="info-item">
              <span className="info-label">Version</span>
              <span className="info-value">v2.1.0</span>
            </div>
            <div className="info-item">
              <span className="info-label">Status</span>
              <span className="status-indicator online">
                <span className="status-dot"></span>
                Online
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
