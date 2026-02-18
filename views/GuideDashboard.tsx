
import React from 'react';
import { LayoutDashboard, Users, Calendar, TrendingUp, Star, ChevronRight, Bell } from 'lucide-react';
import { User, Trip } from '../types';
import { MOCK_TRIPS } from '../constants';

interface GuideDashboardProps {
  guide: User;
  showToast: (msg: string) => void;
}

const GuideDashboard: React.FC<GuideDashboardProps> = ({ guide, showToast }) => {
  const guideTrips = MOCK_TRIPS.filter(t => t.guideId === guide.id);
  
  const stats = [
    { label: 'Active Trips', value: guideTrips.length.toString(), icon: Calendar, color: 'text-blue-500', bg: 'bg-blue-50' },
    { label: 'Total Clients', value: '342', icon: Users, color: 'text-emerald-500', bg: 'bg-emerald-50' },
    { label: 'Avg Rating', value: guide.rating?.toString() || '4.9', icon: Star, color: 'text-orange-500', bg: 'bg-orange-50' },
    { label: 'Earnings', value: '$1,240', icon: TrendingUp, color: 'text-purple-500', bg: 'bg-purple-50' },
  ];

  return (
    <div className="pb-24 bg-gray-50 min-h-screen">
      <div className="p-6 bg-white flex items-center justify-between border-b border-gray-100 sticky top-0 z-10">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Guide Panel</h2>
          <p className="text-xs text-gray-500 mt-1">Good morning, {guide.name.split(' ')[0]}</p>
        </div>
        <button 
          onClick={() => showToast("You have 3 new messages")}
          className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 relative active:scale-90 transition-transform"
        >
          <Bell size={20} />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
      </div>

      <div className="p-6 grid grid-cols-2 gap-4">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="bg-white p-4 rounded-3xl border border-gray-100 shadow-sm cursor-pointer hover:shadow-md transition-shadow active:scale-95">
              <div className={`w-10 h-10 rounded-2xl ${stat.bg} ${stat.color} flex items-center justify-center mb-3`}>
                <Icon size={20} />
              </div>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{stat.label}</p>
            </div>
          );
        })}
      </div>

      <div className="px-6 space-y-6">
        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-gray-900">Current Trip Management</h3>
            <button onClick={() => showToast("Full schedule loading...")} className="text-xs font-bold text-emerald-600 hover:underline">See Schedule</button>
          </div>
          
          <div className="space-y-3">
            {guideTrips.map(trip => (
              <div 
                key={trip.id} 
                onClick={() => showToast(`Opening management for ${trip.title}`)}
                className="bg-white p-4 rounded-3xl border border-gray-100 flex gap-4 items-center cursor-pointer hover:border-emerald-200 transition-colors active:scale-[0.98]"
              >
                <img src={trip.images[0]} className="w-16 h-16 rounded-2xl object-cover shadow-sm" alt="" />
                <div className="flex-1">
                  <h4 className="font-bold text-sm text-gray-900">{trip.title}</h4>
                  <div className="flex items-center gap-1.5 text-[10px] text-gray-400 mt-1">
                    <Calendar size={10} />
                    <span>Next: Dec 15, 2024</span>
                  </div>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-emerald-50 text-emerald-600 text-[10px] font-bold rounded">Active</span>
                    <span className="text-[10px] text-gray-400">8 Participants</span>
                  </div>
                </div>
                <ChevronRight size={18} className="text-gray-300" />
              </div>
            ))}
          </div>
        </div>

        <div className="bg-emerald-600 rounded-3xl p-6 text-white shadow-xl shadow-emerald-100 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-12 -mt-12 blur-2xl"></div>
          <h4 className="font-bold mb-1 relative z-10">Guide Tips</h4>
          <p className="text-xs opacity-90 leading-relaxed mb-4 relative z-10">
            Travelers are looking for Sahara trips this month. Consider updating your Tassili tour availability.
          </p>
          <button 
            onClick={() => showToast("Calendar updated successfully!", 'success')}
            className="w-full py-3 bg-white/20 backdrop-blur-md border border-white/30 rounded-xl text-xs font-bold hover:bg-white/30 active:scale-95 transition-all"
          >
            Update Availability
          </button>
        </div>
      </div>
    </div>
  );
};

export default GuideDashboard;
