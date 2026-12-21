import React, { createContext, useContext, useEffect, useState } from 'react';
import { api, clearToken, getToken, setToken } from '../../api/client';

export type Profile = {
  goal: string;
  experience_level: string;
  certification_pathway?: string | null;
  target_date?: string | null;
  daily_goal_minutes?: number | null;
  timezone?: string | null;
  state?: string | null;
  locality?: string | null;
};

export type User = {
  id: string;
  email: string;
  display_name: string;
  role: string;
  profile?: Profile | null;
};

type AuthContextType = {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (display_name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  refreshMe: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  async function refreshMe() {
    const token = getToken();
    if (!token) { setUser(null); setLoading(false); return; }
    try {
      const me = await api.get<User>('/api/v1/auth/me');
      setUser(me);
    } catch {
      clearToken();
      setUser(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { refreshMe(); }, []);

  async function login(email: string, password: string) {
    const res = await api.post<{ access_token: string; user: User }>('/api/v1/auth/login', { email, password });
    setToken(res.access_token);
    setUser(res.user);
  }

  async function register(display_name: string, email: string, password: string) {
    const res = await api.post<{ access_token: string; user: User }>('/api/v1/auth/register', { display_name, email, password });
    setToken(res.access_token);
    setUser(res.user);
  }

  function logout() {
    clearToken();
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, refreshMe }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
