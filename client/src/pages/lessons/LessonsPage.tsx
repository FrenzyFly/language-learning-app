import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import styled from 'styled-components';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { lessonAPI } from '../../api';
import { Lesson } from '../../types';
import { Card, Title, Subtitle, Text, PrimaryButton, Badge, Loader, FlexContainer, Divider, SecondaryButton } from '../../styles/components';

const LessonCard = styled(Card)`
  margin-bottom: ${({ theme }) => theme.spacing.medium};
  transition: all ${({ theme }) => theme.transitions.fast};
  cursor: pointer;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: ${({ theme }) => theme.shadows.large};
  }
`;

const LessonTitle = styled.h3`
  margin-bottom: ${({ theme }) => theme.spacing.small};
  color: ${({ theme }) => theme.colors.text};
`;

const TypeBadge = styled(Badge)`
  margin-right: ${({ theme }) => theme.spacing.small};
`;

const LessonLink = styled(Link)`
  display: block;
  margin-bottom: ${({ theme }) => theme.spacing.small};
  color: ${({ theme }) => theme.colors.primary};
  text-decoration: none;
  padding: 10px;
  border-radius: ${({ theme }) => theme.borderRadius.small};
  transition: all ${({ theme }) => theme.transitions.fast};
  
  &:hover {
    background-color: ${({ theme }) => theme.colors.border};
  }
  
  &.completed {
    color: ${({ theme }) => theme.colors.success};
  }
`;

const LanguageChangeContainer = styled.div`
  text-align: center;
  margin-top: ${({ theme }) => theme.spacing.large};
  padding-top: ${({ theme }) => theme.spacing.medium};
  border-top: 1px solid ${({ theme }) => theme.colors.border};
`;

const LessonsPage: React.FC = () => {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const { state } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  
  useEffect(() => {
    const fetchLessons = async () => {
      if (!state.user?.selectedLanguage) {
        navigate('/languages');
        return;
      }
      
      try {
        const lessons = await lessonAPI.getLessons(state.user.selectedLanguage);
        setLessons(lessons);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching lessons:', error);
        setError('Не удалось загрузить список уроков');
        setLoading(false);
      }
    };
    
    fetchLessons();
  }, [state.user, navigate]);
  
  const handleLessonClick = (lessonId: number) => {
    navigate(`/lessons/${lessonId}`);
  };
  
  const getTypeBadgeVariant = (type: string): 'success' | 'info' => {
    return type === 'grammar' ? 'info' : 'success';
  };
  
  if (loading) {
    return <Loader>{t('app.loading')}</Loader>;
  }
  
  if (error) {
    return <div>{error}</div>;
  }
  
  // Группируем уроки по типу
  const grammarLessons = lessons.filter(lesson => lesson.type === 'grammar');
  const vocabularyLessons = lessons.filter(lesson => lesson.type === 'vocabulary');
  
  return (
    <div>
      <Title>{t('lessons.title')}</Title>
      
      <Subtitle>{t('lessons.grammar')}</Subtitle>
      {grammarLessons.length > 0 ? (
        grammarLessons.map((lesson) => (
          <LessonCard key={lesson.id} onClick={() => handleLessonClick(lesson.id)}>
            <FlexContainer justify="space-between" align="center">
              <div>
                <LessonTitle>
                  {t('language') === 'ru' ? lesson.titleRu : lesson.titleEn}
                </LessonTitle>
                <FlexContainer>
                  <TypeBadge variant={getTypeBadgeVariant(lesson.type)}>
                    {t(`lessons.${lesson.type}`)}
                  </TypeBadge>
                  {lesson.completed && (
                    <Badge variant="success">{t('lessons.completed')}</Badge>
                  )}
                </FlexContainer>
              </div>
              <PrimaryButton onClick={(e) => {
                e.stopPropagation();
                handleLessonClick(lesson.id);
              }}>
                {lesson.completed ? t('lessons.review') : t('lessons.start')}
              </PrimaryButton>
            </FlexContainer>
          </LessonCard>
        ))
      ) : (
        <div>
          <LessonLink 
            to="/lessons/grammar/1" 
            className={localStorage.getItem('lesson_1_completed') === 'true' ? 'completed' : ''}
          >
            {t('lessons.lesson1')}
          </LessonLink>
          <LessonLink to="/lessons/grammar/2">
            {t('lessons.lesson2')}
          </LessonLink>
          <LessonLink to="/lessons/grammar/3">
            {t('lessons.lesson3')}
          </LessonLink>
          <LessonLink to="/lessons/grammar/4">
            {t('lessons.lesson4')}
          </LessonLink>
        </div>
      )}
      
      <Divider />
      
      <Subtitle>{t('lessons.vocabulary')}</Subtitle>
      {vocabularyLessons.length > 0 ? (
        vocabularyLessons.map((lesson) => (
          <LessonCard key={lesson.id} onClick={() => handleLessonClick(lesson.id)}>
            <FlexContainer justify="space-between" align="center">
              <div>
                <LessonTitle>
                  {t('language') === 'ru' ? lesson.titleRu : lesson.titleEn}
                </LessonTitle>
                <FlexContainer>
                  <TypeBadge variant={getTypeBadgeVariant(lesson.type)}>
                    {t(`lessons.${lesson.type}`)}
                  </TypeBadge>
                  {lesson.completed && (
                    <Badge variant="success">{t('lessons.completed')}</Badge>
                  )}
                </FlexContainer>
              </div>
              <PrimaryButton onClick={(e) => {
                e.stopPropagation();
                handleLessonClick(lesson.id);
              }}>
                {lesson.completed ? t('lessons.review') : t('lessons.start')}
              </PrimaryButton>
            </FlexContainer>
          </LessonCard>
        ))
      ) : (
        <div>
          <LessonLink 
            to="/lessons/vocabulary/1" 
            className={localStorage.getItem('vocabulary_1_completed') === 'true' ? 'completed' : ''}
          >
            {t('lessons.vocabulary_lesson_simple1')}
          </LessonLink>
          <LessonLink to="/lessons/vocabulary/2">
            {t('lessons.vocabulary_lesson_simple2')}
          </LessonLink>
          <LessonLink to="/lessons/vocabulary/3">
            {t('lessons.vocabulary_lesson_simple3')}
          </LessonLink>
          <LessonLink to="/lessons/vocabulary/4">
            {t('lessons.vocabulary_lesson_simple4')}
          </LessonLink>
          <LessonLink to="/lessons/vocabulary/5">
            {t('lessons.vocabulary_lesson_simple5')}
          </LessonLink>
          <LessonLink to="/lessons/vocabulary/6">
            {t('lessons.vocabulary_lesson_simple6')}
          </LessonLink>
        </div>
      )}
      
      <LanguageChangeContainer>
        <Text>{t('language.currently_learning')}: {t(`language.${state.user?.selectedLanguage || 'none'}`)}</Text>
        <SecondaryButton onClick={() => navigate('/languages')}>
          {t('language.change')}
        </SecondaryButton>
      </LanguageChangeContainer>
    </div>
  );
};

export default LessonsPage; 