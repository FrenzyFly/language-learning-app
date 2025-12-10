import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import { 
  Title, 
  Card, 
  Divider,
  SecondaryButton,
  FlexContainer
} from '../../styles/components';
import { WordStatusManager } from '../../utils/WordStatusManager';
import { useWordStatus } from '../../hooks/useWordStatus';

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

const SelectionToolbar = styled.div`
  position: fixed;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.medium};
  padding: ${({ theme }) => theme.spacing.medium};
  display: flex;
  gap: ${({ theme }) => theme.spacing.medium};
  box-shadow: ${({ theme }) => theme.shadows.large};
  z-index: 1000;
  animation: slideUp 0.3s ease-in-out;
  
  @keyframes slideUp {
    from { transform: translate(-50%, 100%); opacity: 0; }
    to { transform: translate(-50%, 0); opacity: 1; }
  }
`;

const ActionButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${({ theme }) => `${theme.spacing.small} ${theme.spacing.medium}`};
  background-color: ${({ theme }) => theme.colors.primary};
  color: #FFFFFF;
  border: none;
  border-radius: ${({ theme }) => theme.borderRadius.small};
  font-size: ${({ theme }) => theme.fontSizes.small};
  font-weight: bold;
  cursor: pointer;
  transition: all ${({ theme }) => theme.transitions.fast};
  
  &:hover {
    background-color: ${({ theme }) => darken(0.1, theme.colors.primary)};
  }
  
  &:disabled {
    background-color: ${({ theme }) => theme.colors.border};
    cursor: not-allowed;
  }
`;

const CancelButton = styled(ActionButton)`
  background-color: ${({ theme }) => theme.colors.error};
  
  &:hover {
    background-color: ${({ theme }) => darken(0.1, theme.colors.error)};
  }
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

const StoryParagraph = styled.p`
  margin-bottom: ${({ theme }) => theme.spacing.medium};
  font-size: ${({ theme }) => theme.fontSizes.medium};
  color: ${({ theme }) => theme.colors.text};
`;

const StoryTitle = styled.h2`
  font-size: ${({ theme }) => theme.fontSizes.large};
  margin-bottom: ${({ theme }) => theme.spacing.medium};
  color: ${({ theme }) => theme.colors.text};
  text-align: center;
`;

// Стили для выделения слов
const HighlightedWord = styled.span<{ status: 'new' | 'learning' | 'learned', isSelected: boolean }>`
  position: relative;
  cursor: pointer;
  display: inline-block;
  padding: 0 2px;
  margin: 0 -2px;
  border-radius: 3px;
  background-color: ${({ status, isSelected, theme }) => 
    isSelected ? `${theme.colors.primary}70` :
    status === 'new' ? `${theme.colors.primary}50` : 
    status === 'learning' ? `${theme.colors.success}50` : 
    'transparent'};
  border-bottom: ${({ isSelected, theme }) => 
    isSelected ? `2px solid ${theme.colors.primary}` : 'none'};
  font-weight: ${({ isSelected }) => isSelected ? 'bold' : 'normal'};
  transition: all 0.2s;
  
  &:hover {
    background-color: ${({ status, theme }) => 
      status === 'new' ? `${theme.colors.primary}70` : 
      status === 'learning' ? `${theme.colors.success}70` : 
      `${theme.colors.border}50`};
  }
`;

const PopupContainer = styled.div`
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%);
  min-width: 250px;
  max-width: 350px;
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.medium};
  box-shadow: ${({ theme }) => theme.shadows.large};
  padding: ${({ theme }) => theme.spacing.medium};
  z-index: 100;
  margin-top: 10px;
  animation: fadeIn 0.2s ease-in-out;
  
  @keyframes fadeIn {
    from { opacity: 0; transform: translateX(-50%) translateY(-10px); }
    to { opacity: 1; transform: translateX(-50%) translateY(0); }
  }
  
  &::before {
    content: '';
    position: absolute;
    top: -8px;
    left: 50%;
    transform: translateX(-50%);
    width: 0;
    height: 0;
    border-left: 8px solid transparent;
    border-right: 8px solid transparent;
    border-bottom: 8px solid ${({ theme }) => theme.colors.border};
  }
  
  &::after {
    content: '';
    position: absolute;
    top: -7px;
    left: 50%;
    transform: translateX(-50%);
    width: 0;
    height: 0;
    border-left: 7px solid transparent;
    border-right: 7px solid transparent;
    border-bottom: 7px solid ${({ theme }) => theme.colors.surface};
  }
`;

const WordTitle = styled.h4`
  font-size: ${({ theme }) => theme.fontSizes.medium};
  margin-bottom: ${({ theme }) => theme.spacing.small};
  color: ${({ theme }) => theme.colors.text};
  text-align: center;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  padding-bottom: ${({ theme }) => theme.spacing.small};
`;

const Definition = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.small};
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-bottom: ${({ theme }) => theme.spacing.medium};
`;

const ExampleText = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.small};
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: ${({ theme }) => theme.spacing.medium};
  font-style: italic;
  background-color: ${({ theme }) => `${theme.colors.primary}10`};
  padding: ${({ theme }) => theme.spacing.small};
  border-radius: ${({ theme }) => theme.borderRadius.small};
`;

const ButtonsRow = styled.div`
  display: flex;
  justify-content: space-around;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  padding-top: ${({ theme }) => theme.spacing.small};
`;

const IconButton = styled.button<{ active: boolean, type: 'check' | 'star' }>`
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: none;
  background: transparent;
  cursor: pointer;
  color: ${({ active, type, theme }) => 
    active ? (type === 'check' ? theme.colors.success : theme.colors.primary) : theme.colors.textSecondary};
  font-size: 1.2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
  
  &:hover {
    background-color: ${({ theme }) => theme.colors.border};
  }
`;

// Типы для слов и их статусов
interface WordData {
  word: string;
  definition: string;
  status: 'new' | 'learning' | 'learned';
  example?: string; // Добавляем пример использования слова
}

// Definition for a word including its translation and optional example
interface WordDefinition {
  definition: string;
  example?: string;
}

