import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { AuthAPI } from '../api/endpoints.js';

const AuthContext = createContext({
  user: null,
  loading: true,
  login: async () => {},
  register: async () => {},
  logout: async () => {},
  refreshProfile: async () => {},
});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const refreshProfile = useCallback(async () => {
    try {
      const { data } = await AuthAPI.me();
      setUser(data.data.user);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshProfile();
  }, [refreshProfile]);

  const login = async (payload) => {
    try {
      const { data } = await AuthAPI.login(payload);
      setUser(data.data.user);
    } catch (error) {
      setUser(null);
      throw error;
    }
  };

  const registerUser = async (payload) => {
    try {
      const { data } = await AuthAPI.register(payload);
      setUser(data.data.user);
    } catch (error) {
      setUser(null);
      throw error;
    }
  };

  const logout = async () => {
    try {
      await AuthAPI.logout();
    } catch (error) {
      // Even if logout fails, clear local state
    } finally {
      setUser(null);
    }
  };

  const value = {
    user,
    loading,
    login,
    register: registerUser,
    logout,
    refreshProfile,
    isAuthenticated: Boolean(user),
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);

