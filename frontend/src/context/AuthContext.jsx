import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);
const EMPTY = { customer: null, token: null, role: null };

export function AuthProvider({ children }) {
  // persisted so a page refresh keeps the session (token itself expires in 1h)
  const [auth, setAuth] = useState(() => JSON.parse(localStorage.getItem('auth') || 'null') || EMPTY);

  const login = (customer, token) => {
    const next = { customer, token, role: customer.role };
    localStorage.setItem('auth', JSON.stringify(next));
    setAuth(next);
  };
  const logout = () => {
    localStorage.removeItem('auth');
    setAuth(EMPTY);
  };

  return <AuthContext.Provider value={{ ...auth, login, logout }}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
