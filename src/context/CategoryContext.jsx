import { useState, useEffect, createContext} from "react";
import axios from 'axios'

export const CategoryContext = createContext();

export const CategoryProvider = ({ children }) =>
{
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Axios instance with base URL
  const api = axios.create(
  {
    baseURL: import.meta.env.VITE_BACKENDURL + '/api/categories'
  });

  // GET data
  const fetchData = async () =>
  {
    try
    {
      setLoading(true);
      const response = await api.get('/getCategories');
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
    <CategoryContext.Provider value={{ data, loading, error, fetchData }}>
      {children}
    </CategoryContext.Provider>
  )
}