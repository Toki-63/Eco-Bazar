import { createContext, useContext, useState } from 'react';
import { authService } from '../services/authService.js';
import { tokenStorage } from '../services/tokenStorage.js';
const Ctx = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const finish = ({ user: u, token }) => { tokenStorage.set(token); setUser(u); return u; };
  const value = {
    user,
    login: async (d) => finish(await authService.login(d)),
    register: async (d) => finish(await authService.register(d)),
    logout: () => { tokenStorage.clear(); setUser(null); },
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
export const useAuth = () => useContext(Ctx);
