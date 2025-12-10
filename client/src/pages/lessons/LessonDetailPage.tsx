import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { lessonAPI, wordAPI } from '../../api';
import { Lesson, Word } from '../../types';
import { 
  Title, 
  Text, 
  PrimaryButton, 
  Loader, 
  Card, 
  Badge, 
  FlexContainer, 
  Divider,
  SecondaryButton
} from '../../styles/components';

const Container = styled.div`
  width: 100%;
`;

const LessonHeader = styled.div`
  margin-bottom: ${({ theme }) => theme.spacing.large};
`;

const WordCard = styled(Card)`
  margin-bottom: ${({ theme }) => theme.spacing.medium};
  padding: ${({ theme }) => theme.spacing.medium};
`;

const ButtonContainer = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.medium};
  margin-top: ${({ theme }) => theme.spacing.large};
`;

const LessonContent = styled.div`
  margin-bottom: ${({ theme }) => theme.spacing.large};
`;

const WordOriginal = styled.h3`
  font-size: 1.2rem;
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: ${({ theme }) => theme.spacing.small};
`;

const WordTranslation = styled.p`
  font-size: 1rem;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const LessonDetailPage: React.FC = () => {
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [words, setWords] = useState<Word[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [completingLesson, setCompletingLesson] = useState(false);
  
  const { lessonId } = useParams<{ lessonId: string }>();
  const navigate = useNavigate();
  const { state } = useAuth();
  const { t } = useLanguage();
  
  useEffect(() => {
    const fetchLessonDetails = async () => {
      if (!lessonId) {
        navigate('/lessons');
        return;
      }
      
      try {
        const lessonData = await lessonAPI.getLesson(parseInt(lessonId));
        setLesson(lessonData);
        
        // Fetch words for this lesson
        if (lessonData.type === 'vocabulary') {
          const wordsData = await wordAPI.getWordsByLesson(parseInt(lessonId));
          setWords(wordsData);
        }
        
        setLoading(false);
      } catch (error) {
        console.error('Error fetching lesson details:', error);
        setError('Не удалось загрузить информацию об уроке');
        setLoading(false);
      }
    };
    
    fetchLessonDetails();
  }, [lessonId, navigate]);
  
  const handleCompleteLesson = async () => {
    if (!lesson || !state.user) return;
    
    setCompletingLesson(true);
    try {
      await lessonAPI.completeLesson(lesson.id);
      // Update lesson completed status
      setLesson({ ...lesson, completed: true });
    } catch (error) {
      console.error('Error completing lesson:', error);
      setError('Не удалось отметить урок как завершенный');
    } finally {
      setCompletingLesson(false);
    }
  };
  
  const handleAddToFlashcards = async () => {
    if (!words.length || !state.user) return;
    
    try {
      // Since there's no addToFlashcards API method in the current implementation,
      // we would mark each word as "learning" status
      for (const word of words) {
        await wordAPI.updateWordStatus(word.id, 'learning');
      }
      alert(t('lessons.wordsAddedToFlashcards'));
    } catch (error) {
      console.error('Error adding words to flashcards:', error);
      setError('Не удалось добавить слова в коллекцию флеш-карт');
    }
  };
  
  const handleBack = () => {
    navigate('/lessons');
  };
  
  if (loading) {
    return <Loader>{t('app.loading')}</Loader>;
  }
  
  if (error) {
    return <div>{error}</div>;
  }
  
  if (!lesson) {
    return <div>{t('lessons.notFound')}</div>;
  }
  
  return (
    <Container>
      <LessonHeader>
        <FlexContainer justify="space-between" align="center">
          <div>
            <Title>
              {t('language') === 'ru' ? lesson.titleRu : lesson.titleEn}
            </Title>
            <FlexContainer>
              <Badge variant={lesson.type === 'grammar' ? 'info' : 'success'}>
                {t(`lessons.${lesson.type}`)}
              </Badge>
              {lesson.completed && (
                <Badge variant="success" style={{ marginLeft: '10px' }}>
                  {t('lessons.completed')}
                </Badge>
              )}
            </FlexContainer>
          </div>
          <SecondaryButton onClick={handleBack}>
            {t('app.back')}
          </SecondaryButton>
        </FlexContainer>
      </LessonHeader>
      
      <LessonContent>
        <Text>
          {t('language') === 'ru' ? lesson.titleRu : lesson.titleEn}
        </Text>
        
        {lesson.type === 'grammar' && lesson.content && (
          <div>
            <Divider />
            <div dangerouslySetInnerHTML={{ 
              __html: lesson.content
            }} />
          </div>
        )}
        
        {lesson.type === 'vocabulary' && words.length > 0 && (
          <div>
            <Divider />
            <h3>{t('lessons.wordsList')}</h3>
            {words.map((word) => (
              <WordCard key={word.id}>
                <WordOriginal>{word.original}</WordOriginal>
                <WordTranslation>
                  {t('language') === 'ru' ? word.translationRu : word.translationEn}
                </WordTranslation>
                <Text style={{ fontStyle: 'italic', marginTop: '10px' }}>
                  {word.pronunciation}
                </Text>
              </WordCard>
            ))}
          </div>
        )}
      </LessonContent>
      
      <ButtonContainer>
        {!lesson.completed && (
          <PrimaryButton 
            onClick={handleCompleteLesson} 
            disabled={completingLesson}
          >
            {completingLesson ? t('app.loading') : t('lessons.markAsCompleted')}
          </PrimaryButton>
        )}
        
        {lesson.type === 'vocabulary' && words.length > 0 && (
          <SecondaryButton onClick={handleAddToFlashcards}>
            {t('lessons.addToFlashcards')}
          </SecondaryButton>
        )}
      </ButtonContainer>
    </Container>
  );
};

export default LessonDetailPage; 