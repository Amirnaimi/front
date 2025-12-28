// src/context/AppContext.jsx
import { AppProvider } from './AppContext.jsx';  // اگر توی src هست
import { createContext, useContext, useState, useEffect } from 'react';
import api from '../api';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [destinations, setDestinations] = useState([]);
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const dest = await api.get('/destinations');
        const pack = await api.get('/packages');
        setDestinations(dest.data);
        setPackages(pack.data);
      } catch (error) {
        console.error("خطا در لود داده‌ها", error);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  return (
    <AppContext.Provider value={{ destinations, packages, loading }}>
      {children}
    </AppContext.Provider>
  );
}

// هوک سفارشی برای استفاده راحت‌تر
export function useAppData() {
  return useContext(AppContext);
}