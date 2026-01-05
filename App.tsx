
import React, { useState, useCallback } from 'react';
import { MarketingHeader } from './components/MarketingHeader';
import { HomePage } from './components/HomePage';
import { LoginPage } from './components/LoginPage';
import { SignUpPage } from './components/SignUpPage';
import { FeaturesPage } from './components/FeaturesPage';
import { PricingPage } from './components/PricingPage';
import { MainAppView } from './components/MainAppView';
import { Page } from './types';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const navigateTo = (page: Page) => {
    setCurrentPage(page);
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
    setCurrentPage('app');
  };
  
  const handleSignUp = () => {
    setIsLoggedIn(true);
    setCurrentPage('app');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentPage('login');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage navigateTo={navigateTo} />;
      case 'features':
        return <FeaturesPage />;
      case 'pricing':
        return <PricingPage />;
      case 'login':
        return <LoginPage onLogin={handleLogin} navigateTo={navigateTo} />;
      case 'signup':
        return <SignUpPage onSignUp={handleSignUp} navigateTo={navigateTo} />;
      case 'app':
        // The main application is only accessible if logged in
        return isLoggedIn ? <MainAppView onLogout={handleLogout} /> : <LoginPage onLogin={handleLogin} navigateTo={navigateTo} />;
      default:
        return <HomePage navigateTo={navigateTo} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 flex flex-col">
      {!isLoggedIn && <MarketingHeader navigateTo={navigateTo} currentPage={currentPage} />}
      <main className="flex-grow">
        {renderPage()}
      </main>
      {!isLoggedIn && (
         <footer className="text-center p-4 text-xs text-slate-500">
            <p>Orbit &copy; {new Date().getFullYear()}. Make decisions with clarity.</p>
        </footer>
      )}
    </div>
  );
};

export default App;
