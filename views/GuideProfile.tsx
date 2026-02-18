
import React, { useState } from 'react';
import { ChevronLeft, Star, MapPin, MessageSquare, ShieldCheck, Trophy, Mail, Phone, Calendar as CalendarIcon, ChevronRight } from 'lucide-react';
import { MOCK_USERS, MOCK_TRIPS, MOCK_REVIEWS } from '../constants';

interface GuideProfileProps {
  guideId: string;
  onBack: () => void;
  onStartChat: () => void;
  showToast?: (msg: string, type?: 'success' | 'info') => void;
}

const GuideProfile: React.FC<GuideProfileProps> = ({ guideId, onBack, onStartChat, showToast }) => {
  const guide = MOCK_USERS.find(u => u.id === guideId);
  const guideTrips = MOCK_TRIPS.filter(t => t.guideId === guideId);

  // Calendar State
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const currentMonth = "December";
  const daysInMonth = 31;
  
  // Mocking availability (true = available, false = booked)
  const availabilityMap = [
    true, true, false, true, true, false, true, 
    true, true, true, false, true, true, true, 
    false, true, true, true, true, false, true, 
    true, true, false, true, true, true, true, 
    true, false, true
  ];

  if (!guide) return null;

  const handleRequestDate = () => {
    if (selectedDay === null) {
      showToast?.("Please select a date first", "info");
      return;
    }
    showToast?.(`Request sent for ${currentMonth} ${selectedDay}!`, "success");
    // Optionally trigger chat
    setTimeout(() => onStartChat(), 1000);
  };

  return (
    <div className="pb-24">
      <div className="p-6 flex items-center justify-between sticky top-0 bg-white/80 backdrop-blur-md z-10 border-b border-gray-50">
        <button onClick={onBack} className="p-2 -ml-2 text-gray-400">
          <ChevronLeft size={24} />
        </button>
        <h2 className="text-lg font-bold text-gray-900">Guide Profile</h2>
        <button onClick={onStartChat} className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center text-gray-600 hover:bg-emerald-50 hover:text-emerald-600 transition-colors shadow-sm">
          <MessageSquare size={18} />
        </button>
      </div>

      <div className="p-8 text-center border-b border-gray-50">
        <div className="relative inline-block mb-4">
          <img src={guide.avatar} className="w-28 h-28 rounded-[40px] object-cover border-4 border-emerald-50" alt="" />
          <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-emerald-500 text-white rounded-full flex items-center justify-center border-2 border-white">
            <ShieldCheck size={18} />
          </div>
        </div>
        <h3 className="text-2xl font-bold text-gray-900">{guide.name}</h3>
        <div className="flex items-center justify-center gap-1 text-gray-400 text-sm mb-6">
          <MapPin size={14} className="text-emerald-500" />
          <span>{guide.location}, Algeria</span>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="p-3 bg-gray-50 rounded-2xl">
            <span className="block text-lg font-bold text-gray-900">{guide.rating}</span>
            <span className="text-[10px] text-gray-400 uppercase font-bold">Rating</span>
          </div>
          <div className="p-3 bg-gray-50 rounded-2xl">
            <span className="block text-lg font-bold text-gray-900">{guideTrips.length}</span>
            <span className="text-[10px] text-gray-400 uppercase font-bold">Trips</span>
          </div>
          <div className="p-3 bg-gray-50 rounded-2xl">
            <span className="block text-lg font-bold text-gray-900">5yr</span>
            <span className="text-[10px] text-gray-400 uppercase font-bold">Exp</span>
          </div>
        </div>
      </div>

      <div className="p-8">
        <button 
          onClick={onStartChat}
          className="w-full bg-emerald-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-emerald-50 flex items-center justify-center gap-2 mb-8 active:scale-95 transition-all"
        >
          <MessageSquare size={18} /> Send Message
        </button>

        <h4 className="text-lg font-bold text-gray-900 mb-4">Biography</h4>
        <p className="text-gray-500 text-sm leading-relaxed mb-8">
          {guide.bio || "Experience the authentic beauty of Algeria with a local expert. I specialize in off-road Sahara expeditions and cultural heritage tours."}
        </p>

        {/* Availability Calendar Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-lg font-bold text-gray-900">Availability</h4>
            <div className="flex items-center gap-2 text-emerald-600 text-xs font-bold">
              <CalendarIcon size={14} />
              <span>{currentMonth} 2024</span>
            </div>
          </div>
          
          <div className="bg-gray-50 border border-gray-100 rounded-[32px] p-6 shadow-sm">
            <div className="grid grid-cols-7 gap-2 mb-4">
              {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, i) => (
                <div key={i} className="text-center text-[10px] font-black text-gray-300 uppercase tracking-widest">{day}</div>
              ))}
              {Array.from({ length: daysInMonth }).map((_, i) => {
                const day = i + 1;
                const isAvailable = availabilityMap[i];
                const isSelected = selectedDay === day;
                
                return (
                  <button
                    key={i}
                    disabled={!isAvailable}
                    onClick={() => setSelectedDay(day)}
                    className={`
                      aspect-square rounded-xl text-xs font-bold transition-all relative
                      ${!isAvailable ? 'text-gray-200 cursor-not-allowed' : ''}
                      ${isAvailable && !isSelected ? 'bg-white text-gray-600 hover:bg-emerald-50 hover:text-emerald-600 shadow-sm' : ''}
                      ${isSelected ? 'bg-emerald-600 text-white shadow-md shadow-emerald-100 scale-110 z-10' : ''}
                    `}
                  >
                    {day}
                    {isAvailable && !isSelected && (
                      <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-emerald-400 rounded-full opacity-60"></span>
                    )}
                  </button>
                );
              })}
            </div>
            
            <div className="flex items-center justify-between pt-4 border-t border-gray-200/50">
              <div className="flex flex-col">
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Status</span>
                <span className="text-xs font-bold text-gray-700">
                  {selectedDay ? `${currentMonth} ${selectedDay} is Available` : "Select a date"}
                </span>
              </div>
              <button
                onClick={handleRequestDate}
                className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                  selectedDay 
                  ? 'bg-emerald-600 text-white shadow-lg active:scale-95' 
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                Request
              </button>
            </div>
          </div>
        </div>

        <h4 className="text-lg font-bold text-gray-900 mb-4">Contact Information</h4>
        <div className="space-y-3 mb-8">
          <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl border border-gray-100">
            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-emerald-600 shadow-sm">
              <Mail size={18} />
            </div>
            <div>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Email Address</p>
              <p className="text-sm font-semibold text-gray-700">{guide.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl border border-gray-100">
            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-emerald-600 shadow-sm">
              <Phone size={18} />
            </div>
            <div>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Phone Number</p>
              <p className="text-sm font-semibold text-gray-700">{guide.phone || '+213 XXX XX XX XX'}</p>
            </div>
          </div>
        </div>

        <h4 className="text-lg font-bold text-gray-900 mb-4">Accomplishments</h4>
        <div className="flex gap-4 mb-8 overflow-x-auto no-scrollbar">
          <div className="flex-shrink-0 flex items-center gap-3 p-4 bg-yellow-50 rounded-2xl border border-yellow-100">
            <Trophy className="text-yellow-600" size={24} />
            <div>
              <p className="text-xs font-bold text-yellow-900">Top Rated 2024</p>
              <p className="text-[10px] text-yellow-700">Highest client satisfaction</p>
            </div>
          </div>
          <div className="flex-shrink-0 flex items-center gap-3 p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
            <ShieldCheck className="text-emerald-600" size={24} />
            <div>
              <p className="text-xs font-bold text-emerald-900">Master Guide</p>
              <p className="text-[10px] text-emerald-700">Certified Heritage expert</p>
            </div>
          </div>
        </div>

        <h4 className="text-lg font-bold text-gray-900 mb-4">Adventures by {guide.name.split(' ')[0]}</h4>
        <div className="space-y-4 mb-10">
          {guideTrips.map(trip => (
            <div key={trip.id} className="flex gap-4 p-3 bg-white border border-gray-100 rounded-2xl shadow-sm">
              <img src={trip.images[0]} className="w-16 h-16 rounded-xl object-cover" alt="" />
              <div className="flex-1">
                <h5 className="font-bold text-gray-900 text-sm">{trip.title}</h5>
                <div className="flex justify-between items-center mt-1">
                  <span className="text-[10px] text-emerald-600 font-bold">${trip.price}</span>
                  <div className="flex items-center gap-0.5">
                    <Star size={10} className="text-orange-400" fill="currentColor" />
                    <span className="text-[10px] font-bold text-gray-500">{trip.rating}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-between items-center mb-4">
          <h4 className="text-lg font-bold text-gray-900">Traveler Reviews</h4>
          <div className="flex items-center gap-1">
            <Star size={14} className="text-orange-400" fill="currentColor" />
            <span className="text-sm font-bold text-gray-900">{guide.rating}</span>
            <span className="text-xs text-gray-400">({MOCK_REVIEWS.length})</span>
          </div>
        </div>

        <div className="space-y-6">
          {MOCK_REVIEWS.map(review => (
            <div key={review.id} className="bg-gray-50 rounded-3xl p-5 border border-gray-100">
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-3">
                  <img src={review.userAvatar} className="w-10 h-10 rounded-full object-cover border-2 border-white" alt={review.userName} />
                  <div>
                    <h5 className="text-sm font-bold text-gray-900">{review.userName}</h5>
                    <p className="text-[10px] text-gray-400 font-medium">{review.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-0.5 bg-white px-2 py-1 rounded-lg border border-gray-100">
                  <Star size={10} className="text-orange-400" fill="currentColor" />
                  <span className="text-[10px] font-bold text-gray-900">{review.rating}</span>
                </div>
              </div>
              <p className="text-xs text-gray-500 leading-relaxed italic">
                "{review.comment}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GuideProfile;
