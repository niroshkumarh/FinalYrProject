import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

const Login: React.FC = () => {
  const { login, setUser } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  const [errors, setErrors] = useState<{[key: string]: string}>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsLoading(true);
    
    // Test credentials for development
    const testCredentials = {
      'student@test.com': { password: 'password123', role: 'student', name: 'John Student', email: 'student@test.com' },
      'faculty@test.com': { password: 'password123', role: 'faculty', name: 'Dr. Smith', email: 'faculty@test.com' },
      'admin@test.com': { password: 'password123', role: 'admin', name: 'Admin User', email: 'admin@test.com' }
    };
    
    const testUser = testCredentials[formData.email as keyof typeof testCredentials];
    
    if (testUser && testUser.password === formData.password) {
      // Simulate successful login
      setTimeout(() => {
        // Set user in AuthContext
        setUser({
          id: 1,
          name: testUser.name,
          email: testUser.email,
          role: testUser.role,
          department: testUser.role === 'faculty' ? 'Computer Science' : undefined,
          student_id: testUser.role === 'student' ? 'STU001' : undefined,
          faculty_id: testUser.role === 'faculty' ? 'FAC001' : undefined,
          roles: [testUser.role]
        });
        
        // Store token in localStorage
        localStorage.setItem('auth_token', 'test-token-' + testUser.role);
        
        setIsLoading(false);
        
        // Redirect to appropriate dashboard
        if (testUser.role === 'faculty') {
          window.location.href = '/faculty/dashboard';
        } else if (testUser.role === 'student') {
          window.location.href = '/dashboard';
        } else if (testUser.role === 'admin') {
          window.location.href = '/admin';
        }
      }, 1000);
    } else {
      // Simulate failed login
      setTimeout(() => {
        setErrors({ general: 'Invalid email or password. Please try again.' });
        setIsLoading(false);
      }, 1000);
    }
  };

  const handleMicrosoftLogin = async () => {
    setIsLoading(true);
    try {
      await login();
    } catch (error) {
      setErrors({ general: 'Microsoft login failed. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-gradient-primary">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-sm-10 col-md-8 col-lg-5 col-xl-4">
            {/* Logo and Header */}
            <div className="text-center mb-4">
              <div className="d-inline-flex align-items-center justify-content-center bg-white bg-opacity-25 rounded-circle shadow mb-3" style={{width: '64px', height: '64px'}}>
                <i className="bi bi-mortarboard-fill text-white fs-2"></i>
              </div>
              <h1 className="h3 fw-bold text-white mb-1">Final Year Project</h1>
              <p className="text-white-50 mb-0">Management System</p>
            </div>

            {/* Login Card */}
            <div className="card shadow-lg border-0 rounded-4">
              <div className="card-body p-4 p-md-5">
                {/* Error Message */}
                {errors.general && (
                  <div className="alert alert-danger d-flex align-items-center mb-4" role="alert">
                    <i className="bi bi-exclamation-circle me-2"></i>
                    <span className="small">{errors.general}</span>
                  </div>
                )}

                {/* Microsoft SSO Button */}
                <button
                  onClick={handleMicrosoftLogin}
                  disabled={isLoading}
                  className="btn btn-primary w-100 py-3 mb-3 d-flex align-items-center justify-content-center gap-2 fs-5 fw-semibold"
                >
                  {isLoading ? (
                    <div className="spinner-border spinner-border-sm me-2" role="status">
                      <span className="visually-hidden">Loading...</span>
                    </div>
                  ) : (
                    <i className="bi bi-microsoft me-2"></i>
                  )}
                  Continue with Microsoft
                </button>

                {/* Divider */}
                <div className="d-flex align-items-center my-3">
                  <hr className="flex-grow-1" />
                  <span className="mx-2 text-muted small">or sign in with email</span>
                  <hr className="flex-grow-1" />
                </div>

                {/* Email/Password Form */}
                <form onSubmit={handleSubmit}>
                  {/* Email Field */}
                  <div className="mb-3">
                    <label htmlFor="email" className="form-label fw-medium">Email Address</label>
                    <div className="input-group input-group-lg">
                      <span className="input-group-text bg-light border-end-0">
                        <i className="bi bi-envelope text-secondary"></i>
                      </span>
                      <input
                        type="email"
                        className={`form-control bg-light border-start-0 ${errors.email ? 'is-invalid' : ''}`}
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="Enter your email"
                        disabled={isLoading}
                        autoComplete="username"
                      />
                      {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                    </div>
                  </div>

                  {/* Password Field */}
                  <div className="mb-3">
                    <label htmlFor="password" className="form-label fw-medium">Password</label>
                    <div className="input-group input-group-lg">
                      <span className="input-group-text bg-light border-end-0">
                        <i className="bi bi-lock text-secondary"></i>
                      </span>
                      <input
                        type={showPassword ? 'text' : 'password'}
                        className={`form-control bg-light border-start-0 ${errors.password ? 'is-invalid' : ''}`}
                        id="password"
                        name="password"
                        value={formData.password}
                        onChange={handleInputChange}
                        placeholder="Enter your password"
                        disabled={isLoading}
                        autoComplete="current-password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="btn btn-outline-secondary border-start-0"
                        tabIndex={-1}
                        disabled={isLoading}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                      >
                        <i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'}`}></i>
                      </button>
                      {errors.password && <div className="invalid-feedback">{errors.password}</div>}
                    </div>
                  </div>

                  {/* Remember Me & Forgot Password */}
                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <div className="form-check">
                      <input
                        type="checkbox"
                        className="form-check-input"
                        id="rememberMe"
                        name="rememberMe"
                        checked={formData.rememberMe}
                        onChange={handleInputChange}
                        disabled={isLoading}
                      />
                      <label className="form-check-label small" htmlFor="rememberMe">
                        Remember me
                      </label>
                    </div>
                    <button
                      type="button"
                      className="btn btn-link btn-sm text-decoration-none p-0"
                      disabled={isLoading}
                    >
                      Forgot password?
                    </button>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="btn btn-success btn-lg w-100 mb-3 fw-semibold fs-5"
                  >
                    {isLoading ? (
                      <div className="d-flex align-items-center justify-content-center">
                        <div className="spinner-border spinner-border-sm me-2" role="status">
                          <span className="visually-hidden">Loading...</span>
                        </div>
                        <span>Signing in...</span>
                      </div>
                    ) : (
                      'Sign In'
                    )}
                  </button>
                </form>

                {/* Sign Up Link */}
                <div className="text-center mt-2">
                  <p className="text-muted small mb-0">
                    Don't have an account?{' '}
                    <button
                      type="button"
                      className="btn btn-link btn-sm text-decoration-none p-0"
                      disabled={isLoading}
                    >
                      Contact your administrator
                    </button>
                  </p>
                </div>
              </div>
            </div>

            {/* Features Section */}
            <div className="row g-3 mt-4 justify-content-center">
              <div className="col-12 col-sm-4">
                <div className="card border-0 shadow-sm text-center p-3 h-100 bg-white">
                  <div className="bg-success bg-opacity-25 rounded-3 d-inline-flex align-items-center justify-content-center mb-2" style={{width: '32px', height: '32px'}}>
                    <i className="bi bi-shield-check text-success"></i>
                  </div>
                  <h6 className="text-dark small mb-1">Secure Access</h6>
                  <p className="text-secondary small mb-0">Enterprise-grade security</p>
                </div>
              </div>
              <div className="col-12 col-sm-4">
                <div className="card border-0 shadow-sm text-center p-3 h-100 bg-white">
                  <div className="bg-primary bg-opacity-25 rounded-3 d-inline-flex align-items-center justify-content-center mb-2" style={{width: '32px', height: '32px'}}>
                    <i className="bi bi-mortarboard text-primary"></i>
                  </div>
                  <h6 className="text-dark small mb-1">Academic Focus</h6>
                  <p className="text-secondary small mb-0">Built for education</p>
                </div>
              </div>
              <div className="col-12 col-sm-4">
                <div className="card border-0 shadow-sm text-center p-3 h-100 bg-white">
                  <div className="bg-info bg-opacity-25 rounded-3 d-inline-flex align-items-center justify-content-center mb-2" style={{width: '32px', height: '32px'}}>
                    <i className="bi bi-people text-info"></i>
                  </div>
                  <h6 className="text-dark small mb-1">Easy Collaboration</h6>
                  <p className="text-secondary small mb-0">Team-based workflow</p>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="text-center mt-4 mb-2">
              <p className="text-white-50 small mb-0">
                By signing in, you agree to our{' '}
                <button className="btn btn-link btn-sm text-decoration-none p-0 text-white">Terms of Service</button>
                {' '}and{' '}
                <button className="btn btn-link btn-sm text-decoration-none p-0 text-white">Privacy Policy</button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login; 