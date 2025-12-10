import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { wordAPI } from '../../api';
import { Word } from '../../types';
import { Card, Title, PrimaryButton, Loader, FlexContainer, IconButton, SecondaryButton } from '../../styles/components';
import { WordStatusManager } from '../../utils/WordStatusManager';

const FlashcardsContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: 600px;
  margin: 0 auto;
  padding: ${({ theme }) => theme.spacing.medium};
`;

const FlashcardWrapper = styled.div`
  width: 100%;
  height: 250px;
  perspective: 1000px;
  margin: ${({ theme }) => theme.spacing.xlarge} 0;
`;

const StyledFlashcard = styled.div<{ $flipped: boolean }>`
  width: 100%;
  height: 100%;
  position: relative;
  transform-style: preserve-3d;
  transition: transform 0.6s;
  transform: ${({ $flipped }) => $flipped ? 'rotateY(180deg)' : 'rotateY(0)'};
`;

const FlashcardSide = styled.div`
  position: absolute;
  width: 100%;
  height: 100%;
  backface-visibility: hidden;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border-radius: ${({ theme }) => theme.borderRadius.medium};
  box-shadow: ${({ theme }) => theme.shadows.large};
  padding: ${({ theme }) => theme.spacing.large};
`;

const FlashcardFront = styled(FlashcardSide)`
  background-color: ${({ theme }) => theme.colors.surface};
`;

const FlashcardBack = styled(FlashcardSide)`
  background-color: ${({ theme }) => theme.colors.secondary};
  transform: rotateY(180deg);
`;

const WordText = styled.h2`
  font-size: ${({ theme }) => theme.fontSizes.xlarge};
  margin-bottom: ${({ theme }) => theme.spacing.large};
  text-align: center;
`;

const Translation = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.large};
  text-align: center;
  margin-bottom: ${({ theme }) => theme.spacing.large};
`;

const ProgressText = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.medium};
  margin-bottom: ${({ theme }) => theme.spacing.medium};
`;

const ButtonRow = styled(FlexContainer)`
  width: 100%;
  margin-top: ${({ theme }) => theme.spacing.large};
`;

const FlipIcon = styled.svg`
  width: 24px;
  height: 24px;
  fill: ${({ theme }) => theme.colors.primary};
`;

const HeaderContainer = styled(FlexContainer)`
  width: 100%;
  margin-bottom: ${({ theme }) => theme.spacing.medium};
`;

const StatusButtonsContainer = styled.div`
  display: flex;
  gap: 10px;
  margin-top: ${({ theme }) => theme.spacing.medium};
`;

const StatusButton = styled.button<{ active: boolean, color: string }>`
  background-color: ${({ active, color, theme }) => 
    active ? color : 'transparent'};
  border: 2px solid ${({ color }) => color};
  color: ${({ active }) => active ? '#fff' : 'inherit'};
  padding: 5px 10px;
  border-radius: ${({ theme }) => theme.borderRadius.small};
  cursor: pointer;
  transition: all 0.2s;
  
  &:hover {
    background-color: ${({ color, active }) => 
      active ? color : `${color}30`};
  }
