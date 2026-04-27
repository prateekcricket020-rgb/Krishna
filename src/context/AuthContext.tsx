import { createContext, useContext, useState, ReactNode, useEffect } from 'react';

type UserRole = 'customer' | 'admin' | null;

interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, role: UserRole, extraDetails?: { name?: string; phone?: string }) => void;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('krishna_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = (email: string, role: UserRole, extraDetails?: { name?: string; phone?: string }) => {
    const isPhone = email.endsWith('@customer.phone');
    const newUser: User = {
      id: Math.random().toString(36).substring(7),
      name: extraDetails?.name || email.split('@')[0],
      email: isPhone ? '' : email,
      phone: extraDetails?.phone || (isPhone ? email.split('@')[0] : ''),
      role
    };
    setUser(newUser);
    localStorage.setItem('krishna_user', JSON.stringify(newUser));
  };

  const updateUser = (updates: Partial<User>) => {
    if (!user) return;
    const updatedUser = { ...user, ...updates };
    setUser(updatedUser);
    localStorage.setItem('krishna_user', JSON.stringify(updatedUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('krishna_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
