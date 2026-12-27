/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AppShell } from './components/AppShell';
import { ErrorBoundary } from './components/ErrorBoundary';
import { AppProvider, useApp } from './contexts/AppContext';
import { AudioProvider } from './contexts/AudioContext';
import { AuthProvider } from './contexts/AuthContext';
import { AiReaderPage } from './pages/AiReaderPage';
import { AuthPage } from './pages/AuthPage';
import { EmergencyHelpPage } from './pages/EmergencyHelpPage';
import { FeedbackPage } from './pages/FeedbackPage';
import { HomePage } from './pages/HomePage';
import { LinkCheckerPage } from './pages/LinkCheckerPage';
import { ProfilePage } from './pages/ProfilePage';
import { ResetPasswordPage } from './pages/ResetPasswordPage';
import { SafetyLessonsPage } from './pages/SafetyLessonsPage';
import { SafetyQuizPage } from './pages/SafetyQuizPage';
import { ScamPracticePage } from './pages/ScamPracticePage';
import { ScamTypesPage } from './pages/ScamTypesPage';
import { SeniorModePage } from './pages/SeniorModePage';

function CyberShieldRouter() {
  const { page } = useApp();

  switch (page) {
    case 'home':
      return <HomePage />;
    case 'scam-types':
      return <ScamTypesPage />;
    case 'lessons':
      return <SafetyLessonsPage />;
    case 'practice':
      return <ScamPracticePage />;
    case 'quiz':
      return <SafetyQuizPage />;
    case 'senior-mode':
      return <SeniorModePage />;
    case 'emergency':
      return <EmergencyHelpPage />;
    case 'feedback':
      return <FeedbackPage />;
    case 'ai-reader':
      return <AiReaderPage />;
    case 'link-checker':
      return <LinkCheckerPage />;
    case 'auth':
      return <AuthPage />;
    case 'profile':
      return <ProfilePage />;
    case 'reset-password':
      return <ResetPasswordPage />;
    default:
      return <HomePage />;
  }
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <AuthProvider>
          <AudioProvider>
            <AppShell>
              <CyberShieldRouter />
            </AppShell>
          </AudioProvider>
        </AuthProvider>
      </AppProvider>
    </ErrorBoundary>
  );
}
