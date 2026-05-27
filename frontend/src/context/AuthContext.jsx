import React, { createContext, useContext, useState, useEffect } from 'react';
import API from '../utils/api.js';
import { useToast } from './ToastContext.jsx';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const { showToast } = useToast();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Initialize Auth state from localStorage
  useEffect(() => {
    const initializeAuth = async () => {
      const token = localStorage.getItem('token');
      const savedUser = localStorage.getItem('user');

      if (token && savedUser) {
        try {
          setUser(JSON.parse(savedUser));
          // Refresh profile details in the background to ensure it's still valid
          const { data } = await API.get('/auth/profile');
          if (data.success) {
            setUser(data.email ? data : JSON.parse(savedUser));
            localStorage.setItem('user', JSON.stringify(data.success ? data : savedUser));
          }
        } catch (error) {
          console.error('Error auto-authenticating user:', error);
          logout();
        }
      }
      setLoading(false);
    };

    initializeAuth();
  }, []);

  // Register action
  const register = async (name, email, password) => {
    try {
      setLoading(true);
      const { data } = await API.post('/auth/register', { name, email, password });
      
      if (data.success) {
        localStorage.setItem('token', data.token);
        const userData = { _id: data._id, name: data.name, email: data.email };
        localStorage.setItem('user', JSON.stringify(userData));
        setUser(userData);
        showToast(`Welcome to your workspace, ${data.name}!`, 'success');
        return { success: true };
      }
    } catch (error) {
      const message = error.response?.data?.message || 'Registration failed';
      showToast(message, 'error');
      return { success: false, error: message };
    } finally {
      setLoading(false);
    }
  };

  // Login action
  const login = async (email, password) => {
    try {
      setLoading(true);
      const { data } = await API.post('/auth/login', { email, password });
      
      if (data.success) {
        localStorage.setItem('token', data.token);
        const userData = { _id: data._id, name: data.name, email: data.email };
        localStorage.setItem('user', JSON.stringify(userData));
        setUser(userData);
        showToast(`Welcome back, ${data.name}!`, 'success');
        return { success: true };
      }
    } catch (error) {
      const message = error.response?.data?.message || 'Invalid credentials';
      showToast(message, 'error');
      return { success: false, error: message };
    } finally {
      setLoading(false);
    }
  };

  // Logout action
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    showToast('Successfully logged out.', 'info');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
