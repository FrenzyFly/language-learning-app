import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import Layout from './components/layouts/Layout';
import PrivateRoute from './components/layouts/PrivateRoute';

// Страницы аутентификации
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import ResetPasswordPage from './pages/auth/ResetPasswordPage';

// Страницы приложения
import LanguageSelectionPage from './pages/language/LanguageSelectionPage';
import LessonsPage from './pages/lessons/LessonsPage';
import LessonDetailPage from './pages/lessons/LessonDetailPage';
import GrammarLessonPage from './pages/lessons/GrammarLessonPage';
import VocabularyLessonPage from './pages/lessons/VocabularyLessonPage';
import WordsPage from './pages/words/WordsPage';
import FlashcardsPage from './pages/words/FlashcardsPage';
import ProfilePage from './pages/ProfilePage';
import EditProfilePage from './pages/EditProfilePage';
import StatsPage from './pages/StatsPage';

const App: React.FC = () => {
  return (
    <Router>
      <AuthProvider>
        <ThemeProvider>
          <LanguageProvider>
            <Layout>
              <Routes>
                {/* Публичные маршруты */}
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/reset-password" element={<ResetPasswordPage />} />
                
                {/* Защищенные маршруты */}
                <Route element={<PrivateRoute />}>
                  <Route path="/languages" element={<LanguageSelectionPage />} />
                  <Route path="/lessons" element={<LessonsPage />} />
                  <Route path="/lessons/:lessonId" element={<LessonDetailPage />} />
                  <Route path="/lessons/grammar/:grammarId" element={<GrammarLessonPage />} />
                  <Route path="/lessons/vocabulary/:vocabularyId" element={<VocabularyLessonPage />} />
                  <Route path="/words" element={<WordsPage />} />
                  <Route path="/flashcards" element={<FlashcardsPage />} />
                  <Route path="/profile" element={<ProfilePage />} />
                  <Route path="/profile/edit" element={<EditProfilePage />} />
                  <Route path="/stats" element={<StatsPage />} />
                </Route>
                
                {/* Перенаправления */}
                <Route path="/" element={<Navigate to="/languages" />} />
                <Route path="*" element={<Navigate to="/languages" />} />
              </Routes>
            </Layout>
          </LanguageProvider>
        </ThemeProvider>
      </AuthProvider>
    </Router>
  );
};

export default App;
