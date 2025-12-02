// src/context/AuthContext.js
import React, { createContext, useState } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); 

  const login = (email, password) => {
    
    if (email === 'test@example.com' && password === 'password') {
      setUser({ email, name: 'Test User' });
      return true;
    }
    return false;
  };

  const register = (email, password, name) => {
   
    setUser({ email, name });
    return true;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};