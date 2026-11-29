import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage';
import { LearnHubPage } from './pages/LearnHubPage';
import { FirstAidPage } from './pages/FirstAidPage';
import { BloodDonationPage } from './pages/BloodDonationPage';
import { MentalHealthPage } from './pages/MentalHealthPage';
import { DisasterPreparednessPage } from './pages/DisasterPreparednessPage';
import { MissionsPage } from './pages/MissionsPage';
import { QuizPage } from './pages/QuizPage';
import { ChallengePage } from './pages/ChallengePage';
import { AboutPage } from './pages/AboutPage';
import { NotFoundPage } from './pages/NotFoundPage';

export const App: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        {/* Core Pages */}
        <Route index element={<HomePage />} />
        <Route path="learn" element={<LearnHubPage />} />
        <Route path="learn/first-aid" element={<FirstAidPage />} />
        <Route path="learn/blood-donation" element={<BloodDonationPage />} />
        <Route path="learn/mental-health" element={<MentalHealthPage />} />
        <Route path="learn/disaster-preparedness" element={<DisasterPreparednessPage />} />
        <Route path="missions" element={<MissionsPage />} />
        <Route path="quiz" element={<QuizPage />} />
        <Route path="challenge" element={<ChallengePage />} />
        <Route path="about" element={<AboutPage />} />

        {/* 404 Fallback */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
};

export default App;
