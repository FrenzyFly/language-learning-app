import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { Card, Title, Subtitle, Loader, FlexContainer } from '../styles/components';
import { WordStatusManager } from '../utils/WordStatusManager';

const StatsCard = styled(Card)`
  max-width: 600px;
  margin: 2rem auto;
  padding: ${({ theme }) => theme.spacing.large};
`;

const StatItem = styled.div`
  margin-bottom: ${({ theme }) => theme.spacing.large};
`;

const StatTitle = styled.h3`
  font-size: ${({ theme }) => theme.fontSizes.medium};
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-bottom: ${({ theme }) => theme.spacing.small};
`;

const StatValue = styled.div`
  font-size: ${({ theme }) => theme.fontSizes.xlarge};
  font-weight: bold;
  color: ${({ theme }) => theme.colors.primary};
`;

const ProgressBar = styled.div`
  width: 100%;
  height: 10px;
  background-color: ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.small};
  margin-top: ${({ theme }) => theme.spacing.small};
  overflow: hidden;
`;

const ProgressFill = styled.div<{ progress: number }>`
  height: 100%;
  width: ${({ progress }) => `${progress}%`};
  background-color: ${({ theme }) => theme.colors.primary};
`;

const StatsPage: React.FC = () => {
  const { state } = useAuth();
  const { t } = useLanguage();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    completedLessons: 0,
    totalLessons: 10, // 6 vocabulary lessons + 4 grammar lessons
    learnedWords: 0,
    totalWords: 0 // Will be calculated based on unique words in all lessons
  });
  
  useEffect(() => {
    // Calculate stats from localStorage
    const calculateStats = async () => {
      try {
        // Emulate network delay
        await new Promise(resolve => setTimeout(resolve, 500));
        
        // Count completed lessons from localStorage
        let completedLessonsCount = 0;
        
        // Check vocabulary lessons (1-6)
        for (let i = 1; i <= 6; i++) {
          const isCompleted = localStorage.getItem(`vocabulary_${i}_completed`) === 'true';
          if (isCompleted) {
            completedLessonsCount++;
          }
        }
        
        // Check grammar lessons (1-4)
        for (let i = 1; i <= 4; i++) {
          const isCompleted = localStorage.getItem(`lesson_${i}_completed`) === 'true';
          if (isCompleted) {
            completedLessonsCount++;
          }
        }
        
        // Get all word statuses from WordStatusManager
        const wordStatuses = WordStatusManager.getWordStatuses();
        
        // Count learned words
        const learnedWordsCount = wordStatuses.filter(w => w.status === 'learned').length;
        
        // Calculate total unique words by counting all words in vocabulary lessons
        const uniqueWords = new Set<string>();
        
        // Get unique words from all vocabulary lessons
        for (let i = 1; i <= 6; i++) {
          const savedWords = localStorage.getItem(`vocabulary_${i}_words`);
          if (savedWords) {
            try {
              const parsedWords = JSON.parse(savedWords);
              parsedWords.forEach((word: any) => {
                // Normalize word to avoid duplicates
                const normalizedWord = word.word.toLowerCase().replace(/[.,!?]/g, '');
                if (normalizedWord.length > 0) {
                  uniqueWords.add(normalizedWord);
                }
              });
            } catch (error) {
              console.error(`Error parsing words for lesson ${i}:`, error);
            }
          }
        }
        
        const totalUniqueWords = uniqueWords.size;
        
        setStats({
          completedLessons: completedLessonsCount,
          totalLessons: 10,
          learnedWords: learnedWordsCount,
          totalWords: totalUniqueWords || 250 // Fallback to 250 if unable to calculate
        });
        
        setLoading(false);
      } catch (error) {
        console.error('Error calculating stats:', error);
        setLoading(false);
      }
    };
    
    calculateStats();
  }, [state.user]);
  
  if (loading) {
    return <Loader>{t('app.loading')}</Loader>;
  }
  
  const { completedLessons, totalLessons, learnedWords, totalWords } = stats;
  const lessonProgress = (completedLessons / totalLessons) * 100;
  const wordProgress = (learnedWords / totalWords) * 100;
  
  return (
    <StatsCard>
      <Title>{t('stats.title')}</Title>
      
      <Subtitle>
        {state.user?.selectedLanguage === 'en' ? 'Английский' :
         state.user?.selectedLanguage === 'de' ? 'Немецкий' :
         state.user?.selectedLanguage === 'ja' ? 'Японский' :
         t('language.none')}
      </Subtitle>
      
      <StatItem>
        <StatTitle>{t('stats.lessons')}</StatTitle>
        <FlexContainer justify="space-between" align="center">
          <StatValue>
            {completedLessons}/{totalLessons}
          </StatValue>
          <div>{Math.round(lessonProgress)}%</div>
        </FlexContainer>
        <ProgressBar>
          <ProgressFill progress={lessonProgress} />
        </ProgressBar>
      </StatItem>
      
      <StatItem>
        <StatTitle>{t('stats.words')}</StatTitle>
        <FlexContainer justify="space-between" align="center">
          <StatValue>
            {learnedWords}/{totalWords}
          </StatValue>
          <div>{Math.round(wordProgress)}%</div>
        </FlexContainer>
        <ProgressBar>
          <ProgressFill progress={wordProgress} />
        </ProgressBar>
      </StatItem>
    </StatsCard>
  );
};

export default StatsPage; 