// Словарь слов с их определениями и примерами
const WORD_DEFINITIONS: Record<string, WordDefinition> = {
  'john': {
    definition: 'John - мужское имя',
  },
  'has': { definition: 'имеет - форма глагола to have (иметь) в 3-м лице ед. числа', example: 'He has a dog.' },
  'a': { definition: 'неопределенный артикль', example: 'I have a cat.' },
  'dog': { definition: 'собака - домашнее животное', example: 'I have a dog named Max.' },
  'named': { definition: 'по имени - причастие прошедшего времени от name (называть)', example: 'A girl named Alice.' },
  'spot': { definition: 'Спот - кличка собаки' },
  'they': { definition: 'они - личное местоимение множественного числа', example: 'They are my friends.' },
  'are': { definition: 'являются - форма глагола to be (быть)', example: 'They are good friends.' },
  'good': { definition: 'хороший - прилагательное', example: 'This is a good book.' },
  'friends': { definition: 'друзья - множественное число от friend (друг)', example: 'I have many friends.' },
  'one': { definition: 'один - числительное', example: 'I have one brother.' },
  'morning': { definition: 'утро - время суток', example: 'Good morning!' },
  'wakes': { definition: 'просыпается - форма глагола to wake (просыпаться) в 3-м лице ед. числа', example: 'He wakes up at 7 every day.' },
  'up': { definition: 'вверх/частица для фразовых глаголов', example: 'Stand up, please.' },
  'and': { definition: 'и - соединительный союз', example: 'I like tea and coffee.' },
  'can\'t': { definition: 'не может - отрицательная форма can (мочь)', example: 'I can\'t swim.' },
  'find': { definition: 'найти - глагол', example: 'I can\'t find my keys.' },
  'anywhere': { definition: 'нигде/где угодно - наречие места', example: 'I can\'t find my keys anywhere.' },
  'looks': { definition: 'смотрит - форма глагола to look (смотреть) в 3-м лице ед. числа', example: 'She looks happy.' },
  'for': { definition: 'для/в течение - предлог', example: 'I waited for two hours.' },
  'everywhere': { definition: 'везде - наречие места', example: 'I looked for my keys everywhere.' },
  'in': { definition: 'в - предлог', example: 'The book is in my bag.' },
  'the': { definition: 'определенный артикль', example: 'The book is on the table.' },
  'house': { definition: 'дом - здание для проживания', example: 'I live in a big house.' },
  'bedroom': { definition: 'спальня - комната для сна', example: 'My bedroom is small.' },
  'living': { definition: 'гостиная/живущий - часть названия комнаты/причастие', example: 'We watch TV in the living room.' },
  'room': { definition: 'комната - часть дома', example: 'My room is big.' },
  'kitchen': { definition: 'кухня - комната для приготовления пищи', example: 'She was cooking in the kitchen.' },
  'bathroom': { definition: 'ванная - комната с ванной/душем/туалетом', example: 'The bathroom is upstairs.' },
  'garden': { definition: 'сад - участок земли с растениями', example: 'We have many flowers in our garden.' },
  'calls': { definition: 'зовет - форма глагола to call (звать) в 3-м лице ед. числа', example: 'She calls her cat every evening.' },
  'his': { definition: 'его - притяжательное местоимение', example: 'This is his car.' },
  'name': { definition: 'имя - как зовут', example: 'What is your name?' },
  'but': { definition: 'но - противительный союз', example: 'I wanted to go, but I was too tired.' },
  'is': { definition: 'является - форма глагола to be (быть) в 3-м лице ед. числа', example: 'He is my friend.' },
  'not': { definition: 'не - отрицательная частица', example: 'I do not like rain.' },
  'there': { definition: 'там - наречие места', example: 'The book is there on the table.' },
  'very': { definition: 'очень - наречие степени', example: 'The book is very interesting.' },
  'sad': { definition: 'грустный - прилагательное', example: 'Why are you sad?' },
  'finally': { definition: 'наконец - наречие', example: 'Finally, I found my keys!' },
  'hears': { definition: 'слышит - форма глагола to hear (слышать) в 3-м лице ед. числа', example: 'She hears a noise.' },
  'barking': { definition: 'лай - существительное или герундий', example: 'I hear a dog barking.' },
  'park': { definition: 'парк - общественный сад', example: 'We often walk in the park.' },
  'near': { definition: 'рядом - наречие или предлог', example: 'The school is near my house.' },
  'he': { definition: 'он - личное местоимение', example: 'He is my brother.' },
  'runs': { definition: 'бежит - форма глагола to run (бежать) в 3-м лице ед. числа', example: 'She runs every morning.' },
  'there\'s': { definition: 'там есть - сокращение от there is', example: 'There\'s a book on the table.' },
  'playing': { definition: 'играющий - причастие настоящего времени от play (играть)', example: 'The children are playing in the garden.' },
  'with': { definition: 'с - предлог', example: 'I went to the cinema with my friends.' },
  'another': { definition: 'другой - определительное местоимение', example: 'I need another hour to finish.' },
  'so': { definition: 'так/поэтому - наречие/союз', example: 'I was tired, so I went to sleep.' },
  'happy': { definition: 'счастливый - прилагательное', example: 'I am happy to see you.' },
  'to': { definition: 'к, в, на - предлог направления', example: 'I am going to school.' },
  'him': { definition: 'его - личное местоимение в объектном падеже', example: 'I saw him yesterday.' },
  'says': { definition: 'говорит - форма глагола to say (говорить) в 3-м лице ед. числа', example: 'She says she is happy.' },
  'you': { definition: 'ты/вы - личное местоимение', example: 'Where are you going?' },
  'scared': { definition: 'испуганный - прилагательное', example: 'The child was scared of the dark.' },
  'me': { definition: 'меня/мне - личное местоимение в объектном падеже', example: 'She gave me a book.' },
  'i': { definition: 'я - личное местоимение', example: 'I am a student.' },
  'thought': { definition: 'подумал - прошедшее время глагола to think (думать)', example: 'I thought about you yesterday.' },
  'lost': { definition: 'потерял - прошедшее время глагола to lose (терять)', example: 'I lost my keys yesterday.' },
  'now': { definition: 'сейчас - наречие времени', example: 'I am busy now.' },
  'we': { definition: 'мы - личное местоимение множественного числа', example: 'We are going to the park.' },
  'go': { definition: 'идти - глагол', example: 'Let\'s go to the park.' },
  'home': { definition: 'дом - место проживания', example: 'I\'m going home now.' },
  'together': { definition: 'вместе - наречие', example: 'Let\'s go home together.' },
  'it': { definition: 'это - местоимение', example: 'What is it?' },
  'was': { definition: 'был/была/было - прошедшее время глагола to be (быть)', example: 'She was at home yesterday.' },
  'fun': { definition: 'веселье/удовольствие - существительное', example: 'We had fun at the party.' },
  'adventure': { definition: 'приключение - необычный, интересный опыт', example: 'Going to the mountains was a great adventure.' },
  'look': { definition: 'смотреть - глагол', example: 'Look at that beautiful bird!' },
  "spot's": { definition: 'принадлежащий Споту - притяжательная форма' },
  'anna': { definition: 'Анна - женское имя' },
  'max': { definition: 'Макс - мужское имя/кличка собаки' },
  'small': { definition: 'маленький - прилагательное', example: 'This is a small pencil.'},
  'white': { definition: 'белый - прилагательное', example: 'This is a white board.'},
  'loves': { definition: 'любит - настоящее время для 3-го лица глагола to love (любить)', example: 'She loves candies.' },
  'much': { definition: 'много/сильно - причастие', example: 'I want this very much.' },
  'day': { definition: 'день - существительное', example: 'A day is a long time.' },
  'away': { definition: 'прочь - наречие/частица глаголв, обозначает направление' },
  'from': { definition: 'из - предлог', example: 'I\'m from Russia.' },
  'she': { definition: 'она - местоимение 3-го лица женского рода', example: 'She loves candies.' },
  'asks': { definition: 'спрашивает - настоящее время для 3-го лица глагола to ask (спрашивать)', example: 'She asks me about my day.' },
  'people': { definition: 'люди/народ - множественное число существительного human (человек)', example: 'People are friendly.' },
  'have': { definition: 'иметь - глагол/вспомогательный глагол для Present Perfect', example: 'I have a cat. Have you seen my cat?' },
  'my': { definition: 'мой - притяжательное местоимение 1-го лица', example: 'My cat is black.' },
  'boy': { definition: 'мальчик - существительное', example: 'The boy is playing with his friends.' },
  'saw': { definition: 'увидел - глагол прошедшего времени V2 to see (видеть)', example: 'I saw a cat.' },
  'after': { definition: 'после - предлог', example: 'After the rain, the flowers grew.' },
  'bark': { definition: 'лай - существительное, звук собаки', example: 'I hear a bark.' },
  
  // Words for Lesson 2
  'monday': { definition: 'понедельник - день недели', example: 'I start work on Monday.' },
  'tom': { definition: 'Том - мужское имя' },
  'outside': { definition: 'снаружи/на улице - наречие', example: 'The children are playing outside.' },
  'raining': { definition: 'идет дождь - форма глагола to rain (идти о дожде)', example: 'It is raining today.' },
  'feels': { definition: 'чувствует - форма глагола to feel (чувствовать)', example: 'She feels happy.' },
  'cold': { definition: 'холодный/холодно - прилагательное/наречие', example: 'The water is cold.' },
  'does': { definition: 'делает/вспомогательный глагол - форма do для 3-го лица ед. числа' },
  'want': { definition: 'хотеть - глагол', example: 'I want to go home.' },
  'mom': { definition: 'мама - родитель женского пола', example: 'My mom makes delicious food.' },
  'put': { definition: 'положить/надеть - глагол', example: 'Put on your shoes.' },
  'on': { definition: 'на/надеть - предлог/часть фразового глагола', example: 'The book is on the table.' },
  'your': { definition: 'твой/ваш - притяжательное местоимение', example: 'Is this your book?' },
  'coat': { definition: 'пальто/куртка - верхняя одежда', example: 'Wear a coat when it\'s cold.' },
  'take': { definition: 'взять/брать - глагол', example: 'Take an umbrella if it rains.' },
  'umbrella': { definition: 'зонт - предмет для защиты от дождя', example: 'Use an umbrella when it rains.' },
  'walks': { definition: 'идет - форма глагола to walk (идти)', example: 'She walks to school every day.' },
  'slowly': { definition: 'медленно - наречие', example: 'The turtle moves slowly.' },
  'shoes': { definition: 'обувь - то, что носят на ногах', example: 'My shoes are new.' },
  'get': { definition: 'получать/становиться - глагол', example: 'I will get a new book.' },
  'wet': { definition: 'мокрый - прилагательное', example: 'My clothes are wet from the rain.' },
  'hair': { definition: 'волосы - растут на голове', example: 'She has long hair.' },
  'gets': { definition: 'получает/становится - форма глагола get для 3-го лица ед. числа' },
  'clothes': { definition: 'одежда - то, что носят люди', example: 'I need new clothes.' },
  'smile': { definition: 'улыбка - выражение лица', example: 'She has a beautiful smile.' },
  'say': { definition: 'говорить - глагол', example: 'What did he say?' },
  'hi': { definition: 'привет - приветствие', example: 'Hi, how are you?' },
  'play': { definition: 'играть - глагол', example: 'Children like to play.' },
  'inside': { definition: 'внутри - наречие/предлог', example: 'Come inside, it\'s cold.' },
  'classroom': { definition: 'класс/классная комната - помещение для занятий', example: 'There are 30 students in the classroom.' },
  'draw': { definition: 'рисовать - глагол', example: 'I like to draw pictures.' },
  'pictures': { definition: 'картинки/рисунки - изображения', example: 'I have pictures of my family.' },
  'read': { definition: 'читать - глагол', example: 'I read books every day.' },
  'stories': { definition: 'истории/рассказы - множественное число от story', example: 'Children like to read stories.' },
  'forgets': { definition: 'забывает - форма глагола to forget (забывать)', example: 'He often forgets his keys.' },
  'about': { definition: 'о/про/насчет - предлог', example: 'Tell me about your day.' },
  'rain': { definition: 'дождь - осадки', example: 'The rain is heavy today.' },
  
  // Words for Lesson 3
  'sarah': { definition: 'Сара - женское имя' },
  'emma': { definition: 'Эмма - женское имя' },
  'wanted': { definition: 'хотел(а) - прошедшее время глагола to want (хотеть)', example: 'She wanted to buy a new car.' },
  'surprise': { definition: 'удивление/сюрприз - неожиданность', example: 'The party was a surprise for her birthday.' },
  'brother': { definition: 'брат - родственник мужского пола', example: 'My brother is two years older than me.' },
  'birthday': { definition: 'день рождения - день, когда человек родился', example: 'When is your birthday?' },
  'turning': { definition: 'исполняться - становиться определенного возраста', example: 'She is turning 30 next month.' },
  'ten': { definition: 'десять - число 10', example: 'There are ten people in the room.' },
  'made': { definition: 'сделал(а) - прошедшее время глагола to make (делать)', example: 'She made a cake yesterday.' },
  'big': { definition: 'большой - прилагательное размера', example: 'They live in a big house.' },
  'chocolate': { definition: 'шоколадный/шоколад - сладкое кондитерское изделие', example: 'I love chocolate cake.' },
  'cake': { definition: 'торт/пирог - десерт из теста', example: 'We had cake for dessert.' },
  'strawberries': { definition: 'клубника - ягоды красного цвета', example: 'I like strawberries with cream.' },
  'also': { definition: 'также - наречие', example: 'She can also speak Spanish.' },
  'decorated': { definition: 'украсил(а) - прошедшее время глагола to decorate (украшать)', example: 'We decorated the room for the party.' },
  'balloons': { definition: 'воздушные шары - надувные игрушки', example: 'The children were playing with balloons.' },
  'streamers': { definition: 'серпантин - длинные полоски цветной бумаги для украшения', example: 'We hung streamers for the party.' },
  'parents': { definition: 'родители - мать и отец', example: 'My parents live in another city.' },
  'helped': { definition: 'помогли - прошедшее время глагола to help (помогать)', example: 'They helped me with my homework.' },
  'plan': { definition: 'план - схема действий', example: "What's your plan for tomorrow?" },
  'told': { definition: 'сказали - прошедшее время глагола to tell (сказать)', example: 'She told me about her trip.' },
  'going': { definition: 'идущий/собирающийся - причастие настоящего времени от go (идти)', example: 'We are going to the cinema tonight.' },
  'out': { definition: 'наружу/вне - наречие', example: "Let's go out for dinner." },
  'dinner': { definition: 'ужин - вечерний прием пищи', example: 'We eat dinner at 7 PM.' },
  'came': { definition: 'пришел - прошедшее время глагола to come (приходить)', example: 'He came to the party yesterday.' },
  'lights': { definition: 'огни/свет - источники освещения', example: 'The lights were on in every room.' },
  'off': { definition: 'выключено - наречие', example: 'Please turn the lights off when you leave.' },
  'opened': { definition: 'открыл - прошедшее время глагола to open (открывать)', example: 'She opened the window.' },
  'door': { definition: 'дверь - вход в комнату или здание', example: 'Please close the door.' },
  'said': { definition: 'сказал - прошедшее время глагола to say (говорить)', example: 'He said goodbye and left.' },
  'anyone': { definition: 'кто-нибудь - неопределенное местоимение', example: 'Is anyone home?' },
  'here': { definition: 'здесь - наречие места', example: 'I am here to help you.' },
  'suddenly': { definition: 'внезапно - наречие', example: 'Suddenly, it started to rain.' },
  'turned': { definition: 'включил(и) - прошедшее время глагола to turn (включать/поворачивать)', example: 'She turned on the TV.' },
  'family': { definition: 'семья - группа родственников', example: 'My family is very important to me.' },
  'shouted': { definition: 'крикнули - прошедшее время глагола to shout (кричать)', example: 'He shouted for help.' },
  'surprised': { definition: 'удивленный - прилагательное', example: 'I was surprised by the news.' },
  'smiled': { definition: 'улыбнулся - прошедшее время глагола to smile (улыбаться)', example: 'She smiled when she saw me.' },
  'lot': { definition: 'много - существительное количества', example: 'There are a lot of people here.' },
  'played': { definition: 'играли - прошедшее время глагола to play (играть)', example: 'The children played in the garden.' },
  'games': { definition: 'игры - множественное число от game (игра)', example: 'We played games at the party.' },
  'ate': { definition: 'ели - прошедшее время глагола to eat (есть)', example: 'We ate dinner at 7 PM.' },
  'sang': { definition: 'пели - прошедшее время глагола to sing (петь)', example: 'They sang songs around the campfire.' },
  'songs': { definition: 'песни - множественное число от song (песня)', example: 'I like listening to songs in English.' },
  'night': { definition: 'ночь - темное время суток', example: 'The stars shine at night.' },
  'this': { definition: 'это/этот - указательное местоимение', example: 'This book is interesting.' },
  'best': { definition: 'лучший - превосходная степень от good (хороший)', example: 'This is the best cake I have ever tasted.' },
  'ever': { definition: 'когда-либо - наречие', example: 'Have you ever been to Paris?' },
  
  'preparing': { definition: 'готовящий - причастие настоящего времени от prepare (готовить)', example: 'She was preparing dinner when I called.' },
  'heard': { definition: 'услышал - прошедшее время глагола to hear (слышать)', example: 'I heard a strange noise.' },
  'knock': { definition: 'стук - звук от удара по двери или поверхности', example: 'There was a knock at the door.' },
  'wasn\'t': { definition: 'не был/была - отрицательная форма was в прошедшем времени', example: 'She wasn\'t at home yesterday.' },
  'expecting': { definition: 'ожидающий - причастие настоящего времени от expect (ожидать)', example: 'I wasn\'t expecting you today.' },
  'wiped': { definition: 'вытерла - прошедшее время глагола to wipe (вытирать)', example: 'She wiped the table clean.' },
  'hands': { definition: 'руки - части тела на концах рук', example: 'Wash your hands before eating.' },
  'her': { definition: 'её - притяжательное местоимение', example: 'This is her book.' },
  'james': { definition: 'Джеймс - мужское имя' },
  'friend': { definition: 'друг - близкий знакомый', example: 'Tom is my best friend.' },
  'hadn\'t': { definition: 'не имел/не сделал - отрицательная форма had в прошедшем времени', example: 'I hadn\'t seen him for years.' },
  'seen': { definition: 'видел - причастие прошедшего времени от see (видеть)', example: 'Have you seen this movie?' },
  'five': { definition: 'пять - число', example: 'There are five people in my family.' },
  'years': { definition: 'годы - множественное число от year (год)', example: 'I lived there for three years.' },
  
  // Words for Lesson 4
  'yesterday': { definition: 'вчера - наречие времени', example: 'I saw him yesterday.' },
  'forgot': { definition: 'забыл - прошедшее время глагола to forget (забывать)', example: 'I forgot my keys at home.' },
  'phone': { definition: 'телефон - устройство для звонков и сообщений', example: 'I bought a new phone last week.' },
  'first': { definition: 'сначала/первый - наречие/числительное', example: 'At first, I didn\'t understand the problem.' },
  'nervous': { definition: 'нервный/волнующийся - прилагательное', example: 'She felt nervous before the exam.' },
  'couldn\'t': { definition: 'не мог - отрицательная форма could (мочь) в прошедшем времени', example: 'I couldn\'t sleep last night.' },
  'check': { definition: 'проверять - глагол', example: 'I need to check my email.' },
  'messages': { definition: 'сообщения - множественное число от message (сообщение)', example: 'I received several messages today.' },
  'or': { definition: 'или - союз', example: 'Would you like tea or coffee?' },
  'photos': { definition: 'фотографии - множественное число от photo (фотография)', example: 'I took many photos during my vacation.' },
  'would': { definition: 'бы/будет - вспомогательный глагол для условного наклонения', example: 'I would help you if I could.' },
  'be': { definition: 'быть - глагол', example: 'I want to be a doctor.' },
  'boring': { definition: 'скучный - прилагательное', example: 'The lecture was boring.' },
  'strange': { definition: 'странный - прилагательное', example: 'I had a strange dream last night.' },
  'happened': { definition: 'случилось - прошедшее время глагола to happen (случаться)', example: 'It happened last week.' },
  'more': { definition: 'больше - наречие степени', example: 'I need more time to finish this work.' },
  'bird': { definition: 'птица - животное с крыльями', example: 'A bird was sitting on the tree.' },
  'singing': { definition: 'поющий/пение - причастие настоящего времени от sing (петь)', example: 'The bird was singing beautifully.' },
  'tree': { definition: 'дерево - растение', example: 'There are many trees in the park.' },
  'street': { definition: 'улица - дорога в городе', example: 'I live on a quiet street.' },
  'lunch': { definition: 'обед - прием пищи в середине дня', example: 'We had lunch at a nice restaurant.' },
  'coworkers': { definition: 'коллеги - люди, работающие вместе', example: 'I have good relationships with my coworkers.' },
  'listened': { definition: 'слушал - прошедшее время глагола to listen (слушать)', example: 'I listened to music all evening.' },
  'music': { definition: 'музыка - звуки, образующие мелодию', example: 'I like classical music.' },
  'café': { definition: 'кафе - небольшой ресторан', example: 'We had coffee at a nice café.' },
  'got': { definition: 'добрался/получил - прошедшее время глагола to get (получать/добираться)', example: 'I got home late last night.' },
  'didn\'t': { definition: 'не - отрицательная форма did (делал) в прошедшем времени', example: 'I didn\'t see him yesterday.' },
  'even': { definition: 'даже - наречие', example: 'He didn\'t even call me.' },
  'miss': { definition: 'скучать - глагол', example: 'I miss my family when I\'m away.' },
  'relaxed': { definition: 'расслабленный - прилагательное', example: 'I felt relaxed after the massage.' },
  'should': { definition: 'следует/должен - модальный глагол', example: 'You should see a doctor.' },
  'do': { definition: 'делать - глагол', example: 'What do you do in your free time?' },
  'often': { definition: 'часто - наречие частоты', example: 'How often do you go to the gym?' },
  
  // Words for Lesson 5 & 6
  'climbing': { definition: 'восхождение/лазание - подъем вверх', example: 'Climbing mountains is my favorite hobby.' },
  'mountain': { definition: 'гора - очень высокая природная возвышенность', example: 'We can see the mountains from here.' },
  'harder': { definition: 'сложнее - сравнительная степень от hard (трудный)', example: 'This test is harder than the last one.' },
  'mark': { definition: 'Марк - мужское имя' },
  'wind': { definition: 'ветер - движение воздуха', example: 'The wind was blowing strongly.' },
  'path': { definition: 'тропа/путь - дорожка', example: 'We walked along the forest path.' },
  'narrow': { definition: 'узкий - небольшой ширины', example: 'The street is very narrow.' },
  'steep': { definition: 'крутой - с большим уклоном', example: 'The hill was very steep.' },
  'carried': { definition: 'нес - прошедшее время глагола to carry (нести)', example: 'He carried a heavy bag.' },
  'backpack': { definition: 'рюкзак - сумка для спины', example: 'I packed my lunch in my backpack.' },
  'snacks': { definition: 'закуски - легкая еда', example: 'I brought some snacks for the trip.' },
  'map': { definition: 'карта - изображение территории', example: 'Let\'s look at the map to find our way.' },
  'already': { definition: 'уже - к этому времени', example: 'I have already done my homework.' },
  'legs': { definition: 'ноги - конечности для ходьбы', example: 'My legs hurt after running.' },
  'eagle': { definition: 'орел - большая хищная птица', example: 'An eagle was flying high in the sky.' },
  'flying': { definition: 'летающий - герундий от fly (летать)', example: 'The bird was flying in the sky.' },
  'stood': { definition: 'встал - прошедшее время глагола to stand (стоять)', example: 'He stood up to greet me.' },
  'kept': { definition: 'продолжал - прошедшее время глагола to keep (продолжать)', example: 'She kept working despite being tired.' },
  'reached': { definition: 'достиг - прошедшее время глагола to reach (достигать)', example: 'We reached the top of the mountain.' },
  'hills': { definition: 'холмы - небольшие возвышенности', example: 'We walked through the rolling hills.' },
  'clouds': { definition: 'облака - видимое скопление капель воды в атмосфере', example: 'The clouds look like they might bring rain.' },
  'below': { definition: 'внизу - ниже', example: 'We could see the city below.' },
  'breath': { definition: 'дыхание - процесс вдоха и выдоха', example: 'I took a deep breath before diving.' },
  'fresh': { definition: 'свежий - чистый, прохладный', example: 'I like the smell of fresh air.' },
  'proud': { definition: 'гордый - испытывающий гордость', example: 'I am proud of my achievements.' },
  'climb': { definition: 'подъем/восхождение - существительное от глагола to climb', example: 'The climb was difficult but rewarding.' },
  'tough': { definition: 'трудный/жесткий - сложный для выполнения', example: 'It was a tough decision to make.' },
  'worth': { definition: 'стоящий - заслуживающий усилий', example: 'The experience was worth the effort.' },

  // German words for Lesson 1
  'lena': { definition: 'Лена - женское имя' },
  'hat': { definition: 'имеет - форма глагола haben (иметь)', example: 'Sie hat ein neues Auto.' },
  'einen': { definition: 'одного - неопределенный артикль (винительный падеж)', example: 'Ich sehe einen Mann.' },
  'hund_de': { definition: 'собака - домашнее животное', example: 'Der Hund bellt.' },
  'er_de': { definition: 'он - личное местоимение', example: 'Er ist mein Bruder.' },
  'heißt': { definition: 'называется/зовут - форма глагола heißen (называться)', example: 'Wie heißt du?' },
  'max_de': { definition: 'Макс - мужское имя или кличка собаки' },
  'ist_de': { definition: 'является - форма глагола sein (быть)', example: 'Er ist mein Freund.' },
  'braun': { definition: 'коричневый - цвет', example: 'Das Buch ist braun.' },
  'und_de': { definition: 'и - соединительный союз', example: 'Ich und du sind Freunde.' },
  'sehr_de': { definition: 'очень - наречие степени', example: 'Das ist sehr gut.' },
  'freundlich': { definition: 'дружелюбный - прилагательное', example: 'Er ist ein freundlicher Mann.' },
  'jeden': { definition: 'каждый - прилагательное', example: 'Jeden Tag gehe ich zur Arbeit.' },
  'tag_de': { definition: 'день - период времени', example: 'Heute ist ein schöner Tag.' },
  'geht': { definition: 'идёт - форма глагола gehen (идти)', example: 'Er geht in die Schule.' },
  'mit_de': { definition: 'с - предлог', example: 'Ich gehe mit meiner Schwester.' },
  'in_de': { definition: 'в - предлог', example: 'Das Buch ist in der Tasche.' },
  'den': { definition: 'определенный артикль (винительный падеж)', example: 'Ich sehe den Mann.' },
  'park_de': { definition: 'парк - общественный сад', example: 'Wir gehen in den Park.' },
  'spielt': { definition: 'играет - форма глагола spielen (играть)', example: 'Das Kind spielt mit dem Ball.' },
  'gern': { definition: 'охотно/с удовольствием - наречие', example: 'Ich esse gern Schokolade.' },
  'dem': { definition: 'определенный артикль (дательный падеж)', example: 'Ich gebe dem Kind ein Buch.' },
  'ball_de': { definition: 'мяч - предмет для игры', example: 'Der Ball ist rund.' },
  'läuft': { definition: 'бежит - форма глагола laufen (бежать)', example: 'Er läuft schnell.' },
  'schnell': { definition: 'быстро - наречие', example: 'Er läuft schnell.' },
  'bringt': { definition: 'приносит - форма глагола bringen (приносить)', example: 'Er bringt mir ein Buch.' },
  'zurück': { definition: 'обратно - наречие', example: 'Ich komme bald zurück.' },
  'heute_de': { definition: 'сегодня - наречие времени', example: 'Heute ist Montag.' },
  'scheint': { definition: 'светит - форма глагола scheinen (светить)', example: 'Die Sonne scheint.' },
  'die_de': { definition: 'определенный артикль (женский род или множественное число)', example: 'Die Frau ist schön.' },
  'sonne': { definition: 'солнце - небесное светило', example: 'Die Sonne scheint.' },
  'es_de': { definition: 'оно/это - личное или безличное местоимение', example: 'Es ist kalt.' },
  'warm_de': { definition: 'тепло/теплый - прилагательное', example: 'Das Wasser ist warm.' },
  'sitzt': { definition: 'сидит - форма глагола sitzen (сидеть)', example: 'Er sitzt auf dem Stuhl.' },
  'auf': { definition: 'на - предлог', example: 'Das Buch liegt auf dem Tisch.' },
  'der': { definition: 'определенный артикль (мужской род)', example: 'Der Mann ist groß.' },
  'bank_de': { definition: 'скамейка - место для сидения', example: 'Wir sitzen auf der Bank.' },
  'liest': { definition: 'читает - форма глагола lesen (читать)', example: 'Sie liest ein Buch.' },
  'ein_de': { definition: 'неопределенный артикль (мужской или средний род)', example: 'Ich habe ein Buch.' },
  'buch': { definition: 'книга - печатное издание', example: 'Das Buch ist interessant.' },
  'anderes': { definition: 'другой - прилагательное', example: 'Ich nehme ein anderes Buch.' },
  'mädchen': { definition: 'девочка - ребенок женского пола', example: 'Das Mädchen spielt im Garten.' },
  'einem': { definition: 'неопределенный артикль (дательный падеж)', example: 'Ich gehe mit einem Freund.' },
  'kleinen': { definition: 'маленьким - прилагательное', example: 'Ich spiele mit dem kleinen Hund.' },
  'kommt': { definition: 'приходит - форма глагола kommen (приходить)', example: 'Er kommt morgen.' },
  'auch_de': { definition: 'также/тоже - наречие', example: 'Ich auch!' },
  'spielen': { definition: 'играть - глагол', example: 'Die Kinder spielen im Garten.' },
  'zusammen': { definition: 'вместе - наречие', example: 'Wir arbeiten zusammen.' },
  'beiden': { definition: 'оба/обе - числительное', example: 'Die beiden Freunde gehen ins Kino.' },
  'hunde': { definition: 'собаки - множественное число от Hund', example: 'Die Hunde bellen.' },
  'rennen': { definition: 'бегать - глагол', example: 'Die Kinder rennen im Park.' },
  'im': { definition: 'в (сокращение от in dem) - предлог с артиклем', example: 'Das Buch ist im Regal.' },
  'kreis': { definition: 'круг - геометрическая фигура', example: 'Die Kinder stehen im Kreis.' },
  'lächelt': { definition: 'улыбается - форма глагола lächeln (улыбаться)', example: 'Sie lächelt freundlich.' },
  'sagt_de': { definition: 'говорит - форма глагола sagen (говорить)', example: 'Er sagt die Wahrheit.' },
  'glücklich': { definition: 'счастливый - прилагательное', example: 'Ich bin glücklich.' },

  // Japanese words for Lesson 1
  'わたし': { definition: 'я - местоимение первого лица', example: 'わたしはがくせいです。(Я студент.)' },
  'は': { definition: 'частица, обозначающая тему предложения', example: 'わたしはマリアです。(Я Мария.)' },
  'まいにち': { definition: 'каждый день - наречие времени', example: 'まいにちべんきょうします。(Я учусь каждый день.)' },
  'がっこう': { definition: 'школа - учебное заведение', example: 'がっこうはどこですか。(Где школа?)' },
  'へ': { definition: 'частица направления (в, к, по направлению к)', example: 'としょかんへいきます。(Я иду в библиотеку.)' },
  'いきます': { definition: 'идти/ехать - глагол движения', example: 'えきへいきます。(Я иду на станцию.)' },
  'あさ': { definition: 'утро - время суток', example: 'あさごはんをたべます。(Я ем завтрак.)' },
  '７じ': { definition: '7 часов - время', example: '７じにおきます。(Я встаю в 7 часов.)' },
  'に': { definition: 'частица времени или места', example: 'がっこうにいきます。(Я иду в школу.)' },
  'おきます': { definition: 'вставать - глагол', example: 'まいにち６じにおきます。(Я встаю каждый день в 6 часов.)' },
  'パン': { definition: 'хлеб - еда', example: 'あさごはんにパンをたべます。(На завтрак я ем хлеб.)' },
  'を': { definition: 'частица, обозначающая прямое дополнение', example: 'ほんをよみます。(Я читаю книгу.)' },
  'たべ': { definition: 'есть/кушать - основа глагола たべる', example: 'りんごをたべます。(Я ем яблоко.)' },
  'て': { definition: 'частица, соединяющая действия', example: 'べんきょうしてねます。(Я учусь, а затем ложусь спать.)' },
  'みず': { definition: 'вода - жидкость', example: 'みずをのみます。(Я пью воду.)' },
  'のみます': { definition: 'пить - глагол', example: 'おちゃをのみます。(Я пью чай.)' },
  'みがいて': { definition: 'чистить - форма глагола みがく', example: 'はをみがきます。(Я чищу зубы.)' },
  'ふく': { definition: 'одежда - то, что носят', example: 'あたらしいふくをかいました。(Я купил новую одежду.)' },
  'きます': { definition: 'надевать - глагол', example: 'ふくをきます。(Я надеваю одежду.)' },
  'かばん': { definition: 'сумка - аксессуар для переноски вещей', example: 'かばんにほんをいれます。(Я кладу книгу в сумку.)' },
  'ノート': { definition: 'тетрадь - канцелярский предмет', example: 'ノートにかきます。(Я пишу в тетради.)' },
  'と': { definition: 'соединительная частица "и"', example: 'ペンとえんぴつ。(Ручка и карандаш.)' },
  'えんぴつ': { definition: 'карандаш - канцелярский предмет', example: 'えんぴつでかきます。(Я пишу карандашом.)' },
  'いれます': { definition: 'класть/помещать - глагол', example: 'かばんにほんをいれます。(Я кладу книгу в сумку.)' },
  '８じ': { definition: '8 часов - время', example: '８じにがっこうへいきます。(Я иду в школу в 8 часов.)' },
  'うち': { definition: 'дом - место проживания', example: 'うちへかえります。(Я возвращаюсь домой.)' },
  'でます': { definition: 'выходить - глагол', example: 'うちをでます。(Я выхожу из дома.)' },
  'でんしゃ': { definition: 'поезд/электричка - транспорт', example: 'でんしゃにのります。(Я сажусь на поезд.)' },
  'のって': { definition: 'садиться/ехать на - форма глагола のる', example: 'バスにのります。(Я сажусь на автобус.)' },
  'おおきい': { definition: 'большой - прилагательное', example: 'おおきいいえです。(Это большой дом.)' },
  'です': { definition: 'быть/являться - связка', example: 'がくせいです。(Я студент.)' },
  'せんせい': { definition: 'учитель - профессия', example: 'せんせいはやさしいです。(Учитель добрый.)' },
  'やさしい': { definition: 'добрый/мягкий - прилагательное', example: 'やさしいひとです。(Это добрый человек.)' },
  'ともだち': { definition: 'друг - близкий знакомый', example: 'ともだちとあそびます。(Я играю с другом.)' },
  'たのしい': { definition: 'веселый/интересный - прилагательное', example: 'たのしいえいがです。(Это интересный фильм.)' },
  'いっしょ': { definition: 'вместе - наречие', example: 'いっしょにいきましょう。(Давайте пойдем вместе.)' },
  'べんきょう': { definition: 'учеба/изучение - существительное', example: 'にほんごのべんきょうをします。(Я изучаю японский язык.)' },
  'します': { definition: 'делать - глагол', example: 'しゅくだいをします。(Я делаю домашнее задание.)' },
  'にほんご': { definition: 'японский язык', example: 'にほんごをべんきょうします。(Я изучаю японский язык.)' },
  'の': { definition: 'притяжательная частица', example: 'わたしのほん。(Моя книга.)' },
  'じゅぎょう': { definition: 'урок/занятие - учебная деятельность', example: 'じゅぎょうがはじまります。(Урок начинается.)' },
  'が': { definition: 'частица, обозначающая подлежащее', example: 'あめがふります。(Идет дождь.)' },
  'すき': { definition: 'нравиться/любить - прилагательное', example: 'にほんごがすきです。(Я люблю японский язык.)' },
  
  // Add German definitions for lesson 2
  'paul_de': { definition: 'Пауль - мужское имя' },
  'kauft_de': { definition: 'покупает - форма глагола kaufen (покупать)', example: 'Er kauft ein Buch.' },
  'neues_de': { definition: 'новый - прилагательное', example: 'Ich habe ein neues Auto.' },
  'handy_de': { definition: 'мобильный телефон', example: 'Mein Handy ist kaputt.' },
  'schwarz_de': { definition: 'черный - прилагательное', example: 'Meine Katze ist schwarz.' },
  'groß_de': { definition: 'большой - прилагательное', example: 'Das ist ein großes Haus.' },
  'modern_de': { definition: 'современный - прилагательное', example: 'Das ist ein modernes Gebäude.' },
  'hat_de': { definition: 'имеет - форма глагола haben (иметь)', example: 'Sie hat einen Hund.' },
  'lange_de': { definition: 'долго - наречие', example: 'Ich habe lange gewartet.' },
  'dafür_de': { definition: 'для этого - наречие', example: 'Dafür brauche ich Zeit.' },
  'gespart_de': { definition: 'сэкономил - причастие прошедшего времени от глагола sparen (экономить)', example: 'Ich habe Geld gespart.' },
  'im_de': { definition: 'в - предлог с артиклем (in + dem)', example: 'Er arbeitet im Büro.' },
  'geschäft_de': { definition: 'магазин - существительное', example: 'Das Geschäft ist geöffnet.' },
  'hilft_de': { definition: 'помогает - форма глагола helfen (помогать)', example: 'Sie hilft ihrer Mutter.' },
  'ihm_de': { definition: 'ему - личное местоимение в дательном падеже', example: 'Ich gebe ihm ein Buch.' },
  'verkäufer_de': { definition: 'продавец - существительное', example: 'Der Verkäufer ist freundlich.' },
  'aufgeregt_de': { definition: 'взволнованный - прилагательное', example: 'Das Kind ist aufgeregt.' },
  'zu_de': { definition: 'к, в - предлог', example: 'Ich gehe zu meiner Freundin.' },
  'hause_de': { definition: 'дом - существительное в дательном падеже', example: 'Ich bin zu Hause.' },
  'macht_de': { definition: 'делает - форма глагола machen (делать)', example: 'Er macht seine Hausaufgaben.' },
  'das_de': { definition: 'это, то - указательное местоимение или определенный артикль', example: 'Das ist mein Buch.' },
  'an_de': { definition: 'включить, на - предлог или приставка', example: 'Er macht das Licht an.' },
  'zeigt_de': { definition: 'показывает - форма глагола zeigen (показывать)', example: 'Er zeigt mir ein Foto.' },
  'seiner_de': { definition: 'своей - притяжательное местоимение в дательном падеже', example: 'Er gibt seiner Mutter ein Geschenk.' },
  'schwester_de': { definition: 'сестра - существительное', example: 'Meine Schwester ist 20 Jahre alt.' },
  'lisa_de': { definition: 'Лиза - женское имя' },
  'sie_de': { definition: 'она - личное местоимение', example: 'Sie spricht Deutsch.' },
  'oh_de': { definition: 'О - междометие', example: 'Oh, das ist schön!' },
  'schön_de': { definition: 'красивый - прилагательное', example: 'Das ist ein schönes Kleid.' },
  'viele_de': { definition: 'много - прилагательное во множественном числе', example: 'Sie hat viele Freunde.' },
  'fotos_de': { definition: 'фотографии - существительное во множественном числе', example: 'Ich mache Fotos im Urlaub.' },
  'schreibt_de': { definition: 'пишет - форма глагола schreiben (писать)', example: 'Er schreibt einen Brief.' },
  'eine_de': { definition: 'одна - неопределенный артикль женского рода', example: 'Das ist eine Frau.' },
  'nachricht_de': { definition: 'сообщение - существительное', example: 'Ich schreibe eine Nachricht.' },
  'seinen_de': { definition: 'своему - притяжательное местоимение в винительном падеже', example: 'Er trifft seinen Freund.' },
  'freund_de': { definition: 'друг - существительное', example: 'Er ist mein bester Freund.' },
  'mein_de': { definition: 'мой - притяжательное местоимение', example: 'Das ist mein Haus.' },
  'super_de': { definition: 'супер, отличный - прилагательное', example: 'Das Konzert war super!' },
  'am_de': { definition: 'в, на - предлог с артиклем (an + dem)', example: 'Am Montag gehe ich zur Schule.' },
  'abend_de': { definition: 'вечер - существительное', example: 'Guten Abend!' },
  'schaut_de': { definition: 'смотрит - форма глагола schauen (смотреть)', example: 'Er schaut einen Film.' },
  'videos_de': { definition: 'видео - существительное во множественном числе', example: 'Ich schaue Videos auf YouTube.' },
  'hört_de': { definition: 'слушает - форма глагола hören (слушать)', example: 'Sie hört Musik.' },
  'musik_de': { definition: 'музыка - существительное', example: 'Ich höre gerne Musik.' },

  'dem_de': { definition: 'тому, этому - определенный артикль в дательном падеже', example: 'Er gibt dem Kind ein Geschenk.' },
  'nicht_de': { definition: 'не - отрицательная частица', example: 'Ich verstehe nicht.' },
  'von_de': { definition: 'от, из - предлог', example: 'Das ist ein Geschenk von meiner Mutter.' },
  'der_de': { definition: 'этот, тот - определенный артикль мужского рода', example: 'Der Mann ist Arzt.' },
  'ihre_de': { definition: 'её - притяжательное местоимение', example: 'Das ist ihre Tasche.' },
  'dein_de': { definition: 'твой - притяжательное местоимение', example: 'Ist das dein Buch?' },
  'nach_de': { definition: 'после, в - предлог', example: 'Nach dem Unterricht gehe ich nach Hause.' },
  'dann_de': { definition: 'затем, потом - наречие', example: 'Erst esse ich und dann gehe ich schlafen.' },
  'gut_de': { definition: 'хорошо, хороший - прилагательное', example: 'Das Essen schmeckt gut.' },
  
  // Add German definitions for lesson 5
  'julia_de': { definition: 'Юлия - женское имя' },
  'wollte_de': { definition: 'хотела - прошедшая форма глагола wollen (хотеть)', example: 'Er wollte nach Hause gehen.' },
  'nur_de': { definition: 'только - наречие', example: 'Das ist nur ein Beispiel.' },
  'einen_de': { definition: 'один/некий - артикль в винительном падеже', example: 'Ich habe einen Bruder.' },
  'kurzen_de': { definition: 'короткий - прилагательное', example: 'Er macht einen kurzen Spaziergang.' },
  'spaziergang_de': { definition: 'прогулка - существительное', example: 'Ich mache jeden Tag einen Spaziergang.' },
  'wald_de': { definition: 'лес - существительное', example: 'Wir gehen in den Wald.' },
  'machen_de': { definition: 'делать - глагол', example: 'Was machst du heute?' },
  'sonne_de': { definition: 'солнце - существительное', example: 'Die Sonne scheint.' },
  'schien_de': { definition: 'светило - прошедшая форма глагола scheinen (светить)', example: 'Die Sonne schien den ganzen Tag.' },
  'ruhig_de': { definition: 'тихо, спокойно - прилагательное', example: 'Es ist ruhig hier.' },
  'doch_de': { definition: 'но, однако - союз', example: 'Ich wollte gehen, doch es regnete.' },
  'plötzlich_de': { definition: 'внезапно - наречие', example: 'Plötzlich hörte er ein Geräusch.' },
  'hörte_de': { definition: 'слышал(а) - прошедшая форма глагола hören (слышать)', example: 'Sie hörte Musik.' },
  'lautes_de': { definition: 'громкий - прилагательное', example: 'Ein lautes Geräusch störte mich.' },
  'geräusch_de': { definition: 'звук, шум - существительное', example: 'Ich höre ein seltsames Geräusch.' },
  'hinter_de': { definition: 'за, позади - предлог', example: 'Das Buch ist hinter dem Schrank.' },
  'den_de': { definition: 'этот, тот - определенный артикль в дативе мн.ч.', example: 'Er geht mit den Kindern.' },
  'bäumen_de': { definition: 'деревья - существительное во множественном числе', example: 'Viele Vögel sitzen auf den Bäumen.' },
  'neugierig_de': { definition: 'любопытно - прилагательное/наречие', example: 'Das Kind ist sehr neugierig.' },
  'ging_de': { definition: 'шел/шла - прошедшая форма глагола gehen (идти)', example: 'Sie ging nach Hause.' },
  'näher_de': { definition: 'ближе - наречие', example: 'Komm näher!' },
  'entdeckte_de': { definition: 'обнаружил(а) - прошедшая форма глагола entdecken (обнаруживать)', example: 'Er entdeckte einen Fehler.' },
  'kleines_de': { definition: 'маленький - прилагательное', example: 'Das ist ein kleines Kind.' },
  'rehkitz_de': { definition: 'олененок - существительное', example: 'Das Rehkitz versteckte sich im Gebüsch.' },
  'gebüsch_de': { definition: 'кусты, заросли - существительное', example: 'Der Vogel flog ins Gebüsch.' },
  'verfangen_de': { definition: 'запутаться - причастие от глагола verfangen', example: 'Das Tier hat sich im Netz verfangen.' },
  'hatte_de': { definition: 'имел(а) - прошедшая форма глагола haben (иметь)', example: 'Sie hatte keine Zeit.' },
  'zitterte_de': { definition: 'дрожало - прошедшая форма глагола zittern (дрожать)', example: 'Er zitterte vor Kälte.' },
  'vor_de': { definition: 'перед - предлог', example: 'Das Auto steht vor dem Haus.' },
  'angst_de': { definition: 'страх - существительное', example: 'Ich habe Angst vor Spinnen.' },
  'versuchte_de': { definition: 'пыталось - прошедшая форма глагола versuchen (пытаться)', example: 'Er versuchte, das Problem zu lösen.' },
  'befreien_de': { definition: 'освободить(ся) - глагол', example: 'Er konnte sich nicht befreien.' },
  'vorsichtig_de': { definition: 'осторожно - наречие', example: 'Sei vorsichtig mit dem Glas!' },
  'sprach_de': { definition: 'говорил(а) - прошедшая форма глагола sprechen (говорить)', example: 'Sie sprach leise.' },
  'ruhiger_de': { definition: 'более спокойный - сравнительная степень прилагательного ruhig', example: 'Heute ist das Meer ruhiger als gestern.' },
  'stimme_de': { definition: 'голос - существительное', example: 'Sie hat eine schöne Stimme.' },
  'näherte_de': { definition: 'приближался/приближалась - прошедшая форма глагола nähern (приближаться)', example: 'Er näherte sich vorsichtig.' },
  'einem_de': { definition: 'одним - неопределенный артикль в дательном падеже', example: 'Er spricht mit einem Freund.' },
  'stock_de': { definition: 'палка - существительное', example: 'Er benutzt einen Stock zum Wandern.' },
  'ihren_de': { definition: 'её - притяжательное местоимение во множественном числе', example: 'Sie kommt mit ihren Freunden.' },
  'händen_de': { definition: 'руки - существительное во множественном числе', example: 'Er hat kalte Hände.' },
  'half_de': { definition: 'помог(ла) - прошедшая форма глагола helfen (помогать)', example: 'Sie half ihm bei der Arbeit.' },
  'tier_de': { definition: 'животное - существительное', example: 'Der Hund ist ein treues Tier.' },
  'aus_de': { definition: 'из - предлог', example: 'Er kommt aus Deutschland.' },
  'reh_de': { definition: 'косуля - существительное', example: 'Ein Reh lief über die Wiese.' },
  'schaute_de': { definition: 'смотрел(а) - прошедшая форма глагола schauen (смотреть)', example: 'Er schaute aus dem Fenster.' },
  'kurz_de': { definition: 'коротко - наречие', example: 'Ich bleibe nur kurz.' },
  'lief_de': { definition: 'бежал(а) - прошедшая форма глагола laufen (бежать)', example: 'Sie lief schnell nach Hause.' },
  'davon_de': { definition: 'прочь - наречие', example: 'Der Hund lief davon.' },
  'erleichtert_de': { definition: 'с облегчением - причастие от глагола erleichtern', example: 'Er war erleichtert, als er die Nachricht hörte.' },
  'erstaunt_de': { definition: 'удивлен(а) - причастие от глагола erstaunen', example: 'Sie war erstaunt über das Geschenk.' },
  'etwas_de': { definition: 'что-то - местоимение', example: 'Ich möchte etwas trinken.' },
  'noch_de': { definition: 'еще - наречие', example: 'Er schläft noch.' },
  'nie_de': { definition: 'никогда - наречие', example: 'Ich war noch nie in Paris.' },
  'erlebt_de': { definition: 'испытал(а) - причастие от глагола erleben', example: 'Er hat viel erlebt.' },
  'als_de': { definition: 'когда - союз', example: 'Als ich jung war, lebte ich in Berlin.' },
  'kam_de': { definition: 'пришел/пришла - прошедшая форма глагола kommen (приходить)', example: 'Er kam spät nach Hause.' },
  'erzählte_de': { definition: 'рассказал(а) - прошедшая форма глагола erzählen (рассказывать)', example: 'Sie erzählte eine interessante Geschichte.' },
  'ihrer_de': { definition: 'своей - притяжательное местоимение в дательном падеже', example: 'Sie gab ihrer Mutter ein Geschenk.' },
  'familie_de': { definition: 'семья - существительное', example: 'Meine Familie ist groß.' },
  'davon_erzählen_de': { definition: 'рассказывать об этом - словосочетание', example: 'Er wollte davon erzählen.' },
  'alle_de': { definition: 'все - местоимение', example: 'Alle waren glücklich.' },
  'sagten_de': { definition: 'сказали - прошедшая форма глагола sagen (говорить)', example: 'Sie sagten kein Wort.' },
  'du_de': { definition: 'ты - местоимение', example: 'Wie heißt du?' },
  'warst_de': { definition: 'был(а) - прошедшая форма глагола sein (быть) во 2-м лице', example: 'Du warst gestern nicht da.' },
  'wirklich_de': { definition: 'действительно - наречие', example: 'Das ist wirklich interessant.' },
  'mutig_de': { definition: 'храбрый - прилагательное', example: 'Er ist ein mutiger Mann.' },
};

