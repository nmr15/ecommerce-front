import { createContext, useContext, useState, useEffect } from "react";
import axios from 'axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) =>
{
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [loading, setLoading] = useState(true);

  // Configure axios to automatically send the token with every request if it exists
  useEffect(() =>
  {
    if (token)
    {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      localStorage.setItem('token', token);
    }
    else
    {
      delete axios.defaults.headers.common['Authorization'];
      localStorage.removeItem('token');
    }
  }, [token]);

  // Check if a token is already stored in localStorage on boot
  // useEffect(() =>
  // {
  //   const initializeAuth = async () =>
  //   {
  //     const storedToken = localStorage.getItem('token');
  //     if(storedToken)
  //     {
  //       try
  //       {

  //       }
  //     }
  //   }
  // })

  const login = async (email, password) =>
  {
    setLoading(true);
    try
    {
      const response = await axios.post(import.meta.env.VITE_BACKENDURL + '/api/auth/login');
      
      const { token: receivedToken, user: receivedUser } = response.data;

      setToken(receivedToken);
      setUser(receivedUser);
      return { success: true };
    }
    catch (error)
    {
      const message = error.response?.data?.message || 'Login failed';
      return { success: false, error: message };
    }
    finally
    {
      setLoading(false);
    }
  }

  const logout = () =>
  {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
  }

  return (
    <AuthContext.Provider value={{ user, token, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);