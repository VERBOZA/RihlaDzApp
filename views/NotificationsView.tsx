
import React from 'react';
import { ChevronLeft, Bell, CheckCircle2, Star, Calendar } from 'lucide-react';

interface NotificationsViewProps {
  onBack: () => void;
}

const NotificationsView: React.FC<NotificationsViewProps> = ({ onBack }) => {
  const notifications = [
    { id: 1, title: 'Trip Confirmed!', text: 'Your trip to Constantine has been successfully booked.', time: '2h ago', icon: CheckCircle2, color: 'text-emerald-500', bg: 'bg-emerald-50' },
    { id: 2, title: 'New Review', text: 'Karim left you a 5-star review for your Sahara trip.', time: '1d ago', icon: Star, color: 'text-orange-500', bg: 'bg-orange-50' },
    { id: 3, title: 'Upcoming Trip', text: 'Reminder: Your Sahara Starry Nights trip starts in 3 days.', time: '3d ago', icon: Calendar, color: 'text-blue-500', bg: 'bg-blue-50' },
  ];

  return (
    <div className="h-full bg-white flex flex-col">
      <div className="p-6 bg-white flex items-center gap-4 border-b border-gray-50 sticky top-0 z-10">
        <button onClick={onBack} className="p-2 -ml-2 text-gray-400">
          <ChevronLeft size={24} />
        </button>
        <h2 className="text-xl font-bold text-gray-900">Notifications</h2>
      </div>

      <div className="flex-1 p-6 space-y-4 overflow-y-auto no-scrollbar">
        {notifications.map(n => {
          const Icon = n.icon;
          return (
            <div key={n.id} className="flex gap-4 p-5 rounded-3xl border border-gray-50 hover:bg-gray-50 transition-colors cursor-pointer group">
              <div className={`w-12 h-12 rounded-2xl flex-shrink-0 flex items-center justify-center ${n.bg} ${n.color} group-hover:scale-110 transition-transform`}>
                <Icon size={24} />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="font-bold text-sm text-gray-900">{n.title}</h4>
                  <span className="text-[10px] text-gray-400 font-bold uppercase">{n.time}</span>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed">{n.text}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default NotificationsView;
