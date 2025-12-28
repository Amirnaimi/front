// src/context/AppContext.jsx
import { createContext, useContext, useState, useEffect } from 'react';
import api from '../api';  // مسیر api رو چک کن درست باشه

// ایجاد context
const AppContext = createContext();

// Provider برای شیر کردن داده‌ها
export function AppProvider({ children }) {
  const [destinations, setDestinations] = useState([]);
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);

useEffect(() => {
  async function loadData() {
    try {
      const destResponse = await api.get('/destinations');  // ← دقیقاً این مسیر
      const packResponse = await api.get('/packages');      // ← دقیقاً این مسیر

      setDestinations(destResponse.data || []);
      setPackages(packResponse.data || []);
    } catch (error) {
      console.error("خطا در بارگذاری داده‌ها:", error);
    } finally {
      setLoading(false);  // ← این حتماً اجرا می‌شه
    }
  }
  loadData();
}, []);

  const value = {
    destinations,
    packages,
    loading,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

// هوک سفارشی برای استفاده در کامپوننت‌ها
export function useAppData() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppData باید داخل AppProvider استفاده شود');
  }
  return context;
}