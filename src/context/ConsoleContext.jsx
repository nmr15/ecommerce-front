import { useState, useEffect, createContext, useContext } from "react";
import axios from 'axios';

export const ConsoleContext = createContext();

export const ConsoleProvider = ({ children }) =>
{
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const api = axios.create(
  {
    baseURL: import.meta.env.VITE_BACKENDURL + '/api/consoles'
  });

  const fetchData = async () =>
  {
    try
    {
      setLoading(true);
      const response = await api.get('/getConsoles');
      setData(response.data);
      setError(null);
    }
    catch(err)
    {
      setError('Something went wrong');
    }
    finally
    {
      setLoading(false);
    }
  };

  useEffect(() =>
  {
    fetchData();
  }, []);

  return(
    <ConsoleContext.Provider value={{ data, loading, error, fetchData }}>
      {children}
    </ConsoleContext.Provider>
  )
}

export const useConsoles = () => useContext(ConsoleContext);