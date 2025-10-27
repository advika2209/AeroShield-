
import React from 'react';
import type { View, NavItem } from '../types';
import { ShieldIcon, LinkIcon, UserShieldIcon, CogIcon, ChartBarIcon, ChatBubbleIcon, BrainIcon, SearchIcon } from './icons';

const navItems: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: ShieldIcon },
  { id: 'vendors', label: 'Vendors', icon: LinkIcon },
  { id: 'data', label: 'Data', icon: UserShieldIcon },
  { id: 'defense', label: 'Defense', icon: CogIcon },
  { id: 'reports', label: 'Reports', icon: ChartBarIcon },
  { id: 'alerts', label: 'Alerts', icon: ChatBubbleIcon },
  { id: 'training', label: 'Training', icon: BrainIcon },
  { id: 'intel', label: 'Intel', icon: SearchIcon },
];

interface BottomNavProps {
  activeView: View;
  setActiveView: (view: View) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeView, setActiveView }) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-gray-900/50 backdrop-blur-sm border-t border-green-500/20 z-10">
      <div className="flex justify-around items-center h-16 max-w-5xl mx-auto px-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveView(item.id)}
            className={`flex flex-col items-center justify-center w-16 h-16 rounded-lg transition-colors duration-200 ${
              activeView === item.id
                ? 'text-green-400 bg-green-500/10'
                : 'text-gray-400 hover:text-green-400 hover:bg-green-500/5'
            }`}
          >
            <item.icon className="w-6 h-6 mb-1" />
            <span className="text-xs tracking-wider">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;
