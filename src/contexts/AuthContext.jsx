import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { getCurrentUser, loginUser, logoutUser, registerUser } from '../api/authApi.js';
import { initDatabase } from '../api/storage.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    initDatabase();
    setUser(getCurrentUser());
    setIsLoading(false);
  }, []);

  function login(payload) {
    const loggedInUser = loginUser(payload);
    setUser(loggedInUser);
    return loggedInUser;
  }

  function register(payload) {
    const registeredUser = registerUser(payload);
    setUser(registeredUser);
    return registeredUser;
  }

  function logout() {
    logoutUser();
    setUser(null);
  }

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isLoading,
      login,
      register,
      logout,
    }),
    [user, isLoading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth phải được sử dụng bên trong AuthProvider.');
  }

  return context;
}
