import { useState, useEffect, useCallback, useMemo } from 'react';
import { WordStatusManager } from '../utils/WordStatusManager';

interface UseWordStatusReturn {
  status: 'new' | 'learning' | 'learned';
  changeStatus: (newStatus: 'new' | 'learning' | 'learned') => void;
}

/**
 * Хук для отслеживания и управления статусом слова
 * @param word - Слово, статус которого мы хотим отслеживать
 * @returns [статус слова, функция для изменения статуса]
 */
export const useWordStatus = (word: string): UseWordStatusReturn => {
  // Мемоизируем нормализованное слово для оптимизации
  const normalizedWord = useMemo(() => WordStatusManager.normalizeWord(word), [word]);
  
  // Инициализируем состояние текущим статусом слова
  const [status, setStatus] = useState<'new' | 'learning' | 'learned'>(() => 
    WordStatusManager.getWordStatus(normalizedWord)
  );

  useEffect(() => {
    // Получаем текущий статус при изменении слова
    setStatus(WordStatusManager.getWordStatus(normalizedWord));
    
    // Обработчик изменения статуса слова
    const handleStatusChange = (changedWord: string, newStatus: 'new' | 'learning' | 'learned') => {
      if (changedWord === normalizedWord) {
        setStatus(newStatus);
      }
    };

    // Подписываемся на изменения статуса
    const unsubscribe = WordStatusManager.subscribeToChanges(handleStatusChange);

    // Отписываемся при размонтировании компонента
    return () => {
      unsubscribe();
    };
  }, [normalizedWord]);

  // Мемоизируем функцию изменения статуса для предотвращения ненужных пересозданий
  const changeStatus = useCallback((newStatus: 'new' | 'learning' | 'learned') => {
    WordStatusManager.setWordStatus(normalizedWord, newStatus);
  }, [normalizedWord]);

  return {
    status,
    changeStatus,
  };
}; 