// Функция для затемнения цвета
const darken = (amount: number, color: string) => {
  // Простая реализация для затемнения цвета
  // Парсим hex цвет и затемняем каждый компонент
  try {
    if (color.startsWith('#')) {
      // Для hex цветов
      const r = parseInt(color.substr(1, 2), 16);
      const g = parseInt(color.substr(3, 2), 16);
      const b = parseInt(color.substr(5, 2), 16);
      
      const darkenComponent = (c: number) => Math.max(0, Math.floor(c * (1 - amount)));
      
      return `#${darkenComponent(r).toString(16).padStart(2, '0')}${darkenComponent(g).toString(16).padStart(2, '0')}${darkenComponent(b).toString(16).padStart(2, '0')}`;
    }
    // Возвращаем исходный цвет, если не можем обработать
    return color;
  } catch (e) {
    return color;
  }
};

// Enhance StyledWord component with hover effect for showing definition
const StyledWord = styled.span<{ isSelected: boolean; status: string; isHighlighted: boolean }>`
  display: inline-block;
  padding: 2px 3px;
  margin: 0 1px;
  border-radius: 4px;
  cursor: pointer;
  position: relative;
  transition: all 0.2s ease;
  background-color: ${props => props.isHighlighted ? '#FFFF99' : 'transparent'};
  box-shadow: ${props => props.isHighlighted ? '0 0 3px rgba(0,0,0,0.2)' : 'none'};

  ${props => props.isSelected && `
    background-color: ${props.status === 'learned' ? '#e6f7e6' : 
      props.status === 'learning' ? '#fff8e6' : '#e6f0ff'};
  `}

  ${props => !props.isSelected && props.status === 'learned' && `
    border-bottom: 2px solid #4CAF50;
  `}

  ${props => !props.isSelected && props.status === 'learning' && `
    border-bottom: 2px solid #FFC107;
  `}

  ${props => !props.isSelected && props.status === 'new' && `
    border-bottom: 2px solid #2196F3;
    background-color: rgba(33, 150, 243, 0.1);
  `}

  &:hover {
    background-color: ${props => props.isHighlighted ? '#FFFFCC' : '#f0f0f0'};
  }
`;

