
import React, { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, MapPin, Star, X, Check } from 'lucide-react';
import { Trip } from '../types';
import { MOCK_TRIPS, CATEGORIES } from '../constants';

interface BrowseProps {
  onSelectTrip: (trip: Trip) => void;
  showToast: (msg: string) => void;
}

interface FilterState {
  minPrice: number;
  maxPrice: number;
  minRating: number;
  maxDuration: number; // in days
}

const Browse: React.FC<BrowseProps> = ({ onSelectTrip, showToast }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const initialFilters: FilterState = {
    minPrice: 0,
    maxPrice: 50000,
    minRating: 0,
    maxDuration: 14,
  };

  const [filters, setFilters] = useState<FilterState>(initialFilters);
  const [tempFilters, setTempFilters] = useState<FilterState>(initialFilters);

  const filteredTrips = useMemo(() => {
    return MOCK_TRIPS.filter(trip => {
      const matchesSearch = trip.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            trip.location.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = activeCategory === 'All' || trip.category === activeCategory;
      
      const tripPrice = trip.price;
      const tripRating = trip.rating;
      // Extract number from "3 Days" string
      const tripDuration = parseInt(trip.duration) || 1;

      const matchesPrice = tripPrice >= filters.minPrice && tripPrice <= filters.maxPrice;
      const matchesRating = tripRating >= filters.minRating;
      const matchesDuration = tripDuration <= filters.maxDuration;

      return matchesSearch && matchesCategory && matchesPrice && matchesRating && matchesDuration;
    });
  }, [searchTerm, activeCategory, filters]);

  const applyFilters = () => {
    setFilters(tempFilters);
    setIsFilterOpen(false);
    showToast("Filters applied", "success");
  };

  const resetFilters = () => {
    setTempFilters(initialFilters);
  };

  const handleOpenFilters = () => {
    setTempFilters(filters);
    setIsFilterOpen(true);
  };

  return (
    <div className="pb-24 bg-white min-h-screen relative">
      {/* Header & Search */}
      <div className="p-6 sticky top-0 bg-white z-20 shadow-sm border-b border-gray-50">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Explore Algeria</h2>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Where to go next?"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-gray-50 border-none rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-1 focus:ring-gray-200 transition-all text-sm text-gray-900"
            />
          </div>
          <button 
            onClick={handleOpenFilters}
            className="w-12 h-12 rounded-2xl bg-[#D4A373] text-white flex items-center justify-center shadow-lg shadow-[#D4A373]/20 active:scale-90 transition-transform"
          >
            <SlidersHorizontal size={20} />
          </button>
        </div>
      </div>

      <div className="p-6 space-y-8">
        {/* Categories Bar */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar py-2 -mx-6 px-6">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-xl whitespace-nowrap text-sm font-bold transition-all border active:scale-95 ${
                activeCategory === cat 
                ? 'bg-[#D4A373] text-white shadow-md border-[#D4A373]' 
                : 'bg-white text-gray-500 border-gray-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Results Info */}
        <div className="flex justify-between items-center">
          <p className="text-sm font-medium text-gray-400">
            Found <span className="text-gray-900 font-bold">{filteredTrips.length}</span> adventures
          </p>
        </div>

        {/* Trip Cards */}
        <div className="grid grid-cols-1 gap-6">
          {filteredTrips.length > 0 ? (
            filteredTrips.map(trip => (
              <div 
                key={trip.id}
                onClick={() => onSelectTrip(trip)}
                className="group cursor-pointer active:scale-[0.99] transition-all"
              >
                <div className="relative h-64 rounded-[32px] overflow-hidden mb-4 shadow-xl shadow-gray-100/50">
                  <img src={trip.images[0]} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt={trip.title} />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/30 text-gray-900 text-[10px] font-bold">
                    {trip.category}
                  </div>
                  <div className="absolute bottom-4 left-4 flex gap-2">
                     <div className="bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-xl flex items-center gap-1 shadow-sm">
                      <Star size={12} className="text-[#D4A373]" fill="currentColor" />
                      <span className="text-[10px] font-bold text-gray-900">{trip.rating}</span>
                    </div>
                  </div>
                </div>
                <div className="px-2">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-bold text-gray-900 line-clamp-1">{trip.title}</h3>
                    <span className="text-xl font-bold text-[#D4A373]">{trip.price.toLocaleString()} DZD</span>
                  </div>
                  <div className="flex items-center gap-1 text-gray-400 text-xs font-medium">
                    <MapPin size={14} className="text-[#D4A373]" />
                    <span>{trip.location}</span>
                    <span className="mx-1">•</span>
                    <span>{trip.duration}</span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-20 flex flex-col items-center">
              <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                <Search size={32} className="text-gray-200" />
              </div>
              <p className="text-gray-400 font-bold">No adventures found.</p>
              <p className="text-xs text-gray-300 mt-2">Try adjusting your filters or search terms.</p>
              <button 
                onClick={() => { setSearchTerm(''); setActiveCategory('All'); setFilters(initialFilters); }} 
                className="mt-6 text-[#D4A373] font-bold text-sm bg-[#D4A373]/5 px-6 py-2 rounded-xl"
              >
                Reset everything
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Filter Overlay */}
      {isFilterOpen && (
        <div className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-sm flex items-end justify-center animate-in fade-in duration-200">
          <div className="w-full max-w-md bg-white rounded-t-[3rem] p-8 shadow-2xl animate-in slide-in-from-bottom duration-300">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-bold text-gray-900">Filters</h3>
              <button 
                onClick={() => setIsFilterOpen(false)}
                className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-8 mb-10 overflow-y-auto max-h-[60vh] no-scrollbar pr-1">
              {/* Price Range */}
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h4 className="text-sm font-bold text-gray-900">Price Range (DZD)</h4>
                  <span className="text-xs font-bold text-[#D4A373]">{tempFilters.minPrice} - {tempFilters.maxPrice}</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="50000" 
                  step="500"
                  value={tempFilters.maxPrice}
                  onChange={(e) => setTempFilters({...tempFilters, maxPrice: parseInt(e.target.value)})}
                  className="w-full accent-[#D4A373] h-1.5 bg-gray-100 rounded-lg appearance-none cursor-pointer"
                />
              </div>

              {/* Duration */}
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h4 className="text-sm font-bold text-gray-900">Max Duration</h4>
                  <span className="text-xs font-bold text-[#D4A373]">{tempFilters.maxDuration} Days</span>
                </div>
                <div className="flex gap-2 flex-wrap">
                  {[1, 2, 3, 5, 7, 14].map(days => (
                    <button
                      key={days}
                      onClick={() => setTempFilters({...tempFilters, maxDuration: days})}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                        tempFilters.maxDuration === days 
                        ? 'bg-[#D4A373] text-white border-[#D4A373]' 
                        : 'bg-white text-gray-400 border-gray-100'
                      }`}
                    >
                      {days} {days === 1 ? 'Day' : 'Days'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Min Rating */}
              <div className="space-y-4">
                <h4 className="text-sm font-bold text-gray-900">Minimum Rating</h4>
                <div className="flex justify-between">
                  {[0, 3, 4, 4.5, 4.8].map(rate => (
                    <button
                      key={rate}
                      onClick={() => setTempFilters({...tempFilters, minRating: rate})}
                      className={`flex items-center gap-1.5 px-4 py-3 rounded-xl text-xs font-bold transition-all border ${
                        tempFilters.minRating === rate 
                        ? 'bg-[#D4A373] text-white border-[#D4A373]' 
                        : 'bg-white text-gray-400 border-gray-100'
                      }`}
                    >
                      {rate === 0 ? 'Any' : (
                        <>
                          <Star size={12} fill={tempFilters.minRating === rate ? "white" : "currentColor"} className={tempFilters.minRating === rate ? "text-white" : "text-[#D4A373]"} />
                          {rate}+
                        </>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <button 
                onClick={resetFilters}
                className="flex-1 py-4 text-sm font-bold text-gray-400 hover:text-gray-600 transition-colors"
              >
                Reset
              </button>
              <button 
                onClick={applyFilters}
                className="flex-[2] bg-[#D4A373] text-white py-4 rounded-2xl font-bold text-sm shadow-xl shadow-[#D4A373]/20 flex items-center justify-center gap-2 active:scale-95 transition-all"
              >
                <Check size={18} />
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Browse;
