import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, AuthContextType } from '../types';
import apiService from '../services/api';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: React.ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const checkAuth = async () => {
    try {
      const token = localStorage.getItem('auth_token');
      if (!token) {
        setLoading(false);
        return;
      }

      // For test credentials, check if it's a test token
      if (token.startsWith('test-token-')) {
        const role = token.replace('test-token-', '');
        // Create a mock user based on the role
        const mockUser = {
          id: 1,
          name: role === 'faculty' ? 'Dr. Smith' : role === 'student' ? 'John Student' : 'Admin User',
          email: `${role}@test.com`,
          role: role as 'student' | 'faculty' | 'admin',
          department: role === 'faculty' ? 'Computer Science' : undefined,
          student_id: role === 'student' ? 'STU001' : undefined,
          faculty_id: role === 'faculty' ? 'FAC001' : undefined,
          roles: [role]
        };
        setUser(mockUser);
        setLoading(false);
        return;
      }

      // For real authentication, call the API
      const response = await apiService.checkAuth();
      if (response.data) {
        setUser(response.data);
      } else {
        localStorage.removeItem('auth_token');
      }
    } catch (error) {
      console.error('Auth check failed:', error);
      localStorage.removeItem('auth_token');
    } finally {
      setLoading(false);
    }
  };

  const login = () => {
    apiService.login();
  };

  const logout = () => {
    localStorage.removeItem('auth_token');
    setUser(null);
    window.location.href = '/';
  };

  useEffect(() => {
    // Check for auth token in URL (from Microsoft SSO callback)
    const urlParams = new URLSearchParams(window.location.search);
    const token = urlParams.get('token');
    
    if (token) {
      localStorage.setItem('auth_token', token);
      // Remove token from URL
      window.history.replaceState({}, document.title, window.location.pathname);
      checkAuth();
    } else {
      checkAuth();
    }
  }, []);

  const value: AuthContextType = {
    user,
    loading,
    login,
    logout,
    checkAuth,
    setUser,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}; 