// Add quick definition tooltip that appears on hover
const DefinitionTooltip = styled.div`
  position: absolute;
  bottom: 100%;
  left: 50%;
  transform: translateX(-50%);
  background-color: #333;
  color: white;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  white-space: nowrap;
  z-index: 100;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.2s ease, visibility 0.2s ease;
  max-width: 200px;
  text-overflow: ellipsis;
  overflow: hidden;
  pointer-events: none;
  
  &::after {
    content: '';
    position: absolute;
    top: 100%;
    left: 50%;
    transform: translateX(-50%);
    border-width: 4px;
    border-style: solid;
    border-color: #333 transparent transparent transparent;
  }
`;

// Enhance LiveHighlightedWord to show tooltip on hover
const LiveHighlightedWord: React.FC<{
  word: string;
  isSelected: boolean;
  onClick: () => void;
  children: React.ReactNode;
  isHighlighted?: boolean;
}> = ({ word, isSelected, onClick, children, isHighlighted = false }) => {
  const [showTooltip, setShowTooltip] = useState(false);
  const status = WordStatusManager.getWordStatus(word.toLowerCase().replace(/[.,!?]/g, ''));
  const cleanWord = word.toLowerCase().replace(/[.,!?]/g, '');
  const wordInfo = WORD_DEFINITIONS[cleanWord] || { definition: '', example: '' };
  
  return (
    <div style={{ display: 'inline-block', position: 'relative' }}>
      <StyledWord 
        onClick={onClick} 
        isSelected={isSelected}
        status={status}
        isHighlighted={isHighlighted}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
      >
        {children}
        {showTooltip && !isSelected && (
          <DefinitionTooltip style={{ opacity: 1, visibility: 'visible' }}>
            {wordInfo.definition || 'No definition available'}
          </DefinitionTooltip>
        )}
      </StyledWord>
    </div>
  );
};

// Обновленный компонент для попап-окна
const WordStatusPopup: React.FC<{
  word: string;
  definition: string;
  example?: string;
  popupRef: React.RefObject<HTMLDivElement | null>;
  onStatusChange: (type: 'check' | 'star') => void;
}> = ({ word, definition, example, popupRef, onStatusChange }) => {
  // Используем хук для получения актуального статуса слова
  const { status } = useWordStatus(word);
  
  return (
    <PopupContainer ref={popupRef as React.RefObject<HTMLDivElement>}>
      <WordTitle>{word}</WordTitle>
      <Definition>{definition || 'Определение отсутствует'}</Definition>
      {example && <ExampleText>{example}</ExampleText>}
      <ButtonsRow>
        <IconButton 
          type="check" 
          active={status === 'learned'}
          onClick={(e) => {
            e.stopPropagation();
            onStatusChange('check');
          }}
        >
          ✓
        </IconButton>
        <IconButton 
          type="star" 
          active={status === 'learning'}
          onClick={(e) => {
            e.stopPropagation();
            onStatusChange('star');
          }}
        >
          ★
        </IconButton>
      </ButtonsRow>
    </PopupContainer>
  );
};

// Add selection indicator for multi-select mode
const SelectionIndicator = styled.div<{ active: boolean }>`
  position: absolute;
  top: -5px;
  right: -5px;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background-color: ${props => props.active ? '#4285F4' : 'transparent'};
  border: 1px solid #4285F4;
  z-index: 5;
`;

