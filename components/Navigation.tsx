
import React from 'react';
import { Home, Compass, Calendar, Heart, User } from 'lucide-react';
import { AppScreen } from '../types';

interface NavigationProps {
  currentScreen: AppScreen;
  setScreen: (screen: AppScreen) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentScreen, setScreen }) => {
  const tabs = [
    { id: AppScreen.HOME, icon: Home, label: 'Home' },
    { id: AppScreen.BROWSE, icon: Compass, label: 'Explore' },
    { id: AppScreen.MY_BOOKINGS, icon: Calendar, label: 'Bookings' },
    { id: 'favorites', icon: Heart, label: 'Favorites' },
    { id: AppScreen.PROFILE_SETTINGS, icon: User, label: 'Profile' }
  ];

  return (
    <nav className="bg-white border-t border-gray-100 px-4 py-3 pb-8 flex justify-between items-center shadow-[0_-1px_10px_rgba(0,0,0,0.02)] z-50 flex-shrink-0">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = currentScreen === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => typeof tab.id === 'string' && tab.id === 'favorites' ? null : setScreen(tab.id as AppScreen)}
            className={`flex flex-col items-center gap-1 transition-all active:scale-90 ${
              isActive ? 'text-[#D4A373]' : 'text-gray-400'
            }`}
          >
            <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
            <span className="text-[10px] font-medium">
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};

export default Navigation;
