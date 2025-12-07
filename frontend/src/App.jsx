import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Header } from './components/layout';
import LandingPage from './components/LandingPage';
import NotificationList from './components/NotificationList';
import AccidentForm from './components/AccidentForm';
import ExplanationWizard from './components/ExplanationWizard';

export default function AccidentFormApp() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/notifications" element={<NotificationList />} />
        <Route path="/notifications/:id" element={<AccidentForm />} />
        <Route path="/notifications/:id/explanations" element={<ExplanationWizard />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}