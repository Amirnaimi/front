// src/hooks/usePackage.jsx
import { useContext } from 'react';
import { AppContext } from '../context/AppContext.jsx';  // مسیر درست رو بنویس

export function usePackage(id) {
  const { packages } = useContext(AppContext);  // مستقیم از context می‌گیره

  const tour = packages.find(pkg => pkg.id === Number(id));

  return tour;  // تور پیدا شده یا undefined
}