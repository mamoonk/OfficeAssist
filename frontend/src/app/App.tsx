import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { useAuth } from '../features/auth/AuthContext';
import { LandingPage } from '../features/dashboard/LandingPage';
import { LoginPage } from '../features/auth/LoginPage';
import { RegisterPage } from '../features/auth/RegisterPage';
import { DashboardPage } from '../features/dashboard/DashboardPage';
import { CoursesPage } from '../features/courses/CoursesPage';
import { CourseDetailPage } from '../features/courses/CourseDetailPage';
import { LessonPage } from '../features/lessons/LessonPage';
import { PracticePage } from '../features/quizzes/PracticePage';
import { QuizTakePage } from '../features/quizzes/QuizTakePage';
import { QuizResultPage } from '../features/quizzes/QuizResultPage';
import { FlashcardsPage } from '../features/flashcards/FlashcardsPage';
import { ProgressPage } from '../features/progress/ProgressPage';
import { SimulationsPage } from '../features/simulations/SimulationsPage';
import { SimulationDetailPage } from '../features/simulations/SimulationDetailPage';
import { ProfilePage } from '../features/auth/ProfilePage';
import { SimplePage } from '../components/SimplePage';

function Protected({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="container page"><p className="muted">Loading...</p></div>;
  if (!user) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/courses/:slug" element={<CourseDetailPage />} />
        <Route path="/lessons/:lessonId" element={<LessonPage />} />

        <Route path="/dashboard" element={<Protected><DashboardPage /></Protected>} />
        <Route path="/practice" element={<Protected><PracticePage /></Protected>} />
        <Route path="/quiz/:attemptId" element={<Protected><QuizTakePage /></Protected>} />
        <Route path="/quiz/:attemptId/results" element={<Protected><QuizResultPage /></Protected>} />
        <Route path="/flashcards" element={<Protected><FlashcardsPage /></Protected>} />
        <Route path="/progress" element={<Protected><ProgressPage /></Protected>} />
        <Route path="/simulations" element={<Protected><SimulationsPage /></Protected>} />
        <Route path="/simulations/:simulationId" element={<Protected><SimulationDetailPage /></Protected>} />
        <Route path="/profile" element={<Protected><ProfilePage /></Protected>} />

        <Route path="/privacy" element={<SimplePage title="Privacy" eyebrow="Policy"><p>MedOffice Academy is designed for educational use. This demo stores account and learning progress data you provide (name, email, lesson progress, quiz attempts, flashcard reviews). Do not enter real patient information into any practice activity. Passwords are hashed before storage.</p><p>For a production launch, publish a full privacy notice describing data retention, deletion/export processes, hosting providers, cookies, and contact details.</p></SimplePage>} />
        <Route path="/terms" element={<SimplePage title="Terms & Educational Disclaimer" eyebrow="Terms"><p>MedOffice Academy provides educational content for medical office administrative learning. It is not medical advice, legal advice, billing compliance advice, or an official certification authority.</p><p>Practice scenarios use fictional data only. Certification names are used for informational purposes; exam alignment must be verified against current official documentation before relying on it for exam preparation.</p></SimplePage>} />
        <Route path="*" element={<SimplePage title="Page not found" eyebrow="404"><p>The page you requested could not be found.</p></SimplePage>} />
      </Route>
    </Routes>
  );
}
