import { useState } from 'react';

// Hook для работы с localStorage
export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T) => void] {
  // Получаем начальное значение из localStorage или используем переданное значение по умолчанию
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      // Парсим сохраненный JSON или возвращаем initialValue
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.log(error);
      return initialValue;
    }
  });

  // Возвращаем обернутую версию функции setState, которая сохраняет новое значение в localStorage
  const setValue = (value: T) => {
    try {
      // Сохраняем состояние
      setStoredValue(value);
      // Сохраняем в localStorage
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.log(error);
    }
  };

  return [storedValue, setValue];
} 