const VocabularyLessonPage: React.FC = () => {
  const params = useParams<{ vocabularyId: string }>();
  const vocabularyId = params.vocabularyId || '1';
  const { t } = useLanguage();
  const { state } = useAuth();
  const navigate = useNavigate();
  const popupRef = useRef<HTMLDivElement>(null);
  
  const [completed, setCompleted] = useState(false);
  const [openPopupWord, setOpenPopupWord] = useState<string | null>(null);
  const [wordsList, setWordsList] = useState<WordData[]>([]);
  const [selectedWordIndex, setSelectedWordIndex] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  
  // Добавляем множественный выбор
  const [selectedWords, setSelectedWords] = useState<number[]>([]);
  const [isMultiSelectMode, setIsMultiSelectMode] = useState(false);
  
  const [highlightedWord, setHighlightedWord] = useState<number | null>(null);
  
  // Упрощенная инициализация урока
  const initializeLesson = () => {
    // Check if the user is learning German
    if (state.user?.selectedLanguage === 'de' && vocabularyId === '1') {
      console.log('Инициализация урока по немецкому языку');
      
      const story = [
        "Lena", "hat", "einen", "Hund", ".", "Er", "heißt", "Max", ".", 
        "Max", "ist", "braun", "und", "sehr", "freundlich", ".", 
        "Jeden", "Tag", "geht", "Lena", "mit", "Max", "in", "den", "Park", ".", 
        "Max", "spielt", "gern", "mit", "dem", "Ball", ".", 
        "Er", "läuft", "schnell", "und", "bringt", "den", "Ball", "zurück", ".", 
        "Heute", "scheint", "die", "Sonne", "und", "es", "ist", "warm", ".", 
        "Lena", "sitzt", "auf", "der", "Bank", "und", "liest", "ein", "Buch", ".", 
        "Ein", "anderes", "Mädchen", "mit", "einem", "kleinen", "Hund", "kommt", "auch", ".", 
        "Max", "und", "der", "kleine", "Hund", "spielen", "zusammen", ".", 
        "Die", "beiden", "Hunde", "rennen", "im", "Kreis", ".", 
        "Lena", "lächelt", "und", "sagt", ":", "\"", "Max", "ist", "heute", "sehr", "glücklich", ".", "\""
      ];
      
      // Создаем обработанный список слов и добавляем суффикс _de к словам, которые конфликтуют с английскими
      const germanWords = [
        'hat', 'ein', 'es', 'ist', 'und', 'sehr', 'sie', 'tag', 'mit', 'dem',
        'die', 'nicht', 'von', 'heute', 'in', 'der', 'ihre', 
        'sagt', 'dein', 'nach', 'dann', 'im', 'gut'
      ];
      
      let processedWords = story.map(word => {
        const cleanWord = word.toLowerCase().replace(/[.,!?]/g, '');
        let lookupKey = cleanWord;
        
        // Если слово есть в списке немецких слов, добавляем суффикс _de
        if (germanWords.includes(cleanWord)) {
          lookupKey = `${cleanWord}_de`;
        }
        
        const definition = WORD_DEFINITIONS[lookupKey]?.definition || '';
        const example = WORD_DEFINITIONS[lookupKey]?.example || '';
        
        return {
          word: word,
          definition: definition,
          example: example,
          status: 'new' as const
        };
      });
      
      // Применяем глобальные статусы слов
      processedWords = WordStatusManager.initializeLessonWords(vocabularyId, processedWords);
      
      // Устанавливаем слова в state
      setWordsList(processedWords);
      
      // Сохраняем в localStorage
      localStorage.setItem(`vocabulary_${vocabularyId}_words`, JSON.stringify(processedWords));
      
      // Сбрасываем статус завершения
      setCompleted(false);
      localStorage.removeItem(`vocabulary_${vocabularyId}_completed`);
    } else if (state.user?.selectedLanguage === 'ja' && vocabularyId === '1') {
      console.log('Инициализация урока по японскому языку');
      
      const story = [
        "わたし", "は", "まいにち", "がっこう", "へ", "いきます", "。",
        "あさ", "７じ", "に", "おきます", "。",
        "パン", "を", "たべ", "て", "、", "みず", "を", "のみます", "。",
        "は", "を", "みがいて", "、", "ふく", "を", "きます", "。",
        "かばん", "に", "ノート", "と", "えんぴつ", "を", "いれます", "。",
        "８じ", "に", "うち", "を", "でます", "。",
        "でんしゃ", "に", "のって", "、", "がっこう", "へ", "いきます", "。",
        "がっこう", "は", "おおきい", "です", "。",
        "せんせい", "は", "やさしい", "です", "。",
        "ともだち", "は", "たのしい", "です", "。",
        "いっしょ", "に", "べんきょう", "します", "。",
        "にほんご", "の", "じゅぎょう", "が", "すき", "です", "。"
      ];
      
      // Create processed list of words
      let processedWords = story.map(word => {
        const cleanWord = word.toLowerCase().replace(/[.,!?]/g, '');
        
        // Get definition and example from WORD_DEFINITIONS
        const definition = WORD_DEFINITIONS[cleanWord]?.definition || '';
        const example = WORD_DEFINITIONS[cleanWord]?.example || '';
        
        return {
          word: word,
          definition: definition,
          example: example,
          status: 'new' as const
        };
      });
      
      // Apply global word statuses
      processedWords = WordStatusManager.initializeLessonWords(vocabularyId, processedWords);
      
      // Set words in state
      setWordsList(processedWords);
      
      // Save to localStorage
      localStorage.setItem(`vocabulary_${vocabularyId}_words`, JSON.stringify(processedWords));
      
      // Reset completion status
      setCompleted(false);
      localStorage.removeItem(`vocabulary_${vocabularyId}_completed`);
    } else if (vocabularyId === '1') {
      console.log('Инициализация урока');
      
      const story = [
        "Anna", "has", "a", "dog", ".", "His", "name", "is", "Max", ".", "He", "is", "small", "and", "white", ".", "Anna", "loves", "Max", "very", "much", ".", "One", "day", ",", "Max", "runs", "away", "from", "the", "garden", ".", "Anna", "is", "sad", ".", "She", "looks", "for", "Max", "in", "the", "park", ".", "She", "calls", ",", "\"", "Max", "!", "Max", "!", "\"", 
        "She", "asks", "people", ",", "\"", "Have", "you", "seen", "my", "dog", "?", "\"", "A", "boy", "says", ",", "\"", "I", "saw", "a", "dog", "near", "the", "big", "tree", ".", "\"", "Anna", "runs", "to", "the", "tree", ".", "After", "one", "hour", ",", "she", "hears", "a", "bark", ".", "It", "is", "Max", "!", "He", "is", "under", "the", "tree", "and", "looks", "tired", ".", "Anna", "hugs", "Max", ".", "She", "says", ",", "\"", "Let's", "go", "home", ".", "\"", "Max", "is", "happy", "too", ".", "He", "wags", "his", "tail", "."
      ];
      
      // Создаем обработанный список слов
      let processedWords = story.map(word => {
        const cleanWord = word.toLowerCase().replace(/[.,!?]/g, '');
        const wordInfo = WORD_DEFINITIONS[cleanWord] || { definition: '', example: '' };
        
        return {
          word: word,
          definition: wordInfo.definition || '',
          example: wordInfo.example || '',
          status: 'new' as const
        };
      });
      
      // Применяем глобальные статусы слов
      processedWords = WordStatusManager.initializeLessonWords(vocabularyId, processedWords);
      
      // Устанавливаем слова в state
      setWordsList(processedWords);
      
      // Сохраняем в localStorage
      localStorage.setItem(`vocabulary_${vocabularyId}_words`, JSON.stringify(processedWords));
      
      // Сбрасываем статус завершения
      setCompleted(false);
      localStorage.removeItem(`vocabulary_${vocabularyId}_completed`);
    } else if (vocabularyId === '2') {
      console.log('Инициализация урока 2');
      
      // Check if user is learning German
      if (state.user?.selectedLanguage === 'de') {
        console.log('Инициализация урока 2 по немецкому языку');
        
        const story = [
          "Paul", "kauft", "ein", "neues", "Handy", ".",
          "Es", "ist", "schwarz", ",", "groß", "und", "sehr", "modern", ".",
          "Er", "hat", "lange", "dafür", "gespart", ".",
          "Im", "Geschäft", "hilft", "ihm", "ein", "Verkäufer", ".",
          "Paul", "ist", "sehr", "aufgeregt", ".",
          "Zu", "Hause", "macht", "er", "das", "Handy", "an", ".",
          "Er", "zeigt", "es", "seiner", "Schwester", "Lisa", ".",
          "Sie", "sagt", ":", "\"", "Oh", ",", "das", "ist", "schön", "!", "\"",
          "Paul", "macht", "viele", "Fotos", "und", "schreibt", "eine", "Nachricht", "an", "seinen", "Freund", ".",
          "Er", "sagt", ":", "\"", "Mein", "neues", "Handy", "ist", "super", "!", "\"",
          "Am", "Abend", "schaut", "er", "Videos", "und", "hört", "Musik", "."
        ];
        
        // Создаем обработанный список слов и добавляем суффикс _de к словам, которые конфликтуют с английскими
        const germanWords = [
          'er', 'es', 'ist', 'ein', 'und', 'sehr', 'hat', 'im', 'das',
          'zu', 'macht', 'an', 'sie', 'sagt', 'oh', 'das', 'viele', 'mein', 'am'
        ];
        
        let processedWords = story.map(word => {
          const cleanWord = word.toLowerCase().replace(/[.,!?]/g, '');
          let lookupKey = cleanWord;
          
          // Если слово есть в списке немецких слов, добавляем суффикс _de
          if (germanWords.includes(cleanWord)) {
            lookupKey = `${cleanWord}_de`;
          }
          
          const definition = WORD_DEFINITIONS[lookupKey]?.definition || '';
          const example = WORD_DEFINITIONS[lookupKey]?.example || '';
          
          return {
            word: word,
            definition: definition,
            example: example,
            status: 'new' as const
          };
        });
        
        // Применяем глобальные статусы слов
        processedWords = WordStatusManager.initializeLessonWords(vocabularyId, processedWords);
        
        // Устанавливаем слова в state
        setWordsList(processedWords);
        
        // Сохраняем в localStorage
        localStorage.setItem(`vocabulary_${vocabularyId}_words`, JSON.stringify(processedWords));
        
        // Сбрасываем статус завершения
        setCompleted(false);
        localStorage.removeItem(`vocabulary_${vocabularyId}_completed`);
        return;
      }
      
      // Check if user is learning Japanese
      if (state.user?.selectedLanguage === 'ja') {
        console.log('Инициализация урока 2 по японскому языку');
        
        const story = [
          "わたし", "の", "いえ", "に", "ねこ", "が", "います", "。",
          "なまえ", "は", "ミケ", "です", "。",
          "ミケ", "は", "しろ", "と", "ちゃいろ", "の", "ねこ", "です", "。",
          "ミケ", "は", "ちいさい", "です", "が", "、", "げんき", "です", "。",
          "まいにち", "ミケ", "と", "あそびます", "。",
          "ひるね", "も", "いっしょ", "に", "します", "。",
          "ミケ", "は", "さかな", "が", "すき", "です", "。",
          "ときどき", "いす", "の", "うえ", "で", "ねます", "。",
          "ミケ", "は", "おもしろい", "おと", "を", "だします", "。",
          "わたし", "の", "かぞく", "も", "ミケ", "が", "すき", "です", "。",
          "ミケ", "は", "わたし", "の", "ともだち", "です", "。"
        ];
        
        // Create processed list of words
        let processedWords = story.map(word => {
          const cleanWord = word.toLowerCase().replace(/[.,!?]/g, '');
          
          // Get definition and example from WORD_DEFINITIONS
          const definition = WORD_DEFINITIONS[cleanWord]?.definition || '';
          const example = WORD_DEFINITIONS[cleanWord]?.example || '';
          
          return {
            word: word,
            definition: definition,
            example: example,
            status: 'new' as const
          };
        });
        
        // Apply global word statuses
        processedWords = WordStatusManager.initializeLessonWords(vocabularyId, processedWords);
        
        // Set words in state
        setWordsList(processedWords);
        
        // Save to localStorage
        localStorage.setItem(`vocabulary_${vocabularyId}_words`, JSON.stringify(processedWords));
        
        // Reset completion status
        setCompleted(false);
        localStorage.removeItem(`vocabulary_${vocabularyId}_completed`);
        return;
      }
      
      const story = [
        "It", "is", "Monday", "morning", ".", "Tom", "wakes", "up", "and", "looks", "outside", ".", "It", "is", "raining", ".", "He", "feels", "cold", "and", "tired", ".", "He", "does", "not", "want", "to", "go", "to", "school", ".", "But", "his", "mom", "says", ",", "\"", "Put", "on", "your", "coat", "and", "take", "your", "umbrella", ".", "\"",
        "Tom", "walks", "to", "school", "slowly", ".", "His", "shoes", "get", "wet", ".", "His", "hair", "is", "wet", "too", ".", "When", "he", "gets", "to", "school", ",", "his", "clothes", "are", "wet", ",", "but", "his", "friends", "smile", "and", "say", ",", "\"", "Hi", ",", "Tom", "!", "\"",
        "They", "play", "inside", "the", "classroom", ".", "They", "draw", "pictures", "and", "read", "stories", ".", "Tom", "forgets", "about", "the", "rain", ".", "He", "has", "fun", "with", "his", "friends", "."
      ];
      
      // Создаем обработанный список слов
      let processedWords = story.map(word => {
        const cleanWord = word.toLowerCase().replace(/[.,!?]/g, '');
        const wordInfo = WORD_DEFINITIONS[cleanWord] || { definition: '', example: '' };
        
        return {
          word: word,
          definition: wordInfo.definition || '',
          example: wordInfo.example || '',
          status: 'new' as const
        };
      });
      
      // Применяем глобальные статусы слов
      processedWords = WordStatusManager.initializeLessonWords(vocabularyId, processedWords);
      
      // Устанавливаем слова в state
      setWordsList(processedWords);
      
      // Сохраняем в localStorage
      localStorage.setItem(`vocabulary_${vocabularyId}_words`, JSON.stringify(processedWords));
      
      // Сбрасываем статус завершения
      setCompleted(false);
      localStorage.removeItem(`vocabulary_${vocabularyId}_completed`);
    } else if (vocabularyId === '3') {
      console.log('Инициализация урока 3');
      
      // Check if user is learning German
      if (state.user?.selectedLanguage === 'de') {
        console.log('Инициализация урока 3 по немецкому языку');
      
      const story = [
          "Anna", "ist", "nervös", ".", "Heute", "ist", "ihr", "erster", "Tag", "in", "der", "neuen", "Schule", ".",
          "Sie", "steht", "früh", "auf", ",", "zieht", "ihre", "neue", "Kleidung", "an", "und", "frühstückt", "schnell", ".",
          "Ihr", "Ranzen", "ist", "gepackt", "und", "sie", "ist", "bereit", ".",
          "Ihre", "Mutter", "fährt", "sie", "zur", "Schule", ".",
          "Im", "Klassenzimmer", "sitzen", "viele", "Kinder", ".",
          "Die", "Lehrerin", "heißt", "Frau", "Müller", ".",
          "Sie", "lächelt", "und", "sagt", ":", "„", "Willkommen", "in", "der", "Klasse", "5a", "!", "\"",
          "Die", "Kinder", "stellen", "sich", "vor", "und", "sagen", "ihre", "Namen", ".",
          "Anna", "setzt", "sich", "neben", "ein", "Mädchen", "namens", "Sophie", ".",
          "Sophie", "ist", "freundlich", "und", "zeigt", "Anna", "alles", ".",
          "Am", "Ende", "des", "Tages", "sagt", "Anna", ":", "„", "Der", "Tag", "war", "schön", "!", "\""
        ];
        
        // Создаем обработанный список слов и добавляем суффикс _de к словам, которые конфликтуют с английскими
        const germanWords = [
          'hat', 'ein', 'es', 'ist', 'und', 'sehr', 'sie', 'tag', 'mit', 'dem',
          'die', 'nicht', 'von', 'heute', 'in', 'der', 'ihre', 
          'sagt', 'dein', 'ist', 'nach', 'die', 'sie', 'ihre', 'und', 'dann', 'im',
          'der', 'gut'
        ];
        
        let processedWords = story.map(word => {
          const cleanWord = word.toLowerCase().replace(/[.,!?]/g, '');
          let lookupKey = cleanWord;
          
          // Если слово есть в списке немецких слов, добавляем суффикс _de
          if (germanWords.includes(cleanWord)) {
            lookupKey = `${cleanWord}_de`;
          }
          
          const definition = WORD_DEFINITIONS[lookupKey]?.definition || '';
          const example = WORD_DEFINITIONS[lookupKey]?.example || '';
          
          return {
            word: word,
            definition: definition,
            example: example,
            status: 'new' as const
          };
        });
        
        // Применяем глобальные статусы слов
        processedWords = WordStatusManager.initializeLessonWords(vocabularyId, processedWords);
        
        // Устанавливаем слова в state
        setWordsList(processedWords);
        
        // Сохраняем в localStorage
        localStorage.setItem(`vocabulary_${vocabularyId}_words`, JSON.stringify(processedWords));
        
        // Сбрасываем статус завершения
        setCompleted(false);
        localStorage.removeItem(`vocabulary_${vocabularyId}_completed`);
        return;
      }
      
      // Check if user is learning Japanese
      if (state.user?.selectedLanguage === 'en') {
        console.log('Инициализация урока 3 по японскому языку');
        
      const story = [
        "Emma", "wanted", "to", "surprise", "her", "brother", "on", "his", "birthday", ".", "He", "was", "turning", "ten", ".", "She", "made", "a", "big", "chocolate", "cake", "with", "strawberries", ".", "She", "also", "decorated", "the", "living", "room", "with", "balloons", "and", "streamers", ".",
        "Her", "parents", "helped", "her", "with", "the", "plan", ".", "They", "told", "her", "brother", "they", "were", "going", "out", "for", "dinner", ".", "But", "when", "he", "came", "home", ",", "the", "lights", "were", "off", ".",
        "He", "opened", "the", "door", "and", "said", ",", "\"", "Is", "anyone", "here", "?", "\"",
        "Suddenly", ",", "the", "lights", "turned", "on", ".", "His", "friends", "and", "family", "shouted", ",", "\"", "Happy", "Birthday", "!", "\"",
        "He", "was", "very", "surprised", "and", "smiled", "a", "lot", ".", "They", "played", "games", ",", "ate", "cake", ",", "and", "sang", "songs", ".", "That", "night", ",", "he", "said", ",", "\"", "This", "was", "the", "best", "birthday", "ever", ".", "\"",
      ];
        
        // Create processed list of words
        let processedWords = story.map(word => {
          const cleanWord = word.toLowerCase().replace(/[.,!?]/g, '');
          
          // Get definition and example from WORD_DEFINITIONS
          const definition = WORD_DEFINITIONS[cleanWord]?.definition || '';
          const example = WORD_DEFINITIONS[cleanWord]?.example || '';
          
          return {
            word: word,
            definition: definition,
            example: example,
            status: 'new' as const
          };
        });
        
        // Apply global word statuses
        processedWords = WordStatusManager.initializeLessonWords(vocabularyId, processedWords);
        
        // Set words in state
        setWordsList(processedWords);
        
        // Save to localStorage
        localStorage.setItem(`vocabulary_${vocabularyId}_words`, JSON.stringify(processedWords));
        
        // Reset completion status
        setCompleted(false);
        localStorage.removeItem(`vocabulary_${vocabularyId}_completed`);
        return;
      }
      
      const story = [
        "きのう", "は", "友だち", "の", "たんじょう日", "でした", "。", "プレゼント", "を", "かって", "、", "カード", "を", "かきました", "。", "カード", "に", "は", "「", "おたんじょうび", "おめでとう", "」", "と", "かきました", "。", "夜", "に", "パーティー", "が", "ありました", "。",
        "パーティー", "は", "友だち", "の", "いえ", "で", "ひらかれました", "。", "１０人", "ぐらい", "来ました", "。", "みんな", "で", "たべもの", "を", "もってきました", "。", "たくさん", "しゃしん", "を", "とって", "、", "ケーキ", "を", "たべました", "。",
        "ハッピーバースデー", "の", "うた", "を", "うたいました", "。",
        "とても", "たのしかった", "です", "。", "友だち", "は", "「", "ありがとう", "！", "」", "と", "いいました", "。",
        "わたし", "も", "うれしかった", "です", "。"
      ];
      
      // Создаем обработанный список слов
      let processedWords = story.map(word => {
        const cleanWord = word.toLowerCase().replace(/[.,!?]/g, '');
        const wordInfo = WORD_DEFINITIONS[cleanWord] || { definition: '', example: '' };
        
        return {
          word: word,
          definition: wordInfo.definition || '',
          example: wordInfo.example || '',
          status: 'new' as const
        };
      });
      
      // Применяем глобальные статусы слов
      processedWords = WordStatusManager.initializeLessonWords(vocabularyId, processedWords);
      
      // Устанавливаем слова в state
      setWordsList(processedWords);
      
      // Сохраняем в localStorage
      localStorage.setItem(`vocabulary_${vocabularyId}_words`, JSON.stringify(processedWords));
      
      // Сбрасываем статус завершения
      setCompleted(false);
      localStorage.removeItem(`vocabulary_${vocabularyId}_completed`);
    } else if (vocabularyId === '4') {
      console.log('Инициализация урока 4');
      
      // Check if user is learning German
      if (state.user?.selectedLanguage === 'de') {
        console.log('Инициализация урока 4 по немецкому языку');
        
        const story = [
          "Markus", "hat", "bald", "Geburtstag", ".",
          "Seine", "Freunde", "planen", "eine", "Überraschungsparty", ".",
          "Sie", "treffen", "sich", "heimlich", "bei", "Lisa", "zu", "Hause", ".",
          "Jeder", "bringt", "etwas", "mit", ":", "Kuchen", ",", "Getränke", ",", "Luftballons", ".",
          "Lisa", "organisiert", "Spiele", "und", "Musik", ".",
          "Sie", "schmücken", "das", "Wohnzimmer", "bunt", ".",
          "Markus", "denkt", ",", "es", "ist", "ein", "normaler", "Tag", ".",
          "Seine", "Freundin", "Lena", "holt", "ihn", "ab", "und", "sagt", ":", "„", "Wir", "gehen", "nur", "spazieren", ".", "\"",
          "Als", "er", "die", "Tür", "öffnet", ",", "rufen", "alle", ":", "„", "Überraschung", "!", "\"",
          "Markus", "ist", "sprachlos", "und", "beginnt", "zu", "lachen", ".",
          "Es", "wird", "ein", "toller", "Abend", "mit", "Musik", ",", "Tanz", "und", "vielen", "Fotos", "."
        ];
        
        // Создаем обработанный список слов и добавляем суффикс _de к словам, которые конфликтуют с английскими
        const germanWords = [
          'hat', 'eine', 'sie', 'sich', 'bei', 'zu', 'jeder', 'etwas', 'mit',
          'und', 'das', 'es', 'ist', 'ein', 'tag', 'ab', 'sagt', 'wir', 'nur',
          'er', 'die', 'alle', 'zu', 'ein', 'mit', 'und'
        ];
        
        let processedWords = story.map(word => {
          const cleanWord = word.toLowerCase().replace(/[.,!?]/g, '');
          let lookupKey = cleanWord;
          
          // Если слово есть в списке немецких слов, добавляем суффикс _de
          if (germanWords.includes(cleanWord)) {
            lookupKey = `${cleanWord}_de`;
          }
          
          const definition = WORD_DEFINITIONS[lookupKey]?.definition || '';
          const example = WORD_DEFINITIONS[lookupKey]?.example || '';
          
          return {
            word: word,
            definition: definition,
            example: example,
            status: 'new' as const
          };
        });
        
        // Применяем глобальные статусы слов
        processedWords = WordStatusManager.initializeLessonWords(vocabularyId, processedWords);
        
        // Устанавливаем слова в state
        setWordsList(processedWords);
        
        // Сохраняем в localStorage
        localStorage.setItem(`vocabulary_${vocabularyId}_words`, JSON.stringify(processedWords));
        
        // Сбрасываем статус завершения
        setCompleted(false);
        localStorage.removeItem(`vocabulary_${vocabularyId}_completed`);
        return;
      } else if (state.user?.selectedLanguage === 'ja') {
        console.log('Инициализация урока 4 по японскому языку');
        
        const story = [
          '雨', 'の', '日', 'は', '外', 'へ', '行けません', 'が', '、', '家', 'の', '中', 'で', '本', 'を', '読んだり', '、', 'え', 'を', 'かいたり', 'します', '。',
          'きのう', 'は', '一日中', '雨', 'が', 'ふっていました', '。',
          'だから', '、', 'コーヒー', 'を', 'いれて', '、', 'ソファ', 'に', 'すわりました', '。',
          'すきな', 'しょうせつ', 'を', 'よみました', '。',
          'ねこ', 'も', 'そば', 'で', 'ねていました', '。',
          'ゆっくり', 'じかん', 'が', 'ながれます', '。',
          '雨', 'の', 'おと', 'を', 'きくと', '、', '心', 'が', 'おちつきます', '。',
          'テレビ', 'も', 'みませんでした', '。',
          'スマホ', 'も', 'つかいませんでした', '。',
          'とても', 'しずか', 'で', '、', 'いい', 'じかん', 'でした', '。',
          'たまには', 'こんな', '日', 'も', 'いい', 'と', '思います', '。'
        ];
        
        // Создаем обработанный список слов
        let processedWords = story.map(word => {
          const cleanWord = word.replace(/[、。]/g, '');
          const wordInfo = WORD_DEFINITIONS[cleanWord] || { definition: '', example: '' };
          
          return {
            word: word,
            definition: wordInfo.definition || '',
            example: wordInfo.example || '',
            status: 'new' as const
          };
        });
        
        // Применяем глобальные статусы слов
        processedWords = WordStatusManager.initializeLessonWords(vocabularyId, processedWords);
        
        // Устанавливаем слова в state
        setWordsList(processedWords);
        
        // Сохраняем в localStorage
        localStorage.setItem(`vocabulary_${vocabularyId}_words`, JSON.stringify(processedWords));
        
        // Сбрасываем статус завершения
        setCompleted(false);
        localStorage.removeItem(`vocabulary_${vocabularyId}_completed`);
        return;
      }
      
      const story = [
        "Yesterday", ",", "I", "forgot", "my", "phone", "at", "home", ".", "At", "first", ",", "I", "felt", "nervous", ".", "I", "couldn't", "check", "messages", "or", "take", "photos", ".", "I", "thought", "the", "day", "would", "be", "boring", ".",
        "But", "something", "strange", "happened", ".", "I", "looked", "around", "more", ".", "I", "saw", "a", "bird", "singing", "on", "a", "tree", ".", "I", "smiled", "at", "people", "on", "the", "street", ".",
        "At", "lunch", ",", "I", "talked", "more", "with", "my", "coworkers", ".", "I", "listened", "to", "music", "from", "the", "café", ",", "not", "from", "my", "phone", ".",
        "When", "I", "got", "home", ",", "I", "didn't", "even", "miss", "my", "phone", ".", "I", "felt", "more", "relaxed", ".", "Maybe", "I", "should", "do", "this", "more", "often", "."
      ];
      
      // Создаем обработанный список слов
      let processedWords = story.map(word => {
        const cleanWord = word.toLowerCase().replace(/[.,!?]/g, '');
        const wordInfo = WORD_DEFINITIONS[cleanWord] || { definition: '', example: '' };
        
        return {
          word: word,
          definition: wordInfo.definition || '',
          example: wordInfo.example || '',
          status: 'new' as const
        };
      });
      
      // Применяем глобальные статусы слов
      processedWords = WordStatusManager.initializeLessonWords(vocabularyId, processedWords);
      
      // Устанавливаем слова в state
      setWordsList(processedWords);
      
      // Сохраняем в localStorage
      localStorage.setItem(`vocabulary_${vocabularyId}_words`, JSON.stringify(processedWords));
      
      // Сбрасываем статус завершения
      setCompleted(false);
      localStorage.removeItem(`vocabulary_${vocabularyId}_completed`);
    } else if (vocabularyId === '5') {
      console.log('Инициализация урока 5');
      
      // Check if user is learning German
      if (state.user?.selectedLanguage === 'de') {
        console.log('Инициализация урока 5 по немецкому языку');
        
        const story = [
          "Julia", "wollte", "nur", "einen", "kurzen", "Spaziergang", "im", "Wald", "machen", ".",
          "Die", "Sonne", "schien", "und", "es", "war", "ruhig", ".",
          "Doch", "plötzlich", "hörte", "sie", "ein", "lautes", "Geräusch", "hinter", "den", "Bäumen", ".",
          "Neugierig", "ging", "sie", "näher", "und", "entdeckte", "ein", "kleines", "Rehkitz", ",", "das", "sich", "im", "Gebüsch", "verfangen", "hatte", ".",
          "Es", "zitterte", "vor", "Angst", "und", "versuchte", "sich", "zu", "befreien", ".",
          "Vorsichtig", "sprach", "Julia", "mit", "ruhiger", "Stimme", "und", "näherte", "sich", ".",
          "Mit", "einem", "Stock", "und", "ihren", "Händen", "half", "sie", "dem", "Tier", "aus", "dem", "Gebüsch", ".",
          "Das", "Reh", "schaute", "sie", "kurz", "an", "und", "lief", "dann", "davon", ".",
          "Julia", "war", "erleichtert", "und", "erstaunt", "–", "sie", "hatte", "so", "etwas", "noch", "nie", "erlebt", ".",
          "Als", "sie", "nach", "Hause", "kam", ",", "erzählte", "sie", "ihrer", "Familie", "davon", ".",
          "Alle", "sagten", ":", "\"", "Du", "warst", "heute", "wirklich", "mutig", "!", "\""
        ];
        
        // Создаем обработанный список слов и добавляем суффикс _de к словам, которые конфликтуют с английскими
        const germanWords = [
          'im', 'die', 'und', 'es', 'war', 'sie', 'ein', 'das', 'sich',
          'zu', 'mit', 'und', 'dem', 'das', 'an', 'und', 'dann', 'war',
          'und', 'sie', 'so', 'noch', 'nie', 'als', 'sie', 'nach', 'kam',
          'sie', 'alle', 'du', 'war'
        ];
        
        let processedWords = story.map(word => {
          const cleanWord = word.toLowerCase().replace(/[.,!?]/g, '');
          let lookupKey = cleanWord;
          
          // Если слово есть в списке немецких слов, добавляем суффикс _de
          if (germanWords.includes(cleanWord)) {
            lookupKey = `${cleanWord}_de`;
          }
          
          const definition = WORD_DEFINITIONS[lookupKey]?.definition || '';
          const example = WORD_DEFINITIONS[lookupKey]?.example || '';
          
          return {
            word: word,
            definition: definition,
            example: example,
            status: 'new' as const
          };
        });
        
        // Применяем глобальные статусы слов
        processedWords = WordStatusManager.initializeLessonWords(vocabularyId, processedWords);
        
        // Устанавливаем слова в state
        setWordsList(processedWords);
        
        // Сохраняем в localStorage
        localStorage.setItem(`vocabulary_${vocabularyId}_words`, JSON.stringify(processedWords));
        
        // Сбрасываем статус завершения
        setCompleted(false);
        localStorage.removeItem(`vocabulary_${vocabularyId}_completed`);
        return;
      } else if (state.user?.selectedLanguage === 'ja') {
        console.log('Инициализация урока 5 по японскому языку');
        
        const story = [
          '大学', 'に', '入って', 'から', '、', '初めて', 'アルバイト', 'を', 'しました', '。',
          'カフェ', 'で', 'はたらいています', '。', 
          'さいしょ', 'は', 'とても', 'きんちょうしました', 'が', '、', '今', 'は', 'すこし', 'なれてきました', '。',
          'おきゃくさん', 'に', '「', 'ありがとう', '」', 'と', '言われる', 'と', '、', 'とても', 'うれしい', 'です', '。',
          'カフェ', 'で', 'は', '、', 'コーヒー', 'や', 'ケーキ', 'を', 'つくったり', '、', 'さら', 'を', 'あらったり', 'します', '。',
          'いっしょに', 'はたらく', '人たち', 'も', 'やさしくて', '、', 'いろいろ', 'おしえてくれます', '。',
          'はじめ', 'は', 'まちがい', 'も', 'たくさん', 'しました', '。',
          'でも', '、', '毎日', 'すこしずつ', 'じょうず', 'に', 'なってきました', '。',
          'とく', 'に', 'ラテアート', 'が', 'できるよう', 'に', 'なったとき', 'は', '、', 'すごく', 'うれしかった', 'です', '。',
          'アルバイト', 'は', 'たいへん', 'だ', 'けど', '、', 'いろいろな', 'けいけん', 'が', 'できます', '。',
          'じかん', 'の', 'つかいかた', 'や', 'おかね', 'の', 'たいせつ', 'さ', 'も', 'まなびました', '。',
          'これから', 'も', 'がんばりたい', 'です', '。'
        ];
        
        // Создаем обработанный список слов
        let processedWords = story.map(word => {
          const cleanWord = word.replace(/[、。「」]/g, '');
          const wordInfo = WORD_DEFINITIONS[cleanWord] || { definition: '', example: '' };
          
          return {
            word: word,
            definition: wordInfo.definition || '',
            example: wordInfo.example || '',
            status: 'new' as const
          };
        });
        
        // Применяем глобальные статусы слов
        processedWords = WordStatusManager.initializeLessonWords(vocabularyId, processedWords);
        
        // Устанавливаем слова в state
        setWordsList(processedWords);
        
        // Сохраняем в localStorage
        localStorage.setItem(`vocabulary_${vocabularyId}_words`, JSON.stringify(processedWords));
        
        // Сбрасываем статус завершения
        setCompleted(false);
        localStorage.removeItem(`vocabulary_${vocabularyId}_completed`);
        return;
      }
      
      const story = [
        "Sarah", "was", "preparing", "dinner", "when", "she", "heard", "a", "knock", "at", "the", "door", ".", "She", "wasn't", "expecting", "anyone", ".", "She", "wiped", "her", "hands", "and", "opened", "it", ".", "To", "her", "surprise", ",", "it", "was", "James", "—", "a", "friend", "she", "hadn't", "seen", "in", "five", "years", ".",
        "He", "looked", "a", "bit", "older", ",", "but", "his", "smile", "was", "the", "same", ".", "\"", "I", "was", "passing", "through", "town", "and", "thought", "I'd", "say", "hello", ",", "\"", "he", "said", ".",
        "Sarah", "invited", "him", "in", ".", "They", "sat", "in", "the", "kitchen", "and", "talked", "for", "hours", ".", "They", "laughed", "about", "old", "memories", "and", "shared", "stories", "from", "their", "lives", ".",
        "James", "said", "he", "had", "just", "moved", "back", "to", "the", "city", ".", "\"", "Maybe", "we", "could", "meet", "again", "sometime", ",", "\"", "he", "added", ".", "Sarah", "smiled", ".", "\"", "Of", "course", ".", "I'm", "really", "glad", "you", "came", ".", "\"",
        "That", "night", "felt", "like", "the", "start", "of", "something", "new", "—", "and", "familiar", "at", "the", "same", "time", "."
      ];
      
      // Создаем обработанный список слов
      let processedWords = story.map(word => {
        const cleanWord = word.toLowerCase().replace(/[.,!?]/g, '');
        const wordInfo = WORD_DEFINITIONS[cleanWord] || { definition: '', example: '' };
        
        return {
          word: word,
          definition: wordInfo.definition || '',
          example: wordInfo.example || '',
          status: 'new' as const
        };
      });
      
      // Применяем глобальные статусы слов
      processedWords = WordStatusManager.initializeLessonWords(vocabularyId, processedWords);
      
      // Устанавливаем слова в state
      setWordsList(processedWords);
      
      // Сохраняем в localStorage
      localStorage.setItem(`vocabulary_${vocabularyId}_words`, JSON.stringify(processedWords));
      
      // Сбрасываем статус завершения
      setCompleted(false);
      localStorage.removeItem(`vocabulary_${vocabularyId}_completed`);
    } else if (vocabularyId === '6') {
      console.log('Инициализация урока 6');
      
      if (state.user?.selectedLanguage === 'de') {
        // German version of lesson 6
        const story = [
          'Tom', 'steht', 'vor', 'einer', 'schweren', 'Entscheidung', '.',
          'Er', 'hat', 'zwei', 'Jobangebote', ':', 'eines', 'in', 'seiner', 'Heimatstadt', ',', 'das', 'Sicherheit', 'bietet', ',', 'und', 'eines', 'im', 'Ausland', ',', 'das', 'spannend', ',', 'aber', 'unsicher', 'ist', '.',
          'Seit', 'Tagen', 'denkt', 'er', 'darüber', 'nach', '.',
          'Er', 'spricht', 'mit', 'Freunden', ',', 'Familie', ',', 'Kollegen', '.',
          'Seine', 'Eltern', 'sagen', ':', '„', 'Bleib', 'hier', ',', 'es', 'ist', 'sicher', '."',
          'Sein', 'bester', 'Freund', 'sagt', ':', '„', 'Geh', '!', 'Du', 'wirst', 'es', 'sonst', 'bereuen', '."',
          'Am', 'Ende', 'entscheidet', 'Tom', 'sich', 'für', 'das', 'Abenteuer', 'im', 'Ausland', '.',
          'Er', 'kündigt', 'seinen', 'alten', 'Job', ',', 'verkauft', 'einige', 'Möbel', 'und', 'bucht', 'ein', 'Flugticket', '.',
          'Als', 'er', 'am', 'Flughafen', 'steht', ',', 'fühlt', 'er', 'Angst', '–', 'aber', 'auch', 'Freude', '.',
          'In', 'der', 'neuen', 'Stadt', 'ist', 'alles', 'neu', ':', 'die', 'Sprache', ',', 'die', 'Menschen', ',', 'die', 'Arbeit', '.',
          'Doch', 'Tom', 'merkt', 'bald', ':', 'Diese', 'Entscheidung', 'war', 'genau', 'richtig', '.'
        ];
        
        // Создаем обработанный список слов и добавляем суффикс _de к словам, которые конфликтуют с английскими
        const germanWords = [
          'er', 'hat', 'in', 'das', 'und', 'ist', 'seit', 'mit', 'seine', 'sein', 
          'am', 'ende', 'sich', 'das', 'im', 'seinen', 'job', 'ein', 'als', 'am',
          'er', 'angst', 'aber', 'auch', 'in', 'der', 'ist', 'alles', 'neu', 'die',
          'war'
        ];
        
        let processedWords = story.map(word => {
          const cleanWord = word.toLowerCase().replace(/[.,!?„"]/g, '');
          let lookupKey = cleanWord;
          
          // Если слово есть в списке немецких слов, добавляем суффикс _de
          if (germanWords.includes(cleanWord)) {
            lookupKey = `${cleanWord}_de`;
          }
          
          const definition = WORD_DEFINITIONS[lookupKey]?.definition || '';
          const example = WORD_DEFINITIONS[lookupKey]?.example || '';
          
          return {
            word: word,
            definition: definition,
            example: example,
            status: 'new' as const
          };
        });
        
        // Применяем глобальные статусы слов
        processedWords = WordStatusManager.initializeLessonWords(vocabularyId, processedWords);
        
        // Устанавливаем слова в state
        setWordsList(processedWords);
        
        // Сохраняем в localStorage
        localStorage.setItem(`vocabulary_${vocabularyId}_words`, JSON.stringify(processedWords));
        
        // Сбрасываем статус завершения
        setCompleted(false);
        localStorage.removeItem(`vocabulary_${vocabularyId}_completed`);
        return;
      } else if (state.user?.selectedLanguage === 'ja') {
        console.log('Инициализация урока 6 по японскому языку');
        
        const story = [
          '子ども', 'の', 'ころ', '、', '夏', 'に', 'なる', 'と', '家族', 'で', '海', 'に', '行きました', '。',
          '朝早く', '出かけて', '、', '海', 'で', 'およいだり', '、', 'すいか', 'を', '食べたりしました', '。',
          '父', 'は', 'つり', 'が', '好き', 'で', '、', '魚', 'を', 'つっていました', '。',
          '母', 'は', 'おべんとう', 'を', 'つくって', 'くれました', '。',
          'わたし', 'と', '兄', 'は', 'すな', 'で', 'おしろ', 'を', 'つくりました', '。',
          'その', 'とき', 'の', '写真', 'を', '今', 'でも', '見る', 'と', '、', 'なつかしい', '気持ち', 'に', 'なります', '。',
          '海', 'の', 'においや', '、', 'なみ', 'に', 'あたる', 'すずしい', '風', 'を', 'おぼえています', '。',
          'たくさん', 'わらって', '、', 'たくさん', 'しゃしん', 'を', 'とりました', '。',
          '夜', 'は', '花火', 'を', 'して', '、', 'アイス', 'を', 'たべました', '。',
          '今', 'は', 'いそがしくて', '、', '家族', 'で', 'りょこう', 'に', '行く', 'こと', 'が', 'すくな', 'くなりました', '。',
          'でも', '、', 'また', 'いつか', '、', 'みんな', 'で', '海', 'に', '行きたい', 'です', '。'
        ];
        
        // Создаем обработанный список слов
        let processedWords = story.map(word => {
          const cleanWord = word.replace(/[、。]/g, '');
          const wordInfo = WORD_DEFINITIONS[cleanWord] || { definition: '', example: '' };
          
          return {
            word: word,
            definition: wordInfo.definition || '',
            example: wordInfo.example || '',
            status: 'new' as const
          };
        });
        
        // Применяем глобальные статусы слов
        processedWords = WordStatusManager.initializeLessonWords(vocabularyId, processedWords);
        
        // Устанавливаем слова в state
        setWordsList(processedWords);
        
        // Сохраняем в localStorage
        localStorage.setItem(`vocabulary_${vocabularyId}_words`, JSON.stringify(processedWords));
        
        // Сбрасываем статус завершения
        setCompleted(false);
        localStorage.removeItem(`vocabulary_${vocabularyId}_completed`);
        return;
      } else {
        // English version of lesson 6
        const story = [
          "Climbing", "the", "mountain", "was", "harder", "than", "Mark", "expected", ".", "The", "wind", "was", "strong", ",", "and", "the", "path", "was", "narrow", "and", "steep", ".", "He", "carried", "a", "backpack", "with", "water", ",", "snacks", ",", "and", "a", "map", ".",
          "After", "an", "hour", ",", "he", "was", "already", "tired", ".", "His", "legs", "hurt", ",", "and", "his", "back", "felt", "heavy", ".", "He", "sat", "down", "to", "rest", "and", "thought", "about", "going", "back", ".", "But", "when", "he", "looked", "up", ",", "he", "saw", "a", "beautiful", "eagle", "flying", "in", "the", "sky", ".",
          "He", "stood", "up", "and", "kept", "climbing", ".", "Slowly", ",", "step", "by", "step", ",", "he", "reached", "the", "top", ".", "The", "view", "was", "amazing", "—", "green", "hills", ",", "blue", "sky", ",", "and", "clouds", "far", "below", ".",
          "He", "took", "a", "deep", "breath", "of", "fresh", "air", ".", "He", "felt", "proud", "of", "himself", ".", "The", "climb", "was", "tough", ",", "but", "the", "feeling", "at", "the", "top", "made", "it", "all", "worth", "it", "."
        ];
        
        // Создаем обработанный список слов
        let processedWords = story.map(word => {
          const cleanWord = word.toLowerCase().replace(/[.,!?]/g, '');
          const wordInfo = WORD_DEFINITIONS[cleanWord] || { definition: '', example: '' };
          
          return {
            word: word,
            definition: wordInfo.definition || '',
            example: wordInfo.example || '',
            status: 'new' as const
          };
        });
        
        // Применяем глобальные статусы слов
        processedWords = WordStatusManager.initializeLessonWords(vocabularyId, processedWords);
        
        // Устанавливаем слова в state
        setWordsList(processedWords);
        
        // Сохраняем в localStorage
        localStorage.setItem(`vocabulary_${vocabularyId}_words`, JSON.stringify(processedWords));
        
        // Сбрасываем статус завершения
        setCompleted(false);
        localStorage.removeItem(`vocabulary_${vocabularyId}_completed`);
      }
    } else if (state.user?.selectedLanguage === 'de' && vocabularyId === '2') {
      const story = [
        'Paul', 'kauft', 'ein', 'neues', 'Handy', '.', 
        'Es', 'ist', 'schwarz', ',', 'groß', 'und', 'sehr', 'modern', '.', 
        'Er', 'hat', 'lange', 'dafür', 'gespart', '.', 
        'Im', 'Geschäft', 'hilft', 'ihm', 'ein', 'Verkäufer', '.', 
        'Paul', 'ist', 'sehr', 'aufgeregt', '.', 
        'Zu', 'Hause', 'macht', 'er', 'das', 'Handy', 'an', '.', 
        'Er', 'zeigt', 'es', 'seiner', 'Schwester', 'Lisa', '.', 
        'Sie', 'sagt', ':', '"', 'Oh', ',', 'das', 'ist', 'schön', '!"', 
        'Paul', 'macht', 'viele', 'Fotos', 'und', 'schreibt', 'eine', 'Nachricht', 'an', 'seinen', 'Freund', '.', 
        'Er', 'sagt', ':', '"', 'Mein', 'neues', 'Handy', 'ist', 'super', '!"', 
        'Am', 'Abend', 'schaut', 'er', 'Videos', 'und', 'hört', 'Musik', '.'
      ];
      
      const processedWords: WordData[] = story.map(word => {
        // Для немецких слов добавляем суффикс _de, чтобы избежать конфликтов с английскими словами
        let lookupKey = word.toLowerCase().replace(/[.,!?]/g, '');
        if (WORD_DEFINITIONS[`${lookupKey}_de`]) {
          lookupKey = `${lookupKey}_de`;
        }
        
        const definition = WORD_DEFINITIONS[lookupKey]?.definition || '';
        const example = WORD_DEFINITIONS[lookupKey]?.example || '';
        
        return {
          word,
          definition,
          example,
          status: 'new' as const
        };
      });
      
      setWordsList(processedWords);
      setSelectedWordIndex(0);
      setOpenPopupWord(null);
      
      // Сохраняем словарный запас в localStorage
      const lessonKey = `vocabulary_lesson_${vocabularyId}_${state.user?.selectedLanguage}`;
      localStorage.setItem(lessonKey, JSON.stringify(processedWords));
      
      // Сбрасываем статус завершения
      const completionKey = `vocabulary_lesson_${vocabularyId}_completed_${state.user?.selectedLanguage}`;
      localStorage.removeItem(completionKey);
      return;
    }
  };
  
  // Загрузка данных из localStorage
  useEffect(() => {
    const loadData = () => {
      setIsLoading(true);
      
      // Force reset for vocabulary lessons to ensure our new content is loaded
      if (vocabularyId === '1' || vocabularyId === '2' || vocabularyId === '3' || vocabularyId === '4' || vocabularyId === '5' || vocabularyId === '6') {
        console.log(`Forcing reset of vocabulary lesson ${vocabularyId}`);
        localStorage.removeItem(`vocabulary_${vocabularyId}_words`);
        localStorage.removeItem(`vocabulary_${vocabularyId}_completed`);
        
        // Directly initialize the lesson after clearing localStorage
        initializeLesson();
        setIsLoading(false);
        return;
      }
      
      // Проверяем статус урока
      const isCompleted = localStorage.getItem(`vocabulary_${vocabularyId}_completed`) === 'true';
      setCompleted(isCompleted);
      
      // Загружаем статусы слов из localStorage
      const savedWords = localStorage.getItem(`vocabulary_${vocabularyId}_words`);
      
      if (savedWords) {
        try {
          let parsedWords = JSON.parse(savedWords) as WordData[];
          
          // Обновляем определения и примеры слов из актуального словаря
          parsedWords = parsedWords.map(word => {
            const cleanWord = word.word.toLowerCase().replace(/[.,!?]/g, '');
            const wordInfo = WORD_DEFINITIONS[cleanWord] || { definition: '', example: '' };
            
            return {
              ...word,
              definition: wordInfo.definition || word.definition || '',
              example: wordInfo.example || word.example || ''
            };
          });
          
          // Применяем статусы слов из WordStatusManager
          parsedWords = WordStatusManager.initializeLessonWords(vocabularyId, parsedWords);
          
          // Обновляем список слов
          setWordsList(parsedWords);
          
          // Сохраняем обновленные статусы
          localStorage.setItem(`vocabulary_${vocabularyId}_words`, JSON.stringify(parsedWords));
        } catch (error) {
          console.error('Ошибка при загрузке данных урока:', error);
          initializeLesson(); // Инициализируем заново в случае ошибки
        }
      } else {
        // Инициализация при первой загрузке
        initializeLesson();
      }
      
      setIsLoading(false);
    };
    
    loadData();
  }, [vocabularyId]);
  
  // Обновление статусов слов в localStorage
  const updateWordsInStorage = (callback?: () => void) => {
    // Получаем актуальные статусы для всех слов
    const updatedWords = wordsList.map(word => {
      const currentStatus = WordStatusManager.getWordStatus(word.word);
      return { ...word, status: currentStatus };
    });
    
    // Обновляем state
    setWordsList(updatedWords);
    
    // Сохраняем в localStorage
    localStorage.setItem(`vocabulary_${vocabularyId}_words`, JSON.stringify(updatedWords));
    
    // Вызываем callback, если он передан
    if (callback) {
      callback();
    }
  };
  
  // Обработка нажатия на кнопки статуса слова
  const handleWordStatus = (type: 'check' | 'star') => {
    if (selectedWordIndex === null) return;
    
    const word = wordsList[selectedWordIndex];
    const normalizedWord = WordStatusManager.normalizeWord(word.word);
    const currentStatus = WordStatusManager.getWordStatus(word.word);
    
    // Новый статус в зависимости от нажатой кнопки
    let newStatus: 'new' | 'learning' | 'learned';
    if (type === 'check') {
      // Переключение между 'learned' и 'new'
      newStatus = currentStatus === 'learned' ? 'new' : 'learned';
    } else {
      // Переключение между 'learning' и 'new'
      newStatus = currentStatus === 'learning' ? 'new' : 'learning';
    }
    
    // Проверяем, меняется ли статус
    if (newStatus === currentStatus) {
      // Закрываем попап, если статус не меняется
      setOpenPopupWord(null);
      setSelectedWordIndex(null);
      return;
    }
    
    // Устанавливаем статус для выбранного слова без проверок на дубликаты
    WordStatusManager.setWordStatus(word.word, newStatus);
    
    // Обновляем слова в localStorage
    updateWordsInStorage();
    
    // Закрываем попап
    setOpenPopupWord(null);
    setSelectedWordIndex(null);
  };
  
  // Обработка множественного выбора
  const applyStatusToSelected = (status: 'new' | 'learning' | 'learned') => {
    if (selectedWords.length === 0) return;
    
    // Обрабатываем все выбранные слова
    selectedWords.forEach(index => {
      if (index < 0 || index >= wordsList.length) return;
      
      const word = wordsList[index];
      
      // Устанавливаем статус без проверок на дубликаты
      WordStatusManager.setWordStatus(word.word, status);
    });
    
    // Обновляем слова в localStorage
    updateWordsInStorage(() => {
      // Выходим из режима множественного выбора
      setIsMultiSelectMode(false);
      setSelectedWords([]);
    });
  };
  
  // Функция для обработки клика по слову
  const handleWordClick = (index: number) => {
    if (isMultiSelectMode) {
      // В режиме множественного выбора добавляем или удаляем слово из списка выбранных
      setSelectedWords(prev => {
        if (prev.includes(index)) {
          return prev.filter(i => i !== index);
        } else {
          return [...prev, index];
        }
      });
      return;
    }
    
    // Обычный режим - открываем/закрываем попап с информацией о слове
    if (selectedWordIndex === index) {
      setSelectedWordIndex(null);
      setHighlightedWord(null);
    } else {
      setSelectedWordIndex(index);
      setHighlightedWord(index);
      // Устанавливаем слово для попапа
      setOpenPopupWord(wordsList[index]?.word || null);
    }
  };
  
  // Включение/выключение режима множественного выбора
  const toggleMultiSelectMode = () => {
    if (isMultiSelectMode) {
      // Выходим из режима и очищаем выбранные слова
      setIsMultiSelectMode(false);
      setSelectedWords([]);
    } else {
      // Входим в режим множественного выбора
      setIsMultiSelectMode(true);
      // Закрываем открытый попап при входе в режим выбора
      setOpenPopupWord(null);
      setSelectedWordIndex(null);
    }
  };
  
  // Функция для скрытия выделения и попапа при клике вне слова
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        popupRef.current && 
        !popupRef.current.contains(event.target as Node) &&
        !(event.target as Element).closest('.vocabulary-word')
      ) {
        setSelectedWordIndex(null);
        setHighlightedWord(null);
        setOpenPopupWord(null);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [popupRef]);
  
  const handleCompleteLesson = () => {
    const newStatus = !completed;
    setCompleted(newStatus);
    localStorage.setItem(`vocabulary_${vocabularyId}_completed`, String(newStatus));
  };
  
  const handleBack = () => {
    navigate('/lessons');
  };
  
  // Проверяем, выбран ли английский язык для изучения
  const isEnglishSelected = state.user?.selectedLanguage === 'en';
  
  // Enhanced renderWord function with selection indicator and popup
  const renderWord = (word: WordData, index: number) => {
    const isSelected = selectedWordIndex === index;
    const isInMultiSelect = selectedWords.includes(index);
    const isPopupOpen = openPopupWord === word.word && selectedWordIndex === index;
    
    return (
      <div style={{ display: 'inline-block', position: 'relative' }} className="vocabulary-word">
        <LiveHighlightedWord
          key={`${index}-${word.word}`}
          word={word.word}
          isSelected={isMultiSelectMode ? isInMultiSelect : isSelected}
          onClick={() => handleWordClick(index)}
          isHighlighted={highlightedWord === index}
        >
          {word.word}
        </LiveHighlightedWord>
        {isMultiSelectMode && (
          <SelectionIndicator active={isInMultiSelect} />
        )}
        {isPopupOpen && !isMultiSelectMode && (
          <WordStatusPopup 
            word={word.word}
            definition={word.definition}
            example={word.example}
            popupRef={popupRef}
            onStatusChange={handleWordStatus}
          />
        )}
      </div>
    );
  };
  
  // Содержимое урока лексики
  const renderLessonContent = () => {
    if (!isEnglishSelected && state.user?.selectedLanguage !== 'de' && state.user?.selectedLanguage !== 'ja') {
      return (
        <StoryParagraph style={{ textAlign: 'center', color: 'red' }}>
          {t('lessons.english_only')}
        </StoryParagraph>
      );
    }
    
    if (state.user?.selectedLanguage === 'ja' && vocabularyId === '1' && wordsList.length > 0) {
      // Преобразуем плоский список слов в структурированный для отображения
      const storyWords = [...wordsList];
      
      // Разбиваем японские слова на абзацы
      const paragraph1 = storyWords.slice(0, 7);  // わたし は まいにち がっこう へ いきます。
      const paragraph2 = storyWords.slice(7, 12); // あさ ７じ に おきます。
      const paragraph3 = storyWords.slice(12, 21); // パン を たべ て、みず を のみます。
      const paragraph4 = storyWords.slice(21, 29); // は を みがいて、ふく を きます。
      const paragraph5 = storyWords.slice(29, 37); // かばん に ノートと えんぴつ を いれます。
      const paragraph6 = storyWords.slice(37, 43); // ８じ に うち を でます。
      const paragraph7 = storyWords.slice(43, 49); // でんしゃ に のって、がっこう へ いきます。
      const paragraph8 = storyWords.slice(49, 56); // がっこう は おおきい です。
      const paragraph9 = storyWords.slice(56, 61); // せんせい は やさしい です。
      const paragraph10 = storyWords.slice(61, 66); // ともだち は たのしい です。
      const paragraph11 = storyWords.slice(66, 71); // いっしょ に べんきょう します。
      const paragraph12 = storyWords.slice(71); // にほんご の じゅぎょう が すき です。
      
      return (
        <>
          <StoryParagraph>
            {paragraph1.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph2.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph3.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length + paragraph2.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph4.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length + paragraph2.length + paragraph3.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph5.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length + paragraph2.length + paragraph3.length + paragraph4.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph6.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length + paragraph2.length + paragraph3.length + paragraph4.length + paragraph5.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph7.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length + paragraph2.length + paragraph3.length + paragraph4.length + paragraph5.length + paragraph6.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph8.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length + paragraph2.length + paragraph3.length + paragraph4.length + paragraph5.length + paragraph6.length + paragraph7.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph9.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length + paragraph2.length + paragraph3.length + paragraph4.length + paragraph5.length + paragraph6.length + paragraph7.length + paragraph8.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph10.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length + paragraph2.length + paragraph3.length + paragraph4.length + paragraph5.length + paragraph6.length + paragraph7.length + paragraph8.length + paragraph9.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph11.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length + paragraph2.length + paragraph3.length + paragraph4.length + paragraph5.length + paragraph6.length + paragraph7.length + paragraph8.length + paragraph9.length + paragraph10.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph12.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length + paragraph2.length + paragraph3.length + paragraph4.length + paragraph5.length + paragraph6.length + paragraph7.length + paragraph8.length + paragraph9.length + paragraph10.length + paragraph11.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
        </>
      );
    } else if (state.user?.selectedLanguage === 'de' && vocabularyId === '2' && wordsList.length > 0) {
      // Преобразуем плоский список слов в структурированный для отображения
      const storyWords = [...wordsList];
      
      // Разбиваем немецкие слова на абзацы
      const paragraph1 = storyWords.slice(0, 33); // Paul kauft ein neues Handy.
      const paragraph2 = storyWords.slice(33); // Es ist schwarz, groß und sehr modern.

      return (
        <>
          <StoryParagraph>
            {paragraph1.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph2.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
        </>
      );
    } else if (vocabularyId === '1' && state.user?.selectedLanguage === 'de' && wordsList.length > 0) {
      // Преобразуем плоский список слов в структурированный для отображения
      const storyWords = [...wordsList];
      
      // Разбиваем слова на абзацы, учитывая добавленные знаки препинания
      const paragraph1 = storyWords.slice(0, 51); // Anna has a dog. His name is Max. He is small and white. Anna loves Max very much.
      const paragraph2 = storyWords.slice(51); // One day, Max runs away from the garden. Anna is sad.
      
      return (
        <>
          <StoryParagraph>
            {paragraph1.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph2.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length)}
              </React.Fragment>
            ))}
          </StoryParagraph> 
        </>
      );
    } else if (vocabularyId === '1' && wordsList.length > 0) {
      // Преобразуем плоский список слов в структурированный для отображения
      const storyWords = [...wordsList];
      
      // Разбиваем слова на абзацы, учитывая добавленные знаки препинания
      const paragraph1 = storyWords.slice(0, 53); // Anna has a dog. His name is Max. He is small and white. Anna loves Max very much.
      const paragraph2 = storyWords.slice(53); // One day, Max runs away from the garden. Anna is sad.
      
      return (
        <>
          <StoryParagraph>
            {paragraph1.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph2.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length)}
              </React.Fragment>
            ))}
          </StoryParagraph> 
        </>
      );
    } else if (state.user?.selectedLanguage === 'ja' && vocabularyId === '2' && wordsList.length > 0) {
      // Преобразуем плоский список слов в структурированный для отображения
      const storyWords = [...wordsList];
      
      // Разбиваем слова на абзацы, учитывая добавленные знаки препинания
      const paragraph1 = storyWords.slice(0, 49); // It is Monday morning. Tom wakes up and looks outside. It is raining. He feels cold and tired. He does not want to go to school. But his mom says, "Put on your coat and take your umbrella."
      const paragraph2 = storyWords.slice(49, 90); // Tom walks to school slowly. His shoes get wet. His hair is wet too. When he gets to school, his clothes are wet, but his friends smile and say, "Hi, Tom!"
      const paragraph3 = storyWords.slice(90); // They play inside the classroom. They draw pictures and read stories. Tom forgets about the rain. He has fun with his friends.
      
      return (
        <>
          <StoryParagraph>
            {paragraph1.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph2.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph3.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length + paragraph2.length)}
              </React.Fragment>
            ))}
          </StoryParagraph> 
        </>
      );
    } else if (vocabularyId === '2' && wordsList.length > 0) {
      // Преобразуем плоский список слов в структурированный для отображения
      const storyWords = [...wordsList];
      
      // Разбиваем слова на абзацы, учитывая добавленные знаки препинания
      const paragraph1 = storyWords.slice(0, 47); // It is Monday morning. Tom wakes up and looks outside. It is raining. He feels cold and tired. He does not want to go to school. But his mom says, "Put on your coat and take your umbrella."
      const paragraph2 = storyWords.slice(47, 88); // Tom walks to school slowly. His shoes get wet. His hair is wet too. When he gets to school, his clothes are wet, but his friends smile and say, "Hi, Tom!"
      const paragraph3 = storyWords.slice(88); // They play inside the classroom. They draw pictures and read stories. Tom forgets about the rain. He has fun with his friends.
      
      return (
        <>
          <StoryParagraph>
            {paragraph1.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph2.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph3.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length + paragraph2.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
        </>
      );
    } else if (vocabularyId === '3' && wordsList.length > 0) {
      // Проверяем, учит ли пользователь немецкий
      if (state.user?.selectedLanguage === 'de') {
        // Преобразуем плоский список слов в структурированный для отображения
        const storyWords = [...wordsList];
        
        // Разбиваем немецкие слова на абзацы
        const paragraph1 = storyWords.slice(0, 44); // Anna ist nervös. Heute ist ihr erster Tag in der neuen Schule.
        const paragraph2 = storyWords.slice(44); // Sie steht früh auf, zieht ihre neue Kleidung an und frühstückt schnell.
        
        return (
          <>
            <StoryParagraph>
              {paragraph1.map((word, index) => (
                <React.Fragment key={index}>
                  {renderWord(word, index)}
                </React.Fragment>
              ))}
            </StoryParagraph>
            
            <StoryParagraph>
              {paragraph2.map((word, index) => (
                <React.Fragment key={index}>
                  {renderWord(word, index + paragraph1.length)}
                </React.Fragment>
              ))}
            </StoryParagraph>
          </>
        );
      }
      
      // Check if user is learning Japanese
      if (state.user?.selectedLanguage === 'ja' && vocabularyId === '3') {
        // Преобразуем плоский список слов в структурированный для отображения
        const storyWords = [...wordsList];
        
        // Разбиваем японские слова на абзацы
        const paragraph1 = storyWords.slice(0, 25); // きのう は 友だち の たんじょう日 でした。
        const paragraph2 = storyWords.slice(25, 58); // プレゼント を かって、カード を かきました。
        const paragraph3 = storyWords.slice(58); // カード に は「おたんじょうび おめでとう」と かきました。
        
        return (
          <>
            <StoryParagraph>
              {paragraph1.map((word, index) => (
                <React.Fragment key={index}>
                  {renderWord(word, index)}
                </React.Fragment>
              ))}
            </StoryParagraph>
            
            <StoryParagraph>
              {paragraph2.map((word, index) => (
                <React.Fragment key={index}>
                  {renderWord(word, index + paragraph1.length)}
                </React.Fragment>
              ))}
            </StoryParagraph>
            
            <StoryParagraph>
              {paragraph3.map((word, index) => (
                <React.Fragment key={index}>
                  {renderWord(word, index + paragraph1.length + paragraph2.length)}
                </React.Fragment>
              ))}
            </StoryParagraph>
        </>
      );
      }
      
      // Преобразуем плоский список слов в структурированный для отображения
      const storyWords = [...wordsList];
      
      // Разбиваем слова на абзацы, учитывая добавленные знаки препинания
      const paragraph1 = storyWords.slice(0, 35); // Emma wanted to surprise her brother on his birthday. He was turning ten. She made a big chocolate cake with strawberries. She also decorated the living room with balloons and streamers.
      const paragraph2 = storyWords.slice(35, 65); // Her parents helped her with the plan. They told her brother they were going out for dinner. But when he came home, the lights were off.
      const paragraph3 = storyWords.slice(65, 78); // He opened the door and said, "Is anyone here?"
      const paragraph4 = storyWords.slice(78, 96); // Suddenly, the lights turned on. His friends and family shouted, "Happy Birthday!"
      const paragraph5 = storyWords.slice(96); // He was very surprised and smiled a lot. They played games, ate cake, and sang songs. That night, he said, "This was the best birthday ever."
      
      return (
        <>
          <StoryParagraph>
            {paragraph1.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph2.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph3.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length + paragraph2.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph4.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length + paragraph2.length + paragraph3.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph5.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length + paragraph2.length + paragraph3.length + paragraph4.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
        </>
      );
    } else if (vocabularyId === '4' && wordsList.length > 0) {
      // Check if user is learning German
      if (state.user?.selectedLanguage === 'de') {
        // Преобразуем плоский список слов в структурированный для отображения
        const storyWords = [...wordsList];
        
        // Разбиваем немецкие слова на абзацы
        const paragraph1 = storyWords.slice(0, 31); // Markus hat bald Geburtstag.
        const paragraph2 = storyWords.slice(31); // Seine Freunde planen eine Überraschungsparty.
        
        return (
          <>
            <StoryParagraph>
              {paragraph1.map((word, index) => (
                <React.Fragment key={index}>
                  {renderWord(word, index)}
                </React.Fragment>
              ))}
            </StoryParagraph>
            
            <StoryParagraph>
              {paragraph2.map((word, index) => (
                <React.Fragment key={index}>
                  {renderWord(word, index + paragraph1.length)}
                </React.Fragment>
              ))}
            </StoryParagraph>
          </>
        );
      } else if (state.user?.selectedLanguage === 'ja') {
        // Преобразуем плоский список слов в структурированный для отображения
        const storyWords = [...wordsList];
        
        // Разбиваем немецкие слова на абзацы
        const paragraph1 = storyWords.slice(0, 29); // Markus hat bald Geburtstag.
        const paragraph2 = storyWords.slice(29); // Seine Freunde planen eine Überraschungsparty.
        
        return (
          <>
            <StoryParagraph>
              {paragraph1.map((word, index) => (
                <React.Fragment key={index}>
                  {renderWord(word, index)}
                </React.Fragment>
              ))}
            </StoryParagraph>
            
            <StoryParagraph>
              {paragraph2.map((word, index) => (
                <React.Fragment key={index}>
                  {renderWord(word, index + paragraph1.length)}
                </React.Fragment>
              ))}
            </StoryParagraph>
          </>
        );
      }
      
      // Преобразуем плоский список слов в структурированный для отображения
      const storyWords = [...wordsList];
      
      // Разбиваем слова на абзацы, учитывая добавленные знаки препинания
      const paragraph1 = storyWords.slice(0, 32); // Yesterday, I forgot my phone at home. At first, I felt nervous. I couldn't check messages or take photos. I thought the day would be boring.
      const paragraph2 = storyWords.slice(32, 59); // But something strange happened. I looked around more. I saw a bird singing on a tree. I smiled at people on the street.
      const paragraph3 = storyWords.slice(59, 82); // At lunch, I talked more with my coworkers. I listened to music from the café, not from my phone.
      const paragraph4 = storyWords.slice(82); // When I got home, I didn't even miss my phone. I felt more relaxed. Maybe I should do this more often.
      
      return (
        <>
          <StoryParagraph>
            {paragraph1.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph2.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph3.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length + paragraph2.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph4.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length + paragraph2.length + paragraph3.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
        </>
      );
    } else if (vocabularyId === '6' && state.user?.selectedLanguage === 'de') {
      // Преобразуем плоский список слов в структурированный для отображения
      const storyWords = [...wordsList];
      
      // Разбиваем слова на абзацы, учитывая добавленные знаки препинания
      const paragraph1 = storyWords.slice(0, 49); // Sarah was preparing dinner when she heard a knock at the door. She wasn't expecting anyone. She wiped her hands and opened it. To her surprise, it was James — a friend she hadn't seen in five years.
      const paragraph2 = storyWords.slice(49, 86); // He looked a bit older, but his smile was the same. "I was passing through town and thought I'd say hello," he said.
      const paragraph3 = storyWords.slice(86);
      
      return (
        <>
          <StoryParagraph>
            {paragraph1.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph2.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph3.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length + paragraph2.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
        </>
      );
    } else if (vocabularyId === '6' && state.user?.selectedLanguage === 'ja') {
      // Преобразуем плоский список слов в структурированный для отображения
      const storyWords = [...wordsList];
      
      // Разбиваем слова на абзацы, учитывая добавленные знаки препинания
      const paragraph1 = storyWords.slice(0, 43); // Sarah was preparing dinner when she heard a knock at the door. She wasn't expecting anyone. She wiped her hands and opened it. To her surprise, it was James — a friend she hadn't seen in five years.
      const paragraph2 = storyWords.slice(43, 88); // He looked a bit older, but his smile was the same. "I was passing through town and thought I'd say hello," he said.
      const paragraph3 = storyWords.slice(88);
      
      return (
        <>
          <StoryParagraph>
            {paragraph1.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph2.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph3.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length + paragraph2.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
        </>
      );
    } else if (vocabularyId === '5' && state.user?.selectedLanguage === 'de') {
      // Преобразуем плоский список слов в структурированный для отображения
      const storyWords = [...wordsList];
      
      // Разбиваем слова на абзацы, учитывая добавленные знаки препинания
      const paragraph1 = storyWords.slice(0, 46); // Sarah was preparing dinner when she heard a knock at the door. She wasn't expecting anyone. She wiped her hands and opened it. To her surprise, it was James — a friend she hadn't seen in five years.
      const paragraph2 = storyWords.slice(46, 80); // He looked a bit older, but his smile was the same. "I was passing through town and thought I'd say hello," he said.
      const paragraph3 = storyWords.slice(80);
      
      return (
        <>
          <StoryParagraph>
            {paragraph1.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph2.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph3.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length + paragraph2.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
        </>
      );
    } else if (vocabularyId === '5' && state.user?.selectedLanguage === 'ja') {
      // Преобразуем плоский список слов в структурированный для отображения
      const storyWords = [...wordsList];
      
      // Разбиваем слова на абзацы, учитывая добавленные знаки препинания
      const paragraph1 = storyWords.slice(0, 38); // Sarah was preparing dinner when she heard a knock at the door. She wasn't expecting anyone. She wiped her hands and opened it. To her surprise, it was James — a friend she hadn't seen in five years.
      const paragraph2 = storyWords.slice(38, 77); // He looked a bit older, but his smile was the same. "I was passing through town and thought I'd say hello," he said.
      const paragraph3 = storyWords.slice(77);
      
      return (
        <>
          <StoryParagraph>
            {paragraph1.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph2.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph3.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length + paragraph2.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
        </>
      );
    } else if (vocabularyId === '5') {
      // Преобразуем плоский список слов в структурированный для отображения
      const storyWords = [...wordsList];
      
      // Разбиваем слова на абзацы, учитывая добавленные знаки препинания
      const paragraph1 = storyWords.slice(0, 43); // Sarah was preparing dinner when she heard a knock at the door. She wasn't expecting anyone. She wiped her hands and opened it. To her surprise, it was James — a friend she hadn't seen in five years.
      const paragraph2 = storyWords.slice(43, 72); // He looked a bit older, but his smile was the same. "I was passing through town and thought I'd say hello," he said.
      const paragraph3 = storyWords.slice(72, 99); // Sarah invited him in. They sat in the kitchen and talked for hours. They laughed about old memories and shared stories from their lives.
      const paragraph4 = storyWords.slice(99, 126); // James said he had just moved back to the city. "Maybe we could meet again sometime," he added.
      const paragraph5 = storyWords.slice(126); // Sarah smiled. "Of course. I'm really glad you came."// That night felt like the start of something new — and familiar at the same time.
      
      return (
        <>
          <StoryParagraph>
            {paragraph1.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph2.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph3.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length + paragraph2.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph4.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length + paragraph2.length + paragraph3.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph5.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length + paragraph2.length + paragraph3.length + paragraph4.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
        </>
      );
    } else if (vocabularyId === '6') {
      // Преобразуем плоский список слов в структурированный для отображения
      const storyWords = [...wordsList];
      
      // Разбиваем слова на абзацы, учитывая добавленные знаки препинания
      const paragraph1 = storyWords.slice(0, 35); // Climbing the mountain was harder than Mark expected. The wind was strong, and the path was narrow and steep. He carried a backpack with water, snacks, and a map.
      const paragraph2 = storyWords.slice(35, 81); // After an hour, he was already tired. His legs hurt, and his back felt heavy. He sat down to rest and thought about going back. But when he looked up, he saw a beautiful eagle flying in the sky.
      const paragraph3 = storyWords.slice(81, 115); // He stood up and kept climbing. Slowly, step by step, he reached the top. The view was amazing — green hills, blue sky, and clouds far below.
      const paragraph4 = storyWords.slice(115); // He took a deep breath of fresh air. He felt proud of himself. The climb was tough, but the feeling at the top made it all worth it.
      
      return (
        <>
          <StoryParagraph>
            {paragraph1.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph2.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph3.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length + paragraph2.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph4.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length + paragraph2.length + paragraph3.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
        </>
      );
    } else if (state.user?.selectedLanguage === 'de' && vocabularyId === '2') {
      // Преобразуем плоский список слов в структурированный для отображения
      const storyWords = [...wordsList];
      
      // Разбиваем немецкие слова на абзацы
      const paragraph1 = storyWords.slice(0, 6); // Paul kauft ein neues Handy.
      const paragraph2 = storyWords.slice(6, 15); // Es ist schwarz, groß und sehr modern.
      const paragraph3 = storyWords.slice(15, 21); // Er hat lange dafür gespart.
      const paragraph4 = storyWords.slice(21, 28); // Im Geschäft hilft ihm ein Verkäufer.
      const paragraph5 = storyWords.slice(28, 33); // Paul ist sehr aufgeregt.
      const paragraph6 = storyWords.slice(33,41); // Zu Hause macht er das Handy an.
      const paragraph7 = storyWords.slice(41, 48); // Er zeigt es seiner Schwester Lisa.
      const paragraph8 = storyWords.slice(48, 59); // Sie sagt: „Oh, das ist schön!"
      const paragraph9 = storyWords.slice(59, 71); // Paul macht viele Fotos und schreibt eine Nachricht an seinen Freund.
      const paragraph10 = storyWords.slice(71, 82); // Er sagt: „Mein neues Handy ist super!"
      const paragraph11 = storyWords.slice(82); // Am Abend schaut er Videos und hört Musik.
      
      return (
        <>
          <StoryParagraph>
            {paragraph1.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph2.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph3.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length + paragraph2.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph4.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length + paragraph2.length + paragraph3.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph5.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length + paragraph2.length + paragraph3.length + paragraph4.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph6.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length + paragraph2.length + paragraph3.length + paragraph4.length + paragraph5.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph7.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length + paragraph2.length + paragraph3.length + paragraph4.length + paragraph5.length + paragraph6.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph8.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length + paragraph2.length + paragraph3.length + paragraph4.length + paragraph5.length + paragraph6.length + paragraph7.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph9.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length + paragraph2.length + paragraph3.length + paragraph4.length + paragraph5.length + paragraph6.length + paragraph7.length + paragraph8.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph10.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length + paragraph2.length + paragraph3.length + paragraph4.length + paragraph5.length + paragraph6.length + paragraph7.length + paragraph8.length + paragraph9.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph11.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length + paragraph2.length + paragraph3.length + paragraph4.length + paragraph5.length + paragraph6.length + paragraph7.length + paragraph8.length + paragraph9.length + paragraph10.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
        </>
      );
    } else if (state.user?.selectedLanguage === 'ja' && vocabularyId === '2') {
      // Преобразуем плоский список слов в структурированный для отображения
      const storyWords = [...wordsList];
      
      // Разбиваем японские слова на абзацы
      const paragraph1 = storyWords.slice(0, 8); // わたし の いえ に ねこ が います。
      const paragraph2 = storyWords.slice(8, 13); // なまえ は ミケ です。
      const paragraph3 = storyWords.slice(13, 23); // ミケ は しろ と ちゃいろ の ねこ です。
      const paragraph4 = storyWords.slice(23, 31); // ミケ は ちいさい です が、げんき です。
      const paragraph5 = storyWords.slice(31, 36); // まいにち ミケ と あそびます。
      const paragraph6 = storyWords.slice(36, 42); // ひるね も いっしょ に します。
      const paragraph7 = storyWords.slice(42, 49); // ミケ は さかな が すき です。
      const paragraph8 = storyWords.slice(49, 56); // ときどき いす の うえ で ねます。
      const paragraph9 = storyWords.slice(56, 63); // ミケ は おもしろい おと を だします。
      const paragraph10 = storyWords.slice(63, 70); // わたし の かぞく も ミケ が すき です。
      const paragraph11 = storyWords.slice(70); // ミケ は わたし の ともだち です
      
      return (
        <>
          <StoryParagraph>
            {paragraph1.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph2.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph3.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length + paragraph2.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph4.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length + paragraph2.length + paragraph3.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph5.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length + paragraph2.length + paragraph3.length + paragraph4.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph6.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length + paragraph2.length + paragraph3.length + paragraph4.length + paragraph5.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph7.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length + paragraph2.length + paragraph3.length + paragraph4.length + paragraph5.length + paragraph6.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph8.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length + paragraph2.length + paragraph3.length + paragraph4.length + paragraph5.length + paragraph6.length + paragraph7.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph9.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length + paragraph2.length + paragraph3.length + paragraph4.length + paragraph5.length + paragraph6.length + paragraph7.length + paragraph8.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph10.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length + paragraph2.length + paragraph3.length + paragraph4.length + paragraph5.length + paragraph6.length + paragraph7.length + paragraph8.length + paragraph9.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
          
          <StoryParagraph>
            {paragraph11.map((word, index) => (
              <React.Fragment key={index}>
                {renderWord(word, index + paragraph1.length + paragraph2.length + paragraph3.length + paragraph4.length + paragraph5.length + paragraph6.length + paragraph7.length + paragraph8.length + paragraph9.length + paragraph10.length)}
              </React.Fragment>
            ))}
          </StoryParagraph>
        </>
      );
    }
    
    return <StoryParagraph>Содержимое урока в разработке.</StoryParagraph>;
  };
  
  return (
    <Container>
      <LessonHeader>
        <FlexContainer justify="space-between" align="center">
          <div>
            <Title>
              {state.user?.selectedLanguage === 'de' 
                ? t(`lessons.de.vocabulary_lesson${vocabularyId}`) 
                : state.user?.selectedLanguage === 'ja'
                ? t(`lessons.ja.vocabulary_lesson${vocabularyId}`)
                : state.user?.selectedLanguage === 'en' 
                  ? t(`lessons.vocabulary_lesson${vocabularyId}`)
                  : t(`lessons.lesson${vocabularyId}`)}
            </Title>
          </div>
          <div>
            <SecondaryButton onClick={toggleMultiSelectMode} style={{ marginRight: '10px' }}>
              {isMultiSelectMode ? t('lessons.cancel_selection') : t('lessons.select_words')}
            </SecondaryButton>
            <SecondaryButton onClick={handleBack}>
              {t('app.back')}
            </SecondaryButton>
          </div>
        </FlexContainer>
      </LessonHeader>
      
      <LessonContent>
        <Card>
          {isLoading ? (
            <p>Загрузка...</p>
          ) : (
            renderLessonContent()
          )}
        </Card>
      </LessonContent>
      
      {isMultiSelectMode && selectedWords.length > 0 && (
        <SelectionToolbar>
          <span>{selectedWords.length} {t('lessons.words_selected')}</span>
          <ActionButton onClick={() => applyStatusToSelected('new')}>
            {t('lessons.mark_as_new')}
          </ActionButton>
          <ActionButton onClick={() => applyStatusToSelected('learning')}>
            {t('lessons.mark_as_learning')}
          </ActionButton>
          <ActionButton onClick={() => applyStatusToSelected('learned')}>
            {t('lessons.mark_as_learned')}
          </ActionButton>
          <CancelButton onClick={() => {
            setIsMultiSelectMode(false);
            setSelectedWords([]);
          }}>
            {t('app.cancel')}
          </CancelButton>
        </SelectionToolbar>
      )}
      
      <ButtonContainer>
        <CompleteButton 
          completed={completed}
          onClick={handleCompleteLesson}
          title={completed ? t('lessons.lesson_completed') : t('lessons.markAsCompleted')}
        >
          {completed ? '✓' : '!'}
        </CompleteButton>
      </ButtonContainer>
    </Container>
  );
};

export default VocabularyLessonPage;
