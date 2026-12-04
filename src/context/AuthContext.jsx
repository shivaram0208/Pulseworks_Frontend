import { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api';
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); const [loading, setLoading] = useState(true);
  useEffect(() => { if (localStorage.getItem('pulseworks_token')) api.get('/auth/me').then(r=>setUser(r.data.user)).catch(()=>localStorage.removeItem('pulseworks_token')).finally(()=>setLoading(false)); else setLoading(false); }, []);
  const login = async credentials => { const { data } = await api.post('/auth/login', credentials); localStorage.setItem('pulseworks_token', data.token); setUser(data.user); };
  const signup = async values => { const { data } = await api.post('/auth/signup', values); localStorage.setItem('pulseworks_token', data.token); setUser(data.user); };
  const logout = async () => { try { await api.post('/auth/logout'); } catch {} localStorage.removeItem('pulseworks_token'); setUser(null); };
  return <AuthContext.Provider value={{ user, loading, login, signup, logout }}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
