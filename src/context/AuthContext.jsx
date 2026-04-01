import React, { createContext, useContext, useState, useCallback } from 'react';

const AuthContext = createContext(null);

const ROLES = {
  ADMIN: 'admin',
  USER: 'user',
  VENDOR: 'vendor',
};

const ROLE_CONFIG = {
  [ROLES.ADMIN]: {
    label: 'Admin',
    color: 'forest',
    emoji: '🛡️',
    description: 'Full platform access. Manage vendors, bookings, and analytics.',
    allowedRoutes: ['/', '/services', '/vendors', '/booking', '/dashboard'],
  },
  [ROLES.USER]: {
    label: 'User',
    color: 'blue',
    emoji: '👤',
    description: 'Browse services, view vendors, and book services.',
    allowedRoutes: ['/', '/services', '/vendors', '/booking'],
  },
  [ROLES.VENDOR]: {
    label: 'Vendor',
    color: 'terracotta',
    emoji: '🏪',
    description: 'Manage your listings, view bookings, and track earnings.',
    allowedRoutes: ['/', '/services', '/dashboard'],
  },
};

const MOCK_USERS = {
  [ROLES.ADMIN]: { name: 'Admin Panel', email: 'admin@ruralease.in' },
  [ROLES.USER]: { name: 'Rahul Kumar', email: 'rahul@gmail.com' },
  [ROLES.VENDOR]: { name: 'Prasad Services', email: 'prasad@ruralease.in' },
};

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(() => {
    const saved = sessionStorage.getItem('gh_auth');
    return saved ? JSON.parse(saved) : null;
  });

  const login = useCallback((role) => {
    const session = {
      role,
      user: MOCK_USERS[role],
      config: ROLE_CONFIG[role],
      loginAt: new Date().toISOString(),
    };
    sessionStorage.setItem('gh_auth', JSON.stringify(session));
    setAuth(session);
  }, []);

  const logout = useCallback(() => {
    sessionStorage.removeItem('gh_auth');
    setAuth(null);
  }, []);

  const upgradeToVendor = useCallback(() => {
    const session = {
      role: ROLES.VENDOR,
      user: MOCK_USERS[ROLES.VENDOR],
      config: ROLE_CONFIG[ROLES.VENDOR],
      loginAt: new Date().toISOString(),
      isNewVendor: true
    };
    sessionStorage.setItem('gh_auth', JSON.stringify(session));
    setAuth(session);
  }, []);

  const hasAccess = useCallback((path) => {
    if (!auth) return false;
    const basePath = '/' + path.split('/').filter(Boolean)[0] || '/';
    // Check if the base path or exact path is in allowed routes
    return auth.config.allowedRoutes.some(route => {
      if (route === '/') return basePath === '/';
      return basePath.startsWith(route) || path.startsWith(route);
    });
  }, [auth]);

  return (
    <AuthContext.Provider value={{ auth, login, logout, upgradeToVendor, hasAccess, ROLES, ROLE_CONFIG }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

export { ROLES, ROLE_CONFIG };
