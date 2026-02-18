
import React, { useState } from 'react';
import { Search, Bell, MapPin, Star, SlidersHorizontal } from 'lucide-react';
import { User, Trip, AppScreen } from '../types';
import { MOCK_TRIPS } from '../constants';

interface HomeDashboardProps {
  user: User;
  onSelectTrip: (trip: Trip) => void;
  onSeeAll: () => void;
  onOpenProfile: () => void;
  onNavigate: (screen: AppScreen) => void;
  showToast: (msg: string) => void;
}

const HomeDashboard: React.FC<HomeDashboardProps> = ({ user, onSelectTrip, onSeeAll, onOpenProfile, onNavigate, showToast }) => {
  const [searchQuery, setSearchQuery] = useState('');

  // Filtering logic to match sections
  const featuredTrips = MOCK_TRIPS.slice(0, 2);
  const popularTrips = MOCK_TRIPS.slice(2, 4);

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <div className="p-6 pb-2 flex items-start justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Discover Algeria</h2>
          <p className="text-sm text-gray-400 mt-1">Your next adventure awaits</p>
        </div>
        <button 
          onClick={() => onNavigate(AppScreen.NOTIFICATIONS)}
          className="p-2 text-gray-600 active:scale-90 transition-all"
        >
          <Bell size={24} />
        </button>
      </div>

      {/* Search Bar with Filter */}
      <div className="px-6 my-4">
        <div className="flex gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search destinations, guides..."
              className="w-full bg-white border border-gray-100 rounded-xl py-3.5 pl-11 pr-4 outline-none focus:ring-1 focus:ring-gray-200 transition-all text-sm shadow-sm text-gray-900"
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2">
               <SlidersHorizontal size={18} className="text-gray-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Featured Destinations Section */}
      <div className="mt-8 mb-10">
        <div className="px-6 flex justify-between items-end mb-5">
          <h4 className="text-lg font-bold text-gray-900">Featured Destinations</h4>
          <button onClick={onSeeAll} className="text-sm font-semibold text-[#D4A373]">See All</button>
        </div>
        
        <div className="flex gap-5 overflow-x-auto px-6 no-scrollbar pb-2">
          {featuredTrips.map(trip => (
            <div 
              key={trip.id} 
              onClick={() => onSelectTrip(trip)}
              className="relative w-[280px] h-[340px] rounded-3xl overflow-hidden flex-shrink-0 cursor-pointer group shadow-lg"
            >
              <img src={trip.images[0]} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt={trip.title} />
              
              {/* Rating Badge */}
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-full flex items-center gap-1 shadow-md">
                <Star size={12} className="text-[#D4A373]" fill="currentColor" />
                <span className="text-xs font-bold text-gray-900">{trip.rating}</span>
              </div>

              {/* Bottom Info Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-5 text-white">
                <div className="flex justify-between items-end">
                  <div className="flex-1">
                    <h5 className="font-bold text-lg mb-1">{trip.title}</h5>
                    <div className="flex items-center gap-1 text-white/70">
                      <MapPin size={12} />
                      <span className="text-[11px] font-medium">{trip.location}</span>
                    </div>
                  </div>
                </div>
                <div className="flex justify-between items-center mt-4">
                  <div className="font-bold text-base">
                    {trip.price.toLocaleString()} DZD
                  </div>
                  <div className="bg-[#D4A373]/90 px-3 py-1.5 rounded-xl text-[10px] font-bold uppercase">
                    {trip.duration}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Popular Adventures Section */}
      <div className="px-6 mb-8">
        <div className="flex justify-between items-end mb-5">
          <h4 className="text-lg font-bold text-gray-900">Popular Adventures</h4>
          <button onClick={() => showToast("Loading more...")} className="text-sm font-semibold text-[#D4A373]">View More</button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {popularTrips.map(trip => (
            <div 
              key={trip.id} 
              onClick={() => onSelectTrip(trip)}
              className="bg-white rounded-3xl overflow-hidden shadow-md border border-gray-50 flex flex-col group active:scale-[0.98] transition-all"
            >
              <div className="relative h-32 overflow-hidden">
                <img src={trip.images[0]} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="" />
                <div className="absolute top-2 right-2 bg-orange-500 text-white text-[9px] font-bold px-2 py-1 rounded-lg">
                  {trip.category}
                </div>
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <h5 className="font-bold text-sm text-gray-900 line-clamp-1 mb-2">{trip.title}</h5>
                <div className="flex items-center gap-1 mb-3">
                  <Star size={10} className="text-[#D4A373]" fill="currentColor" />
                  <span className="text-[10px] font-bold text-gray-900">{trip.rating}</span>
                  <span className="text-[10px] text-gray-400">({trip.reviewsCount} reviews)</span>
                </div>
                <div className="mt-auto flex justify-between items-center">
                  <span className="text-xs font-bold text-[#D4A373]">
                    {trip.price.toLocaleString()} DZD
                  </span>
                  <span className="text-[9px] text-gray-400 font-medium">
                    {trip.duration}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomeDashboard;
