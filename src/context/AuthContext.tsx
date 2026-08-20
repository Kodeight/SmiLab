import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { UserRole } from '../types';

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  role: UserRole;
  status: 'ACTIVE' | 'INVITED' | 'SUSPENDED' | 'DISABLED';
  createdAt?: string;
  emailVerified?: boolean;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  isAuthenticated: boolean;
  isPatient: boolean;
  isAdminOrStaff: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string; user?: User }>;
  register: (data: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    password: string;
    confirmPassword: string;
    termsAccepted: boolean;
  }) => Promise<{ success: boolean; error?: string; user?: User }>;
  logout: () => Promise<void>;
  logoutAllSessions: () => Promise<void>;
  forgotPassword: (email: string) => Promise<{ success: boolean; message: string }>;
  resetPassword: (token: string, newPassword: string) => Promise<{ success: boolean; message: string; error?: string }>;
  activateInvitation: (token: string, password: string) => Promise<{ success: boolean; message: string; error?: string }>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Parse a response body as JSON when possible. If the server returns an HTML
// error page (e.g. a crashed function), fall back to a readable message instead
// of throwing a misleading "Network error".
const readJson = async (res: Response): Promise<any> => {
  const text = await res.text();
  try {
    return JSON.parse(text);
  } catch {
    return { error: `Server error (${res.status}). Please try again shortly.` };
  }
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshUser = async () => {
    try {
      const res = await fetch('/api/auth/me');
      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
      } else {
        setUser(null);
      }
    } catch (err) {
      console.error('Auth verification error:', err);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshUser();
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await readJson(res);
      if (!res.ok) {
        return { success: false, error: data.error || 'Invalid email or password.' };
      }
      setUser(data.user);
      return { success: true, user: data.user };
    } catch (err: any) {
      return { success: false, error: 'Network error. Please try again.' };
    }
  };

  const register = async (formData: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    password: string;
    confirmPassword: string;
    termsAccepted: boolean;
  }) => {
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await readJson(res);
      if (!res.ok) {
        return { success: false, error: data.error || 'Registration failed.' };
      }
      setUser(data.user);
      return { success: true, user: data.user };
    } catch (err: any) {
      return { success: false, error: 'Network error. Please try again.' };
    }
  };

  const logout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } catch (err) {
      console.error('Logout error:', err);
    } finally {
      setUser(null);
    }
  };

  const logoutAllSessions = async () => {
    try {
      await fetch('/api/auth/logout-all', { method: 'POST' });
    } catch (err) {
      console.error('Logout all error:', err);
    } finally {
      setUser(null);
    }
  };

  const forgotPassword = async (email: string) => {
    try {
      const res = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      return {
        success: true,
        message: data.message || 'If an account exists for this email, instructions have been sent.',
      };
    } catch (err) {
      return {
        success: true,
        message: 'If an account exists for this email, instructions have been sent.',
      };
    }
  };

  const resetPassword = async (token: string, newPassword: string) => {
    try {
      const res = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, newPassword }),
      });
      const data = await readJson(res);
      if (!res.ok) {
        return { success: false, message: data.error || 'Failed to reset password.', error: data.error };
      }
      return { success: true, message: data.message };
    } catch (err) {
      return { success: false, message: 'Network error.', error: 'Network error' };
    }
  };

  const activateInvitation = async (token: string, password: string) => {
    try {
      const res = await fetch('/api/auth/activate-invitation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, password }),
      });
      const data = await readJson(res);
      if (!res.ok) {
        return { success: false, message: data.error || 'Activation failed.', error: data.error };
      }
      if (data.user) {
        setUser(data.user);
      }
      return { success: true, message: data.message };
    } catch (err) {
      return { success: false, message: 'Network error.', error: 'Network error' };
    }
  };

  const isAuthenticated = Boolean(user);
  const isPatient = user?.role === 'patient';
  const isAdminOrStaff = Boolean(
    user && ['super_admin', 'admin', 'receptionist', 'dentist'].includes(user.role)
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated,
        isPatient,
        isAdminOrStaff,
        login,
        register,
        logout,
        logoutAllSessions,
        forgotPassword,
        resetPassword,
        activateInvitation,
        refreshUser,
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