`;

// Типы
interface FlashcardWord {
  id: number;
  original: string;
  translation: string;
  translationRu: string;
  translationEn: string;
  pronunciation: string;
  status: string;
}

interface WordData {
  word: string;
  definition: string;
  status: string;
  lessonId: string;
  language: string;
}

const FlashcardsPage: React.FC = () => {
  const [words, setWords] = useState<FlashcardWord[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  
  // Create refs for speech synthesis
  const speechSynthesisRef = useRef<SpeechSynthesis | null>(null);
  
  const { state } = useAuth();
  const { t, language } = useLanguage();
  const navigate = useNavigate();
  
  // Initialize speech synthesis
  useEffect(() => {
    // Check if browser supports speech synthesis
    if (window.speechSynthesis) {
      speechSynthesisRef.current = window.speechSynthesis;
    }
  }, []);
  
  // Загрузка слов для упражнения
  useEffect(() => {
    const fetchWords = async () => {
      setLoading(true);
      
      try {
        // Получаем слова из localStorage, которые были сохранены при переходе на эту страницу
        const savedExercise = localStorage.getItem('flashcard_exercise');
        
        if (!savedExercise) {
          setError('Не найдены слова для упражнения');
          setLoading(false);
          return;
        }
        
        const exerciseWords = JSON.parse(savedExercise) as WordData[];
        
        // Если слов нет, выводим сообщение
        if (exerciseWords.length === 0) {
          setError('Список слов для упражнения пуст');
          setLoading(false);
          return;
        }
        
        // Преобразуем формат слов для совместимости с существующим интерфейсом
        const formattedWords: FlashcardWord[] = exerciseWords.map((word: WordData, index: number) => ({
          id: index + 1,
          original: word.word,
          translation: word.definition,
          translationRu: word.definition,
          translationEn: word.definition,
          pronunciation: '', // В нашем случае произношение отсутствует
          status: word.status
        }));
        
        setWords(formattedWords);
        setLoading(false);
      } catch (error) {
        console.error('Error loading flashcard words:', error);
        setError('Не удалось загрузить слова для упражнения');
        setLoading(false);
      }
    };
    
    fetchWords();
  }, []);
  
  // Подписка на изменения статусов слов в реальном времени
  useEffect(() => {
    // Функция-обработчик изменения статуса слова
    const handleWordStatusChange = (normalizedWord: string, newStatus: 'new' | 'learning' | 'learned') => {
      setWords(prevWords => {
        // Обновляем статусы слов, если нормализованное слово совпадает
        return prevWords.map(word => {
          const wordNormalized = WordStatusManager.normalizeWord(word.original);
          if (wordNormalized === normalizedWord) {
            return { ...word, status: newStatus };
          }
          return word;
        });
      });
      
      // Если текущее слово изменило статус на 'new', переходим к следующему слову
      if (currentIndex < words.length) {
        const currentWordNormalized = WordStatusManager.normalizeWord(words[currentIndex].original);
        if (currentWordNormalized === normalizedWord && newStatus === 'new') {
          // Переходим к следующему слову только если это не последнее слово
          if (currentIndex < words.length - 1) {
            setFlipped(false);
            setCurrentIndex(prev => prev + 1);
          } else {
            // Если это последнее слово, возможно, стоит вернуться к списку слов
            // или просто показать сообщение
          }
        }
      }
    };
    
    // Подписываемся на изменения
    const unsubscribe = WordStatusManager.subscribeToChanges(handleWordStatusChange);
    
    // Отписываемся при размонтировании
    return () => {
      unsubscribe();
    };
  }, [currentIndex, words]);
  
  const handleFlip = () => {
    setFlipped(!flipped);
  };
  
  // Обработчик для тестов, который вызывается при клике на карточку
  const handleCardClick = () => {
    handleFlip();
  };
  
  const handleNext = () => {
    if (currentIndex < words.length - 1) {
      setFlipped(false);
      setCurrentIndex(currentIndex + 1);
    } else {
      // Если это последнее слово, можно вернуться к списку слов
      navigate('/words');
    }
  };
  
  const playSound = () => {
    // Check if speech synthesis is supported and there are words
    if (!speechSynthesisRef.current || !words.length) {
      console.error('Speech synthesis not supported in this browser');
      return;
    }
    
    // Stop any current speech
    speechSynthesisRef.current.cancel();
    
    setIsSpeaking(true);
    
    // Get the current word to play
    const wordToPlay = words[currentIndex].original;
    
    // Configure language based on the selected language in the app
    const voiceLanguage = state.user?.selectedLanguage || 'en';
    
    // Create utterance
    const utterance = new SpeechSynthesisUtterance(wordToPlay);
    
    // Set language based on the language of the word
    switch(voiceLanguage) {
      case 'de':
        utterance.lang = 'de-DE';
        break;
      case 'ja':
        utterance.lang = 'ja-JP';
        break;
      default:
        utterance.lang = 'en-US';
    }
    
    // Handle events
    utterance.onend = () => {
      setIsSpeaking(false);
    };
    
    utterance.onerror = (event) => {
      console.error('Speech synthesis error:', event);
      setIsSpeaking(false);
    };
    
    // Speak the word
    speechSynthesisRef.current.speak(utterance);
  };
  
  const handleBackToWords = () => {
    navigate('/words');
  };
  
  const handleWordStatus = (status: 'learning' | 'learned' | 'new') => {
    if (currentIndex < words.length) {
      const word = words[currentIndex];
      
      // Обновляем глобальный статус слова
      WordStatusManager.setWordStatus(word.original, status);
      
      // Локально обновляем статус слова
      setWords(prevWords => {
        const newWords = [...prevWords];
        newWords[currentIndex] = { ...newWords[currentIndex], status };
        return newWords;
      });
      
      // Если статус установлен в "new", можно автоматически перейти к следующему слову
      if (status === 'new' && currentIndex < words.length - 1) {
        setFlipped(false);
        setCurrentIndex(currentIndex + 1);
      }
    }
  };
  
  if (loading) {
    return (
      <FlashcardsContainer>
        <Loader>{t('app.loading')}</Loader>
      </FlashcardsContainer>
    );
  }
  
  if (error) {
    return (
      <FlashcardsContainer>
        <Title>{t('flashcards.title')}</Title>
        <p>{error}</p>
        <PrimaryButton onClick={handleBackToWords}>
          {t('flashcards.back_to_words')}
        </PrimaryButton>
      </FlashcardsContainer>
    );
  }
  
  if (words.length === 0) {
    return (
      <FlashcardsContainer>
        <Title>{t('flashcards.title')}</Title>
        <p>{t('flashcards.empty')}</p>
        <PrimaryButton onClick={handleBackToWords}>
          {t('flashcards.back_to_words')}
        </PrimaryButton>
      </FlashcardsContainer>
    );
  }
  
  const currentWord = words[currentIndex];
  
  return (
    <FlashcardsContainer>
      <HeaderContainer justify="space-between" align="center">
        <Title data-testid="flashcards-title">{t('flashcards.title')}</Title>
        <SecondaryButton onClick={handleBackToWords}>
          {t('flashcards.back_to_words')}
        </SecondaryButton>
      </HeaderContainer>
      
      <ProgressText data-testid="current-index">
        {currentIndex + 1} / {words.length}
      </ProgressText>
      
      <FlashcardWrapper>
        <StyledFlashcard 
          $flipped={flipped} 
          data-testid="flashcard" 
          data-flipped={flipped.toString()}
          className={flipped ? 'flipped' : ''}
          onClick={handleCardClick}
        >
          <FlashcardFront>
            <WordText>{currentWord.original}</WordText>
            {currentWord.pronunciation && (
              <p>[{currentWord.pronunciation}]</p>
            )}
            <ButtonRow justify="center" gap="1rem">
              <IconButton 
                onClick={(e) => {
                  e.stopPropagation();
                  playSound();
                }} 
                title={t('flashcards.play_sound')}
                disabled={isSpeaking}
              >
                <span role="img" aria-label="sound">🔊</span>
              </IconButton>
              <PrimaryButton onClick={handleFlip}>
                {t('flashcards.flip')}
              </PrimaryButton>
            </ButtonRow>
          </FlashcardFront>
          <FlashcardBack>
            <Translation>{currentWord.translation}</Translation>
            <ButtonRow justify="center" gap="1rem">
              <PrimaryButton onClick={handleFlip}>
                {t('flashcards.flip_back')}
              </PrimaryButton>
            </ButtonRow>
          </FlashcardBack>
        </StyledFlashcard>
      </FlashcardWrapper>
      
      {/* Navigation buttons */}
      <ButtonRow justify="space-between">
        <PrimaryButton 
          onClick={() => setCurrentIndex(Math.max(0, currentIndex - 1))}
          disabled={currentIndex === 0}
        >
          {t('flashcards.previous')}
        </PrimaryButton>
        <PrimaryButton 
          onClick={handleNext}
          disabled={currentIndex === words.length - 1}
        >
          {t('flashcards.next')}
        </PrimaryButton>
      </ButtonRow>
    </FlashcardsContainer>
  );
};

export default FlashcardsPage; 