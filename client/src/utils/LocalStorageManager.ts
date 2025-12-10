/**
 * Утилита для работы с localStorage с поддержкой JSON
 */
const LocalStorageManager = {
  /**
   * Сохраняет данные в localStorage
   * @param key Ключ для сохранения
   * @param value Значение для сохранения
   */
  setItem: (key: string, value: any) => {
    try {
      const serializedValue = JSON.stringify(value);
      localStorage.setItem(key, serializedValue);
    } catch (error) {
      console.error('Error saving to localStorage', error);
    }
  },

  /**
   * Получает данные из localStorage
   * @param key Ключ для получения
   * @returns Десериализованное значение или null
   */
  getItem: (key: string) => {
    try {
      const serializedValue = localStorage.getItem(key);
      if (serializedValue === null) {
        return null;
      }
      return JSON.parse(serializedValue);
    } catch (error) {
      console.error('Error getting from localStorage', error);
      return null;
    }
  },

  /**
   * Удаляет данные из localStorage
   * @param key Ключ для удаления
   */
  removeItem: (key: string) => {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error('Error removing from localStorage', error);
    }
  },

  /**
   * Очищает все данные в localStorage
   */
  clear: () => {
    try {
      localStorage.clear();
    } catch (error) {
      console.error('Error clearing localStorage', error);
    }
  }
};

export default LocalStorageManager; 