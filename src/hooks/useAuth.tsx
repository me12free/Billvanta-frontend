import { useState, useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<null | { token: string; username: string }>(
    () => {
      const token = localStorage.getItem('token');
      const username = localStorage.getItem('username');
      return token && username ? { token, username } : null;
    }
  );

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      {children}
    </AuthContext.Provider>
  );
}
