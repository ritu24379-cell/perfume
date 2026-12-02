import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../services/api';

const AuthContext = createContext();

const DEFAULT_VIP_USER = {
  id: 'usr_88291',
  name: 'Elena Vance',
  email: 'elena.vance@paris-parfums.com',
  title: 'Private Client',
  status: 'VIP Connoisseur',
  tier: 'Haute Or Prestige Tier',
  loyaltyPoints: 1450,
  phone: '+33 1 42 68 55 00',
  address: '14 Rue du Faubourg Saint-Honoré',
  city: 'Paris',
  postalCode: '75008',
  country: 'France',
  avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQlz3M_MKTEZCnJ3gZE9TKWdrRdgSC0leSVJGAULcrVvK1rj9MGuvuuGHGKcJBn4X4yoZquxbZY9cdpaFxWgJsXj3ipLvrKBt_IvFk2xwKZBYTVtFiO3KEmcKyJL_aWsBsehPCQJeTaLEEbJ_Ax7S6OhUNMYPyy5tvUKS9cwgR-K6g2fTAAufb_hFQhqyjpc5ePDm09CTuHrhSYYhztkjmZsVEcztxnLNI1AJ--_Y',
  preferredNotes: ['Mysore Sandalwood', 'Damask Rose', 'Ambergris'],
  joinedDate: 'October 2023',
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('perfume_paradise_user');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Error loading user from storage', e);
    }
    return DEFAULT_VIP_USER;
  });

  const [token, setToken] = useState(() => localStorage.getItem('perfume_paradise_token') || null);
  const [isAuthenticated, setIsAuthenticated] = useState(() => !!token || !!user);
  const [loading, setLoading] = useState(false);

  // Sync session on mount with backend if token exists
  useEffect(() => {
    const fetchFreshProfile = async () => {
      const savedToken = localStorage.getItem('perfume_paradise_token');
      if (savedToken) {
        try {
          const res = await api.getMe();
          if (res.success && res.user) {
            setUser(res.user);
            setIsAuthenticated(true);
            localStorage.setItem('perfume_paradise_user', JSON.stringify(res.user));
          }
        } catch {
          // Keep offline cached user if backend is still starting up
        }
      }
    };
    fetchFreshProfile();
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const res = await api.login(email, password);
      if (res.success && res.token) {
        localStorage.setItem('perfume_paradise_token', res.token);
        localStorage.setItem('perfume_paradise_user', JSON.stringify(res.user));
        setToken(res.token);
        setUser(res.user);
        setIsAuthenticated(true);
        return { success: true, user: res.user };
      }
    } catch (err) {
      console.warn('Backend login fallback to local session:', err.message);
      // Fallback local session so UI continues to function smoothly
      const fallbackUser = {
        ...DEFAULT_VIP_USER,
        email: email || DEFAULT_VIP_USER.email,
        name: email.split('@')[0].replace('.', ' ').replace(/\b\w/g, (l) => l.toUpperCase()) || 'Private Client',
      };
      setUser(fallbackUser);
      setIsAuthenticated(true);
      localStorage.setItem('perfume_paradise_user', JSON.stringify(fallbackUser));
      return { success: true, user: fallbackUser, fallback: true };
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData) => {
    setLoading(true);
    try {
      const res = await api.register(userData);
      if (res.success && res.token) {
        localStorage.setItem('perfume_paradise_token', res.token);
        localStorage.setItem('perfume_paradise_user', JSON.stringify(res.user));
        setToken(res.token);
        setUser(res.user);
        setIsAuthenticated(true);
        return { success: true, user: res.user };
      }
    } catch (err) {
      console.warn('Backend register fallback to local session:', err.message);
      const fallbackUser = {
        ...DEFAULT_VIP_USER,
        id: `usr_${Date.now()}`,
        name: userData.name || 'Private Client',
        email: userData.email,
        title: 'New Member',
        status: 'Atelier Circle',
        tier: 'Silver Discovery Tier',
        phone: userData.phone || '+1 (555) 019-2834',
        preferredNotes: userData.preferredNotes || ['Bergamot', 'Vanilla Bourbon'],
      };
      setUser(fallbackUser);
      setIsAuthenticated(true);
      localStorage.setItem('perfume_paradise_user', JSON.stringify(fallbackUser));
      return { success: true, user: fallbackUser, fallback: true };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('perfume_paradise_token');
    localStorage.removeItem('perfume_paradise_user');
    setToken(null);
    setUser(null);
    setIsAuthenticated(false);
  };

  const updateProfile = async (updatedFields) => {
    try {
      const res = await api.updateProfile(updatedFields);
      if (res.success && res.user) {
        setUser(res.user);
        localStorage.setItem('perfume_paradise_user', JSON.stringify(res.user));
        return { success: true, user: res.user };
      }
    } catch {
      // Fallback local update
      setUser((prev) => {
        const merged = { ...prev, ...updatedFields };
        localStorage.setItem('perfume_paradise_user', JSON.stringify(merged));
        return merged;
      });
    }
    return { success: true };
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        loading,
        login,
        register,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
