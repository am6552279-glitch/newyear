import { useState, useEffect } from 'react';

export function useDailyLock(key) {
  const [isLocked, setIsLocked] = useState(false);

  // Check status when the app loads
  useEffect(() => {
    const lastDate = localStorage.getItem(key);
    const today = new Date().toDateString(); // e.g., "Tue Dec 30 2025"

    if (lastDate === today) {
      setIsLocked(true);
    }
  }, [key]);

  // Function to lock it for the rest of the day
  const lockUntilTomorrow = () => {
    const today = new Date().toDateString();
    localStorage.setItem(key, today);
    setIsLocked(true);
  };

  return { isLocked, lockUntilTomorrow };
}