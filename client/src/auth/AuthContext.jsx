import { createContext, useContext, useState, useEffect } from 'react';
import useCachedApi from '../hooks/useCachedApi';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const { cachedApiCall } = useCachedApi();

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (username, password) => {
    const users = await cachedApiCall('/users');
    const foundUser = users.find(u =>
      u.username === username && u.website === password
    );

    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem('user', JSON.stringify(foundUser));
      return true;
    } else {
      throw new Error('Incorrect username or password');
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const register = async (userData) => {
    const users = await cachedApiCall('/users');

    const newUser = {
      ...userData,
      id: users.length + 1
    };

    const savedUser = await cachedApiCall('/users', {
      method: 'POST', body: JSON.stringify(newUser)
    });

    setUser(savedUser);
    localStorage.setItem('user', JSON.stringify(savedUser));
    return true;
  };

  const value = {
    user,
    login,
    logout,
    register,
    isAuthenticated: !!user,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be inside an AuthProvider');
  }
  return context;
};