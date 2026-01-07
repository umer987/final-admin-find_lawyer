import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HomePage } from './pages/HomePage';
import { AskQuestionPage } from './pages/AskQuestionPage';
import { FindLawyersPage } from './pages/FindLawyersPage';
import { LegalTopicsPage } from './pages/LegalTopicsPage';
import { SearchPage } from './pages/SearchPage';
import { AboutPage } from './pages/AboutPage';
import { HowItWorksPage } from './pages/HowItWorksPage';
import { ContactPage } from './pages/ContactPage';
import { SignInPage } from './pages/SignInPage';
import { SignUpPage } from './pages/SignUpPage';
import { AdminPanelPage } from './pages/AdminPanelPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const handleLogout = () => {
    setCurrentPage('home');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'ask':
        return <AskQuestionPage />;
      case 'find-lawyers':
        return <FindLawyersPage />;
      case 'topics':
        return <LegalTopicsPage />;
      case 'search':
        return <SearchPage />;
      case 'about':
        return <AboutPage />;
      case 'how-it-works':
        return <HowItWorksPage />;
      case 'contact':
        return <ContactPage />;
      case 'signin':
        return <SignInPage onNavigate={setCurrentPage} />;
      case 'signup':
        return <SignUpPage onNavigate={setCurrentPage} />;
      case 'admin':
        return <AdminPanelPage onLogout={handleLogout} />;
      default:
        return <HomePage />;
    }
  };

  // Admin panel doesn't need the regular navbar
  if (currentPage === 'admin') {
    return <AdminPanelPage onLogout={handleLogout} />;
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />
      {renderPage()}
    </div>
  );
}