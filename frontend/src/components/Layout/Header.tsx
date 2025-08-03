import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const studentNavigation = [
    { name: 'Dashboard', href: '/dashboard', icon: 'bi-house' },
    { name: 'Problem Statements', href: '/problems', icon: 'bi-file-earmark-text' },
    { name: 'Teams', href: '/teams', icon: 'bi-people' },
    { name: 'My Ideas', href: '/ideas', icon: 'bi-lightbulb' },
    { name: 'Submissions', href: '/submissions', icon: 'bi-upload' },
  ];

  const facultyNavigation = [
    { name: 'Faculty Dashboard', href: '/faculty/dashboard', icon: 'bi-speedometer2' },
    { name: 'Create Problem', href: '/faculty/problems/create', icon: 'bi-plus-circle' },
    { name: 'Manage Students', href: '/faculty/students', icon: 'bi-person-lines-fill' },
    { name: 'Review Submissions', href: '/faculty/submissions', icon: 'bi-clipboard-check' },
  ];

  const adminNavigation = [
    { name: 'Admin Dashboard', href: '/admin', icon: 'bi-gear' },
    { name: 'User Management', href: '/admin/users', icon: 'bi-people-fill' },
    { name: 'Department Management', href: '/admin/departments', icon: 'bi-building' },
    { name: 'System Reports', href: '/admin/reports', icon: 'bi-graph-up' },
  ];

  const getNavigationItems = () => {
    if (!user) return studentNavigation;

    if (user.role === 'admin') {
      return [...studentNavigation, ...adminNavigation];
    } else if (user.role === 'faculty') {
      return [...studentNavigation, ...facultyNavigation];
    }

    return studentNavigation;
  };

  const isActive = (href: string) => {
    return location.pathname === href || location.pathname.startsWith(href + '/');
  };

  const getRoleDisplayName = () => {
    if (!user) return '';
    switch (user.role) {
      case 'admin': return 'Administrator';
      case 'faculty': return 'Faculty Member';
      case 'student': return 'Student';
      default: return user.role;
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-gradient-primary shadow-sm sticky-top">
      <div className="container-fluid">
        {/* Logo and Brand */}
        <Link className="navbar-brand d-flex align-items-center" to="/">
          <div className="bg-white bg-opacity-25 rounded-circle p-2 me-3">
            <i className="bi bi-mortarboard-fill text-white fs-4"></i>
          </div>
          <div>
            <span className="fw-bold fs-4 text-white">Final Year Project</span>
            <p className="mb-0 text-white-50 small">Management System</p>
          </div>
        </Link>

        {/* Mobile Toggle Button */}
        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-controls="navbarNav"
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navigation Items */}
        <div className={`collapse navbar-collapse ${mobileMenuOpen ? 'show' : ''}`} id="navbarNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            {/* Main Navigation */}
            <li className="nav-item">
              <Link
                className={`nav-link ${isActive('/dashboard') ? 'active fw-semibold' : ''}`}
                to="/dashboard"
                onClick={() => setMobileMenuOpen(false)}
              >
                <i className="bi bi-house me-1"></i>Dashboard
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className={`nav-link ${isActive('/problems') ? 'active fw-semibold' : ''}`}
                to="/problems"
                onClick={() => setMobileMenuOpen(false)}
              >
                <i className="bi bi-file-earmark-text me-1"></i>Problem Statements
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className={`nav-link ${isActive('/teams') ? 'active fw-semibold' : ''}`}
                to="/teams"
                onClick={() => setMobileMenuOpen(false)}
              >
                <i className="bi bi-people me-1"></i>Teams
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className={`nav-link ${isActive('/ideas') ? 'active fw-semibold' : ''}`}
                to="/ideas"
                onClick={() => setMobileMenuOpen(false)}
              >
                <i className="bi bi-lightbulb me-1"></i>My Ideas
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className={`nav-link ${isActive('/submissions') ? 'active fw-semibold' : ''}`}
                to="/submissions"
                onClick={() => setMobileMenuOpen(false)}
              >
                <i className="bi bi-upload me-1"></i>Submissions
              </Link>
            </li>

            {/* Faculty Navigation Dropdown */}
            {user && (user.role === 'faculty' || user.role === 'admin') && (
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <i className="bi bi-person-workspace me-1"></i>Faculty
                </a>
                <ul className="dropdown-menu">
                  <li>
                    <Link className="dropdown-item" to="/faculty/dashboard">
                      <i className="bi bi-speedometer2 me-2"></i>Faculty Dashboard
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/faculty/problems/create">
                      <i className="bi bi-plus-circle me-2"></i>Create Problem
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/faculty/students">
                      <i className="bi bi-person-lines-fill me-2"></i>Manage Students
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/faculty/submissions">
                      <i className="bi bi-clipboard-check me-2"></i>Review Submissions
                    </Link>
                  </li>
                </ul>
              </li>
            )}

            {/* Admin Navigation Dropdown */}
            {user && user.role === 'admin' && (
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <i className="bi bi-gear me-1"></i>Admin
                </a>
                <ul className="dropdown-menu">
                  <li>
                    <Link className="dropdown-item" to="/admin">
                      <i className="bi bi-gear me-2"></i>Admin Dashboard
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/admin/users">
                      <i className="bi bi-people-fill me-2"></i>User Management
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/admin/departments">
                      <i className="bi bi-building me-2"></i>Department Management
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/admin/reports">
                      <i className="bi bi-graph-up me-2"></i>System Reports
                    </Link>
                  </li>
                </ul>
              </li>
            )}
          </ul>

          {/* User Menu */}
          <div className="d-flex align-items-center">
            {/* Notifications */}
            <button className="btn btn-link text-white position-relative me-3">
              <i className="bi bi-bell fs-5"></i>
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                3
              </span>
            </button>

            {/* User Dropdown */}
            {user && (
              <div className="dropdown">
                <button
                  className="btn btn-outline-light dropdown-toggle d-flex align-items-center"
                  type="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <div className="bg-white bg-opacity-25 rounded-circle p-2 me-2">
                    <i className="bi bi-person-circle text-white"></i>
                  </div>
                  <div className="d-none d-sm-block text-start">
                    <div className="text-white fw-semibold">{user.name}</div>
                    <div className="text-white-50 small">{getRoleDisplayName()}</div>
                  </div>
                </button>
                <ul className="dropdown-menu dropdown-menu-end">
                  <li>
                    <div className="dropdown-header">
                      <div className="fw-semibold">{user.name}</div>
                      <div className="small text-muted">{user.email}</div>
                    </div>
                  </li>
                  <li><hr className="dropdown-divider" /></li>
                  <li>
                    <a className="dropdown-item" href="/profile">
                      <i className="bi bi-person me-2"></i>Profile
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="/settings">
                      <i className="bi bi-gear me-2"></i>Settings
                    </a>
                  </li>
                  <li><hr className="dropdown-divider" /></li>
                  <li>
                    <button 
                      className="dropdown-item text-danger" 
                      onClick={logout}
                    >
                      <i className="bi bi-box-arrow-right me-2"></i>Logout
                    </button>
                  </li>
                </ul>
              </div>
            )}

            {/* Login Button for non-authenticated users */}
            {!user && (
              <Link
                to="/login"
                className="btn btn-light ms-3"
              >
                <i className="bi bi-box-arrow-in-right me-2"></i>Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header; 