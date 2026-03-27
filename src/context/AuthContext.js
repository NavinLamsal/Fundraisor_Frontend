'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem('access_token');
      if (token) {
        try {
          const res = await api.get('/users/me/');
          if (res.success) {
            setUser(res.data);
          }
        } catch (err) {
          console.error('Failed to fetch user', err);
          localStorage.removeItem('access_token');
          localStorage.removeItem('refresh_token');
        }
      }
      setLoading(false);
    };

    initAuth();

    const handleLogout = () => {
      setUser(null);
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      setIsAuthOpen(true); // Open login if session expires
    };

    window.addEventListener('auth-logout', handleLogout);
    return () => window.removeEventListener('auth-logout', handleLogout);
  }, []);

  const register = async (name, email, password, password2) => {
    try {
      const res = await api.post('/users/register/', { name, email, password, password2 });
      if (res.success) {
        if (res.data['2fa_required']) {
          return res.data;
        }
        localStorage.setItem('access_token', res.data.token.access);
        localStorage.setItem('refresh_token', res.data.token.refresh);
        setUser(res.data.user);
        return res.data;
      }
    } catch (err) {
      throw err;
    }
  };

  const login = async (email, password) => {
    try {
      const res = await api.post('/auth/login/', { email, password });
      if (res.success) {
        if (res.data['2fa_required']) {
          return res.data;
        }
        localStorage.setItem('access_token', res.data.token.access);
        localStorage.setItem('refresh_token', res.data.token.refresh);
        setUser(res.data.user);
        // setIsAuthOpen(false);
        // router.push('/dashboard');
        return res.data;
      }
    } catch (err) {
      throw err;
    }
  };

  const logout = async () => {
    try {
      await api.post('/auth/logout/', {
        refresh: localStorage.getItem('refresh_token'),
      });
    } catch (err) {
      console.error('Logout error', err);
    } finally {
      setUser(null);
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      router.push('/')
    }
  };


  const resendOtp = async (e) => {
    try {
      const res = await api.post('/users/otp/resend/');
    } catch (err) {
      throw err;
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthOpen,
        setIsAuthOpen,
        login,
        register,
        resendOtp,
        logout,
        setUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
