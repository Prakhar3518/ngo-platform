// ─── Auth Context ─────────────────────────────────────────────────────────────
// Provides global authentication state and helpers across the app.

import React, { createContext, useContext, useState } from 'react';
import { DUMMY_NGO, DUMMY_VOLUNTEER_USER } from '../services/dummyData';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // Initialize from localStorage so refresh doesn't log user out
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem('sewa_user');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  /**
   * Simulates login — in production, replace with API call.
   * Returns { success, error }
   */
  const login = (email, password, role) => {
    // Accept any email+password for demo; distinguish by role
    if (!email || !password) {
      return { success: false, error: 'Please fill in all fields.' };
    }
    if (password.length < 6) {
      return { success: false, error: 'Password must be at least 6 characters.' };
    }

    const userData = role === 'ngo' ? DUMMY_NGO : { ...DUMMY_VOLUNTEER_USER, email };
    setUser(userData);
    localStorage.setItem('sewa_user', JSON.stringify(userData));
    return { success: true };
  };

  /** Signup — same as login for demo purposes */
  const signup = (name, email, password, role) => {
    if (!name || !email || !password) {
      return { success: false, error: 'Please fill in all fields.' };
    }
    if (password.length < 6) {
      return { success: false, error: 'Password must be at least 6 characters.' };
    }

    const userData =
      role === 'ngo'
        ? { ...DUMMY_NGO, name, email }
        : { ...DUMMY_VOLUNTEER_USER, name, email };

    setUser(userData);
    localStorage.setItem('sewa_user', JSON.stringify(userData));
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('sewa_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

/** Hook — must be used inside AuthProvider */
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
