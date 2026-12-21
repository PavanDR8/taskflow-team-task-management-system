/**
 * context/AuthContext.jsx - keeps the logged-in user available to every page.
 * The JWT token is stored in localStorage so the user stays logged in after a refresh.
 */
import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import { fetchCurrentUser, loginUser, registerUser } from '../services/authService';
import { TOKEN_KEY, UNAUTHORIZED_EVENT } from '../utils/constants';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(localStorage.getItem(TOKEN_KEY)));
  const [sessionMessage, setSessionMessage] = useState('');

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
  }, []);

  // On first load: if a token exists, ask the server who the user is.
  useEffect(() => {
    if (!localStorage.getItem(TOKEN_KEY)) return;
    fetchCurrentUser()
      .then(setUser)
      .catch(() => localStorage.removeItem(TOKEN_KEY))
      .finally(() => setLoading(false));
  }, []);

  // The Axios interceptor fires this event when the token is expired or invalid.
  useEffect(() => {
    const onUnauthorized = (event) => {
      logout();
      setSessionMessage(event.detail || 'Your session has expired. Please log in again.');
    };
    window.addEventListener(UNAUTHORIZED_EVENT, onUnauthorized);
    return () => window.removeEventListener(UNAUTHORIZED_EVENT, onUnauthorized);
  }, [logout]);

  const handleAuthSuccess = ({ user: loggedInUser, token }) => {
    localStorage.setItem(TOKEN_KEY, token);
    setSessionMessage('');
    setUser(loggedInUser);
    return loggedInUser;
  };

  const login = async (credentials) => handleAuthSuccess(await loginUser(credentials));
  const register = async (details) => handleAuthSuccess(await registerUser(details));

  const value = useMemo(
    () => ({ user, loading, isAdmin: user?.role === 'ADMIN', login, register, logout, sessionMessage, clearSessionMessage: () => setSessionMessage('') }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [user, loading, sessionMessage, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
