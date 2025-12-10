import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import { 
  Title, 
  Text, 
  PrimaryButton, 
  Card, 
  Divider,
  SecondaryButton,
  FlexContainer
} from '../../styles/components';

const Container = styled.div`
  width: 100%;
  max-width: 800px;
  margin: 0 auto;
`;

const LessonHeader = styled.div`
  margin-bottom: ${({ theme }) => theme.spacing.large};
`;

const LessonContent = styled.div`
  margin-bottom: ${({ theme }) => theme.spacing.large};
  line-height: 1.6;
`;

const ButtonContainer = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.medium};
  margin-top: ${({ theme }) => theme.spacing.large};
  justify-content: center;
`;

const CompleteButton = styled.button<{ completed: boolean }>`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  background-color: ${({ completed, theme }) => 
    completed ? theme.colors.success : theme.colors.error};
  border: none;
  transition: all ${({ theme }) => theme.transitions.fast};
  cursor: pointer;
  
  &:hover {
    transform: scale(1.1);
  }
`;

const LessonParagraph = styled.p`
  margin-bottom: ${({ theme }) => theme.spacing.medium};
  font-size: ${({ theme }) => theme.fontSizes.medium};
  color: ${({ theme }) => theme.colors.text};
`;

const GrammarLessonPage = () => {
  const { grammarId } = useParams<{ grammarId: string }>();
  const { t } = useLanguage();
  const { state } = useAuth();
  const navigate = useNavigate();
  
  const [completed, setCompleted] = useState(false);
  
  // Проверяем статус урока при загрузке
  useEffect(() => {
    const isCompleted = localStorage.getItem(`lesson_${grammarId}_completed`) === 'true';
    setCompleted(isCompleted);
  }, [grammarId]);
  
  const handleCompleteLesson = () => {
    const newStatus = !completed;
    setCompleted(newStatus);
    localStorage.setItem(`lesson_${grammarId}_completed`, String(newStatus));
  };
  
  const handleBack = () => {
    navigate('/lessons');
  };
  
  // Проверяем, выбран ли язык для изучения
  const isLanguageSelected = state.user?.selectedLanguage === 'en' || state.user?.selectedLanguage === 'de' || state.user?.selectedLanguage === 'ja';

  // Стили для таблицы
  const Table = styled.table`
    width: 100%;
    border-collapse: collapse;
    margin: 1rem 0;
    font-size: ${({ theme }) => theme.fontSizes.medium};
  `;

  const TableHeader = styled.th`
    padding: 0.75rem;
    background-color: ${({ theme }) => theme.colors.primary}20;
    border: 1px solid ${({ theme }) => theme.colors.border};
    text-align: left;
  `;

  const TableCell = styled.td`
    padding: 0.75rem;
    border: 1px solid ${({ theme }) => theme.colors.border};
  `;

  const TableRow = styled.tr`
    &:nth-child(even) {
      background-color: ${({ theme }) => theme.colors.background}80;
    }
  `;

  const renderLessonContent = () => {
    if (!isLanguageSelected) {
      return (
        <LessonParagraph style={{ textAlign: 'center', color: 'red' }}>
          {t('lessons.english_only')}
        </LessonParagraph>
      );
    }

    if (grammarId === '1') {
      if (state.user?.selectedLanguage === 'de') {
        if (t('language') === 'ru') {
          return (
            <>
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>📚 1. Виды артиклей в немецком</span>
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>💡 Определённые артикли (der, die, das)</span>
              </LessonParagraph>
              
              <LessonParagraph>
                Используются, когда речь идет о конкретном предмете:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                der Mann (этот мужчина)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                die Frau (эта женщина)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                das Kind (этот ребенок)
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>💡 Неопределённые артикли (ein, eine, ein)</span>
              </LessonParagraph>
              
              <LessonParagraph>
                Когда предмет впервые упоминается или не конкретный:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                ein Mann (какой-то мужчина)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                eine Frau
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                ein Kind
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>💡 Отрицательный артикль (kein, keine, kein)</span>
              </LessonParagraph>
              
              <LessonParagraph>
                Для отрицания существительных:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                kein Mann (никакой мужчина)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                keine Frau
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                kein Kind
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>📋 2. Склонение определённых артиклей по падежам</span>
              </LessonParagraph>
              
              <Table>
                <thead>
                  <TableRow>
                    <TableHeader>Падеж</TableHeader>
                    <TableHeader>Муж. род (der)</TableHeader>
                    <TableHeader>Жен. род (die)</TableHeader>
                    <TableHeader>Ср. род (das)</TableHeader>
                    <TableHeader>Мн. число (die)</TableHeader>
                  </TableRow>
                </thead>
                <tbody>
                  <TableRow>
                    <TableCell>Nominativ (кто? что?)</TableCell>
                    <TableCell>der Mann</TableCell>
                    <TableCell>die Frau</TableCell>
                    <TableCell>das Kind</TableCell>
                    <TableCell>die Kinder</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Akkusativ (кого? что?)</TableCell>
                    <TableCell>den Mann</TableCell>
                    <TableCell>die Frau</TableCell>
                    <TableCell>das Kind</TableCell>
                    <TableCell>die Kinder</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Dativ (кому? чему?)</TableCell>
                    <TableCell>dem Mann</TableCell>
                    <TableCell>der Frau</TableCell>
                    <TableCell>dem Kind</TableCell>
                    <TableCell>den Kindern</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Genitiv (чей?)</TableCell>
                    <TableCell>des Mannes</TableCell>
                    <TableCell>der Frau</TableCell>
                    <TableCell>des Kindes</TableCell>
                    <TableCell>der Kinder</TableCell>
                  </TableRow>
                </tbody>
              </Table>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>📝 Запомни:</span>
              </LessonParagraph>
              
              <LessonParagraph>
                В Genitiv и Dativ у существительных может добавляться окончание:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                der Name → des Namens,
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                das Kind → des Kindes
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>📋 3. Склонение неопределённых артиклей</span>
              </LessonParagraph>
              
              <Table>
                <thead>
                  <TableRow>
                    <TableHeader>Падеж</TableHeader>
                    <TableHeader>Муж. род (ein)</TableHeader>
                    <TableHeader>Жен. род (eine)</TableHeader>
                    <TableHeader>Ср. род (ein)</TableHeader>
                  </TableRow>
                </thead>
                <tbody>
                  <TableRow>
                    <TableCell>Nominativ</TableCell>
                    <TableCell>ein Mann</TableCell>
                    <TableCell>eine Frau</TableCell>
                    <TableCell>ein Kind</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Akkusativ</TableCell>
                    <TableCell>einen Mann</TableCell>
                    <TableCell>eine Frau</TableCell>
                    <TableCell>ein Kind</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Dativ</TableCell>
                    <TableCell>einem Mann</TableCell>
                    <TableCell>einer Frau</TableCell>
                    <TableCell>einem Kind</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Genitiv</TableCell>
                    <TableCell>eines Mannes</TableCell>
                    <TableCell>einer Frau</TableCell>
                    <TableCell>eines Kindes</TableCell>
                  </TableRow>
                </tbody>
              </Table>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>⚠️ В множественном числе неопределённый артикль не употребляется, но можно использовать:</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                keine (никакие)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                или местоимения типа meine, deine и т.п.
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>🧠 4. Как легко запомнить?</span>
              </LessonParagraph>
              
              <LessonParagraph>
                Есть полезная мнемоника — фраза для склонений определённых артиклей:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                "Der des dem den" (муж. род по падежам)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                "Die der der die" (жен. род)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                "Das des dem das" (ср. род)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                "Die der den die" (мн. число)
              </LessonParagraph>
            </>
          );
        } else {
          return (
            <>
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>📚 1. Types of Articles in German</span>
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>💡 Definite Articles (der, die, das)</span>
              </LessonParagraph>
              
              <LessonParagraph>
                Used when talking about a specific object:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                der Mann (this man)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                die Frau (this woman)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                das Kind (this child)
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>💡 Indefinite Articles (ein, eine, ein)</span>
              </LessonParagraph>
              
              <LessonParagraph>
                When an object is mentioned for the first time or is not specific:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                ein Mann (some man)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                eine Frau
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                ein Kind
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>💡 Negative Article (kein, keine, kein)</span>
              </LessonParagraph>
              
              <LessonParagraph>
                For negating nouns:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                kein Mann (no man)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                keine Frau
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                kein Kind
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>📋 2. Declension of Definite Articles by Case</span>
              </LessonParagraph>
              
              <Table>
                <thead>
                  <TableRow>
                    <TableHeader>Case</TableHeader>
                    <TableHeader>Masculine (der)</TableHeader>
                    <TableHeader>Feminine (die)</TableHeader>
                    <TableHeader>Neuter (das)</TableHeader>
                    <TableHeader>Plural (die)</TableHeader>
                  </TableRow>
                </thead>
                <tbody>
                  <TableRow>
                    <TableCell>Nominativ (who? what?)</TableCell>
                    <TableCell>der Mann</TableCell>
                    <TableCell>die Frau</TableCell>
                    <TableCell>das Kind</TableCell>
                    <TableCell>die Kinder</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Akkusativ (whom? what?)</TableCell>
                    <TableCell>den Mann</TableCell>
                    <TableCell>die Frau</TableCell>
                    <TableCell>das Kind</TableCell>
                    <TableCell>die Kinder</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Dativ (to whom? to what?)</TableCell>
                    <TableCell>dem Mann</TableCell>
                    <TableCell>der Frau</TableCell>
                    <TableCell>dem Kind</TableCell>
                    <TableCell>den Kindern</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Genitiv (whose?)</TableCell>
                    <TableCell>des Mannes</TableCell>
                    <TableCell>der Frau</TableCell>
                    <TableCell>des Kindes</TableCell>
                    <TableCell>der Kinder</TableCell>
                  </TableRow>
                </tbody>
              </Table>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>📝 Remember:</span>
              </LessonParagraph>
              
              <LessonParagraph>
                In Genitiv and Dativ, nouns may get endings:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                der Name → des Namens,
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                das Kind → des Kindes
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>📋 3. Declension of Indefinite Articles</span>
              </LessonParagraph>
              
              <Table>
                <thead>
                  <TableRow>
                    <TableHeader>Case</TableHeader>
                    <TableHeader>Masculine (ein)</TableHeader>
                    <TableHeader>Feminine (eine)</TableHeader>
                    <TableHeader>Neuter (ein)</TableHeader>
                  </TableRow>
                </thead>
                <tbody>
                  <TableRow>
                    <TableCell>Nominativ</TableCell>
                    <TableCell>ein Mann</TableCell>
                    <TableCell>eine Frau</TableCell>
                    <TableCell>ein Kind</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Akkusativ</TableCell>
                    <TableCell>einen Mann</TableCell>
                    <TableCell>eine Frau</TableCell>
                    <TableCell>ein Kind</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Dativ</TableCell>
                    <TableCell>einem Mann</TableCell>
                    <TableCell>einer Frau</TableCell>
                    <TableCell>einem Kind</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Genitiv</TableCell>
                    <TableCell>eines Mannes</TableCell>
                    <TableCell>einer Frau</TableCell>
                    <TableCell>eines Kindes</TableCell>
                  </TableRow>
                </tbody>
              </Table>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>⚠️ In plural, indefinite articles are not used, but you can use:</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                keine (none)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                or pronouns like meine, deine, etc.
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>🧠 4. How to Remember Easily?</span>
              </LessonParagraph>
              
              <LessonParagraph>
                There is a useful mnemonic — a phrase for declensions of definite articles:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                "Der des dem den" (masculine across cases)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                "Die der der die" (feminine)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                "Das des dem das" (neuter)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                "Die der den die" (plural)
              </LessonParagraph>
            </>
          );
        }
      } else if (state.user?.selectedLanguage === 'ja') {
        if (t('language') === 'ru') {
          return (
            <>
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>В японском языке три вида письменности, и каждый выполняет свою особую функцию. Вот чёткое описание:</span>
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.2em' }}>✍️ 1. Хирагана (ひらがな)</span>
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>📌 Что это:</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Слоговая азбука, включающая 46 основных знаков.
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>📚 Используется для:</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Грамматических окончаний (спряжения глаголов, прилагательных)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Частиц (は、を、が и т.п.)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Японских слов, у которых нет или не используется кандзи
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Фуриганы (подсказки над кандзи для чтения)
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>🧠 Пример:</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • たべます — есть (глагол в вежливой форме)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • おんなのこ（女の子）— девочка (фуригана: おんなのこ)
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.1em' }}>🇯🇵 Хирагана (ひらがな)</span>
              </LessonParagraph>
              
              <Table>
                <thead>
                  <TableRow>
                    <TableHeader>Ряд</TableHeader>
                    <TableHeader>А</TableHeader>
                    <TableHeader>И</TableHeader>
                    <TableHeader>У</TableHeader>
                    <TableHeader>Э</TableHeader>
                    <TableHeader>О</TableHeader>
                  </TableRow>
                </thead>
                <tbody>
                  <TableRow>
                    <TableCell>А</TableCell>
                    <TableCell>あ (а)</TableCell>
                    <TableCell>い (и)</TableCell>
                    <TableCell>う (у)</TableCell>
                    <TableCell>え (э)</TableCell>
                    <TableCell>お (о)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>К</TableCell>
                    <TableCell>か (ка)</TableCell>
                    <TableCell>き (ки)</TableCell>
                    <TableCell>く (ку)</TableCell>
                    <TableCell>け (кэ)</TableCell>
                    <TableCell>こ (ко)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>С</TableCell>
                    <TableCell>さ (са)</TableCell>
                    <TableCell>し (щи)</TableCell>
                    <TableCell>す (су)</TableCell>
                    <TableCell>せ (сэ)</TableCell>
                    <TableCell>そ (со)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Т</TableCell>
                    <TableCell>た (та)</TableCell>
                    <TableCell>ち (чи)</TableCell>
                    <TableCell>つ (цу)</TableCell>
                    <TableCell>て (тэ)</TableCell>
                    <TableCell>と (то)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Н</TableCell>
                    <TableCell>な (на)</TableCell>
                    <TableCell>に (ни)</TableCell>
                    <TableCell>ぬ (ну)</TableCell>
                    <TableCell>ね (нэ)</TableCell>
                    <TableCell>の (но)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Х</TableCell>
                    <TableCell>は (ха)</TableCell>
                    <TableCell>ひ (хи)</TableCell>
                    <TableCell>ふ (фу)</TableCell>
                    <TableCell>へ (хэ)</TableCell>
                    <TableCell>ほ (хо)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>М</TableCell>
                    <TableCell>ま (ма)</TableCell>
                    <TableCell>み (ми)</TableCell>
                    <TableCell>む (му)</TableCell>
                    <TableCell>め (мэ)</TableCell>
                    <TableCell>も (мо)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Я</TableCell>
                    <TableCell>や (я)</TableCell>
                    <TableCell>—</TableCell>
                    <TableCell>ゆ (ю)</TableCell>
                    <TableCell>—</TableCell>
                    <TableCell>よ (ё)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Р</TableCell>
                    <TableCell>ら (ра)</TableCell>
                    <TableCell>り (ри)</TableCell>
                    <TableCell>る (ру)</TableCell>
                    <TableCell>れ (рэ)</TableCell>
                    <TableCell>ろ (ро)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>В</TableCell>
                    <TableCell>わ (ва)</TableCell>
                    <TableCell>—</TableCell>
                    <TableCell>—</TableCell>
                    <TableCell>—</TableCell>
                    <TableCell>を (о/во)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Н</TableCell>
                    <TableCell>ん (н/м)</TableCell>
                    <TableCell colSpan={4}></TableCell>
                  </TableRow>
                </tbody>
              </Table>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.2em' }}>✍️ 2. Катакана (カタカナ)</span>
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>📌 Что это:</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Другая слоговая азбука, тоже из 46 символов (один к одному с хираганой по звукам).
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>📚 Используется для:</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Иностранных слов (например, компьютер → コンピューター)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Имен иностранных людей, городов (マイク, ニューヨーク)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Звуковых эффектов в манге (ドカン！)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Подчёркивания, акцента (как курсив в японском)
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>🧠 Пример:</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • アイスクリーム — мороженое
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • テレビ — телевизор
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.1em' }}>🇯🇵 Катакана (カタカナ)</span>
              </LessonParagraph>
              
              <Table>
                <thead>
                  <TableRow>
                    <TableHeader>Ряд</TableHeader>
                    <TableHeader>А</TableHeader>
                    <TableHeader>И</TableHeader>
                    <TableHeader>У</TableHeader>
                    <TableHeader>Э</TableHeader>
                    <TableHeader>О</TableHeader>
                  </TableRow>
                </thead>
                <tbody>
                  <TableRow>
                    <TableCell>А</TableCell>
                    <TableCell>ア (а)</TableCell>
                    <TableCell>イ (и)</TableCell>
                    <TableCell>ウ (у)</TableCell>
                    <TableCell>エ (э)</TableCell>
                    <TableCell>オ (о)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>К</TableCell>
                    <TableCell>カ (ка)</TableCell>
                    <TableCell>キ (ки)</TableCell>
                    <TableCell>ク (ку)</TableCell>
                    <TableCell>ケ (кэ)</TableCell>
                    <TableCell>コ (ко)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>С</TableCell>
                    <TableCell>サ (са)</TableCell>
                    <TableCell>シ (щи)</TableCell>
                    <TableCell>ス (су)</TableCell>
                    <TableCell>セ (сэ)</TableCell>
                    <TableCell>ソ (со)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Т</TableCell>
                    <TableCell>タ (та)</TableCell>
                    <TableCell>チ (чи)</TableCell>
                    <TableCell>ツ (цу)</TableCell>
                    <TableCell>テ (тэ)</TableCell>
                    <TableCell>ト (то)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Н</TableCell>
                    <TableCell>ナ (на)</TableCell>
                    <TableCell>ニ (ни)</TableCell>
                    <TableCell>ヌ (ну)</TableCell>
                    <TableCell>ネ (нэ)</TableCell>
                    <TableCell>ノ (но)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Х</TableCell>
                    <TableCell>ハ (ха)</TableCell>
                    <TableCell>ヒ (hi)</TableCell>
                    <TableCell>フ (фу)</TableCell>
                    <TableCell>ヘ (хэ)</TableCell>
                    <TableCell>ホ (хо)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>М</TableCell>
                    <TableCell>マ (ма)</TableCell>
                    <TableCell>ミ (mi)</TableCell>
                    <TableCell>ム (му)</TableCell>
                    <TableCell>メ (me)</TableCell>
                    <TableCell>モ (мо)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Я</TableCell>
                    <TableCell>ヤ (я)</TableCell>
                    <TableCell>—</TableCell>
                    <TableCell>ユ (ю)</TableCell>
                    <TableCell>—</TableCell>
                    <TableCell>ヨ (ё)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Р</TableCell>
                    <TableCell>ラ (ра)</TableCell>
                    <TableCell>リ (ри)</TableCell>
                    <TableCell>ル (ру)</TableCell>
                    <TableCell>レ (рэ)</TableCell>
                    <TableCell>ロ (ро)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>В</TableCell>
                    <TableCell>ワ (ва)</TableCell>
                    <TableCell>—</TableCell>
                    <TableCell>—</TableCell>
                    <TableCell>—</TableCell>
                    <TableCell>ヲ (о/во)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Н</TableCell>
                    <TableCell>ン (н/м)</TableCell>
                    <TableCell colSpan={4}></TableCell>
                  </TableRow>
                </tbody>
              </Table>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.2em' }}>🌟 При добавлении определенных частиц к символам слоговых азбук (как хираганы, так и катаканы) произношение меняется</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>◾ Дакутон (〃) — озвончение (для строк К, С, Т и Х):</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                か → が (га), さ → ざ (за), た → だ (да), は → ば (ба)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>◾ Хандакутон (◌゜) — полузвонкие (только для строки Х):</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                は → ぱ (па), ひ → ぴ (пи), ふ → ぷ (пу)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>◾ Комбинированные слоги (や, ゆ, よ маленькие):</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                き + ゃ → きゃ (кя), し + ゅ → しゅ (щу), ち + ょ → ちょ (чё)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>◾ Удвоение согласной (つ, ツ маленькие):</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                もっと/モット (мотто)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>◾ Удвоение гласной (только для катаканы):</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                モー (моо), クリーム (курииму)
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.2em' }}>✍️ 3. Кандзи (漢字)</span>
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>📌 Что это:</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Иероглифы китайского происхождения. Каждый знак — это корень со значением, а не просто звук. Так как их очень много и у каждого несколько произношений, таблица приводится не будет, иероглифы будут учиться по контексту
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>📚 Используется для:</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Основных смысловых слов: существительных, глаголов, прилагательных
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Сложных слов (например: 電話 — телефон)
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>🧠 Пример:</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • 山 (やま) — гора
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • 食べる（たべる）— есть
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • 学校（がっこう）— школа
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>✅ Кандзи может иметь несколько чтений:</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • 音読み（おんよみ）— "китайское" чтение
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • 訓読み（くんよみ）— "японское" чтение
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>🧩 Комбинирование</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                В одном предложении часто смешиваются все три системы:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                私はパンを食べました。<br/>
                (わたし は パン を たべました。)<br/>
                Я ел хлеб.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                私 — кандзи<br/>
                は, を, ました — хирагана<br/>
                パン — катакана (заимствованное слово "хлеб")
              </LessonParagraph> 
            </>
          );
        } else {
          return (
            <>
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>The Japanese language has three writing systems, each with its own specific function. Here's a clear description:</span>
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.2em' }}>✍️ 1. Hiragana (ひらがな)</span>
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>📌 What is it:</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                A syllabary consisting of 46 basic characters.
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>📚 Used for:</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Grammatical endings (verb and adjective conjugations)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Particles (は、を、が, etc.)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Japanese words that don't have or don't use kanji
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Furigana (reading hints above kanji)
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>🧠 Examples:</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • たべます — to eat (verb in polite form)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • おんなのこ（女の子）— girl (furigana: おんなのこ)
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.1em' }}>🇯🇵 Hiragana Chart (ひらがな)</span>
              </LessonParagraph>
              
              <Table>
                <thead>
                  <TableRow>
                    <TableHeader>Row</TableHeader>
                    <TableHeader>A</TableHeader>
                    <TableHeader>I</TableHeader>
                    <TableHeader>U</TableHeader>
                    <TableHeader>E</TableHeader>
                    <TableHeader>O</TableHeader>
                  </TableRow>
                </thead>
                <tbody>
                  <TableRow>
                    <TableCell>A</TableCell>
                    <TableCell>あ (a)</TableCell>
                    <TableCell>い (i)</TableCell>
                    <TableCell>う (u)</TableCell>
                    <TableCell>え (e)</TableCell>
                    <TableCell>お (o)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>K</TableCell>
                    <TableCell>か (ka)</TableCell>
                    <TableCell>き (ki)</TableCell>
                    <TableCell>く (ku)</TableCell>
                    <TableCell>け (ke)</TableCell>
                    <TableCell>こ (ko)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>S</TableCell>
                    <TableCell>さ (sa)</TableCell>
                    <TableCell>し (shi)</TableCell>
                    <TableCell>す (su)</TableCell>
                    <TableCell>せ (se)</TableCell>
                    <TableCell>そ (so)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>T</TableCell>
                    <TableCell>た (ta)</TableCell>
                    <TableCell>ち (chi)</TableCell>
                    <TableCell>つ (tsu)</TableCell>
                    <TableCell>て (te)</TableCell>
                    <TableCell>と (to)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>N</TableCell>
                    <TableCell>な (na)</TableCell>
                    <TableCell>に (ni)</TableCell>
                    <TableCell>ぬ (nu)</TableCell>
                    <TableCell>ね (ne)</TableCell>
                    <TableCell>の (no)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>H</TableCell>
                    <TableCell>は (ha)</TableCell>
                    <TableCell>ひ (hi)</TableCell>
                    <TableCell>ふ (fu)</TableCell>
                    <TableCell>へ (he)</TableCell>
                    <TableCell>ほ (ho)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>M</TableCell>
                    <TableCell>ま (ma)</TableCell>
                    <TableCell>み (mi)</TableCell>
                    <TableCell>む (mu)</TableCell>
                    <TableCell>め (me)</TableCell>
                    <TableCell>も (mo)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Y</TableCell>
                    <TableCell>や (ya)</TableCell>
                    <TableCell>—</TableCell>
                    <TableCell>ゆ (yu)</TableCell>
                    <TableCell>—</TableCell>
                    <TableCell>よ (yo)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>R</TableCell>
                    <TableCell>ら (ra)</TableCell>
                    <TableCell>り (ri)</TableCell>
                    <TableCell>る (ru)</TableCell>
                    <TableCell>れ (re)</TableCell>
                    <TableCell>ろ (ro)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>W</TableCell>
                    <TableCell>わ (wa)</TableCell>
                    <TableCell>—</TableCell>
                    <TableCell>—</TableCell>
                    <TableCell>—</TableCell>
                    <TableCell>を (o/wo)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>N</TableCell>
                    <TableCell>ん (n/m)</TableCell>
                    <TableCell colSpan={4}></TableCell>
                  </TableRow>
                </tbody>
              </Table>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.2em' }}>✍️ 2. Katakana (カタカナ)</span>
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>📌 What is it:</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Another syllabary, also consisting of 46 characters (matching hiragana sounds one-to-one).
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>📚 Used for:</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Foreign words (e.g., computer → コンピューター)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Foreign names, cities (マイク, ニューヨーク)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Sound effects in manga (ドカン！)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Emphasis (like italics in Japanese)
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>🧠 Examples:</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • アイスクリーム — ice cream
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • テレビ — television
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.1em' }}>🇯🇵 Katakana Chart (カタカナ)</span>
              </LessonParagraph>
              
              <Table>
                <thead>
                  <TableRow>
                    <TableHeader>Row</TableHeader>
                    <TableHeader>A</TableHeader>
                    <TableHeader>I</TableHeader>
                    <TableHeader>U</TableHeader>
                    <TableHeader>E</TableHeader>
                    <TableHeader>O</TableHeader>
                  </TableRow>
                </thead>
                <tbody>
                  <TableRow>
                    <TableCell>A</TableCell>
                    <TableCell>ア (a)</TableCell>
                    <TableCell>イ (i)</TableCell>
                    <TableCell>ウ (u)</TableCell>
                    <TableCell>エ (e)</TableCell>
                    <TableCell>オ (o)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>K</TableCell>
                    <TableCell>カ (ka)</TableCell>
                    <TableCell>キ (ki)</TableCell>
                    <TableCell>ク (ku)</TableCell>
                    <TableCell>ケ (ke)</TableCell>
                    <TableCell>コ (ko)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>S</TableCell>
                    <TableCell>サ (sa)</TableCell>
                    <TableCell>シ (shi)</TableCell>
                    <TableCell>ス (su)</TableCell>
                    <TableCell>セ (se)</TableCell>
                    <TableCell>ソ (so)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>T</TableCell>
                    <TableCell>タ (ta)</TableCell>
                    <TableCell>チ (chi)</TableCell>
                    <TableCell>ツ (tsu)</TableCell>
                    <TableCell>テ (te)</TableCell>
                    <TableCell>ト (to)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>N</TableCell>
                    <TableCell>ナ (na)</TableCell>
                    <TableCell>ニ (ni)</TableCell>
                    <TableCell>ヌ (nu)</TableCell>
                    <TableCell>ネ (ne)</TableCell>
                    <TableCell>ノ (no)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>H</TableCell>
                    <TableCell>ハ (ha)</TableCell>
                    <TableCell>ヒ (hi)</TableCell>
                    <TableCell>フ (fu)</TableCell>
                    <TableCell>ヘ (he)</TableCell>
                    <TableCell>ホ (ho)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>M</TableCell>
                    <TableCell>マ (ma)</TableCell>
                    <TableCell>ミ (mi)</TableCell>
                    <TableCell>ム (mu)</TableCell>
                    <TableCell>メ (me)</TableCell>
                    <TableCell>モ (mo)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Y</TableCell>
                    <TableCell>ヤ (ya)</TableCell>
                    <TableCell>—</TableCell>
                    <TableCell>ユ (yu)</TableCell>
                    <TableCell>—</TableCell>
                    <TableCell>ヨ (yo)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>R</TableCell>
                    <TableCell>ラ (ra)</TableCell>
                    <TableCell>リ (ri)</TableCell>
                    <TableCell>ル (ru)</TableCell>
                    <TableCell>レ (re)</TableCell>
                    <TableCell>ロ (ro)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>W</TableCell>
                    <TableCell>ワ (wa)</TableCell>
                    <TableCell>—</TableCell>
                    <TableCell>—</TableCell>
                    <TableCell>—</TableCell>
                    <TableCell>ヲ (o/wo)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>N</TableCell>
                    <TableCell>ン (n/m)</TableCell>
                    <TableCell colSpan={4}></TableCell>
                  </TableRow>
                </tbody>
              </Table>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.2em' }}>🌟 When adding certain particles to syllabary characters (both hiragana and katakana), the pronunciation changes</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>◾ Dakuten (〃) — voicing marks (for K, S, T, and H rows):</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                か → が (ga), さ → ざ (za), た → だ (da), は → ば (ba)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>◾ Handakuten (◌゜) — half-voicing (only for H row):</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                は → ぱ (pa), ひ → ぴ (pi), ふ → ぷ (pu)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>◾ Комбинированные слоги (や, ゆ, よ маленькие):</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                き + ゃ → きゃ (kya), し + ゅ → しゅ (shu), ち + ょ → ちょ (cho)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>◾ Удвоение согласной (つ, ツ маленькие):</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                もっと/モット (мотто)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>◾ Удвоение гласной (только для катаканы):</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                モー (моо), クリーム (курииму)
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.2em' }}>✍️ 3. Кандзи (漢字)</span>
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>📌 Что это:</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Иероглифы китайского происхождения. Каждый знак — это корень со значением, а не просто звук. Так как их очень много и у каждого несколько произношений, таблица приводится не будет, иероглифы будут учиться по контексту
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>📚 Используется для:</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Основных смысловых слов: существительных, глаголов, прилагательных
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Сложных слов (например: 電話 — телефон)
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>🧠 Пример:</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • 山 (やま) — гора
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • 食べる（たべる）— есть
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • 学校（がっこう）— школа
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>✅ Кандзи может иметь несколько чтений:</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • 音読み（おんよみ）— "китайское" чтение
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • 訓読み（くんよみ）— "японское" чтение
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>🧩 Комбинирование</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                В одном предложении часто смешиваются все три системы:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                私はパンを食べました。<br/>
                (わたし は パン を たべました。)<br/>
                Я ел хлеб.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                私 — кандзи<br/>
                は, を, ました — хирагана<br/>
                パン — катакана (заимствованное слово "хлеб")
              </LessonParagraph> 
            </>
          );
        }
      } else if (state.user?.selectedLanguage === 'en') {
        if (t('language') === 'ru') {
          return (
            <>
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>🔹 Артикли в английском языке</span>
              </LessonParagraph>
                
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.1em' }}>📌 Что такое артикли?</span>
              </LessonParagraph>
                
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Артикли — это небольшие слова, которые употребляются перед существительными. Они помогают определить, говорим ли мы о конкретном предмете или о предмете в общем смысле.
              </LessonParagraph>
                
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                В английском языке есть два типа артиклей:
              </LessonParagraph>
                
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • <strong>Определённый артикль</strong>: the
              </LessonParagraph>
                
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • <strong>Неопределённый артикль</strong>: a / an
              </LessonParagraph>
                
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>1. Определённый артикль "the"</span>
              </LessonParagraph>
                
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Используется, когда мы говорим о:
              </LessonParagraph>
                
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • Конкретном, известном предмете или человеке
              </LessonParagraph>
                
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • Предмете, который уже упоминался ранее
              </LessonParagraph>
                
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • Единственных в своём роде вещах
              </LessonParagraph>
                
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Примеры:
              </LessonParagraph>
                
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • The book on the table is mine. (Книга на столе - моя.) - мы говорим о конкретной книге
              </LessonParagraph>
                
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • I bought a dress yesterday. The dress is blue. (Я купила платье вчера. Платье синее.) - во втором предложении платье уже известно
              </LessonParagraph>
                
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • The sun rises in the east. (Солнце встаёт на востоке.) - единственное в своём роде
              </LessonParagraph>
                
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>2. Неопределённый артикль "a/an"</span>
              </LessonParagraph>
                
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Используется, когда мы говорим о:
              </LessonParagraph>
                
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • Предмете, который упоминается впервые
              </LessonParagraph>
                
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • Одном из многих подобных предметов
              </LessonParagraph>
                
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • Предмете в общем смысле
              </LessonParagraph>
                
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Разница между "a" и "an":
              </LessonParagraph>
                
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • "a" используется перед словами, начинающимися с согласного звука
              </LessonParagraph>
                
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • "an" используется перед словами, начинающимися с гласного звука
              </LessonParagraph>
                
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Примеры:
              </LessonParagraph>
                
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • I need a pencil. (Мне нужен карандаш.) - один из многих
              </LessonParagraph>
                
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • She is an engineer. (Она инженер.) - профессия в общем смысле
              </LessonParagraph>
                
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • An apple a day keeps the doctor away. (Яблоко в день держит доктора подальше.) - общее утверждение
              </LessonParagraph>
                
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>3. Отсутствие артикля (нулевой артикль)</span>
              </LessonParagraph>
                
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                В некоторых случаях артикль не используется:
              </LessonParagraph>
                
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • С неисчисляемыми существительными в общем смысле
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • С существительными во множественном числе в общем смысле
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • С именами людей, названиями большинства стран, городов
              </LessonParagraph>
                
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • С приёмами пищи, видами спорта, днями недели, месяцами
              </LessonParagraph>
                
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Примеры:
              </LessonParagraph>
                
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • Water is essential for life. (Вода необходима для жизни.) - неисчисляемое существительное
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • Cats are popular pets. (Кошки - популярные домашние животные.) - множественное число в общем смысле
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • Maria lives in Moscow. (Мария живёт в Москве.) - имя человека и город
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • We usually have dinner at 7pm. (Мы обычно ужинаем в 7 вечера.) - приём пищи
              </LessonParagraph>
                
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>🔸 Особые случаи употребления</span>
              </LessonParagraph>
              
              <Table>
                <thead>
                  <TableRow>
                    <TableHeader>Случай</TableHeader>
                    <TableHeader>Артикль</TableHeader>
                    <TableHeader>Пример</TableHeader>
                  </TableRow>
                </thead>
                <tbody>
                  <TableRow>
                    <TableCell>Музыкальные инструменты</TableCell>
                    <TableCell>the</TableCell>
                    <TableCell>She plays the piano.</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Океаны, моря, реки</TableCell>
                    <TableCell>the</TableCell>
                    <TableCell>The Pacific Ocean, the Thames</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Горные цепи</TableCell>
                    <TableCell>the</TableCell>
                    <TableCell>The Alps, the Himalayas</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Отдельные горы</TableCell>
                    <TableCell>обычно без артикля</TableCell>
                    <TableCell>Mount Everest, Kilimanjaro</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Страны (ед. число)</TableCell>
                    <TableCell>обычно без артикля</TableCell>
                    <TableCell>Russia, France, Japan</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Страны (мн. число или с Republic, States и т.д.)</TableCell>
                    <TableCell>the</TableCell>
                    <TableCell>The Netherlands, the USA</TableCell>
                  </TableRow>
                </tbody>
              </Table>
                
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>📝 Важные выражения с артиклями</span>
              </LessonParagraph>
                
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Существуют устойчивые выражения, где артикли используются определённым образом:
              </LessonParagraph>
                
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                С артиклем "the":
              </LessonParagraph>
                
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • in the morning/afternoon/evening (утром/днём/вечером)
              </LessonParagraph>
                
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • play the guitar/piano (играть на гитаре/пианино)
              </LessonParagraph>
                
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • the same (то же самое)
              </LessonParagraph>
                
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                С артиклем "a/an":
              </LessonParagraph>
                
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • as a result (в результате)
              </LessonParagraph>
                
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • have a good time (хорошо провести время)
              </LessonParagraph>
                
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • once a week/month/year (раз в неделю/месяц/год)
              </LessonParagraph>
                
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Без артикля:
              </LessonParagraph>
                
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • at night (ночью)
              </LessonParagraph>
                
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • by car/bus/plane (на машине/автобусе/самолёте)
              </LessonParagraph>
                
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • go to school/work/bed (идти в школу/на работу/спать)
              </LessonParagraph>
                
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>⚠️ Распространённые ошибки</span>
              </LessonParagraph>
                
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                1. Использование "a" вместо "an" перед гласным звуком:
                <br />❌ a apple
                <br />✓ an apple
              </LessonParagraph>
                
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                2. Использование артикля с неисчисляемыми существительными:
                <br />❌ a water, an information
                <br />✓ water, information
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                3. Пропуск "the" с уникальными предметами:
                <br />❌ Sun is shining.
                <br />✓ The sun is shining.
              </LessonParagraph>
                
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                4. Использование артикля с названиями стран:
                <br />❌ The France is a beautiful country.
                <br />✓ France is a beautiful country.
              </LessonParagraph>
                
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>🧠 Советы по запоминанию</span>
              </LessonParagraph>
                
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • "The" - Думайте о конкретности: «Тот самый предмет, о котором мы знаем».
              </LessonParagraph>
                
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • "A/An" - Один из многих: «Какой-то предмет, любой из группы похожих».
              </LessonParagraph> 
                
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Для "a" и "an" важен звук, а не буква: "a university" (звук 'ю'), но "an hour" (звук начинается с гласной).
              </LessonParagraph>
                
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Старайтесь запоминать устойчивые выражения целиком, с правильными артиклями.
              </LessonParagraph> 
            </>
          );
        } else {
          return (
            <>
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>🔹 In English, there are two types of articles:</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Definite article – <strong>the</strong>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Indefinite articles – <strong>a / an</strong>
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#EA4335', fontSize: '1.2em' }}>🔸 Когда использовать "a" или "an" (неопределённый артикль):</span>
              </LessonParagraph>
              
              <LessonParagraph>
                Используются, когда:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • речь идёт о предмете в первый раз;
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • предмет любой, не конкретный;
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • перед исчисляемыми существительными в единственном числе.
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>🔹 "a" – перед словами, начинающимися на согласный звук:</span><br/>
                → a cat, a book, a university (внимание на звук "ju" в "university")
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>🔹 "an" – перед словами, начинающимися на гласный звук:</span><br/>
                → an apple, an hour, an idea
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#EA4335', fontSize: '1.2em' }}>🔸 Когда использовать "the" (определённый артикль):</span>
              </LessonParagraph>
              
              <LessonParagraph>
                Используется, когда:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • мы говорим о конкретном предмете, который уже был упомянут или всем известен;
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • что-то уникальное или один в своём роде;
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • есть пояснение, какой именно предмет имеется в виду.
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>🔹 Примеры:</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • I saw a dog. <strong>The</strong> dog was barking.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • <strong>The</strong> sun is shining.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • <strong>The</strong> book on the table is mine.
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#EA4335', fontSize: '1.2em' }}>🔸 Когда артикль не нужен:</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • перед неисчисляемыми или множественными существительными, когда речь идёт о чём-то вообще: <br/>
                → I love music.<br/>
                → Books are useful.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • перед именами собственными: <br/>
                → John lives in London.
              </LessonParagraph>
            </>
          );
        }
      }
    } else if (grammarId === '2') {
      if (state.user?.selectedLanguage === 'ja') {
        if (t('language') === 'ru') {
          return (
            <>
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>🧱 Строение предложения в японском языке</span>
              </LessonParagraph>
              
              <LessonParagraph>
                В японском языке порядок слов не как в русском или английском. Главный принцип:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                👉 [Тема] + [Дополнение] + [Глагол]
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                (SOV — Subject-Object-Verb)
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>🔸 Пример:</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                私はりんごを食べます。<br/>
                Watashi wa ringo o tabemasu.<br/>
                Я яблоко ем. (Я ем яблоко.)
              </LessonParagraph>
              
              <Table>
                <thead>
                  <TableRow>
                    <TableHeader>Часть</TableHeader>
                    <TableHeader>Японский</TableHeader>
                    <TableHeader>Объяснение</TableHeader>
                  </TableRow>
                </thead>
                <tbody>
                  <TableRow>
                    <TableCell>私は</TableCell>
                    <TableCell>watashi wa</TableCell>
                    <TableCell>Я (тема предложения, частица は)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>りんごを</TableCell>
                    <TableCell>ringo o</TableCell>
                    <TableCell>яблоко (объект, частица を)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>食べます</TableCell>
                    <TableCell>tabemasu</TableCell>
                    <TableCell>ем (глагол вежливой формы)</TableCell>
                  </TableRow>
                </tbody>
              </Table>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>🔸 Глагол всегда в конце предложения.</span>
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>🔸 Частицы (важнейшие служебные слова):</span>
              </LessonParagraph>
              
              <Table>
                <thead>
                  <TableRow>
                    <TableHeader>Частица</TableHeader>
                    <TableHeader>Функция</TableHeader>
                    <TableHeader>Пример</TableHeader>
                  </TableRow>
                </thead>
                <tbody>
                  <TableRow>
                    <TableCell>は (wa)</TableCell>
                    <TableCell>Тема предложения</TableCell>
                    <TableCell>私は学生です。</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>が (ga)</TableCell>
                    <TableCell>Подлежащее, которое подчёркивается</TableCell>
                    <TableCell>猫が好きです。</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>を (o)</TableCell>
                    <TableCell>Прямое дополнение</TableCell>
                    <TableCell>パンを食べます。</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>に / へ</TableCell>
                    <TableCell>Направление действия (куда?)</TableCell>
                    <TableCell>学校に行きます。</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>で</TableCell>
                    <TableCell>Место действия</TableCell>
                    <TableCell>家で勉強します。</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>の</TableCell>
                    <TableCell>Принадлежность ("A の B" = "B A'а")</TableCell>
                    <TableCell>友達の本です。</TableCell>
                  </TableRow>
                </tbody>
              </Table>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>🪷 Вежливость и уровни речи в японском</span>
              </LessonParagraph>
              
              <LessonParagraph>
                В японском несколько уровней вежливости, и они зависят от:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Статуса собеседника
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Ситуации (официальная или нет)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Ваших намерений (проявление уважения или скромности)
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>1. 普通形（ふつうけい）— Простая (разговорная) форма</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Используется между друзьями, в неформальной обстановке.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Глаголы и прилагательные в базовой форме:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                食べる (есть), 行く (идти), 元気だ (здоров)
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>2. 丁寧語（ていねいご）— Вежливая форма</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Используется при общении с незнакомыми, в магазинах, на работе.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Глаголы заканчиваются на ～ます／～です:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                食べます、行きます、元気です
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>3. 敬語（けいご）— Уважительная речь</span>
              </LessonParagraph>
              
              <LessonParagraph>
                Подразделяется на два подтипа:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                <span style={{ color: '#4CAF50', fontSize: '1em' }}>📌 尊敬語（そんけいご）— Возвышение действий собеседника</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • Используется, когда говоришь о действиях вышестоящего.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • Примеры:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '60px' }}>
                言う → おっしゃる（говорить）
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '60px' }}>
                行く → いらっしゃる（идти/приходить）
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                <span style={{ color: '#4CAF50', fontSize: '1em' }}>📌 謙譲語（けんじょうご）— Скромная речь</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • Используется, когда говоришь о себе в пользу собеседника.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • Примеры:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '60px' }}>
                言う → 申す（говорить о себе）
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '60px' }}>
                行く → 参る（идти о себе）
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>🧠 Пример одного предложения в трёх уровнях:</span>
              </LessonParagraph>
              
              <Table>
                <thead>
                  <TableRow>
                    <TableHeader>Уровень</TableHeader>
                    <TableHeader>Фраза</TableHeader>
                    <TableHeader>Перевод</TableHeader>
                  </TableRow>
                </thead>
                <tbody>
                  <TableRow>
                    <TableCell>Простая форма</TableCell>
                    <TableCell>行くよ！</TableCell>
                    <TableCell>Пойду!</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Вежливая форма</TableCell>
                    <TableCell>行きます。</TableCell>
                    <TableCell>Я пойду.</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Уважительная</TableCell>
                    <TableCell>いらっしゃいますか？</TableCell>
                    <TableCell>Вы пойдёте? (вежл.)</TableCell>
                  </TableRow>
                </tbody>
              </Table>
            </>
          );
        } else {
          return (
            <>
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>🧱 Japanese Sentence Structure</span>
              </LessonParagraph>
              
              <LessonParagraph>
                Japanese sentence structure differs from English. The main principle is:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                👉 [Subject] + [Object] + [Verb]
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                (SOV — Subject-Object-Verb)
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>🔹 Example:</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                私はりんごを食べます。<br/>
                Watashi wa ringo o tabemasu.<br/>
                I apple eat. (I eat an apple.)
              </LessonParagraph>
              
              <Table>
                <thead>
                  <TableRow>
                    <TableHeader>Part</TableHeader>
                    <TableHeader>Japanese</TableHeader>
                    <TableHeader>Explanation</TableHeader>
                  </TableRow>
                </thead>
                <tbody>
                  <TableRow>
                    <TableCell>私は</TableCell>
                    <TableCell>watashi wa</TableCell>
                    <TableCell>I (topic of the sentence, particle は)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>りんごを</TableCell>
                    <TableCell>ringo o</TableCell>
                    <TableCell>apple (object, particle を)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>食べます</TableCell>
                    <TableCell>tabemasu</TableCell>
                    <TableCell>eat (verb in polite form)</TableCell>
                  </TableRow>
                </tbody>
              </Table>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>🔸 The verb always comes at the end of the sentence.</span>
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>🔸 Particles (important functional words):</span>
              </LessonParagraph>
              
              <Table>
                <thead>
                  <TableRow>
                    <TableHeader>Particle</TableHeader>
                    <TableHeader>Function</TableHeader>
                    <TableHeader>Example</TableHeader>
                  </TableRow>
                </thead>
                <tbody>
                  <TableRow>
                    <TableCell>は (wa)</TableCell>
                    <TableCell>Topic marker</TableCell>
                    <TableCell>私は学生です。(I am a student.)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>が (ga)</TableCell>
                    <TableCell>Subject marker, with emphasis</TableCell>
                    <TableCell>猫が好きです。(I like cats.)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>を (o)</TableCell>
                    <TableCell>Direct object marker</TableCell>
                    <TableCell>パンを食べます。(I eat bread.)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>に / へ</TableCell>
                    <TableCell>Direction of action (to where?)</TableCell>
                    <TableCell>学校に行きます。(I go to school.)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>で</TableCell>
                    <TableCell>Location of action</TableCell>
                    <TableCell>家で勉強します。(I study at home.)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>の</TableCell>
                    <TableCell>Possession ("A の B" = "B of A")</TableCell>
                    <TableCell>友達の本です。(It's my friend's book.)</TableCell>
                  </TableRow>
                </tbody>
              </Table>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>🪷 Politeness and Speech Levels in Japanese</span>
              </LessonParagraph>
              
              <LessonParagraph>
                Japanese has several levels of politeness that depend on:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • The status of the person you're speaking to
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • The situation (formal or informal)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Your intentions (showing respect or humility)
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>1. 普通形（ふつうけい）— Plain form</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Used between friends, in casual settings.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Verbs and adjectives in their basic form:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                食べる (to eat), 行く (to go), 元気だ (to be well)
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>2. 丁寧語（ていねいご）— Polite form</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Used with strangers, in shops, at work.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Verbs end with ～ます／～です:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                食べます、行きます、元気です
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>3. 敬語（けいご）— Honorific speech</span>
              </LessonParagraph>
              
              <LessonParagraph>
                Divided into two subtypes:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                <span style={{ color: '#4CAF50', fontSize: '1em' }}>📌 尊敬語（そんけいご）— Respectful language</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • Used when talking about actions of someone of higher status.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • Examples:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '60px' }}>
                言う → おっしゃる (to say/speak)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '60px' }}>
                行く → いらっしゃる (to go/come)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                <span style={{ color: '#4CAF50', fontSize: '1em' }}>📌 謙譲語（けんじょうご）— Humble language</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • Used when talking about yourself to someone of higher status.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • Examples:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '60px' }}>
                言う → 申す (to say/speak about oneself)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '60px' }}>
                行く → 参る (to go about oneself)
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>🧠 Example of one sentence in three levels:</span>
              </LessonParagraph>
              
              <Table>
                <thead>
                  <TableRow>
                    <TableHeader>Level</TableHeader>
                    <TableHeader>Phrase</TableHeader>
                    <TableHeader>Translation</TableHeader>
                  </TableRow>
                </thead>
                <tbody>
                  <TableRow>
                    <TableCell>Plain form</TableCell>
                    <TableCell>行くよ！</TableCell>
                    <TableCell>I'll go!</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Polite form</TableCell>
                    <TableCell>行きます。</TableCell>
                    <TableCell>I will go.</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Honorific</TableCell>
                    <TableCell>いらっしゃいますか？</TableCell>
                    <TableCell>Will you go? (polite)</TableCell>
                  </TableRow>
                </tbody>
              </Table>
            </>
          );
        }
      } else if (state.user?.selectedLanguage === 'de') {
        if (t('language') === 'ru') {
          return (
          <>
            <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>🔹 Общие правила: что нужно знать</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Множественное число всегда с артиклем "die":
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                der Tisch → die Tische
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                das Buch → die Bücher
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                die Frau → die Frauen
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Форму Plural нужно учить вместе с существительным!
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                Как в словарях: das Kind, Pl. Kinder
            </LessonParagraph>
            
            <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.2em' }}>🔸 Способы образования множественного числа</span>
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>1. Добавление -e</span>
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '20px' }}>
                Очень частая форма, особенно для мужского и среднего рода
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '20px' }}>
                Иногда с умлаутом (ä, ö, ü)
              </LessonParagraph>
              
              <LessonParagraph>
              Примеры:
            </LessonParagraph>
            
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                der Tisch → die Tische
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                das Bild → die Bilder
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                der Apfel → die Äpfel
            </LessonParagraph>
            
            <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>2. Добавление -er</span>
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '20px' }}>
                Чаще всего у среднего рода
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '20px' }}>
                Обычно с умлаутом
              </LessonParagraph>
              
              <LessonParagraph>
                Примеры:
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '20px' }}>
                das Kind → die Kinder
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                das Buch → die Bücher
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                das Haus → die Häuser
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>3. Добавление -n / -en</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Особенно для женского рода
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Без умлаута
              </LessonParagraph>
              
              <LessonParagraph>
              Примеры:
            </LessonParagraph>
            
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                die Frau → die Frauen
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                die Blume → die Blumen
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                die Studentin → die Studentinnen
            </LessonParagraph>
            
            <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>4. Добавление -s</span>
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '20px' }}>
                Заимствованные слова (иностранные)
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '20px' }}>
                Часто заканчиваются на гласную или ударную -er/-el
              </LessonParagraph>
              
              <LessonParagraph>
              Примеры:
            </LessonParagraph>
            
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                das Auto → die Autos
              </LessonParagraph>
            
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                das Hotel → die Hotels
              </LessonParagraph>
            
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                der Chef → die Chefs
              </LessonParagraph>
            
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>5. Без изменения (нулевое окончание)</span>
              </LessonParagraph>
            
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Некоторые слова не меняются во множественном числе
              </LessonParagraph>
            
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Но артикль меняется на "die"
              </LessonParagraph>
              
              <LessonParagraph>
                Примеры:
              </LessonParagraph>
            
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                der Lehrer → die Lehrer
              </LessonParagraph>
            
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                das Fenster → die Fenster
              </LessonParagraph>
            
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                die Mutter → die Mütter (исключение с умлаутом)
              </LessonParagraph>
            
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>6. Изменение гласной (умлаут)</span>
              </LessonParagraph>
            
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Часто сопровождает изменения или встречается даже без окончания
              </LessonParagraph>
              
              <LessonParagraph>
                Примеры:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                der Mann → die Männer
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                die Stadt → die Städte
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                der Sohn → die Söhne
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.1em' }}>🧠 Как учить?</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Всегда учи существительные вместе с артиклем и формой Plural:
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '40px' }}>
                📌 der Tisch – die Tische
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                📌 das Kind – die Kinder
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                📌 die Lampe – die Lampen
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '20px' }}>
                Пользуйся карточками и тренажёрами (например, Anki или LingQ)
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.1em' }}>📋 Табличка-шпаргалка</span>
              </LessonParagraph>
            
              <Table>
                <thead>
                  <TableRow>
                      <TableHeader>Окончание Plural</TableHeader>
                      <TableHeader>Часто у рода</TableHeader>
                      <TableHeader>Умлаут?</TableHeader>
                      <TableHeader>Пример</TableHeader>
                  </TableRow>
                </thead>
                <tbody>
                  <TableRow>
                      <TableCell>-e</TableCell>
                      <TableCell>м., ср.</TableCell>
                      <TableCell>часто</TableCell>
                      <TableCell>der Hund → die Hunde</TableCell>
                  </TableRow>
                  <TableRow>
                      <TableCell>-er</TableCell>
                      <TableCell>ср.</TableCell>
                      <TableCell>да</TableCell>
                      <TableCell>das Buch → die Bücher</TableCell>
                  </TableRow>
                  <TableRow>
                      <TableCell>-n / -en</TableCell>
                      <TableCell>ж.</TableCell>
                      <TableCell>нет</TableCell>
                      <TableCell>die Frau → die Frauen</TableCell>
                  </TableRow>
                  <TableRow>
                      <TableCell>-s</TableCell>
                      <TableCell>заимств.</TableCell>
                      <TableCell>нет</TableCell>
                      <TableCell>das Auto → die Autos</TableCell>
                  </TableRow>
                  <TableRow>
                      <TableCell>— (без изменения)</TableCell>
                      <TableCell>м., ср.</TableCell>
                      <TableCell>иногда</TableCell>
                      <TableCell>der Lehrer → die Lehrer</TableCell>
                  </TableRow>
                </tbody>
              </Table>
            </>
          );
        } else {
          return (
            <>
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>🔹 General rules: what you need to know</span>
              </LessonParagraph>
            
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Plural forms always use the article "die":
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '40px' }}>
                der Tisch → die Tische
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                das Buch → die Bücher
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                die Frau → die Frauen
              </LessonParagraph>
            
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                You should learn the plural form together with the noun!
              </LessonParagraph>
            
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                As in dictionaries: das Kind, Pl. Kinder
            </LessonParagraph>
            
            <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.2em' }}>🔸 Ways to form plural nouns</span>
              </LessonParagraph>
            
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>1. Adding -e</span>
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '20px' }}>
                Very common form, especially for masculine and neuter nouns
              </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '20px' }}>
                Sometimes with umlaut (ä, ö, ü)
              </LessonParagraph>
            
            <LessonParagraph>
                Examples:
              </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '20px' }}>
                der Tisch → die Tische (the table → the tables)
              </LessonParagraph>
              
            <LessonParagraph style={{ paddingLeft: '20px' }}>
                das Bild → die Bilder (the picture → the pictures)
              </LessonParagraph>
              
            <LessonParagraph style={{ paddingLeft: '20px' }}>
                der Apfel → die Äpfel (the apple → the apples)
              </LessonParagraph>
            
            <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>2. Adding -er</span>
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '20px' }}>
                Most commonly with neuter nouns
              </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '20px' }}>
                Usually with umlaut
              </LessonParagraph>
              
            <LessonParagraph>
                Examples:
              </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '20px' }}>
                das Kind → die Kinder (the child → the children)
              </LessonParagraph>
              
            <LessonParagraph style={{ paddingLeft: '20px' }}>
                das Buch → die Bücher (the book → the books)
              </LessonParagraph>
              
            <LessonParagraph style={{ paddingLeft: '20px' }}>
                das Haus → die Häuser (the house → the houses)
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>3. Adding -n / -en</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Especially for feminine nouns
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Without umlaut
              </LessonParagraph>
              
              <LessonParagraph>
                Examples:
              </LessonParagraph>
            
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                die Frau → die Frauen (the woman → the women)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                die Blume → die Blumen (the flower → the flowers)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                die Studentin → die Studentinnen (the female student → the female students)
              </LessonParagraph>
            
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>4. Adding -s</span>
              </LessonParagraph>
            
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Loan words (foreign words)
              </LessonParagraph>
            
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Often ending in a vowel or stressed -er/-el
              </LessonParagraph>
              
              <LessonParagraph>
                Examples:
              </LessonParagraph>
            
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                das Auto → die Autos (the car → the cars)
              </LessonParagraph>
            
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                das Hotel → die Hotels (the hotel → the hotels)
              </LessonParagraph>
            
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                der Chef → die Chefs (the boss → the bosses)
              </LessonParagraph>
            
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>5. No change (zero ending)</span>
              </LessonParagraph>
            
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Some words don't change in plural
              </LessonParagraph>
            
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                But the article changes to "die"
              </LessonParagraph>
              
              <LessonParagraph>
                Examples:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                der Lehrer → die Lehrer (the teacher → the teachers)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                das Fenster → die Fenster (the window → the windows)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                die Mutter → die Mütter (the mother → the mothers, exception with umlaut)
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>6. Vowel change (umlaut)</span>
              </LessonParagraph>
            
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Often accompanies changes or occurs even without an ending
              </LessonParagraph>
              
              <LessonParagraph>
                Examples:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                der Mann → die Männer (the man → the men)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                die Stadt → die Städte (the city → the cities)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                der Sohn → die Söhne (the son → the sons)
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.1em' }}>🧠 How to learn?</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Always learn nouns together with the article and plural form:
              </LessonParagraph>
            
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                📌 der Tisch – die Tische
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                📌 das Kind – die Kinder
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                📌 die Lampe – die Lampen
              </LessonParagraph>
            
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Use flashcards and training tools (like Anki or LingQ)
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.1em' }}>📋 Quick reference table</span>
              </LessonParagraph>
              
              <Table>
                <thead>
                  <TableRow>
                      <TableHeader>Plural ending</TableHeader>
                      <TableHeader>Common gender</TableHeader>
                      <TableHeader>Umlaut?</TableHeader>
                      <TableHeader>Example</TableHeader>
                  </TableRow>
                </thead>
                <tbody>
                  <TableRow>
                      <TableCell>-e</TableCell>
                      <TableCell>masc., neut.</TableCell>
                      <TableCell>often</TableCell>
                      <TableCell>der Hund → die Hunde</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>-er</TableCell>
                      <TableCell>neut.</TableCell>
                      <TableCell>yes</TableCell>
                      <TableCell>das Buch → die Bücher</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>-n / -en</TableCell>
                      <TableCell>fem.</TableCell>
                      <TableCell>no</TableCell>
                      <TableCell>die Frau → die Frauen</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>-s</TableCell>
                      <TableCell>loan words</TableCell>
                      <TableCell>no</TableCell>
                      <TableCell>das Auto → die Autos</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>— (no change)</TableCell>
                      <TableCell>masc., neut.</TableCell>
                      <TableCell>sometimes</TableCell>
                      <TableCell>der Lehrer → die Lehrer</TableCell>
                    </TableRow>
                  </tbody>
                </Table>
            </>
          );
        }
      } else if (state.user?.selectedLanguage === 'en') {
        if (t('language') === 'ru') {
          return (
            <>
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>🔹 Множественное число в английском языке</span>
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.1em' }}>📌 Основные правила:</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                В английском языке множественное число существительных обычно образуется путём добавления окончания <strong>-s</strong> к форме единственного числа.
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>1. Стандартное правило: добавление -s</span>
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '20px' }}>
              Примеры:
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '40px' }}>
                • book → books (книга → книги)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • cat → cats (кошка → кошки)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • table → tables (стол → столы)
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>2. Окончание -es после шипящих звуков</span>
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '20px' }}>
                Если слово заканчивается на -s, -ss, -sh, -ch, -x, -z, то добавляется <strong>-es</strong>:
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '40px' }}>
                • bus → buses (автобус → автобусы)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • box → boxes (коробка → коробки)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • brush → brushes (щётка → щётки)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • watch → watches (часы → часы)
            </LessonParagraph>
            
            <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>3. Окончание на -y</span>
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '20px' }}>
                Если слово заканчивается на <strong>-y</strong> после согласной, то <strong>y → ies</strong>:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • city → cities (город → города)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • baby → babies (ребёнок → дети)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Если перед -y стоит гласная, то просто добавляется -s:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • toy → toys (игрушка → игрушки)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • boy → boys (мальчик → мальчики)
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>4. Окончание на -f/-fe</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Если слово заканчивается на <strong>-f</strong> или <strong>-fe</strong>, часто (но не всегда) происходит изменение <strong>f → v</strong> + <strong>es</strong>:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • leaf → leaves (лист → листья)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • knife → knives (нож → ножи)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • wife → wives (жена → жёны)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Исключения: roofs, beliefs, chiefs, safes
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>5. Окончание на -o</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Если слово заканчивается на <strong>-o</strong>, часто добавляется <strong>-es</strong>:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • potato → potatoes (картофель → картофель)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • tomato → tomatoes (помидор → помидоры)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Но есть исключения, когда просто добавляется -s:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • photo → photos (фотография → фотографии)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • piano → pianos (пианино → пианино)
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.2em' }}>🔸 Неправильные формы множественного числа</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Некоторые слова имеют особые формы множественного числа:
            </LessonParagraph>
            
            <Table>
              <thead>
                <TableRow>
                    <TableHeader>Единственное число</TableHeader>
                    <TableHeader>Множественное число</TableHeader>
                    <TableHeader>Перевод</TableHeader>
                </TableRow>
              </thead>
              <tbody>
                <TableRow>
                  <TableCell>man</TableCell>
                  <TableCell>men</TableCell>
                    <TableCell>мужчина → мужчины</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>woman</TableCell>
                  <TableCell>women</TableCell>
                    <TableCell>женщина → женщины</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>child</TableCell>
                  <TableCell>children</TableCell>
                    <TableCell>ребёнок → дети</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>foot</TableCell>
                  <TableCell>feet</TableCell>
                    <TableCell>нога → ноги</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>tooth</TableCell>
                  <TableCell>teeth</TableCell>
                    <TableCell>зуб → зубы</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>mouse</TableCell>
                  <TableCell>mice</TableCell>
                    <TableCell>мышь → мыши</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>person</TableCell>
                  <TableCell>people</TableCell>
                    <TableCell>человек → люди</TableCell>
                </TableRow>
              </tbody>
            </Table>
            
            <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.2em' }}>🔸 Слова с одинаковой формой в ед. и мн. числе</span>
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '20px' }}>
                Некоторые существительные имеют одинаковую форму в единственном и множественном числе:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • sheep → sheep (овца → овцы)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • fish → fish (рыба → рыбы) - может быть также "fishes"
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • deer → deer (олень → олени)
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.2em' }}>🔸 Существительные с латинскими и греческими корнями</span>
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '20px' }}>
                Сохраняют оригинальные формы множественного числа:
              </LessonParagraph>
              
              <Table>
                <thead>
                  <TableRow>
                    <TableHeader>Единственное число</TableHeader>
                    <TableHeader>Множественное число</TableHeader>
                    <TableHeader>Перевод</TableHeader>
                  </TableRow>
                </thead>
                <tbody>
                  <TableRow>
                    <TableCell>formula</TableCell>
                    <TableCell>formulae/formulas</TableCell>
                    <TableCell>формула → формулы</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>criterion</TableCell>
                    <TableCell>criteria</TableCell>
                    <TableCell>критерий → критерии</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>phenomenon</TableCell>
                    <TableCell>phenomena</TableCell>
                    <TableCell>явление → явления</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>analysis</TableCell>
                    <TableCell>analyses</TableCell>
                    <TableCell>анализ → анализы</TableCell>
                  </TableRow>
                </tbody>
              </Table>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.2em' }}>🔸 Существительные, употребляемые только во множественном числе</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Некоторые существительные используются только во множественном числе:
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '40px' }}>
                • jeans (джинсы)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • scissors (ножницы)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • clothes (одежда)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • glasses (очки)
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.2em' }}>🔸 Существительные, употребляемые только в единственном числе</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Неисчисляемые существительные всегда в единственном числе:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • furniture (мебель)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • information (информация)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • advice (совет, советы)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • knowledge (знание, знания)
            </LessonParagraph>
          </>
        );
        }
        else {
        return (
          <>
            <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>🔹 Plural Forms in English</span>
            </LessonParagraph>
            
            <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.1em' }}>📌 Basic Rules:</span>
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '20px' }}>
                In English, plural nouns are typically formed by adding <strong>-s</strong> to the singular form.
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>1. Standard Rule: Adding -s</span>
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '20px' }}>
              Examples:
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '40px' }}>
                • book → books
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • cat → cats
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • table → tables
            </LessonParagraph>
            
            <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>2. Adding -es after Sibilant Sounds</span>
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '20px' }}>
                When a word ends in -s, -ss, -sh, -ch, -x, -z, add <strong>-es</strong>:
            </LessonParagraph>
            
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • bus → buses
            </LessonParagraph>
            
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • box → boxes
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '40px' }}>
                • brush → brushes
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • watch → watches
            </LessonParagraph>
            
            <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>3. Words Ending in -y</span>
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '20px' }}>
                When a word ends in <strong>-y</strong> preceded by a consonant, change <strong>y → ies</strong>:
            </LessonParagraph>
            
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • city → cities
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '40px' }}>
                • baby → babies
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '20px' }}>
                When a vowel comes before -y, simply add -s:
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '40px' }}>
                • toy → toys
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • boy → boys
            </LessonParagraph>
            
            <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>4. Words Ending in -f/-fe</span>
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '20px' }}>
                When a word ends in <strong>-f</strong> or <strong>-fe</strong>, often (but not always) change <strong>f → v</strong> + <strong>es</strong>:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • leaf → leaves
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • knife → knives
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • wife → wives
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '20px' }}>
                Exceptions: roofs, beliefs, chiefs, safes
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>5. Words Ending in -o</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                When a word ends in <strong>-o</strong>, often add <strong>-es</strong>:
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '40px' }}>
                • potato → potatoes
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • tomato → tomatoes
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '20px' }}>
                But there are exceptions when we just add -s:
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '40px' }}>
                • photo → photos
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • piano → pianos
            </LessonParagraph>
            
            <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>🔸 Irregular Plural Forms</span>
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '20px' }}>
                Some words have special plural forms:
            </LessonParagraph>
            
            <Table>
              <thead>
                <TableRow>
                  <TableHeader>Singular</TableHeader>
                  <TableHeader>Plural</TableHeader>
                </TableRow>
              </thead>
              <tbody>
                <TableRow>
                  <TableCell>man</TableCell>
                  <TableCell>men</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>woman</TableCell>
                  <TableCell>women</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>child</TableCell>
                  <TableCell>children</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>foot</TableCell>
                  <TableCell>feet</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>tooth</TableCell>
                  <TableCell>teeth</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>mouse</TableCell>
                  <TableCell>mice</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>person</TableCell>
                  <TableCell>people</TableCell>
                </TableRow>
              </tbody>
            </Table>
            
            <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>🔸 Words with the Same Form in Singular and Plural</span>
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '20px' }}>
                Some nouns have the same form in singular and plural:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • sheep → sheep
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • fish → fish (can also be "fishes")
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • deer → deer
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>🔸 Words of Latin and Greek Origin</span>
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '20px' }}>
                These often retain their original plural forms:
              </LessonParagraph>
              
              <Table>
                <thead>
                  <TableRow>
                    <TableHeader>Singular</TableHeader>
                    <TableHeader>Plural</TableHeader>
                  </TableRow>
                </thead>
                <tbody>
                  <TableRow>
                    <TableCell>formula</TableCell>
                    <TableCell>formulae/formulas</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>criterion</TableCell>
                    <TableCell>criteria</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>phenomenon</TableCell>
                    <TableCell>phenomena</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>analysis</TableCell>
                    <TableCell>analyses</TableCell>
                  </TableRow>
                </tbody>
              </Table>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>🔸 Nouns Used Only in Plural Form</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Some nouns are used only in the plural form:
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '40px' }}>
                • jeans
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • scissors
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • clothes
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • glasses
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>🔸 Nouns Used Only in Singular Form</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Uncountable nouns are always used in the singular form:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • furniture
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • information
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • advice
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • knowledge
            </LessonParagraph>
          </>
        );
        }
      }
    } else if (grammarId === '3') {
      if (state.user?.selectedLanguage === 'ja') {
      if (t('language') === 'ru') {
        return (
          <>
            <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.2em' }}>🔧 1. Классификация глаголов</span>
              </LessonParagraph>
              
              <LessonParagraph>
                📚 Всего три группы:
              </LessonParagraph>
              
              <Table>
                <thead>
                <TableRow>
                    <TableHeader>Группа</TableHeader>
                    <TableHeader>Примеры</TableHeader>
                    <TableHeader>Как распознать</TableHeader>
                </TableRow>
                </thead>
                <tbody>
                <TableRow>
                    <TableCell>I группа (五段)</TableCell>
                    <TableCell>書く、話す、飲む</TableCell>
                    <TableCell>Заканчиваются на -う, -く, -す, -む и т.п.</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>II группа (一段)</TableCell>
                    <TableCell>食べる、見る、起きる</TableCell>
                    <TableCell>Заканчиваются на -る после и/э-звуков</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>III группа (исключения)</TableCell>
                    <TableCell>する (делать), 来る（くる）</TableCell>
                    <TableCell>Только эти два глагола</TableCell>
                  </TableRow>
                </tbody>
              </Table>
            
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.2em' }}>🧱 2. Основные формы глаголов (на примере 食べる — "есть")</span>
              </LessonParagraph>
              
              <Table>
                <thead>
                  <TableRow>
                    <TableHeader>Форма</TableHeader>
                    <TableHeader>Японский</TableHeader>
                    <TableHeader>Перевод</TableHeader>
                  </TableRow>
                </thead>
                <tbody>
                  <TableRow>
                    <TableCell>Словарная (база)</TableCell>
                    <TableCell>食べる</TableCell>
                    <TableCell>есть (нейтрально)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Вежливая</TableCell>
                    <TableCell>食べます</TableCell>
                    <TableCell>ем</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Прошедшая</TableCell>
                    <TableCell>食べました</TableCell>
                    <TableCell>ел</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Простая прошедшая</TableCell>
                    <TableCell>食べた</TableCell>
                    <TableCell>ел (разговорно)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Отрицательная</TableCell>
                    <TableCell>食べない</TableCell>
                    <TableCell>не ем</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Вежливая отрицат.</TableCell>
                    <TableCell>食べません</TableCell>
                    <TableCell>не ем (вежливо)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Прош. отриц.</TableCell>
                    <TableCell>食べなかった</TableCell>
                    <TableCell>не ел</TableCell>
                  </TableRow>
                </tbody>
              </Table>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.2em' }}>⏰ 3. Времена (в японском их всего 2!)</span>
              </LessonParagraph>
              
              <Table>
                <thead>
                  <TableRow>
                    <TableHeader>Время</TableHeader>
                    <TableHeader>Настоящее / Будущее</TableHeader>
                    <TableHeader>Прошедшее</TableHeader>
                  </TableRow>
                </thead>
                <tbody>
                  <TableRow>
                    <TableCell>Вежливо</TableCell>
                    <TableCell>食べます</TableCell>
                    <TableCell>食べました</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Разговорно</TableCell>
                    <TableCell>食べる</TableCell>
                    <TableCell>食べた</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Отрицание</TableCell>
                    <TableCell>食べません / 食べない</TableCell>
                    <TableCell>食べませんでした / 食べなかった</TableCell>
                  </TableRow>
                </tbody>
              </Table>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.1em' }}>💡 Настоящее и будущее времена в японском совмещены.</span>
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.2em' }}>🚫 4. Отрицание</span>
              </LessonParagraph>
              
              <LessonParagraph>
                Формируется по-разному в зависимости от группы:
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.1em' }}>🔹 I группа (五段):</span>
              </LessonParagraph>
              
              <LessonParagraph>
                Изменяется последний слог:
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '20px' }}>
                書く → 書かない (не писать)
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '20px' }}>
                飲む → 飲まない (не пить)
              </LessonParagraph>
            
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                話す → 話さない (не говорить)
            </LessonParagraph>
            
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.1em' }}>🔹 II группа (一段):</span>
              </LessonParagraph>
              
              <LessonParagraph>
                Просто заменяется る → ない:
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '20px' }}>
                食べる → 食べない
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '20px' }}>
                見る → 見ない
            </LessonParagraph>
            
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.1em' }}>🔹 III группа (исключения):</span>
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '20px' }}>
                する → しない (не делать)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                来る（くる）→ 来ない（こない）(не приходить)
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.2em' }}>📘 Таблица: "Пить"（飲む, I группа）</span>
            </LessonParagraph>
            
            <Table>
              <thead>
                <TableRow>
                    <TableHeader>Форма</TableHeader>
                    <TableHeader>Японский</TableHeader>
                    <TableHeader>Перевод</TableHeader>
                </TableRow>
              </thead>
              <tbody>
                <TableRow>
                    <TableCell>Словарная</TableCell>
                    <TableCell>飲む</TableCell>
                    <TableCell>пить</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>Вежливая</TableCell>
                    <TableCell>飲みます</TableCell>
                    <TableCell>пью</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>Отрицательная</TableCell>
                    <TableCell>飲まない</TableCell>
                    <TableCell>не пью</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Вежл. отрицание</TableCell>
                    <TableCell>飲みません</TableCell>
                    <TableCell>не пью (вежл.)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Прошедшее</TableCell>
                    <TableCell>飲んだ</TableCell>
                    <TableCell>пил</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Прош. отриц.</TableCell>
                    <TableCell>飲まなかった</TableCell>
                    <TableCell>не пил</TableCell>
                </TableRow>
              </tbody>
            </Table>
            </>
          );
        } else {
          return (
            <>
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.2em' }}>🔧 1. Verb Classification</span>
              </LessonParagraph>
              
              <LessonParagraph>
                📚 Japanese verbs are divided into three groups:
              </LessonParagraph>
              
              <Table>
                <thead>
                  <TableRow>
                    <TableHeader>Group</TableHeader>
                    <TableHeader>Examples</TableHeader>
                    <TableHeader>How to identify</TableHeader>
                  </TableRow>
                </thead>
                <tbody>
                  <TableRow>
                    <TableCell>Group I (五段)</TableCell>
                    <TableCell>書く (kaku), 話す (hanasu), 飲む (nomu)</TableCell>
                    <TableCell>End with -う, -く, -す, -む, etc.</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Group II (一段)</TableCell>
                    <TableCell>食べる (taberu), 見る (miru), 起きる (okiru)</TableCell>
                    <TableCell>End with -る after i/e-sounds</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Group III (irregular)</TableCell>
                    <TableCell>する (suru, to do), 来る (kuru, to come)</TableCell>
                    <TableCell>Only these two verbs</TableCell>
                  </TableRow>
                </tbody>
              </Table>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.2em' }}>🧱 2. Basic Verb Forms (using 食べる — "to eat")</span>
              </LessonParagraph>
              
              <Table>
                <thead>
                  <TableRow>
                    <TableHeader>Form</TableHeader>
                    <TableHeader>Japanese</TableHeader>
                    <TableHeader>Translation</TableHeader>
                  </TableRow>
                </thead>
                <tbody>
                  <TableRow>
                    <TableCell>Dictionary (base)</TableCell>
                    <TableCell>食べる</TableCell>
                    <TableCell>to eat (neutral)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Polite</TableCell>
                    <TableCell>食べます</TableCell>
                    <TableCell>eat/will eat</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Past</TableCell>
                    <TableCell>食べました</TableCell>
                    <TableCell>ate</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Plain past</TableCell>
                    <TableCell>食べた</TableCell>
                    <TableCell>ate (casual)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Negative</TableCell>
                    <TableCell>食べない</TableCell>
                    <TableCell>don't eat</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Polite negative</TableCell>
                    <TableCell>食べません</TableCell>
                    <TableCell>don't eat (polite)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Past negative</TableCell>
                    <TableCell>食べなかった</TableCell>
                    <TableCell>didn't eat</TableCell>
                  </TableRow>
                </tbody>
              </Table>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.2em' }}>⏰ 3. Tenses (Japanese has only 2!)</span>
              </LessonParagraph>
              
              <Table>
                <thead>
                  <TableRow>
                    <TableHeader>Tense</TableHeader>
                    <TableHeader>Present / Future</TableHeader>
                    <TableHeader>Past</TableHeader>
                  </TableRow>
                </thead>
                <tbody>
                  <TableRow>
                    <TableCell>Polite</TableCell>
                    <TableCell>食べます</TableCell>
                    <TableCell>食べました</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Casual</TableCell>
                    <TableCell>食べる</TableCell>
                    <TableCell>食べた</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Negative</TableCell>
                    <TableCell>食べません / 食べない</TableCell>
                    <TableCell>食べませんでした / 食べなかった</TableCell>
                  </TableRow>
                </tbody>
              </Table>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.1em' }}>💡 Present and future tenses are combined in Japanese.</span>
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.2em' }}>🚫 4. Negation</span>
              </LessonParagraph>
              
              <LessonParagraph>
                Formed differently depending on the verb group:
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.1em' }}>🔹 Group I (五段):</span>
              </LessonParagraph>
              
              <LessonParagraph>
                The last syllable changes:
              </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '20px' }}>
                書く → 書かない (kakanai, not write)
            </LessonParagraph>
            
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                飲む → 飲まない (nomanai, not drink)
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '20px' }}>
                話す → 話さない (hanasanai, not speak)
            </LessonParagraph>
            
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.1em' }}>🔹 Group II (一段):</span>
            </LessonParagraph>
            
            <LessonParagraph>
                Simply replace る → ない:
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '20px' }}>
                食べる → 食べない (tabenai)
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '20px' }}>
                見る → 見ない (minai)
              </LessonParagraph>
            
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.1em' }}>🔹 Group III (irregular):</span>
              </LessonParagraph>
            
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                する → しない (shinai, not do)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                来る (konai, not come)
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.2em' }}>📘 Table: "To drink"（飲む, Group I）</span>
            </LessonParagraph>
            
            <Table>
              <thead>
                <TableRow>
                    <TableHeader>Form</TableHeader>
                    <TableHeader>Japanese</TableHeader>
                    <TableHeader>Translation</TableHeader>
                </TableRow>
              </thead>
              <tbody>
                <TableRow>
                    <TableCell>Dictionary</TableCell>
                    <TableCell>飲む (nomu)</TableCell>
                    <TableCell>to drink</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>Polite</TableCell>
                    <TableCell>飲みます (nomimasu)</TableCell>
                    <TableCell>drink/will drink</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>Negative</TableCell>
                    <TableCell>飲まない (nomanai)</TableCell>
                    <TableCell>don't drink</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>Polite negative</TableCell>
                    <TableCell>飲みません (nomimasen)</TableCell>
                    <TableCell>don't drink (polite)</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>Past</TableCell>
                    <TableCell>飲んだ (nonda)</TableCell>
                    <TableCell>drank</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Past negative</TableCell>
                    <TableCell>飲まなかった (nomanakatta)</TableCell>
                    <TableCell>didn't drink</TableCell>
                </TableRow>
              </tbody>
            </Table>
          </>
        );
        }
      } else if (state.user?.selectedLanguage === 'de') {
        if (t('language') === 'ru') {
        return (
          <>
            <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>🔹 Немецкие глаголы</span>
              </LessonParagraph>

              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>📘 1. Типы глаголов в немецком языке</span>
              </LessonParagraph>

              <Table>
                <thead>
                  <TableRow>
                    <TableHeader>Тип</TableHeader>
                    <TableHeader>Особенности</TableHeader>
                    <TableHeader>Примеры</TableHeader>
                  </TableRow>
                </thead>
                <tbody>
                  <TableRow>
                    <TableCell>Слабые (schwache Verben)</TableCell>
                    <TableCell>Правильные глаголы, в которых основа не меняется</TableCell>
                    <TableCell>machen, lernen, arbeiten</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Сильные (starke Verben)</TableCell>
                    <TableCell>Неправильные глаголы, меняют корневую гласную</TableCell>
                    <TableCell>gehen → ging, fahren → fuhr</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Смешанные (gemischte Verben)</TableCell>
                    <TableCell>Сочетают особенности слабых и сильных</TableCell>
                    <TableCell>denken, bringen, kennen</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Модальные (Modalverben)</TableCell>
                    <TableCell>Выражают отношение к действию</TableCell>
                    <TableCell>können, müssen, wollen, sollen</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Вспомогательные (Hilfsverben)</TableCell>
                    <TableCell>Помогают образовывать другие времена</TableCell>
                    <TableCell>sein, haben, werden</TableCell>
                  </TableRow>
                </tbody>
              </Table>

              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>🔀 2. Спряжение глаголов в Präsens (настоящее время)</span>
              </LessonParagraph>

              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1em' }}>📌 Слабые глаголы (на примере machen — делать):</span>
              </LessonParagraph>

              <Table>
                <thead>
                  <TableRow>
                    <TableHeader>Лицо</TableHeader>
                    <TableHeader>Единственное число</TableHeader>
                    <TableHeader>Множественное число</TableHeader>
                  </TableRow>
                </thead>
                <tbody>
                  <TableRow>
                    <TableCell>1-е лицо</TableCell>
                    <TableCell>ich mache</TableCell>
                    <TableCell>wir machen</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>2-е лицо</TableCell>
                    <TableCell>du machst</TableCell>
                    <TableCell>ihr macht</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>3-е лицо</TableCell>
                    <TableCell>er/sie/es macht</TableCell>
                    <TableCell>sie/Sie machen</TableCell>
                  </TableRow>
                </tbody>
              </Table>

              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1em' }}>📌 Сильные глаголы (на примере fahren — ехать):</span>
              </LessonParagraph>

              <Table>
                <thead>
                  <TableRow>
                    <TableHeader>Лицо</TableHeader>
                    <TableHeader>Единственное число</TableHeader>
                    <TableHeader>Множественное число</TableHeader>
                  </TableRow>
                </thead>
                <tbody>
                  <TableRow>
                    <TableCell>1-е лицо</TableCell>
                    <TableCell>ich fahre</TableCell>
                    <TableCell>wir fahren</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>2-е лицо</TableCell>
                    <TableCell>du fährst</TableCell>
                    <TableCell>ihr fahrt</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>3-е лицо</TableCell>
                    <TableCell>er/sie/es fährt</TableCell>
                    <TableCell>sie/Sie fahren</TableCell>
                  </TableRow>
                </tbody>
              </Table>

              <LessonParagraph>
                <span style={{ color: '#FF5722', fontSize: '1em' }}>❗️ Обратите внимание, что некоторые сильные глаголы меняют корневую гласную во 2-м и 3-м лице единственного числа:</span>
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '20px' }}>
                • e → i: geben (давать): ich gebe, du gibst, er gibt
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '20px' }}>
                • e → ie: lesen (читать): ich lese, du liest, er liest
              </LessonParagraph>

              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • a → ä: fahren (ехать): ich fahre, du fährst, er fährt
            </LessonParagraph>
            
            <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>🔑 3. Модальные глаголы</span>
              </LessonParagraph>

              <LessonParagraph>
                Модальные глаголы выражают отношение к действию: возможность, необходимость, желание и т.д.
              </LessonParagraph>

              <Table>
                <thead>
                  <TableRow>
                    <TableHeader>Глагол</TableHeader>
                    <TableHeader>Значение</TableHeader>
                    <TableHeader>Пример</TableHeader>
                  </TableRow>
                </thead>
                <tbody>
                  <TableRow>
                    <TableCell>können</TableCell>
                    <TableCell>мочь, уметь</TableCell>
                    <TableCell>Ich kann schwimmen. — Я умею плавать.</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>müssen</TableCell>
                    <TableCell>должен (по необходимости)</TableCell>
                    <TableCell>Ich muss arbeiten. — Я должен работать.</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>sollen</TableCell>
                    <TableCell>должен (по чужой воле)</TableCell>
                    <TableCell>Du sollst anrufen. — Ты должен позвонить.</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>wollen</TableCell>
                    <TableCell>хотеть</TableCell>
                    <TableCell>Er will kommen. — Он хочет прийти.</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>dürfen</TableCell>
                    <TableCell>иметь разрешение</TableCell>
                    <TableCell>Darf ich fragen? — Могу я спросить?</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>mögen</TableCell>
                    <TableCell>любить, нравиться</TableCell>
                    <TableCell>Ich mag Äpfel. — Я люблю яблоки.</TableCell>
                  </TableRow>
                </tbody>
              </Table>

              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>🧩 4. Отделяемые и неотделяемые приставки</span>
              </LessonParagraph>

              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1em' }}>📌 Отделяемые приставки:</span>
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '20px' }}>
                ab-, an-, auf-, aus-, bei-, ein-, mit-, nach-, vor-, zu- и др.
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '20px' }}>
                При спряжении в Präsens (настоящем времени) отделяемая приставка уходит в конец предложения:
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '40px' }}>
                • aufstehen (вставать): Ich stehe um 7 Uhr auf. — Я встаю в 7 часов.
              </LessonParagraph>

              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • ankommen (прибывать): Der Zug kommt um 9 Uhr an. — Поезд прибывает в 9 часов.
              </LessonParagraph>

              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1em' }}>📌 Неотделяемые приставки:</span>
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '20px' }}>
                be-, ge-, er-, ver-, zer-, ent-, emp-, miss- и др.
              </LessonParagraph>

              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Эти приставки не отделяются от глагола:
              </LessonParagraph>

              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • verstehen (понимать): Ich verstehe die Grammatik. — Я понимаю грамматику.
              </LessonParagraph>

              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • bekommen (получать): Er bekommt ein Geschenk. — Он получает подарок.
              </LessonParagraph>

              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>🔄 5. Возвратные глаголы</span>
              </LessonParagraph>

              <LessonParagraph>
                Возвратные глаголы используются с местоимением sich (себя):
            </LessonParagraph>
            
            <Table>
              <thead>
                <TableRow>
                    <TableHeader>Лицо</TableHeader>
                    <TableHeader>Единственное число</TableHeader>
                    <TableHeader>Множественное число</TableHeader>
                </TableRow>
              </thead>
              <tbody>
                <TableRow>
                    <TableCell>1-е лицо</TableCell>
                    <TableCell>ich wasche mich</TableCell>
                    <TableCell>wir waschen uns</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>2-е лицо</TableCell>
                    <TableCell>du wäschst dich</TableCell>
                    <TableCell>ihr wascht euch</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>3-е лицо</TableCell>
                    <TableCell>er/sie/es wäscht sich</TableCell>
                    <TableCell>sie/Sie waschen sich</TableCell>
                </TableRow>
              </tbody>
            </Table>
            
              <LessonParagraph>
                Примеры возвратных глаголов:
            </LessonParagraph>
            
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • sich freuen (радоваться): Ich freue mich auf den Urlaub. — Я радуюсь отпуску.
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '20px' }}>
                • sich interessieren (интересоваться): Sie interessiert sich für Kunst. — Она интересуется искусством.
              </LessonParagraph>
            </>
          );
        } else {
          return (
            <>
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>🔹 German Verbs</span>
            </LessonParagraph>
            
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>📘 1. Types of Verbs in German</span>
            </LessonParagraph>

              <Table>
                <thead>
                  <TableRow>
                    <TableHeader>Type</TableHeader>
                    <TableHeader>Characteristics</TableHeader>
                    <TableHeader>Examples</TableHeader>
                  </TableRow>
                </thead>
                <tbody>
                  <TableRow>
                    <TableCell>Weak verbs (schwache Verben)</TableCell>
                    <TableCell>Regular verbs with no stem change</TableCell>
                    <TableCell>machen, lernen, arbeiten</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Strong verbs (starke Verben)</TableCell>
                    <TableCell>Irregular verbs with vowel changes</TableCell>
                    <TableCell>gehen → ging, fahren → fuhr</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Mixed verbs (gemischte Verben)</TableCell>
                    <TableCell>Combine features of weak and strong verbs</TableCell>
                    <TableCell>denken, bringen, kennen</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Modal verbs (Modalverben)</TableCell>
                    <TableCell>Express attitude toward an action</TableCell>
                    <TableCell>können, müssen, wollen, sollen</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Auxiliary verbs (Hilfsverben)</TableCell>
                    <TableCell>Help form other tenses</TableCell>
                    <TableCell>sein, haben, werden</TableCell>
                  </TableRow>
                </tbody>
              </Table>
            
            <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>🔀 2. Conjugation in Present Tense (Präsens)</span>
              </LessonParagraph>

              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1em' }}>📌 Weak verbs (example: machen - to do/make):</span>
              </LessonParagraph>

              <Table>
                <thead>
                  <TableRow>
                    <TableHeader>Person</TableHeader>
                    <TableHeader>Singular</TableHeader>
                    <TableHeader>Plural</TableHeader>
                  </TableRow>
                </thead>
                <tbody>
                  <TableRow>
                    <TableCell>1st person</TableCell>
                    <TableCell>ich mache</TableCell>
                    <TableCell>wir machen</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>2nd person</TableCell>
                    <TableCell>du machst</TableCell>
                    <TableCell>ihr macht</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>3rd person</TableCell>
                    <TableCell>er/sie/es macht</TableCell>
                    <TableCell>sie/Sie machen</TableCell>
                  </TableRow>
                </tbody>
              </Table>

              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1em' }}>📌 Strong verbs (example: fahren - to drive):</span>
              </LessonParagraph>

              <Table>
                <thead>
                  <TableRow>
                    <TableHeader>Person</TableHeader>
                    <TableHeader>Singular</TableHeader>
                    <TableHeader>Plural</TableHeader>
                  </TableRow>
                </thead>
                <tbody>
                  <TableRow>
                    <TableCell>1st person</TableCell>
                    <TableCell>ich fahre</TableCell>
                    <TableCell>wir fahren</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>2nd person</TableCell>
                    <TableCell>du fährst</TableCell>
                    <TableCell>ihr fahrt</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>3rd person</TableCell>
                    <TableCell>er/sie/es fährt</TableCell>
                    <TableCell>sie/Sie fahren</TableCell>
                  </TableRow>
                </tbody>
              </Table>

              <LessonParagraph>
                <span style={{ color: '#FF5722', fontSize: '1em' }}>❗️ Note that some strong verbs change their stem vowel in the 2nd and 3rd person singular:</span>
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '20px' }}>
                • e → i: geben (to give): ich gebe, du gibst, er gibt
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '20px' }}>
                • e → ie: lesen (to read): ich lese, du liest, er liest
              </LessonParagraph>

              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • a → ä: fahren (to drive): ich fahre, du fährst, er fährt
              </LessonParagraph>

              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>🔑 3. Modal Verbs</span>
              </LessonParagraph>

              <LessonParagraph>
                Modal verbs express attitude toward an action: possibility, necessity, desire, etc.
            </LessonParagraph>
            
            <Table>
              <thead>
                <TableRow>
                    <TableHeader>Verb</TableHeader>
                    <TableHeader>Meaning</TableHeader>
                    <TableHeader>Example</TableHeader>
                </TableRow>
              </thead>
              <tbody>
                <TableRow>
                    <TableCell>können</TableCell>
                    <TableCell>can, to be able to</TableCell>
                    <TableCell>Ich kann schwimmen. — I can swim.</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>müssen</TableCell>
                    <TableCell>must, have to</TableCell>
                    <TableCell>Ich muss arbeiten. — I have to work.</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>sollen</TableCell>
                    <TableCell>should, ought to</TableCell>
                    <TableCell>Du sollst anrufen. — You should call.</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>wollen</TableCell>
                    <TableCell>to want to</TableCell>
                    <TableCell>Er will kommen. — He wants to come.</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>dürfen</TableCell>
                    <TableCell>may, to be allowed to</TableCell>
                    <TableCell>Darf ich fragen? — May I ask?</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>mögen</TableCell>
                    <TableCell>to like</TableCell>
                    <TableCell>Ich mag Äpfel. — I like apples.</TableCell>
                </TableRow>
              </tbody>
            </Table>

              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>🧩 4. Separable and Inseparable Prefixes</span>
              </LessonParagraph>

              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1em' }}>📌 Separable prefixes:</span>
              </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '20px' }}>
                ab-, an-, auf-, aus-, bei-, ein-, mit-, nach-, vor-, zu-, etc.
              </LessonParagraph>

              <LessonParagraph style={{ paddingLeft: '20px' }}>
                When conjugated in the present tense, the separable prefix moves to the end of the sentence:
              </LessonParagraph>

              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • aufstehen (to get up): Ich stehe um 7 Uhr auf. — I get up at 7 o'clock.
              </LessonParagraph>

              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • ankommen (to arrive): Der Zug kommt um 9 Uhr an. — The train arrives at 9 o'clock.
              </LessonParagraph>

              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1em' }}>📌 Inseparable prefixes:</span>
              </LessonParagraph>

              <LessonParagraph style={{ paddingLeft: '20px' }}>
                be-, ge-, er-, ver-, zer-, ent-, emp-, miss-, etc.
              </LessonParagraph>

              <LessonParagraph style={{ paddingLeft: '20px' }}>
                These prefixes remain attached to the verb:
              </LessonParagraph>

              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • verstehen (to understand): Ich verstehe die Grammatik. — I understand the grammar.
              </LessonParagraph>

              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • bekommen (to receive): Er bekommt ein Geschenk. — He receives a gift.
              </LessonParagraph>

              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>🔄 5. Reflexive Verbs</span>
              </LessonParagraph>

              <LessonParagraph>
                Reflexive verbs are used with the reflexive pronoun sich (oneself):
              </LessonParagraph>

              <Table>
                <thead>
                  <TableRow>
                    <TableHeader>Person</TableHeader>
                    <TableHeader>Singular</TableHeader>
                    <TableHeader>Plural</TableHeader>
                  </TableRow>
                </thead>
                <tbody>
                  <TableRow>
                    <TableCell>1st person</TableCell>
                    <TableCell>ich wasche mich</TableCell>
                    <TableCell>wir waschen uns</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>2nd person</TableCell>
                    <TableCell>du wäschst dich</TableCell>
                    <TableCell>ihr wascht euch</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>3rd person</TableCell>
                    <TableCell>er/sie/es wäscht sich</TableCell>
                    <TableCell>sie/Sie waschen sich</TableCell>
                  </TableRow>
                </tbody>
              </Table>

              <LessonParagraph>
                Examples of reflexive verbs:
              </LessonParagraph>

              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • sich freuen (to be happy): Ich freue mich auf den Urlaub. — I'm looking forward to the vacation.
              </LessonParagraph>

              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • sich interessieren (to be interested in): Sie interessiert sich für Kunst. — She is interested in art.
            </LessonParagraph>
          </>
        );
      }
      } else if (state.user?.selectedLanguage === 'en') {
      if (t('language') === 'ru') {
        return (
          <>
            <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>🔹 Глаголы в английском языке</span>
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.1em' }}>📌 Что такое глаголы?</span>
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '20px' }}>
                Глаголы — это слова, которые обозначают действия (run, eat), состояния (be, exist) или процессы (grow, change). Они являются основой любого предложения и могут принимать различные формы в зависимости от времени, лица и числа.
            </LessonParagraph>
            
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>1. Классификация глаголов</span>
            </LessonParagraph>
            
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                В английском языке глаголы делятся на несколько типов:
            </LessonParagraph>
            
              <Table>
                <thead>
                  <TableRow>
                    <TableHeader>Тип глагола</TableHeader>
                    <TableHeader>Описание</TableHeader>
                    <TableHeader>Примеры</TableHeader>
                  </TableRow>
                </thead>
                <tbody>
                  <TableRow>
                    <TableCell>Правильные (Regular)</TableCell>
                    <TableCell>Образуют прошедшее время и причастие добавлением -ed</TableCell>
                    <TableCell>work → worked, play → played</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Неправильные (Irregular)</TableCell>
                    <TableCell>Имеют особые формы прошедшего времени и причастия</TableCell>
                    <TableCell>go → went → gone, see → saw → seen</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Вспомогательные (Auxiliary)</TableCell>
                    <TableCell>Помогают образовывать времена, вопросы и отрицания</TableCell>
                    <TableCell>be, do, have</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Модальные (Modal)</TableCell>
                    <TableCell>Выражают возможность, необходимость, способность</TableCell>
                    <TableCell>can, must, should</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Фразовые (Phrasal)</TableCell>
                    <TableCell>Состоят из глагола и предлога/наречия</TableCell>
                    <TableCell>give up, look after, turn on</TableCell>
                  </TableRow>
                </tbody>
              </Table>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>2. Правильные глаголы (Regular Verbs)</span>
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '20px' }}>
                Правильные глаголы следуют простому правилу при образовании форм прошедшего времени (Past Simple) и причастия прошедшего времени (Past Participle) — добавляется окончание -ed к базовой форме глагола.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Основные правила написания:
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '40px' }}>
                • Обычно: глагол + -ed (work → worked)
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '40px' }}>
                • Если глагол заканчивается на -e: глагол + -d (live → lived)
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '40px' }}>
                • Если глагол заканчивается на согласную + y: y → i + -ed (study → studied)
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '40px' }}>
                • Если глагол заканчивается на одну согласную после краткого ударного гласного: удваиваем согласную + -ed (stop → stopped)
            </LessonParagraph>
            
            <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>3. Неправильные глаголы (Irregular Verbs)</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Неправильные глаголы не следуют стандартному правилу добавления -ed. Формы этих глаголов нужно запоминать. Ниже приведены некоторые часто используемые неправильные глаголы:
            </LessonParagraph>
            
            <Table>
              <thead>
                <TableRow>
                    <TableHeader>Базовая форма (Infinitive)</TableHeader>
                    <TableHeader>Прошедшее время (Past Simple)</TableHeader>
                    <TableHeader>Причастие (Past Participle)</TableHeader>
                    <TableHeader>Перевод</TableHeader>
                </TableRow>
              </thead>
              <tbody>
                <TableRow>
                    <TableCell>be</TableCell>
                    <TableCell>was/were</TableCell>
                    <TableCell>been</TableCell>
                    <TableCell>быть</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>begin</TableCell>
                    <TableCell>began</TableCell>
                    <TableCell>begun</TableCell>
                    <TableCell>начинать</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>break</TableCell>
                    <TableCell>broke</TableCell>
                    <TableCell>broken</TableCell>
                    <TableCell>ломать</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>bring</TableCell>
                    <TableCell>brought</TableCell>
                    <TableCell>brought</TableCell>
                    <TableCell>приносить</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>buy</TableCell>
                    <TableCell>bought</TableCell>
                    <TableCell>bought</TableCell>
                    <TableCell>покупать</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>come</TableCell>
                    <TableCell>came</TableCell>
                    <TableCell>come</TableCell>
                    <TableCell>приходить</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>do</TableCell>
                    <TableCell>did</TableCell>
                    <TableCell>done</TableCell>
                    <TableCell>делать</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>eat</TableCell>
                    <TableCell>ate</TableCell>
                    <TableCell>eaten</TableCell>
                    <TableCell>есть</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>get</TableCell>
                    <TableCell>got</TableCell>
                    <TableCell>got/gotten</TableCell>
                    <TableCell>получать</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>go</TableCell>
                    <TableCell>went</TableCell>
                    <TableCell>gone</TableCell>
                    <TableCell>идти</TableCell>
                </TableRow>
              </tbody>
            </Table>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Существует множество неправильных глаголов, и их формы нужно заучивать.
              </LessonParagraph>
            
            <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>4. Вспомогательные глаголы (Auxiliary Verbs)</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Вспомогательные глаголы помогают образовывать различные грамматические формы, вопросы и отрицания. Основные вспомогательные глаголы:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                <strong>• be (am, is, are, was, were, been)</strong> - используется для образования длительных времен и пассивного залога
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '60px' }}>
                I <u>am</u> working now. (Я работаю сейчас.)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '60px' }}>
                The house <u>was</u> built last year. (Дом был построен в прошлом году.)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                <strong>• do (do, does, did)</strong> - используется для образования вопросов и отрицаний в Present Simple и Past Simple
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '60px' }}>
                <u>Do</u> you speak English? (Ты говоришь по-английски?)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '60px' }}>
                She <u>doesn't</u> like coffee. (Она не любит кофе.)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                <strong>• have (have, has, had)</strong> - используется для образования перфектных времен
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '60px' }}>
                I <u>have</u> seen this movie. (Я видел этот фильм.)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '60px' }}>
                She <u>had</u> finished her work by 6 PM. (Она закончила свою работу к 6 вечера.)
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>5. Модальные глаголы (Modal Verbs)</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Модальные глаголы выражают отношение говорящего к действию: возможность, необходимость, вероятность и т.д. Особенности модальных глаголов:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • Не изменяются по лицам и числам
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • Не требуют вспомогательных глаголов для образования вопросов и отрицаний
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • После них используется инфинитив без частицы 'to' (кроме 'ought to', 'have to', 'be able to')
            </LessonParagraph>
            
            <Table>
              <thead>
                <TableRow>
                    <TableHeader>Модальный глагол</TableHeader>
                    <TableHeader>Значение</TableHeader>
                  <TableHeader>Пример</TableHeader>
                </TableRow>
              </thead>
              <tbody>
                <TableRow>
                    <TableCell>can / could</TableCell>
                    <TableCell>Способность, возможность, разрешение</TableCell>
                    <TableCell>I can swim. (Я умею плавать.)</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>may / might</TableCell>
                    <TableCell>Разрешение, вероятность</TableCell>
                    <TableCell>You may leave now. (Вы можете уйти сейчас.)</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>must</TableCell>
                    <TableCell>Необходимость, обязанность</TableCell>
                    <TableCell>You must follow the rules. (Вы должны соблюдать правила.)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>should / ought to</TableCell>
                    <TableCell>Совет, рекомендация</TableCell>
                    <TableCell>You should eat more vegetables. (Тебе следует есть больше овощей.)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>will / would</TableCell>
                    <TableCell>Будущее действие, просьба, привычка в прошлом</TableCell>
                    <TableCell>I will help you. (Я помогу тебе.)</TableCell>
                </TableRow>
              </tbody>
            </Table>
            
            <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>6. Фразовые глаголы (Phrasal Verbs)</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Фразовые глаголы состоят из глагола и одного или нескольких наречий или предлогов. Значение фразового глагола часто отличается от значения его составных частей.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Примеры часто используемых фразовых глаголов:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • <strong>give up</strong> - сдаться, бросить (привычку) - I decided to give up smoking. (Я решил бросить курить.)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • <strong>look after</strong> - заботиться - She looks after her younger brother. (Она заботится о своем младшем брате.)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • <strong>turn on/off</strong> - включать/выключать - Don't forget to turn off the lights. (Не забудь выключить свет.)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • <strong>get along</strong> - ладить - I get along well with my colleagues. (Я хорошо лажу с коллегами.)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • <strong>run out of</strong> - исчерпать запас - We have run out of milk. (У нас закончилось молоко.)
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>🔸 Личные и неличные формы глагола</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Глаголы в английском языке делятся на личные (finite) и неличные (non-finite) формы:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                <strong>Личные формы</strong> изменяются по лицам, числам и временам: walks, walked, is walking и т.д.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                <strong>Неличные формы</strong> не меняются по лицам и числам:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • <strong>Инфинитив (Infinitive)</strong>: to walk, to speak
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • <strong>Герундий (Gerund)</strong>: walking, speaking
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • <strong>Причастие (Participle)</strong>: walking (Present Participle), walked (Past Participle)
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>📝 Советы по изучению глаголов</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                1. Начните с наиболее часто используемых глаголов.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                2. Учите неправильные глаголы группами со схожими моделями изменения.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                3. Практикуйте употребление глаголов в контексте предложений или коротких историй.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                4. Обращайте внимание на переходные и непереходные глаголы (требующие или не требующие прямого дополнения).
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                5. Для запоминания фразовых глаголов создавайте ассоциации или группируйте их по основному глаголу.
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>⚠️ Распространённые ошибки</span>
              </LessonParagraph>
            
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                1. Неправильное образование форм прошедшего времени у неправильных глаголов:
                <br />❌ I goed to the store.
                <br />✓ I went to the store.
              </LessonParagraph>
            
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                2. Пропуск окончания -s/-es в Present Simple для третьего лица единственного числа:
                <br />❌ He speak English well.
                <br />✓ He speaks English well.
              </LessonParagraph>
            
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                3. Неправильное использование модальных глаголов:
                <br />❌ She must to go.
                <br />✓ She must go.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                4. Путаница между герундием и инфинитивом:
                <br />❌ I enjoy to swim.
                <br />✓ I enjoy swimming.
              </LessonParagraph> 
            </>
          );
        } else {
          return (
            <>
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>🔹 Verbs in English</span>
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.1em' }}>📌 What are Verbs?</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Verbs are words that express actions (run, eat), states (be, exist), or processes (grow, change). They are the essential parts of any sentence and can take different forms depending on tense, person, and number.
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>1. Classification of Verbs</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                In English, verbs are classified into several types:
            </LessonParagraph>
            
            <Table>
              <thead>
                <TableRow>
                    <TableHeader>Type of Verb</TableHeader>
                    <TableHeader>Description</TableHeader>
                    <TableHeader>Examples</TableHeader>
                </TableRow>
              </thead>
              <tbody>
                <TableRow>
                    <TableCell>Regular Verbs</TableCell>
                    <TableCell>Form past tense and participle by adding -ed</TableCell>
                    <TableCell>work → worked, play → played</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>Irregular Verbs</TableCell>
                    <TableCell>Have special forms for past tense and participle</TableCell>
                    <TableCell>go → went → gone, see → saw → seen</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>Auxiliary Verbs</TableCell>
                    <TableCell>Help to form tenses, questions, and negatives</TableCell>
                    <TableCell>be, do, have</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Modal Verbs</TableCell>
                    <TableCell>Express possibility, necessity, ability</TableCell>
                    <TableCell>can, must, should</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Phrasal Verbs</TableCell>
                    <TableCell>Consist of a verb and one or more particles</TableCell>
                    <TableCell>give up, look after, turn on</TableCell>
                </TableRow>
              </tbody>
            </Table>
            
            <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>2. Regular Verbs</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Regular verbs follow a simple pattern when forming their past tense (Past Simple) and past participle forms — adding -ed to the base form of the verb.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Basic spelling rules:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • Most verbs: verb + -ed (work → worked)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • Verbs ending in -e: verb + -d (live → lived)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • Verbs ending in consonant + y: y → i + -ed (study → studied)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • Verbs ending in a single consonant after a short stressed vowel: double the consonant + -ed (stop → stopped)
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>3. Irregular Verbs</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Irregular verbs do not follow the standard pattern of adding -ed. The forms of these verbs need to be memorized. Below are some commonly used irregular verbs:
            </LessonParagraph>
            
            <Table>
              <thead>
                <TableRow>
                    <TableHeader>Base Form (Infinitive)</TableHeader>
                    <TableHeader>Past Simple</TableHeader>
                    <TableHeader>Past Participle</TableHeader>
                </TableRow>
              </thead>
              <tbody>
                <TableRow>
                    <TableCell>be</TableCell>
                    <TableCell>was/were</TableCell>
                    <TableCell>been</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>begin</TableCell>
                    <TableCell>began</TableCell>
                    <TableCell>begun</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>break</TableCell>
                    <TableCell>broke</TableCell>
                    <TableCell>broken</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>bring</TableCell>
                    <TableCell>brought</TableCell>
                    <TableCell>brought</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>buy</TableCell>
                    <TableCell>bought</TableCell>
                    <TableCell>bought</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>come</TableCell>
                    <TableCell>came</TableCell>
                    <TableCell>come</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>do</TableCell>
                    <TableCell>did</TableCell>
                    <TableCell>done</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>eat</TableCell>
                    <TableCell>ate</TableCell>
                    <TableCell>eaten</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>get</TableCell>
                    <TableCell>got</TableCell>
                    <TableCell>got/gotten</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>go</TableCell>
                    <TableCell>went</TableCell>
                    <TableCell>gone</TableCell>
                </TableRow>
              </tbody>
            </Table>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                There are many irregular verbs, and their forms need to be learned.
              </LessonParagraph>
            
            <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>4. Auxiliary Verbs</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Auxiliary verbs help to form various grammatical structures, questions, and negatives. The main auxiliary verbs are:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                <strong>• be (am, is, are, was, were, been)</strong> - used to form continuous tenses and passive voice
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '60px' }}>
                I <u>am</u> working now.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '60px' }}>
                The house <u>was</u> built last year.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                <strong>• do (do, does, did)</strong> - used to form questions and negatives in Present Simple and Past Simple
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '60px' }}>
                <u>Do</u> you speak English?
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '60px' }}>
                She <u>doesn't</u> like coffee.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                <strong>• have (have, has, had)</strong> - used to form perfect tenses
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '60px' }}>
                I <u>have</u> seen this movie.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '60px' }}>
                She <u>had</u> finished her work by 6 PM.
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>5. Modal Verbs</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Modal verbs express the speaker's attitude toward an action: possibility, necessity, probability, etc. Characteristics of modal verbs:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • They do not change form for different persons or numbers
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • They don't need auxiliary verbs to form questions and negatives
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • They are followed by the infinitive without 'to' (except for 'ought to', 'have to', 'be able to')
            </LessonParagraph>
            
            <Table>
              <thead>
                <TableRow>
                    <TableHeader>Modal Verb</TableHeader>
                    <TableHeader>Meaning</TableHeader>
                    <TableHeader>Example</TableHeader>
                </TableRow>
              </thead>
              <tbody>
                <TableRow>
                    <TableCell>can / could</TableCell>
                    <TableCell>Ability, possibility, permission</TableCell>
                    <TableCell>I can swim.</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>may / might</TableCell>
                    <TableCell>Permission, probability</TableCell>
                    <TableCell>You may leave now.</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>must</TableCell>
                    <TableCell>Necessity, obligation</TableCell>
                    <TableCell>You must follow the rules.</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>should / ought to</TableCell>
                    <TableCell>Advice, recommendation</TableCell>
                    <TableCell>You should eat more vegetables.</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>will / would</TableCell>
                    <TableCell>Future action, request, past habit</TableCell>
                    <TableCell>I will help you.</TableCell>
                </TableRow>
              </tbody>
            </Table>
            
            <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>6. Phrasal Verbs</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Phrasal verbs consist of a verb and one or more particles (adverbs or prepositions). The meaning of a phrasal verb often differs from the meanings of its components.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Examples of commonly used phrasal verbs:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • <strong>give up</strong> - to quit, stop trying - I decided to give up smoking.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • <strong>look after</strong> - to take care of - She looks after her younger brother.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • <strong>turn on/off</strong> - to start/stop a machine or device - Don't forget to turn off the lights.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • <strong>get along</strong> - to have a good relationship - I get along well with my colleagues.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • <strong>run out of</strong> - to use all of something - We have run out of milk.
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>🔸 Finite and Non-finite Verb Forms</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Verbs in English are divided into finite and non-finite forms:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                <strong>Finite forms</strong> change according to person, number and tense: walks, walked, is walking, etc.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                <strong>Non-finite forms</strong> do not change for person and number:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • <strong>Infinitive</strong>: to walk, to speak
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • <strong>Gerund</strong>: walking, speaking
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • <strong>Participle</strong>: walking (Present Participle), walked (Past Participle)
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>📝 Tips for Learning Verbs</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                1. Start with the most frequently used verbs.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                2. Learn irregular verbs in groups with similar patterns.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                3. Practice using verbs in the context of sentences or short stories.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                4. Pay attention to transitive and intransitive verbs (those that require or don't require a direct object).
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                5. For phrasal verbs, create associations or group them by the main verb.
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>⚠️ Common Mistakes</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                1. Incorrect past tense forms of irregular verbs:
                <br />❌ I goed to the store.
                <br />✓ I went to the store.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                2. Omitting the -s/-es ending in Present Simple for third person singular:
                <br />❌ He speak English well.
                <br />✓ He speaks English well.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                3. Incorrect use of modal verbs:
                <br />❌ She must to go.
                <br />✓ She must go.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                4. Confusion between gerund and infinitive:
                <br />❌ I enjoy to swim.
                <br />✓ I enjoy swimming.
              </LessonParagraph> 
            </>
          );
        }
      }
    } else if (grammarId === '4') {
      if (state.user?.selectedLanguage === 'ja') {
        if (t('language') === 'ru') {
          return (
            <>
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>🧠 1. Виды прилагательных в японском языке</span>
              </LessonParagraph>
              
              <LessonParagraph>
                В японском языке два основных типа прилагательных:
            </LessonParagraph>
            
            <Table>
              <thead>
                <TableRow>
                    <TableHeader>Тип</TableHeader>
                  <TableHeader>Пример</TableHeader>
                    <TableHeader>Пример в контексте</TableHeader>
                </TableRow>
              </thead>
              <tbody>
                <TableRow>
                    <TableCell>い-прилагательные</TableCell>
                    <TableCell>たかい (высокий)</TableCell>
                    <TableCell>たかいビル — высокое здание</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>な-прилагательные</TableCell>
                    <TableCell>しずか（тихий）</TableCell>
                    <TableCell>しずかな人 — тихий человек</TableCell>
                </TableRow>
              </tbody>
            </Table>
            
            <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>📦 2. い-прилагательные: спряжение</span>
              </LessonParagraph>
              
              <LessonParagraph>
                Основная особенность — они заканчиваются на "い" и могут изменяться напрямую (без "な").
            </LessonParagraph>
            
            <Table>
              <thead>
                <TableRow>
                    <TableHeader>Время</TableHeader>
                    <TableHeader>Утвердит.</TableHeader>
                    <TableHeader>Отрицание</TableHeader>
                </TableRow>
              </thead>
              <tbody>
                <TableRow>
                    <TableCell>Настоящее</TableCell>
                    <TableCell>たかい</TableCell>
                    <TableCell>たかくない</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>Прошедшее</TableCell>
                    <TableCell>たかかった</TableCell>
                    <TableCell>たかくなかった</TableCell>
                </TableRow>
                </tbody>
              </Table>
            
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.1em' }}>🔹 Примеры:</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • この車はたかいです。— Эта машина дорогая.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • この車はたかくないです。— Эта машина не дорогая.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • 昨日、天気はよかったです。— Вчера погода была хорошей.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • 昨日、天気はよくなかったです。— Вчера погода была нехорошей.
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#FF5722', fontSize: '1.1em' }}>❗️ Исключение: прилагательное いい（хороший）</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Прошедшая форма: よかった
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Отрицание: よくない, よくなかった
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>📦 3. な-прилагательные: спряжение</span>
              </LessonParagraph>
              
              <LessonParagraph>
                Эти прилагательные не изменяются сами по себе — вместо этого изменяется связка です/だ.
              </LessonParagraph>
              
              <Table>
                <thead>
                <TableRow>
                    <TableHeader>Время</TableHeader>
                    <TableHeader>Утвердит.</TableHeader>
                    <TableHeader>Отрицание</TableHeader>
                  </TableRow>
                </thead>
                <tbody>
                  <TableRow>
                    <TableCell>Настоящее</TableCell>
                    <TableCell>しずか です</TableCell>
                    <TableCell>しずか ではない</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Прошедшее</TableCell>
                    <TableCell>しずか でした</TableCell>
                    <TableCell>しずか ではなかった</TableCell>
                </TableRow>
              </tbody>
            </Table>
            
            <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.1em' }}>📌 Прилагательные такого типа требуют "な" перед существительным:</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • しずかなまち — тихий город
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>🧾 Таблица-сравнение:</span>
            </LessonParagraph>
            
            <Table>
              <thead>
                <TableRow>
                    <TableHeader></TableHeader>
                    <TableHeader>い-прилагательные</TableHeader>
                    <TableHeader>な-прилагательные</TableHeader>
                </TableRow>
              </thead>
              <tbody>
                <TableRow>
                    <TableCell>Наст. утверд.</TableCell>
                    <TableCell>たかい です</TableCell>
                    <TableCell>しずか です</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>Наст. отрицат.</TableCell>
                    <TableCell>たかくない です</TableCell>
                    <TableCell>しずか ではありません</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>Прошедшее</TableCell>
                    <TableCell>たかかった です</TableCell>
                    <TableCell>しずか でした</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Прош. отрицат.</TableCell>
                    <TableCell>たかくなかった です</TableCell>
                    <TableCell>しずか ではありませんでした</TableCell>
                </TableRow>
              </tbody>
            </Table>
            
            <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>🧩 Как использовать в предложении?</span>
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.1em' }}>📌 い-прилагательное:</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • このりんごはあまいです。
                  Это яблоко — сладкое.
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.1em' }}>📌 な-прилагательное:</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • この人はしんせつな人です。
                  Этот человек — добрый.
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>🎓 Наречия</span>
              </LessonParagraph>
              
              <LessonParagraph>
                Из прилагательных можно делать наречия:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • たかい → たかく（дорого）
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • しずか → しずかに（тихо）
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.1em' }}>📌 Пример:</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • 彼はしずかに話します。— Он говорит тихо.
              </LessonParagraph>
            </>
          );
        } else {
          return (
            <>
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>🧠 1. Types of Adjectives in Japanese</span>
              </LessonParagraph>
              
              <LessonParagraph>
                Japanese has two main types of adjectives:
            </LessonParagraph>
            
            <Table>
              <thead>
                <TableRow>
                    <TableHeader>Type</TableHeader>
                    <TableHeader>Example</TableHeader>
                    <TableHeader>Example in context</TableHeader>
                </TableRow>
              </thead>
              <tbody>
                <TableRow>
                    <TableCell>i-adjectives</TableCell>
                    <TableCell>たかい (takai, high/expensive)</TableCell>
                    <TableCell>たかいビル (takai biru) — tall building</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>na-adjectives</TableCell>
                    <TableCell>しずか (shizuka, quiet)</TableCell>
                    <TableCell>しずかな人 (shizuka na hito) — quiet person</TableCell>
                </TableRow>
                </tbody>
              </Table>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>📦 2. i-adjectives: Conjugation</span>
              </LessonParagraph>
              
              <LessonParagraph>
                The main feature — they end with "い" (i) and can be directly modified (without "な").
              </LessonParagraph>
              
              <Table>
                <thead>
                <TableRow>
                    <TableHeader>Tense</TableHeader>
                    <TableHeader>Affirmative</TableHeader>
                    <TableHeader>Negative</TableHeader>
                  </TableRow>
                </thead>
                <tbody>
                  <TableRow>
                    <TableCell>Present</TableCell>
                    <TableCell>たかい (takai)</TableCell>
                    <TableCell>たかくない (takakunai)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Past</TableCell>
                    <TableCell>たかかった (takakatta)</TableCell>
                    <TableCell>たかくなかった (takakunakatta)</TableCell>
                </TableRow>
              </tbody>
            </Table>
            
            <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.1em' }}>🔹 Examples:</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • この車はたかいです。(Kono kuruma wa takai desu.) — This car is expensive.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • この車はたかくないです。(Kono kuruma wa takakunai desu.) — This car is not expensive.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • 昨日、天気はよかったです。(Kinō, tenki wa yokatta desu.) — Yesterday, the weather was good.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • 昨日、天気はよくなかったです。(Kinō, tenki wa yokunakatta desu.) — Yesterday, the weather was not good.
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#FF5722', fontSize: '1.1em' }}>❗️ Exception: the adjective いい (ii, good)</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Past form: よかった (yokatta)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Negative: よくない (yokunai), よくなかった (yokunakatta)
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>📦 3. na-adjectives: Conjugation</span>
              </LessonParagraph>
              
              <LessonParagraph>
                These adjectives don't change by themselves — instead, the copula です/だ (desu/da) changes.
            </LessonParagraph>
            
            <Table>
              <thead>
                <TableRow>
                    <TableHeader>Tense</TableHeader>
                    <TableHeader>Affirmative</TableHeader>
                    <TableHeader>Negative</TableHeader>
                </TableRow>
              </thead>
              <tbody>
                <TableRow>
                    <TableCell>Present</TableCell>
                    <TableCell>しずか です (shizuka desu)</TableCell>
                    <TableCell>しずか ではない (shizuka dewa nai)</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>Past</TableCell>
                    <TableCell>しずか でした (shizuka deshita)</TableCell>
                    <TableCell>しずか ではなかった (shizuka dewa nakatta)</TableCell>
                </TableRow>
                </tbody>
              </Table>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.1em' }}>📌 Adjectives of this type require "な" (na) before a noun:</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • しずかなまち (shizuka na machi) — quiet city
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>🧾 Comparison Table:</span>
              </LessonParagraph>
              
              <Table>
                <thead>
                <TableRow>
                    <TableHeader></TableHeader>
                    <TableHeader>i-adjectives</TableHeader>
                    <TableHeader>na-adjectives</TableHeader>
                  </TableRow>
                </thead>
                <tbody>
                  <TableRow>
                    <TableCell>Present Affirm.</TableCell>
                    <TableCell>たかい です (takai desu)</TableCell>
                    <TableCell>しずか です (shizuka desu)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Present Negative</TableCell>
                    <TableCell>たかくない です (takakunai desu)</TableCell>
                    <TableCell>しずか ではありません (shizuka dewa arimasen)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Past</TableCell>
                    <TableCell>たかかった です (takakatta desu)</TableCell>
                    <TableCell>しずか でした (shizuka deshita)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Past Negative</TableCell>
                    <TableCell>たかくなかった です (takakunakatta desu)</TableCell>
                    <TableCell>しずか ではありませんでした (shizuka dewa arimasen deshita)</TableCell>
                </TableRow>
              </tbody>
            </Table>
            
            <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>🧩 How to Use in a Sentence?</span>
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.1em' }}>📌 i-adjective:</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • このりんごはあまいです。(Kono ringo wa amai desu.)
                  This apple is sweet.
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.1em' }}>📌 na-adjective:</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • この人はしんせつな人です。(Kono hito wa shinsetsu na hito desu.)
                  This person is kind.
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>🎓 Adverbs</span>
              </LessonParagraph>
              
              <LessonParagraph>
                Adjectives can be converted into adverbs:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • たかい (takai) → たかく (takaku, expensively)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • しずか (shizuka) → しずかに (shizuka ni, quietly)
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.1em' }}>📌 Example:</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • 彼はしずかに話します。(Kare wa shizuka ni hanashimasu.) — He speaks quietly.
              </LessonParagraph>
            </>
          );
        }
      } else if (state.user?.selectedLanguage === 'de') {
        if (t('language') === 'ru') {
          return (
            <>
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>🔹 Времена немецких глаголов</span>
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>🕰️ 1. Präsens (Настоящее время)</span>
              </LessonParagraph>
              
              <LessonParagraph>
                Когда используется:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • То, что происходит сейчас
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Регулярные действия
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Иногда — будущее (через контекст)
              </LessonParagraph>
              
              <LessonParagraph>
                Форма: глагол в настоящем + личное окончание
              </LessonParagraph>
              
              <LessonParagraph>
                Примеры:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Ich lerne Deutsch. — Я учу немецкий.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Er arbeitet jeden Tag. — Он работает каждый день.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Morgen fahre ich nach Berlin. — Завтра я еду в Берлин.
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>🕰️ 2. Präteritum (Прошедшее простое / повествовательное время)</span>
              </LessonParagraph>
              
              <LessonParagraph>
                Когда используется:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Письменная речь (рассказы, книги, новости)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Особенно в литературе и формальной речи
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Часто используется с модальными глаголами
              </LessonParagraph>
              
              <LessonParagraph>
                Форма: Глагол с окончаниями -te (для правильных), изменения корня (для неправильных)
              </LessonParagraph>
              
              <LessonParagraph>
                Примеры:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Ich lernte Deutsch. — Я учил немецкий.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Sie ging nach Hause. — Она пошла домой.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Wir hatten keine Zeit. — У нас не было времени.
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>🕰️ 3. Perfekt (Прошедшее совершенное / разговорное прошедшее)</span>
              </LessonParagraph>
              
              <LessonParagraph>
                Когда используется:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • В разговорной речи
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • То, что уже произошло
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Часто используется вместо Präteritum в устной форме
              </LessonParagraph>
              
              <LessonParagraph>
                Форма: haben/sein + Partizip II
              </LessonParagraph>
              
              <LessonParagraph>
                Примеры:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Ich habe gelernt. — Я учил.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Sie ist gegangen. — Она ушла.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Wir haben gegessen. — Мы поели.
              </LessonParagraph>
              
              <LessonParagraph>
                Важно:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • sein используется с глаголами движения / смены состояния (gehen, kommen, aufstehen и т.д.)
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>🕰️ 4. Plusquamperfekt (Предпрошедшее)</span>
              </LessonParagraph>
              
              <LessonParagraph>
                Когда используется:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Действие, которое произошло до другого прошедшего события
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Как "Я уже сделал, до того как..."
              </LessonParagraph>
              
              <LessonParagraph>
                Форма: hatte / war + Partizip II
              </LessonParagraph>
              
              <LessonParagraph>
                Примеры:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Ich hatte gegessen, bevor er kam. — Я поел, прежде чем он пришёл.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Sie war gegangen, als ich ankam. — Она ушла, когда я пришёл.
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>🕰️ 5. Futur I (Будущее время)</span>
              </LessonParagraph>
              
              <LessonParagraph>
                Когда используется:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Для будущих действий
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Иногда — предположение о настоящем ("Наверное, он дома")
              </LessonParagraph>
              
              <LessonParagraph>
                Форма: werden + Infinitiv
              </LessonParagraph>
              
              <LessonParagraph>
                Примеры:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Ich werde lernen. — Я буду учить.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Er wird kommen. — Он придёт.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Sie wird müde sein. — Наверное, она устала.
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>🕰️ 6. Futur II (Будущее совершенное)</span>
              </LessonParagraph>
              
              <LessonParagraph>
                Когда используется:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Действие, которое завершится в будущем
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Часто с предположением: "к тому моменту уже сделает..."
              </LessonParagraph>
              
              <LessonParagraph>
                Форма: werden + Partizip II + haben/sein
              </LessonParagraph>
              
              <LessonParagraph>
                Примеры:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Ich werde gegangen sein. — Я, вероятно, уже уйду.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Sie wird gegessen haben. — Она, наверное, уже поест.
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.1em' }}>🧩 Краткая табличка по временам</span>
            </LessonParagraph>
            
            <Table>
              <thead>
                <TableRow>
                    <TableHeader>Время</TableHeader>
                  <TableHeader>Пример</TableHeader>
                    <TableHeader>Перевод</TableHeader>
                </TableRow>
              </thead>
              <tbody>
                <TableRow>
                    <TableCell>Präsens</TableCell>
                    <TableCell>Ich gehe</TableCell>
                    <TableCell>Я иду</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>Präteritum</TableCell>
                    <TableCell>Ich ging</TableCell>
                    <TableCell>Я шёл</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>Perfekt</TableCell>
                    <TableCell>Ich bin gegangen</TableCell>
                    <TableCell>Я пошёл / Я ушёл</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Plusquamperfekt</TableCell>
                    <TableCell>Ich war gegangen</TableCell>
                    <TableCell>Я уже ушёл</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Futur I</TableCell>
                    <TableCell>Ich werde gehen</TableCell>
                    <TableCell>Я пойду</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Futur II</TableCell>
                    <TableCell>Ich werde gegangen sein</TableCell>
                    <TableCell>Я, наверное, уже уйду</TableCell>
                </TableRow>
              </tbody>
            </Table>
            </>
          );
        } else {
          return (
            <>
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>🔹 German Verb Tenses</span>
              </LessonParagraph>
            
            <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>🕰️ 1. Präsens (Present Tense)</span>
              </LessonParagraph>
              
              <LessonParagraph>
                When to use:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Something happening now
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Regular actions
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Sometimes future (with context)
              </LessonParagraph>
              
              <LessonParagraph>
                Form: verb in present + personal ending
              </LessonParagraph>
              
              <LessonParagraph>
                Examples:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Ich lerne Deutsch. — I learn German.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Er arbeitet jeden Tag. — He works every day.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Morgen fahre ich nach Berlin. — Tomorrow I'm going to Berlin.
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>🕰️ 2. Präteritum (Simple Past / Narrative Past)</span>
              </LessonParagraph>
              
              <LessonParagraph>
                When to use:
              </LessonParagraph>
            
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Written language (stories, books, news)
              </LessonParagraph>
            
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Especially in literature and formal speech
              </LessonParagraph>
            
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Often used with modal verbs
              </LessonParagraph>
              
              <LessonParagraph>
                Form: Verb with -te endings (for regular), root changes (for irregular)
              </LessonParagraph>
              
              <LessonParagraph>
                Examples:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Ich lernte Deutsch. — I learned German.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Sie ging nach Hause. — She went home.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Wir hatten keine Zeit. — We had no time.
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>🕰️ 3. Perfekt (Present Perfect / Conversational Past)</span>
              </LessonParagraph>
              
              <LessonParagraph>
                When to use:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • In spoken language
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Something that has happened
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Often used instead of Präteritum in speech
              </LessonParagraph>
              
              <LessonParagraph>
                Form: haben/sein + Partizip II
              </LessonParagraph>
              
              <LessonParagraph>
                Examples:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Ich habe gelernt. — I have learned.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Sie ist gegangen. — She has gone.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Wir haben gegessen. — We have eaten.
              </LessonParagraph>
              
              <LessonParagraph>
                Important:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • sein is used with verbs of motion / change of state (gehen, kommen, aufstehen, etc.)
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>🕰️ 4. Plusquamperfekt (Past Perfect)</span>
              </LessonParagraph>
              
              <LessonParagraph>
                When to use:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Action that happened before another past event
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Like "I had already done, before..."
              </LessonParagraph>
              
              <LessonParagraph>
                Form: hatte / war + Partizip II
              </LessonParagraph>
              
              <LessonParagraph>
                Examples:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Ich hatte gegessen, bevor er kam. — I had eaten before he came.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Sie war gegangen, als ich ankam. — She had gone when I arrived.
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>🕰️ 5. Futur I (Future Tense)</span>
              </LessonParagraph>
              
              <LessonParagraph>
                When to use:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • For future actions
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Sometimes — assumption about the present ("He's probably home")
              </LessonParagraph>
              
              <LessonParagraph>
                Form: werden + Infinitiv
              </LessonParagraph>
              
              <LessonParagraph>
                Examples:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Ich werde lernen. — I will learn.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Er wird kommen. — He will come.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Sie wird müde sein. — She's probably tired.
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>🕰️ 6. Futur II (Future Perfect)</span>
              </LessonParagraph>
              
              <LessonParagraph>
                When to use:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Action that will be completed in the future
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Often with an assumption: "by that time will have already done..."
              </LessonParagraph>
              
              <LessonParagraph>
                Form: werden + Partizip II + haben/sein
              </LessonParagraph>
              
              <LessonParagraph>
                Examples:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Ich werde gegangen sein. — I will have gone.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                • Sie wird gegessen haben. — She will have eaten.
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.1em' }}>🧩 Summary table of tenses</span>
            </LessonParagraph>
            
            <Table>
              <thead>
                <TableRow>
                    <TableHeader>Tense</TableHeader>
                    <TableHeader>Example</TableHeader>
                    <TableHeader>Translation</TableHeader>
                </TableRow>
              </thead>
              <tbody>
                <TableRow>
                    <TableCell>Präsens</TableCell>
                    <TableCell>Ich gehe</TableCell>
                    <TableCell>I go</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>Präteritum</TableCell>
                    <TableCell>Ich ging</TableCell>
                    <TableCell>I went</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>Perfekt</TableCell>
                    <TableCell>Ich bin gegangen</TableCell>
                    <TableCell>I have gone</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Plusquamperfekt</TableCell>
                    <TableCell>Ich war gegangen</TableCell>
                    <TableCell>I had gone</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Futur I</TableCell>
                    <TableCell>Ich werde gehen</TableCell>
                    <TableCell>I will go</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Futur II</TableCell>
                    <TableCell>Ich werde gegangen sein</TableCell>
                    <TableCell>I will have gone</TableCell>
                </TableRow>
              </tbody>
            </Table>
          </>
        );
        }
      } else if (state.user?.selectedLanguage === 'en') {
        if (t('language') === 'ru') {
        return (
          <>
            <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>🔹 В английском языке — 12 основных времён, но все они строятся по двум осям:</span>
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '20px' }}>
                <span style={{ fontWeight: 'bold' }}>А) ВРЕМЕНА:</span>
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '40px' }}>
                Present — настоящее
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '40px' }}>
                Past — прошедшее
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '40px' }}>
                Future — будущее
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '20px' }}>
                <span style={{ fontWeight: 'bold' }}>B) АСПЕКТЫ:</span>
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '40px' }}>
                Simple — простое/что происходит (обычно, разово)
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '40px' }}>
                Continuous — длительное/длится в момент
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '40px' }}>
                Perfect — совершённое/уже завершено
            </LessonParagraph>
            
            <LessonParagraph style={{ paddingLeft: '40px' }}>
                Perfect Continuous — совершённое длительное/как долго длилось до момента
            </LessonParagraph>
            
            <LessonParagraph>
              <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>✅ 1. Present Simple</span>
            </LessonParagraph>
            
            <Table>
              <thead>
                <TableRow>
                      <TableHeader>Форма</TableHeader>
                    <TableHeader>Формула</TableHeader>
                    <TableHeader>Пример</TableHeader>
                </TableRow>
              </thead>
              <tbody>
                <TableRow>
                    <TableCell>Утверд.</TableCell>
                  <TableCell>I/You/We/They + V<br/>He/She + Vs/es</TableCell>
                  <TableCell>I work. / He works.</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>Отриц.</TableCell>
                  <TableCell>I/You... + do not (don't) + V<br/>He/She + does not (doesn't) + V</TableCell>
                  <TableCell>I don't work. / He doesn't work.</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>Вопрос</TableCell>
                  <TableCell>Do + I/you... + V?<br/>Does + he/she + V?</TableCell>
                  <TableCell>Do you work? / Does he work?</TableCell>
                </TableRow>
              </tbody>
            </Table>
            
            <LessonParagraph>
              <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>✅ 2. Present Continuous</span>
            </LessonParagraph>
            
            <Table>
              <thead>
                <TableRow>
                    <TableHeader>Форма</TableHeader>
                    <TableHeader>Формула</TableHeader>
                    <TableHeader>Пример</TableHeader>
                </TableRow>
              </thead>
              <tbody>
                <TableRow>
                    <TableCell>Утверд.</TableCell>
                  <TableCell>am/is/are + V-ing</TableCell>
                  <TableCell>I am working. / She is working.</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>Отриц.</TableCell>
                  <TableCell>am/is/are + not + V-ing</TableCell>
                  <TableCell>I'm not working. / He isn't working.</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>Вопрос</TableCell>
                    <TableCell>Am/Is/Are + подл. + V-ing?</TableCell>
                  <TableCell>Are you working? / Is she working?</TableCell>
                </TableRow>
              </tbody>
            </Table>
            
            <LessonParagraph>
              <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>✅ 3. Present Perfect</span>
            </LessonParagraph>
            
            <Table>
              <thead>
                <TableRow>
                    <TableHeader>Форма</TableHeader>
                    <TableHeader>Формула</TableHeader>
                    <TableHeader>Пример</TableHeader>
                </TableRow>
              </thead>
              <tbody>
                <TableRow>
                    <TableCell>Утверд.</TableCell>
                  <TableCell>have/has + V3 (Past Participle)</TableCell>
                  <TableCell>I have worked. / She has worked.</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>Отриц.</TableCell>
                  <TableCell>have/has + not + V3</TableCell>
                  <TableCell>I haven't worked. / He hasn't worked.</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>Вопрос</TableCell>
                    <TableCell>Have/Has + подл. + V3?</TableCell>
                  <TableCell>Have you worked? / Has he worked?</TableCell>
                </TableRow>
              </tbody>
            </Table>
            
            <LessonParagraph>
              <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>✅ 4. Present Perfect Continuous</span>
            </LessonParagraph>
            
            <Table>
              <thead>
                <TableRow>
                    <TableHeader>Форма</TableHeader>
                    <TableHeader>Формула</TableHeader>
                    <TableHeader>Пример</TableHeader>
                </TableRow>
              </thead>
              <tbody>
                <TableRow>
                    <TableCell>Утверд.</TableCell>
                  <TableCell>have/has + been + V-ing</TableCell>
                  <TableCell>I have been working. / She has been working.</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>Отриц.</TableCell>
                  <TableCell>have/has + not + been + V-ing</TableCell>
                  <TableCell>I haven't been working.</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>Вопрос</TableCell>
                    <TableCell>Have/Has + подл. + been + V-ing?</TableCell>
                  <TableCell>Have you been working?</TableCell>
                </TableRow>
              </tbody>
            </Table>
            
            <LessonParagraph>
              <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>✅ 5. Past Simple</span>
            </LessonParagraph>
            
            <Table>
              <thead>
                <TableRow>
                    <TableHeader>Форма</TableHeader>
                    <TableHeader>Формула</TableHeader>
                    <TableHeader>Пример</TableHeader>
                </TableRow>
              </thead>
              <tbody>
                <TableRow>
                    <TableCell>Утверд.</TableCell>
                    <TableCell>V2 (вторая форма глагола)</TableCell>
                  <TableCell>I worked. / He went.</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>Отриц.</TableCell>
                  <TableCell>did + not + V1</TableCell>
                  <TableCell>I didn't work. / He didn't go.</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>Вопрос</TableCell>
                    <TableCell>Did + подл. + V1?</TableCell>
                  <TableCell>Did you work? / Did he go?</TableCell>
                </TableRow>
              </tbody>
            </Table>
            
            <LessonParagraph>
              <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>✅ 6. Past Continuous</span>
            </LessonParagraph>
            
            <Table>
              <thead>
                <TableRow>
                    <TableHeader>Форма</TableHeader>
                    <TableHeader>Формула</TableHeader>
                    <TableHeader>Пример</TableHeader>
                </TableRow>
              </thead>
              <tbody>
                <TableRow>
                    <TableCell>Утверд.</TableCell>
                  <TableCell>was/were + V-ing</TableCell>
                  <TableCell>I was working. / They were working.</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>Отриц.</TableCell>
                  <TableCell>was/were + not + V-ing</TableCell>
                  <TableCell>He wasn't working. / We weren't working.</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>Вопрос</TableCell>
                    <TableCell>Was/Were + подл. + V-ing?</TableCell>
                  <TableCell>Was she working? / Were you working?</TableCell>
                </TableRow>
              </tbody>
            </Table>
            
            <LessonParagraph>
              <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>✅ 7. Past Perfect</span>
            </LessonParagraph>
            
            <Table>
              <thead>
                <TableRow>
                    <TableHeader>Форма</TableHeader>
                    <TableHeader>Формула</TableHeader>
                    <TableHeader>Пример</TableHeader>
                </TableRow>
              </thead>
              <tbody>
                <TableRow>
                    <TableCell>Утверд.</TableCell>
                  <TableCell>had + V3</TableCell>
                  <TableCell>I had worked. / She had gone.</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>Отриц.</TableCell>
                  <TableCell>had + not + V3</TableCell>
                  <TableCell>I hadn't worked. / He hadn't gone.</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>Вопрос</TableCell>
                    <TableCell>Had + подл. + V3?</TableCell>
                  <TableCell>Had you worked? / Had she gone?</TableCell>
                </TableRow>
              </tbody>
            </Table>
            
            <LessonParagraph>
              <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>✅ 8. Past Perfect Continuous</span>
            </LessonParagraph>
            
            <Table>
              <thead>
                <TableRow>
                    <TableHeader>Форма</TableHeader>
                    <TableHeader>Формула</TableHeader>
                    <TableHeader>Пример</TableHeader>
                </TableRow>
              </thead>
              <tbody>
                <TableRow>
                    <TableCell>Утверд.</TableCell>
                  <TableCell>had + been + V-ing</TableCell>
                  <TableCell>I had been working.</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>Отриц.</TableCell>
                  <TableCell>had + not + been + V-ing</TableCell>
                  <TableCell>He hadn't been working.</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>Вопрос</TableCell>
                    <TableCell>Had + подл. + been + V-ing?</TableCell>
                  <TableCell>Had she been working?</TableCell>
                </TableRow>
              </tbody>
            </Table>
            
            <LessonParagraph>
              <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>✅ 9. Future Simple</span>
            </LessonParagraph>
            
            <Table>
              <thead>
                <TableRow>
                    <TableHeader>Форма</TableHeader>
                    <TableHeader>Формула</TableHeader>
                    <TableHeader>Пример</TableHeader>
                </TableRow>
              </thead>
              <tbody>
                <TableRow>
                    <TableCell>Утверд.</TableCell>
                  <TableCell>will + V1</TableCell>
                  <TableCell>I will work. / She will go.</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>Отриц.</TableCell>
                  <TableCell>will + not + V1 (won't)</TableCell>
                  <TableCell>I won't work. / He won't go.</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>Вопрос</TableCell>
                    <TableCell>Will + подл. + V1?</TableCell>
                  <TableCell>Will you work? / Will she go?</TableCell>
                </TableRow>
              </tbody>
            </Table>
            
            <LessonParagraph>
              <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>✅ 10. Future Continuous</span>
            </LessonParagraph>
            
            <Table>
              <thead>
                <TableRow>
                    <TableHeader>Форма</TableHeader>
                    <TableHeader>Формула</TableHeader>
                    <TableHeader>Пример</TableHeader>
                </TableRow>
              </thead>
              <tbody>
                <TableRow>
                    <TableCell>Утверд.</TableCell>
                  <TableCell>will + be + V-ing</TableCell>
                  <TableCell>I will be working.</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>Отриц.</TableCell>
                  <TableCell>will + not + be + V-ing</TableCell>
                  <TableCell>I won't be working.</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>Вопрос</TableCell>
                    <TableCell>Will + подл. + be + V-ing?</TableCell>
                  <TableCell>Will you be working?</TableCell>
                </TableRow>
              </tbody>
            </Table>
            
            <LessonParagraph>
              <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>✅ 11. Future Perfect</span>
            </LessonParagraph>
            
            <Table>
              <thead>
                <TableRow>
                    <TableHeader>Форма</TableHeader>
                    <TableHeader>Формула</TableHeader>
                    <TableHeader>Пример</TableHeader>
                </TableRow>
              </thead>
              <tbody>
                <TableRow>
                    <TableCell>Утверд.</TableCell>
                  <TableCell>will + have + V3</TableCell>
                  <TableCell>I will have worked.</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>Отриц.</TableCell>
                  <TableCell>will + not + have + V3</TableCell>
                  <TableCell>I won't have worked.</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>Вопрос</TableCell>
                    <TableCell>Will + подл. + have + V3?</TableCell>
                  <TableCell>Will you have worked?</TableCell>
                </TableRow>
              </tbody>
            </Table>
            
            <LessonParagraph>
              <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>✅ 12. Future Perfect Continuous</span>
            </LessonParagraph>
            
            <Table>
              <thead>
                <TableRow>
                    <TableHeader>Форма</TableHeader>
                    <TableHeader>Формула</TableHeader>
                    <TableHeader>Пример</TableHeader>
                </TableRow>
              </thead>
              <tbody>
                <TableRow>
                    <TableCell>Утверд.</TableCell>
                  <TableCell>will + have + been + V-ing</TableCell>
                  <TableCell>I will have been working.</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>Отриц.</TableCell>
                  <TableCell>will + not + have + been + V-ing</TableCell>
                  <TableCell>I won't have been working.</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell>Вопрос</TableCell>
                    <TableCell>Will + подл. + have + been + V-ing?</TableCell>
                  <TableCell>Will you have been working?</TableCell>
                </TableRow>
              </tbody>
            </Table>
          </>
            );
        } else {
          return (
            <>
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>🔹 Verb Tenses in English</span>
              </LessonParagraph>
                
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.1em' }}>📌 Overview of the Tense System</span>
              </LessonParagraph>
                
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                English has a complex tense system that allows speakers to express when actions happen and how they relate to other events. There are three main time periods (past, present, and future) and four aspects (simple, continuous, perfect, and perfect continuous).
              </LessonParagraph>
                
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                This creates a total of 12 major tenses:
              </LessonParagraph>
                
              <Table>
                <thead>
                  <TableRow>
                    <TableHeader>Aspect</TableHeader>
                    <TableHeader>Present</TableHeader>
                    <TableHeader>Past</TableHeader>
                    <TableHeader>Future</TableHeader>
                  </TableRow>
                </thead>
                <tbody>
                  <TableRow>
                    <TableCell>Simple</TableCell>
                    <TableCell>Present Simple</TableCell>
                    <TableCell>Past Simple</TableCell>
                    <TableCell>Future Simple</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Continuous</TableCell>
                    <TableCell>Present Continuous</TableCell>
                    <TableCell>Past Continuous</TableCell>
                    <TableCell>Future Continuous</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Perfect</TableCell>
                    <TableCell>Present Perfect</TableCell>
                    <TableCell>Past Perfect</TableCell>
                    <TableCell>Future Perfect</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Perfect Continuous</TableCell>
                    <TableCell>Present Perfect Continuous</TableCell>
                    <TableCell>Past Perfect Continuous</TableCell>
                    <TableCell>Future Perfect Continuous</TableCell>
                  </TableRow>
                </tbody>
              </Table>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>1. Present Tenses</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                <strong>Present Simple</strong>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • Form: subject + base verb (+ s/es for 3rd person singular)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • Uses:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '60px' }}>
                - Regular or habitual actions: I play tennis every Sunday.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '60px' }}>
                - General truths and facts: Water boils at 100°C.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '60px' }}>
                - Scheduled future events: The train leaves at 6 PM tomorrow.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                <strong>Present Continuous</strong>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • Form: subject + am/is/are + verb-ing
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • Uses:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '60px' }}>
                - Actions happening now: She is studying for her exam.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '60px' }}>
                - Temporary situations: I'm staying with my parents until I find an apartment.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '60px' }}>
                - Planned future arrangements: We are meeting the clients next week.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                <strong>Present Perfect</strong>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • Form: subject + have/has + past participle
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • Uses:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '60px' }}>
                - Actions that started in the past and continue to the present: I have lived here for five years.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '60px' }}>
                - Past actions with present results: She has broken her leg. (Her leg is still broken now)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '60px' }}>
                - Experiences without a specific time: Have you ever visited Paris?
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                <strong>Present Perfect Continuous</strong>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • Form: subject + have/has been + verb-ing
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • Uses:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '60px' }}>
                - Actions that started in the past, continue to the present, and may continue in the future: I have been working on this project for six months.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '60px' }}>
                - Recent continuous activities with present results: She's tired because she has been running.
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>2. Past Tenses</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                <strong>Past Simple</strong>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • Form: subject + past form of verb (regular: -ed, irregular: varied forms)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • Uses:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '60px' }}>
                - Completed actions in the past: I visited my grandmother last weekend.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '60px' }}>
                - Series of completed actions: I woke up, brushed my teeth, and got dressed.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '60px' }}>
                - Past states: She was happy with her job.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                <strong>Past Continuous</strong>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • Form: subject + was/were + verb-ing
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • Uses:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '60px' }}>
                - Actions in progress at a specific time in the past: At 8 PM yesterday, I was watching TV.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '60px' }}>
                - Background actions interrupted by another past action: I was cooking dinner when the phone rang.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '60px' }}>
                - Temporary situations in the past: Last year, she was working in Madrid.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                <strong>Past Perfect</strong>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • Form: subject + had + past participle
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • Uses:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '60px' }}>
                - Actions completed before another action in the past: I had finished my homework before dinner.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '60px' }}>
                - Past situations that are no longer true: She had lived in Paris before she moved to London.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                <strong>Past Perfect Continuous</strong>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • Form: subject + had been + verb-ing
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • Uses:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '60px' }}>
                - Actions that had been happening for a period of time before another action in the past: I had been studying for three hours before I took a break.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '60px' }}>
                - To explain causes of past events: She was tired because she had been working all night.
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>3. Future Tenses</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                <strong>Future Simple</strong>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • Form: subject + will + base verb
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • Uses:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '60px' }}>
                - Predictions about the future: I think it will rain tomorrow.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '60px' }}>
                - Spontaneous decisions: I'll help you with that.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '60px' }}>
                - Promises: I will call you as soon as I arrive.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                <strong>Future Continuous</strong>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • Form: subject + will be + verb-ing
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • Uses:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '60px' }}>
                - Actions in progress at a specific time in the future: This time tomorrow, I will be flying to Paris.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '60px' }}>
                - Future arrangements: I'll be staying at the Hilton hotel.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '60px' }}>
                - Polite questions about someone's plans: Will you be using the car tomorrow?
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                <strong>Future Perfect</strong>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • Form: subject + will have + past participle
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • Uses:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '60px' }}>
                - Actions that will be completed before a specific time in the future: By next month, I will have finished my degree.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '60px' }}>
                - To express how long something will have continued by a certain point: By next week, she will have worked here for ten years.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                <strong>Future Perfect Continuous</strong>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • Form: subject + will have been + verb-ing
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                • Uses:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '60px' }}>
                - Actions that will have been in progress for a period of time by a specific point in the future: By the end of this year, I will have been teaching for 20 years.
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4CAF50', fontSize: '1.1em' }}>4. Other Ways of Expressing Future</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Besides 'will', English uses several other structures to talk about the future:
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                <strong>• be going to</strong>: for intentions and predictions based on present evidence
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '60px' }}>
                I'm going to study medicine. (intention)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '60px' }}>
                Look at those clouds. It's going to rain. (prediction based on evidence)
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                <strong>• Present Continuous</strong>: for fixed arrangements in the near future
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '60px' }}>
                I'm meeting Sarah for lunch tomorrow.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '40px' }}>
                <strong>• Present Simple</strong>: for scheduled events
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '60px' }}>
                The train leaves at 6 PM.
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>🔸 Tense Comparison and Contrast</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                Understanding when to use each tense often becomes clearer when they are contrasted:
              </LessonParagraph>
              
              <Table>
                <thead>
                  <TableRow>
                    <TableHeader>Tenses</TableHeader>
                    <TableHeader>Differences</TableHeader>
                    <TableHeader>Examples</TableHeader>
                  </TableRow>
                </thead>
                <tbody>
                  <TableRow>
                    <TableCell>Present Simple vs. Present Continuous</TableCell>
                    <TableCell>Habits/facts vs. current activities</TableCell>
                    <TableCell>I play tennis. vs. I am playing tennis now.</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Present Perfect vs. Past Simple</TableCell>
                    <TableCell>Connection to present vs. completed past</TableCell>
                    <TableCell>I have lost my keys (still lost). vs. I lost my keys yesterday (completed action).</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Present Perfect vs. Present Perfect Continuous</TableCell>
                    <TableCell>Completed actions vs. ongoing actions</TableCell>
                    <TableCell>I have written three letters (completed). vs. I have been writing letters all day (process).</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Past Simple vs. Past Continuous</TableCell>
                    <TableCell>Completed action vs. action in progress</TableCell>
                    <TableCell>I walked to work. vs. I was walking to work when it started to rain.</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Will vs. Going to</TableCell>
                    <TableCell>Predictions/decisions at the moment of speaking vs. prior intentions/evidence-based predictions</TableCell>
                    <TableCell>I'll help you (decided now). vs. I'm going to help you (planned before).</TableCell>
                  </TableRow>
                </tbody>
              </Table>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>⚠️ Common Mistakes with Tenses</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                1. Using Present Perfect with specific past time references:
                <br />❌ I have seen her yesterday.
                <br />✓ I saw her yesterday.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                2. Using Present Simple instead of Present Continuous for current actions:
                <br />❌ Look! He runs very fast.
                <br />✓ Look! He is running very fast.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                3. Incorrect use of Past Perfect:
                <br />❌ When I arrived, the train left.
                <br />✓ When I arrived, the train had left.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                4. Mixing time periods:
                <br />❌ I know her since 2010.
                <br />✓ I have known her since 2010.
              </LessonParagraph>
              
              <LessonParagraph>
                <span style={{ color: '#4285F4', fontSize: '1.2em' }}>📝 Tips for Mastering Tenses</span>
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                1. Focus on one tense at a time until you're comfortable with its forms and uses.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                2. Pay attention to time expressions that signal different tenses (yesterday, since, for, ago, by the time, etc.).
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                3. Practice tenses in context through reading, writing, and speaking activities.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                4. Create your own examples with each tense to reinforce understanding.
              </LessonParagraph>
              
              <LessonParagraph style={{ paddingLeft: '20px' }}>
                5. Think about the timeline of events when choosing which tense to use.
              </LessonParagraph> 
          </>
        );
      }
    }
    }
  };
  
  return (
    <Container>
      <LessonHeader>
        <FlexContainer justify="space-between" align="center">
          <div>
          <Title>
            {t('language') === 'ru' ? 'Урок №' : 'Lesson #'}{grammarId}: 
            {state.user?.selectedLanguage === 'ja' 
              ? (grammarId === '1' ? t('lessons.ja.lesson1').split(': ')[1]
                : grammarId === '2' ? t('lessons.ja.lesson2').split(': ')[1]
                : grammarId === '3' ? t('lessons.ja.lesson3').split(': ')[1]
                : grammarId === '4' ? t('lessons.ja.lesson4').split(': ')[1]
                : '')
              : (grammarId === '1' 
                ? (state.user?.selectedLanguage === 'de' ? t('lessons.articles_de') : t('lessons.articles'))
                : grammarId === '2' ? t('lessons.plural')
                : grammarId === '3' ? (state.user?.selectedLanguage === 'de' ? t('lessons.verbs_de') : t('lessons.verbs'))
                : grammarId === '4' ? t('lessons.verb_tenses')
                : '')
            }
          </Title>
          </div>
          <SecondaryButton onClick={handleBack}>
            {t('app.back')}
          </SecondaryButton>
        </FlexContainer>
      </LessonHeader>
      
      <LessonContent>
        <Card>
          {renderLessonContent()}
        </Card>
      </LessonContent>
      
      <ButtonContainer>
        <CompleteButton 
          completed={completed}
          onClick={handleCompleteLesson}
          title={completed ? t('lessons.lesson_completed') : t('lessons.markAsCompleted')}
          disabled={!isLanguageSelected}
        >
          ✓
        </CompleteButton>
      </ButtonContainer>
    </Container>
  );
};

export default GrammarLessonPage; 