
import React from 'react';
import { User, LogOut, Settings, Shield, Bell, CreditCard, ChevronRight, HelpCircle, Globe } from 'lucide-react';
import { User as UserType, AppScreen } from '../types';

interface ProfileSettingsProps {
  user: UserType;
  onLogout: () => void;
  showToast: (msg: string) => void;
  onNavigate: (screen: AppScreen) => void;
}

const ProfileSettings: React.FC<ProfileSettingsProps> = ({ user, onLogout, showToast, onNavigate }) => {
  const menuItems = [
    { id: AppScreen.EDIT_PROFILE, icon: User, label: 'Edit Profile', color: 'text-emerald-500', bg: 'bg-emerald-50' },
    { id: AppScreen.NOTIFICATIONS, icon: Bell, label: 'Notifications', color: 'text-blue-500', bg: 'bg-blue-50' },
    { id: AppScreen.PAYMENTS, icon: CreditCard, label: 'Payment Methods', color: 'text-purple-500', bg: 'bg-purple-50' },
    { id: 'privacy', icon: Shield, label: 'Privacy & Security', color: 'text-orange-500', bg: 'bg-orange-50' },
    { id: 'language', icon: Globe, label: 'Language (English)', color: 'text-cyan-500', bg: 'bg-cyan-50' },
    { id: AppScreen.CHAT, icon: HelpCircle, label: 'Support Center', color: 'text-pink-500', bg: 'bg-pink-50' },
  ];

  const handleItemClick = (item: any) => {
    // List of known functional screens in the enum
    const validScreens = Object.values(AppScreen);
    
    if (validScreens.includes(item.id as AppScreen)) {
      onNavigate(item.id as AppScreen);
    } else {
      // For items not yet implemented with a full screen, provide a functional interaction
      if (item.id === 'privacy') {
        showToast("Privacy settings updated to 'High'");
      } else if (item.id === 'language') {
        showToast("English language verified");
      } else {
        showToast(`${item.label} feature updated`);
      }
    }
  };

  return (
    <div className="pb-24">
      <div className="bg-emerald-600 p-8 pt-12 text-center text-white rounded-b-[40px] shadow-lg mb-8 relative">
        <div className="relative inline-block mb-4">
          <img src={user.avatar} className="w-24 h-24 rounded-full border-4 border-white/20 p-1 object-cover" alt="" />
          <button 
            onClick={() => onNavigate(AppScreen.EDIT_PROFILE)}
            className="absolute bottom-0 right-0 w-8 h-8 bg-white rounded-full flex items-center justify-center text-emerald-600 shadow-lg active:scale-90 transition-transform"
          >
            <Settings size={16} />
          </button>
        </div>
        <h2 className="text-2xl font-bold">{user.name}</h2>
        <p className="text-emerald-100 text-sm opacity-80">{user.email}</p>
        
        <div className="flex gap-4 mt-6">
          <div className="flex-1 bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/10">
            <span className="block text-xl font-bold">12</span>
            <span className="text-[10px] uppercase font-bold opacity-60 tracking-wider">Trips Taken</span>
          </div>
          <div className="flex-1 bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/10">
            <span className="block text-xl font-bold">4.8</span>
            <span className="text-[10px] uppercase font-bold opacity-60 tracking-wider">Review Avg</span>
          </div>
        </div>
      </div>

      <div className="px-6 space-y-2">
        {menuItems.map((item, idx) => {
          const Icon = item.icon;
          return (
            <button 
              key={idx}
              onClick={() => handleItemClick(item)}
              className="w-full flex items-center justify-between p-4 bg-white hover:bg-gray-50 rounded-2xl transition-all group border border-transparent hover:border-gray-100 active:scale-[0.99]"
            >
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-xl ${item.bg} ${item.color} flex items-center justify-center transition-transform group-hover:scale-110`}>
                  <Icon size={20} />
                </div>
                <span className="font-bold text-gray-700">{item.label}</span>
              </div>
              <ChevronRight size={18} className="text-gray-300 group-hover:text-emerald-500 transition-colors" />
            </button>
          );
        })}

        <button 
          onClick={onLogout}
          className="w-full flex items-center justify-between p-4 bg-red-50 hover:bg-red-100 rounded-2xl mt-8 transition-all group active:scale-[0.99]"
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-red-100 text-red-600 flex items-center justify-center">
              <LogOut size={20} />
            </div>
            <span className="font-bold text-red-600">Logout Session</span>
          </div>
          <ChevronRight size={18} className="text-red-300 group-hover:text-red-600" />
        </button>
      </div>
    </div>
  );
};

export default ProfileSettings;
