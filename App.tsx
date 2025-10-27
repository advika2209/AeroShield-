
import React, { useState } from 'react';
import type { View } from './types';
import BottomNav from './components/BottomNav';
import Dashboard from './components/Dashboard';
import VendorNetwork from './components/VendorNetwork';
import PassengerDataVault from './components/PassengerDataVault';
import DefenseCenter from './components/DefenseCenter';
import Reports from './components/Reports';
import Alerts from './components/Alerts';
import Training from './components/Training';
import ThreatIntel from './components/ThreatIntel';
import { BellIcon, PlusIcon } from './components/icons';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>('dashboard');

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />;
      case 'vendors':
        return <VendorNetwork />;
      case 'data':
        return <PassengerDataVault />;
      case 'defense':
        return <DefenseCenter />;
      case 'reports':
        return <Reports />;
      case 'alerts':
        return <Alerts />;
      case 'training':
        return <Training />;
      case 'intel':
        return <ThreatIntel />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-green-400 font-sans flex flex-col">
      <header className="bg-gray-900/50 backdrop-blur-sm p-4 border-b border-green-500/20 flex justify-between items-center sticky top-0 z-10">
        <div>
          <h1 className="text-2xl font-bold text-glow">AeroShield</h1>
          <p className="text-xs text-green-500">Digital Aviation Command Center</p>
        </div>
        <button className="relative p-2 rounded-full hover:bg-green-500/10 transition-colors">
          <BellIcon className="w-6 h-6" />
          <span className="absolute top-1 right-1 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-gray-900"></span>
        </button>
      </header>

      <main className="flex-grow p-4 md:p-6 pb-24 overflow-y-auto">
        {renderView()}
      </main>

      <div className="fixed bottom-20 right-4 z-20">
        <button className="w-14 h-14 bg-green-500 text-gray-900 rounded-full flex items-center justify-center shadow-lg neon-glow hover:bg-green-400 transition-all transform hover:scale-110">
          <PlusIcon className="w-8 h-8" />
        </button>
      </div>

      <BottomNav activeView={activeView} setActiveView={setActiveView} />
    </div>
  );
};

export default App;
