
import React from 'react';
import { ICONS } from '../constants';
import { Screen } from '../types';

interface BottomNavProps {
  activeScreen: Screen;
  onNavigate: (screen: Screen) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeScreen, onNavigate }) => {
  const tabs = [
    { id: Screen.HOME, label: 'Home', labelBn: 'হোম', icon: ICONS.Home },
    { id: Screen.CONTRIBUTE, label: 'Contribute', labelBn: 'যুক্ত করুন', icon: ICONS.Contribute },
    { id: Screen.SAVED, label: 'Saved', labelBn: 'সংরক্ষিত', icon: ICONS.Saved },
    { id: Screen.PROFILE, label: 'Profile', labelBn: 'প্রোফাইল', icon: ICONS.Profile },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 flex justify-around items-center px-4 py-2 pb-6 shadow-[0_-4px_10px_rgba(0,0,0,0.05)] z-50">
      {tabs.map((tab) => {
        const isActive = activeScreen === tab.id;
        const Icon = tab.icon;
        return (
          <button
            key={tab.id}
            onClick={() => onNavigate(tab.id)}
            className={`flex flex-col items-center gap-1 transition-colors ${isActive ? 'text-blue-600' : 'text-gray-400'}`}
          >
            <div className={`p-1 rounded-full ${isActive ? 'bg-blue-50' : ''}`}>
              <Icon className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-medium leading-none">{tab.labelBn}</span>
          </button>
        );
      })}
    </nav>
  );
};

export default BottomNav;
