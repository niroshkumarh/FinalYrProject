import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Layout from './components/Layout/Layout';
import Login from './pages/Login';
import StudentDashboard from './pages/Student/Dashboard';
import ProblemStatements from './pages/Student/ProblemStatements';
import MyIdeas from './pages/Student/MyIdeas';
import CreateIdea from './pages/Student/CreateIdea';
import Teams from './pages/Student/Teams';
import FacultyDashboard from './pages/Faculty/Dashboard';
import CreateProblem from './pages/Faculty/CreateProblem';
import ManageStudents from './pages/Faculty/ManageStudents';
import ReviewSubmissions from './pages/Faculty/ReviewSubmissions';
import AdminDashboard from './pages/Admin/Dashboard';

// Protected Route Component
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-center">
          <div className="loading-spinner mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

// Role-based Route Component
const RoleRoute: React.FC<{ 
  children: React.ReactNode; 
  allowedRoles: string[];
}> = ({ children, allowedRoles }) => {
  const { user } = useAuth();

  if (!user || !allowedRoles.includes(user.role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
};

const AppContent: React.FC = () => {
  const { user } = useAuth();

  const renderDashboard = () => {
    if (user?.role === 'student') {
      return <StudentDashboard />;
    } else if (user?.role === 'faculty') {
      return <FacultyDashboard />;
    } else if (user?.role === 'admin') {
      return <AdminDashboard />;
    }
    return <StudentDashboard />;
  };

  return (
    <Router>
      <div className="layout">
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          
          {/* Root route - redirect to login if not authenticated, dashboard if authenticated */}
          <Route path="/" element={
            user ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <Navigate to="/login" replace />
            )
          } />

          {/* Protected Routes */}
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Layout>
                {renderDashboard()}
              </Layout>
            </ProtectedRoute>
          } />

          <Route path="/problems" element={
            <ProtectedRoute>
              <Layout>
                <ProblemStatements />
              </Layout>
            </ProtectedRoute>
          } />

          {/* Student Ideas Routes */}
          <Route path="/ideas" element={
            <ProtectedRoute>
              <Layout>
                <MyIdeas />
              </Layout>
            </ProtectedRoute>
          } />

          <Route path="/ideas/create" element={
            <ProtectedRoute>
              <Layout>
                <CreateIdea />
              </Layout>
            </ProtectedRoute>
          } />

          {/* Teams Routes */}
          <Route path="/teams" element={
            <ProtectedRoute>
              <Layout>
                <Teams />
              </Layout>
            </ProtectedRoute>
          } />

          {/* Faculty Routes */}
          <Route path="/faculty/dashboard" element={
            <ProtectedRoute>
              <RoleRoute allowedRoles={['faculty', 'admin']}>
                <FacultyDashboard />
              </RoleRoute>
            </ProtectedRoute>
          } />

          <Route path="/faculty/problems/create" element={
            <ProtectedRoute>
              <RoleRoute allowedRoles={['faculty', 'admin']}>
                <Layout>
                  <CreateProblem />
                </Layout>
              </RoleRoute>
            </ProtectedRoute>
          } />

          <Route path="/faculty/students" element={
            <ProtectedRoute>
              <RoleRoute allowedRoles={['faculty', 'admin']}>
                <Layout>
                  <ManageStudents />
                </Layout>
              </RoleRoute>
            </ProtectedRoute>
          } />

          <Route path="/faculty/submissions" element={
            <ProtectedRoute>
              <RoleRoute allowedRoles={['faculty', 'admin']}>
                <Layout>
                  <ReviewSubmissions />
                </Layout>
              </RoleRoute>
            </ProtectedRoute>
          } />

          {/* Admin Routes */}
          <Route path="/admin" element={
            <ProtectedRoute>
              <RoleRoute allowedRoles={['admin']}>
                <Layout>
                  <AdminDashboard />
                </Layout>
              </RoleRoute>
            </ProtectedRoute>
          } />

          {/* Catch all route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <AppContent />
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#363636',
            color: '#fff',
            borderRadius: '8px',
            padding: '16px',
            fontSize: '14px',
            fontWeight: '500',
          },
          success: {
            style: {
              background: '#10b981',
            },
          },
          error: {
            style: {
              background: '#ef4444',
            },
          },
        }}
      />
    </AuthProvider>
  );
};

export default App; 