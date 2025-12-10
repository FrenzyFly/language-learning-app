// Интерфейс для хранения информации о статусе слова
interface WordStatus {
  word: string; // Оригинальное слово
  normalizedWord: string; // Нормализованное слово (для сравнения)
  status: 'new' | 'learning' | 'learned'; // Статус слова
}

// Тип для колбэка при изменении статуса слова
type WordStatusChangeCallback = (normalizedWord: string, status: 'new' | 'learning' | 'learned') => void;

// Класс для управления глобальными статусами слов
export class WordStatusManager {
  private static readonly GLOBAL_WORD_STATUS_KEY = 'global_word_statuses';
  private static readonly WORD_STATUS_EVENT = 'word-status-change';
  
  // Хранилище для колбэков
  private static listeners: WordStatusChangeCallback[] = [];
  
  /**
   * Нормализация слова для сравнения (приведение к нижнему регистру и удаление пунктуации)
   */
  static normalizeWord(word: string): string {
    return word.toLowerCase().replace(/[.,!?]/g, '');
  }
  
  /**
   * Получение списка всех глобальных статусов слов
   */
  static getWordStatuses(): WordStatus[] {
    try {
      const storedData = localStorage.getItem(this.GLOBAL_WORD_STATUS_KEY);
      return storedData ? JSON.parse(storedData) : [];
    } catch (error) {
      console.error('Ошибка при загрузке глобальных статусов слов:', error);
      return [];
    }
  }
  
  /**
   * Сохранение списка глобальных статусов слов
   */
  static saveWordStatuses(statuses: WordStatus[]): void {
    try {
      localStorage.setItem(this.GLOBAL_WORD_STATUS_KEY, JSON.stringify(statuses));
    } catch (error) {
      console.error('Ошибка при сохранении глобальных статусов слов:', error);
    }
  }
  
  /**
   * Получение статуса для конкретного слова
   */
  static getWordStatus(word: string): 'new' | 'learning' | 'learned' {
    const normalizedWord = this.normalizeWord(word);
    const statuses = this.getWordStatuses();
    const wordStatus = statuses.find(s => s.normalizedWord === normalizedWord);
    return wordStatus ? wordStatus.status : 'new';
  }
  
  /**
   * Установка статуса для конкретного слова
   */
  static setWordStatus(word: string, status: 'new' | 'learning' | 'learned'): void {
    const normalizedWord = this.normalizeWord(word);
    const statuses = this.getWordStatuses();
    
    const existingIndex = statuses.findIndex(s => s.normalizedWord === normalizedWord);
    
    if (existingIndex >= 0) {
      // Обновляем существующий статус
      statuses[existingIndex].status = status;
    } else {
      // Добавляем новый статус
      statuses.push({ word, normalizedWord, status });
    }
    
    this.saveWordStatuses(statuses);
    
    // Обновляем статусы во всех словарных уроках
    this.updateAllLessons(normalizedWord, status);
    
    // Оповещаем всех подписчиков об изменении статуса
    this.notifyListeners(normalizedWord, status);
  }
  
  /**
   * Подписка на изменения статуса слова
   */
  static subscribeToChanges(callback: WordStatusChangeCallback): () => void {
    this.listeners.push(callback);
    
    // Возвращаем функцию для отписки
    return () => {
      this.listeners = this.listeners.filter(cb => cb !== callback);
    };
  }
  
  /**
   * Оповещение всех подписчиков об изменении статуса слова
   */
  private static notifyListeners(normalizedWord: string, status: 'new' | 'learning' | 'learned'): void {
    for (const listener of this.listeners) {
      try {
        listener(normalizedWord, status);
      } catch (error) {
        console.error('Ошибка при вызове обработчика изменения статуса слова:', error);
      }
    }
  }
  
  /**
   * Обновление статуса слова во всех уроках словаря
   */
  static updateAllLessons(normalizedWord: string, status: 'new' | 'learning' | 'learned'): void {
    // Сначала найдем все уроки, в которых есть это слово
    const updatedLessons = new Set<string>();
    
    // Перебираем все ключи localStorage
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      
      // Проверяем, что ключ относится к словарному уроку
      if (key && key.includes('vocabulary_') && key.includes('_words')) {
        try {
          // Загружаем данные урока
          const savedWords = JSON.parse(localStorage.getItem(key) || '[]');
          let updated = false;
          
          // Обновляем статус слова, если оно найдено
          const updatedWords = savedWords.map((word: any) => {
            const wordNormalized = this.normalizeWord(word.word);
            
            if (wordNormalized === normalizedWord) {
              updated = true;
              return { ...word, status };
            }
            
            return word;
          });
          
          // Сохраняем обновленные данные, если были изменения
          if (updated) {
            localStorage.setItem(key, JSON.stringify(updatedWords));
            updatedLessons.add(key);
          }
        } catch (error) {
          console.error(`Ошибка при обновлении статуса слова в ${key}:`, error);
        }
      }
    }
    
    // Если не нашли слово ни в одном уроке, обновим все уроки с тем же словом
    // это полезно когда добавляются новые уроки или когда слово еще не было изучено
    if (updatedLessons.size === 0) {
      console.log(`Слово ${normalizedWord} не найдено в существующих уроках. Добавляем его глобально.`);
    }
  }
  
  /**
   * Инициализация статусов слов в конкретном уроке
   */
  static initializeLessonWords(vocabularyId: string, words: any[]): any[] {
    const globalStatuses = this.getWordStatuses();
    
    // Обновляем статусы слов в соответствии с глобальными статусами
    return words.map(word => {
      const normalizedWord = this.normalizeWord(word.word);
      const globalStatus = globalStatuses.find(s => s.normalizedWord === normalizedWord);
      
      if (globalStatus) {
        return { ...word, status: globalStatus.status };
      }
      
      return word;
    });
  }
} 