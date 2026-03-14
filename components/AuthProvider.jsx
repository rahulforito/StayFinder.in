'use client';
import { createContext, useContext, useState, useEffect } from 'react';
import { users } from '@/data/properties';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem('sf-user');
    if (saved) setUser(JSON.parse(saved));
    setIsLoading(false);
  }, []);

  const login = (email, password) => {
    const found = users.find(u => u.email === email);
    const mockUser = found || {
      id: 'u1',
      name: 'Alex Johnson',
      email: email,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      phone: '+1 555-0123',
      joinDate: '2022',
      verified: true,
      role: 'guest',
    };
    setUser(mockUser);
    localStorage.setItem('sf-user', JSON.stringify(mockUser));
    return mockUser;
  };

  const signup = (data) => {
    const newUser = {
      id: 'u' + Date.now(),
      name: data.name,
      email: data.email,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      phone: data.phone || '',
      joinDate: new Date().getFullYear().toString(),
      verified: false,
      role: 'guest',
    };
    setUser(newUser);
    localStorage.setItem('sf-user', JSON.stringify(newUser));
    return newUser;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('sf-user');
  };

  const updateProfile = (updates) => {
    const updated = { ...user, ...updates };
    setUser(updated);
    localStorage.setItem('sf-user', JSON.stringify(updated));
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, signup, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
