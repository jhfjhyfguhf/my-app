import { useState, useEffect } from 'react';
import { User } from '../types';
import { createDefaultUser, getStoredUser, saveUserToStorage, removeStoredUser } from './helpers';

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedUser = getStoredUser();
    if (storedUser) {
      setUser(storedUser);
    }
    setIsLoading(false);
  }, []);

  const handleLogin = () => {
    const newUser = createDefaultUser();
    setUser(newUser);
    saveUserToStorage(newUser);
  };

  const handleLogout = () => {
    setUser(null);
    removeStoredUser();
  };

  return {
    user,
    setUser,
    isLoading,
    handleLogin,
    handleLogout,
  };
};