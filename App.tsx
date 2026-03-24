
import React, { useState } from 'react';
import { View, User } from './types';
import Navigation from './components/Navigation';
import Auth from './components/Auth';
import Home from './pages/Home';
import Explore from './pages/Explore';
import Translate from './pages/Translate';
import Profile from './pages/Profile';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<View>('home');

  const handleLogin = (name: string, email: string) => {
    setUser({ name, email, isAuthenticated: true });
    setCurrentView('home');
  };

  const handleLogout = () => {
    setUser(null);
  };

  if (!user) {
    return <Auth onLogin={handleLogin} />;
  }

  const renderView = () => {
    switch (currentView) {
      case 'home': return <Home />;
      case 'explore': return <Explore />;
      case 'translate': return <Translate />;
      case 'profile': return <Profile user={user} onLogout={handleLogout} />;
      default: return <Home />;
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 max-w-md mx-auto relative shadow-2xl overflow-hidden flex flex-col">
      <div className="flex-1 overflow-y-auto overflow-x-hidden">
        {renderView()}
      </div>
      <Navigation currentView={currentView} setView={setCurrentView} />
      
      {/* Visual background elements */}
      <div className="fixed -top-24 -left-24 w-64 h-64 bg-orange-400/5 rounded-full blur-3xl pointer-events-none -z-10"></div>
      <div className="fixed -bottom-24 -right-24 w-64 h-64 bg-stone-400/10 rounded-full blur-3xl pointer-events-none -z-10"></div>
    </div>
  );
};

export default App;
