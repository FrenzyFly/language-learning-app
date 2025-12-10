import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Title, Card, PrimaryButton, Divider, Badge, SecondaryButton, Input } from '../../styles/components';
import { WordStatusManager } from '../../utils/WordStatusManager';

const Container = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
`;

const SearchContainer = styled.div`
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  gap: 10px;
`;

const StarButton = styled.button`
  background-color: transparent;
  border: none;
  color: ${({ theme }) => theme.colors.primary};
  font-size: 24px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  transition: all 0.2s;
  
  &:hover {
    background-color: ${({ theme }) => `${theme.colors.primary}20`};
    transform: scale(1.1);
  }
`;

const WordsContainer = styled.div`
  margin-top: 20px;
`;

const WordCard = styled(Card)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
  padding: 15px;
  cursor: pointer;
  transition: all 0.2s;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: ${({ theme }) => theme.shadows.medium};
  }
`;

const WordInfo = styled.div`
  flex: 1;
`;

const WordText = styled.h3`
  margin: 0 0 5px 0;
  font-size: 18px;
`;

const WordDefinition = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 14px;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 10px;
`;

const Tabs = styled.div`
  display: flex;
  margin-bottom: 20px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

const Tab = styled.button<{ active: boolean }>`
  padding: 10px 20px;
  background: none;
  border: none;
  border-bottom: 3px solid ${({ active, theme }) => 
    active ? theme.colors.primary : 'transparent'};
  color: ${({ active, theme }) => 
    active ? theme.colors.primary : theme.colors.textSecondary};
  cursor: pointer;
  font-weight: ${({ active }) => (active ? 'bold' : 'normal')};
  transition: all 0.2s;
  
  &:hover {
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 40px 0;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

interface WordItem {
  word: string;
  definition: string;
  status: 'learning' | 'learned';
  lessonId: string;
  language: string;
}

const WordsPage: React.FC = () => {
  const { t } = useLanguage();
  const { state } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'learning' | 'learned'>('learning');
  const [words, setWords] = useState<WordItem[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Функция для создания упражнения с флеш-картами
  const handleCreateFlashcards = () => {
    // Получаем только слова с текущей вкладки (повторяемые)
    const flashcardWords = filteredWords.slice(0, 10); // Ограничиваем 10 словами для практики
    
    if (flashcardWords.length === 0) {
      alert('Нет слов для упражнения. Добавьте слова в раздел "Повторяемые".');
      return;
    }
    
    // Сохраняем слова для упражнения в localStorage
    localStorage.setItem('flashcard_exercise', JSON.stringify(flashcardWords));
    
    // Переход на страницу с упражнением
    navigate('/flashcards');
  };
  
  // Загружаем слова из localStorage
  useEffect(() => {
    if (!state.user?.selectedLanguage) return;
    
    const userLanguage = state.user.selectedLanguage;
    const allWords: WordItem[] = [];
    
    // Перебираем localStorage для поиска сохраненных слов из уроков
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.includes('vocabulary_') && key.includes('_words')) {
        try {
          const savedWords = JSON.parse(localStorage.getItem(key) || '[]');
          const lessonId = key.replace('vocabulary_', '').replace('_words', '');
          
          // Фильтруем слова по статусу и добавляем их в общий список
          savedWords.forEach((word: any) => {
            if (word.status === 'learning' || word.status === 'learned') {
              allWords.push({
                word: word.word,
                definition: word.definition || 'Определение отсутствует',
                status: word.status,
                lessonId,
                language: userLanguage
              });
            }
          });
        } catch (error) {
          console.error(`Error loading words from ${key}:`, error);
        }
      }
    }
    
    setWords(allWords);
  }, [state.user?.selectedLanguage]);
  
  // Подписка на глобальные изменения статусов слов
  useEffect(() => {
    // Функция-обработчик изменения статуса слова
    const handleWordStatusChange = (normalizedWord: string, newStatus: 'new' | 'learning' | 'learned') => {
      if (!state.user?.selectedLanguage) return;
      
      // Если новый статус 'new', нужно удалить слово из списка
      if (newStatus === 'new') {
        setWords(prevWords => 
          prevWords.filter(word => 
            WordStatusManager.normalizeWord(word.word) !== normalizedWord
          )
        );
        return;
      }
      
      // Проверяем, есть ли это слово уже в нашем списке
      setWords(prevWords => {
        // Проверяем, есть ли это слово уже в списке
        const wordExists = prevWords.some(word => 
          WordStatusManager.normalizeWord(word.word) === normalizedWord
        );
        
        // Если слово уже есть в списке, просто обновляем его статус
        if (wordExists) {
          return prevWords.map(word => {
            if (WordStatusManager.normalizeWord(word.word) === normalizedWord) {
              return { ...word, status: newStatus };
            }
            return word;
          });
        }
        
        // Если слова еще нет в списке, нужно добавить его
        // Для этого нам нужно найти информацию о слове в localStorage
        const wordData = findWordInLessons(normalizedWord);
        if (wordData) {
          return [...prevWords, {
            word: wordData.word,
            definition: wordData.definition || 'Определение отсутствует',
            status: newStatus,
            lessonId: wordData.lessonId,
            language: state.user?.selectedLanguage || 'en'
          }];
        }
        
        // Если мы не смогли найти информацию о слове, просто возвращаем старый список
        return prevWords;
      });
    };
    
    // Функция для поиска информации о слове в уроках
    const findWordInLessons = (normalizedWord: string) => {
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.includes('vocabulary_') && key.includes('_words')) {
          try {
            const savedWords = JSON.parse(localStorage.getItem(key) || '[]');
            const lessonId = key.replace('vocabulary_', '').replace('_words', '');
            
            // Ищем слово в данных урока
            const wordData = savedWords.find((w: any) => 
              WordStatusManager.normalizeWord(w.word) === normalizedWord
            );
            
            if (wordData) {
              return { ...wordData, lessonId };
            }
          } catch (error) {
            console.error(`Error searching word in ${key}:`, error);
          }
        }
      }
      return null;
    };
    
    // Подписываемся на изменения
    const unsubscribe = WordStatusManager.subscribeToChanges(handleWordStatusChange);
    
    // Отписываемся при размонтировании
    return () => {
      unsubscribe();
    };
  }, [state.user?.selectedLanguage]);
  
  // Фильтрация слов по поисковому запросу и активному табу
  const filteredWords = words.filter(word => 
    word.status === activeTab && 
    (searchTerm === '' || 
     word.word.toLowerCase().includes(searchTerm.toLowerCase()) ||
     word.definition.toLowerCase().includes(searchTerm.toLowerCase()))
  );
  
  // Фильтрация уникальных слов
  const uniqueWords = (() => {
    const uniqueMap = new Map<string, WordItem>();
    
    filteredWords.forEach(word => {
      const normalizedWord = WordStatusManager.normalizeWord(word.word);
      if (!uniqueMap.has(normalizedWord)) {
        uniqueMap.set(normalizedWord, word);
      }
    });
    
    return Array.from(uniqueMap.values());
  })();
  
  // Обработчик для изменения статуса слова
  const handleStatusChange = (word: WordItem, newStatus: 'learning' | 'learned') => {
    // Находим слово в localStorage и обновляем его статус
    const key = `vocabulary_${word.lessonId}_words`;
    try {
      const savedWords = JSON.parse(localStorage.getItem(key) || '[]');
      const updatedWords = savedWords.map((w: any) => {
        if (w.word === word.word) {
          return { ...w, status: newStatus };
        }
        return w;
      });
      
      localStorage.setItem(key, JSON.stringify(updatedWords));
      
      // Обновляем состояние в компоненте
      const updatedWordsList = words.map(w => {
        if (w.word === word.word && w.lessonId === word.lessonId) {
          return { ...w, status: newStatus };
        }
        return w;
      });
      
      setWords(updatedWordsList);
      
      // Обновляем глобальный статус слова
      WordStatusManager.setWordStatus(word.word, newStatus);
    } catch (error) {
      console.error(`Error updating word status in ${key}:`, error);
    }
  };
  
  // Обработчик для удаления слова из списка (установка статуса на 'new')
  const handleRemoveWord = (word: WordItem) => {
    const key = `vocabulary_${word.lessonId}_words`;
    try {
      const savedWords = JSON.parse(localStorage.getItem(key) || '[]');
      const updatedWords = savedWords.map((w: any) => {
        if (w.word === word.word) {
          return { ...w, status: 'new' };
        }
        return w;
      });
      
      localStorage.setItem(key, JSON.stringify(updatedWords));
      
      // Удаляем слово из текущего списка
      const updatedWordsList = words.filter(w => 
        !(w.word === word.word && w.lessonId === word.lessonId)
      );
      
      setWords(updatedWordsList);
      
      // Обновляем глобальный статус слова
      WordStatusManager.setWordStatus(word.word, 'new');
    } catch (error) {
      console.error(`Error removing word in ${key}:`, error);
    }
  };
  
  return (
    <Container>
      <Title>{t('words.title')}</Title>
      
      <Tabs>
        <Tab 
          active={activeTab === 'learning'} 
          onClick={() => setActiveTab('learning')}
        >
          {t('words.learning')}
        </Tab>
        <Tab 
          active={activeTab === 'learned'} 
          onClick={() => setActiveTab('learned')}
        >
          {t('words.learned')}
        </Tab>
      </Tabs>
      
      <SearchContainer>
        <Input 
          type="text" 
          placeholder={t('words.search')} 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <StarButton onClick={handleCreateFlashcards} title={t('words.flashcards')}>★</StarButton>
      </SearchContainer>
      
      <WordsContainer>
        {uniqueWords.length > 0 ? (
          uniqueWords.map((word, index) => (
            <WordCard key={`${word.word}-${word.lessonId}-${index}`}>
              <WordInfo>
                <WordText>{word.word}</WordText>
                <WordDefinition>{word.definition}</WordDefinition>
              </WordInfo>
              <ButtonGroup>
                {activeTab === 'learning' ? (
                  <SecondaryButton 
                    onClick={() => handleStatusChange(word, 'learned')}
                  >
                    {t('words.mark_learned')}
                  </SecondaryButton>
                ) : (
                  <SecondaryButton 
                    onClick={() => handleStatusChange(word, 'learning')}
                  >
                    {t('words.add')}
                  </SecondaryButton>
                )}
                <SecondaryButton onClick={() => handleRemoveWord(word)}>
                  {t('words.remove')}
                </SecondaryButton>
              </ButtonGroup>
            </WordCard>
          ))
        ) : (
          <EmptyState>
            {activeTab === 'learning' 
              ? t('words.empty_learning') 
              : t('words.empty_learned')}
          </EmptyState>
        )}
      </WordsContainer>
    </Container>
  );
};

export default WordsPage; 