
import React, { useState, useEffect } from 'react';
import { ChevronLeft, Share2, Heart, MapPin, Clock, Users, Star, Sparkles, Send, ShieldCheck } from 'lucide-react';
import { Trip } from '../types';
import { MOCK_USERS } from '../constants';
import { geminiService } from '../services/geminiService';

interface TripDetailProps {
  trip: Trip;
  onBack: () => void;
  onBook: () => void;
  onViewGuide: (id: string) => void;
  showToast: (msg: string, type?: 'success' | 'info') => void;
}

const TripDetail: React.FC<TripDetailProps> = ({ trip, onBack, onBook, onViewGuide, showToast }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const [itinerary, setItinerary] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [travelTips, setTravelTips] = useState<string[]>([]);

  const guide = MOCK_USERS.find(u => u.id === trip.guideId);

  const generateAIItinerary = async () => {
    setIsGenerating(true);
    const result = await geminiService.generateItinerary(trip.title, trip.location, trip.duration);
    setItinerary(result || "Error generating itinerary.");
    setIsGenerating(false);
    showToast("AI Itinerary ready!", 'success');
  };

  const handleShare = async () => {
    const shareData = { title: trip.title, text: `Check this out: ${trip.location}!`, url: window.location.href };
    try {
      if (navigator.share) await navigator.share(shareData);
      else {
        await navigator.clipboard.writeText(window.location.href);
        showToast("Link copied!");
      }
    } catch (err) { showToast("Failed to share"); }
  };

  const handleLike = () => {
    setIsLiked(!isLiked);
    showToast(!isLiked ? "Saved!" : "Removed!", !isLiked ? 'success' : 'info');
  };

  useEffect(() => {
    const fetchTips = async () => {
      const tips = await geminiService.getQuickTravelTips(trip.location);
      setTravelTips(tips);
    };
    fetchTips();
  }, [trip.location]);

  return (
    <div className="pb-32 bg-white relative">
      {/* Top Header Controls */}
      <div className="fixed top-0 left-0 right-0 p-8 z-50 flex justify-between pointer-events-none">
        <button onClick={onBack} className="pointer-events-auto w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-xl border border-white/30 flex items-center justify-center text-white active:scale-90 transition-all shadow-xl">
          <ChevronLeft size={24} />
        </button>
        <div className="flex gap-3 pointer-events-auto">
          <button onClick={handleShare} className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-xl border border-white/30 flex items-center justify-center text-white active:scale-90 transition-all shadow-xl">
            <Share2 size={20} />
          </button>
          <button 
            onClick={handleLike}
            className={`w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-xl border border-white/30 flex items-center justify-center transition-all active:scale-125 shadow-xl ${isLiked ? 'text-red-500' : 'text-white'}`}
          >
            <Heart size={20} fill={isLiked ? "currentColor" : "none"} />
          </button>
        </div>
      </div>

      {/* Hero Gallery */}
      <div className="h-[50vh] relative overflow-hidden">
        <img src={trip.images[activeImage]} className="w-full h-full object-cover scale-105" alt={trip.title} />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-black/30"></div>
        <div className="absolute bottom-16 left-0 right-0 flex justify-center gap-3">
          {trip.images.map((_, idx) => (
            <button 
              key={idx} 
              onClick={() => setActiveImage(idx)}
              className={`h-2 rounded-full transition-all duration-500 ${activeImage === idx ? 'w-10 bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)]' : 'w-2 bg-white/50'}`}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="bg-white rounded-[3rem] -mt-12 relative p-10 shadow-[0_-20px_50px_rgba(0,0,0,0.05)]">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-3xl font-black text-slate-900 mb-3 leading-tight">{trip.title}</h1>
            <div className="flex items-center gap-2 text-slate-400 font-bold text-sm">
              <MapPin size={18} className="text-emerald-500" />
              <span>{trip.location}</span>
            </div>
          </div>
          <div className="bg-emerald-50 px-6 py-4 rounded-[1.5rem] flex flex-col items-center shadow-inner">
            <span className="text-2xl font-black text-emerald-600">${trip.price}</span>
            <span className="text-[10px] text-emerald-400 font-black uppercase tracking-widest mt-1">p/p</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-5 mb-10">
          <div className="flex flex-col items-center p-5 bg-slate-50 rounded-[1.5rem] border border-slate-100">
            <Star className="text-orange-400 mb-2" size={24} fill="currentColor" />
            <span className="text-base font-black text-slate-900">{trip.rating}</span>
            <span className="text-[10px] text-slate-400 font-black uppercase mt-1">Rating</span>
          </div>
          <div className="flex flex-col items-center p-5 bg-slate-50 rounded-[1.5rem] border border-slate-100">
            <Clock className="text-emerald-500 mb-2" size={24} />
            <span className="text-base font-black text-slate-900">{trip.duration.split(' ')[0]}</span>
            <span className="text-[10px] text-slate-400 font-black uppercase mt-1">Days</span>
          </div>
          <div className="flex flex-col items-center p-5 bg-slate-50 rounded-[1.5rem] border border-slate-100">
            <Users className="text-blue-500 mb-2" size={24} />
            <span className="text-base font-black text-slate-900">8+</span>
            <span className="text-[10px] text-slate-400 font-black uppercase mt-1">Slots</span>
          </div>
        </div>

        <div className="mb-10">
          <h3 className="text-xl font-black text-slate-900 mb-4">Journey Overview</h3>
          <p className="text-slate-500 leading-relaxed font-medium">
            {trip.description}
          </p>
        </div>

        {/* AI Itinerary - Premium UI */}
        <div className="mb-10 p-8 bg-slate-900 rounded-[2.5rem] text-white shadow-2xl shadow-slate-300 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/20 rounded-full -mr-24 -mt-24 blur-3xl group-hover:bg-emerald-500/40 transition-all"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-emerald-500 rounded-xl">
                <Sparkles size={20} className="text-white" />
              </div>
              <div>
                <h4 className="font-black text-lg">AI Smart Planner</h4>
                <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Powered by Gemini 2.5</p>
              </div>
            </div>
            
            {itinerary ? (
              <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 text-sm font-medium leading-relaxed max-h-72 overflow-y-auto no-scrollbar border border-white/10 animate-in slide-in-from-bottom-4 duration-700">
                {itinerary}
              </div>
            ) : (
              <button 
                onClick={generateAIItinerary}
                disabled={isGenerating}
                className="w-full bg-emerald-500 text-white font-black py-4 rounded-2xl flex items-center justify-center gap-3 hover:bg-emerald-600 active:scale-[0.98] transition-all disabled:opacity-50 shadow-lg shadow-emerald-500/20"
              >
                {isGenerating ? (
                  <div className="w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <>
                    <Send size={18} />
                    Generate Custom Itinerary
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Guide & Tips */}
        {guide && (
          <div className="mb-10">
            <h3 className="text-xl font-black text-slate-900 mb-4">Your Expert Guide</h3>
            <div 
              onClick={() => onViewGuide(guide.id)}
              className="flex items-center justify-between p-5 bg-slate-50 rounded-[2rem] border border-slate-100 cursor-pointer active:scale-[0.98] transition-all group"
            >
              <div className="flex items-center gap-4">
                <img src={guide.avatar} className="w-16 h-16 rounded-2xl object-cover shadow-md group-hover:scale-105 transition-transform" alt={guide.name} />
                <div>
                  <h5 className="font-black text-slate-900 text-base">{guide.name}</h5>
                  <div className="flex items-center gap-1 mt-1">
                    <ShieldCheck size={14} className="text-emerald-500" />
                    <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Master Guide</p>
                  </div>
                </div>
              </div>
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm text-slate-300 group-hover:text-emerald-500 transition-colors">
                <ChevronLeft className="rotate-180" size={20} />
              </div>
            </div>
          </div>
        )}

        {travelTips.length > 0 && (
          <div className="mb-10">
            <h3 className="text-xl font-black text-slate-900 mb-4">Traveler Tips</h3>
            <div className="space-y-4">
              {travelTips.map((tip, i) => (
                <div key={i} className="flex gap-4 items-center p-5 bg-blue-50/50 rounded-2xl border border-blue-100/50">
                  <div className="w-2 h-10 bg-blue-400/20 rounded-full"></div>
                  <p className="text-sm font-bold text-blue-900/80">{tip}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Floating Bottom Action */}
      <div className="fixed bottom-0 left-0 right-0 p-8 pt-4 bg-gradient-to-t from-white via-white/95 to-transparent z-[100]">
        <div className="max-w-md mx-auto flex items-center justify-between gap-6">
          <div className="flex flex-col">
            <span className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em]">Full Price</span>
            <span className="text-3xl font-black text-emerald-600">${trip.price}</span>
          </div>
          <button 
            onClick={onBook}
            className="flex-1 bg-slate-900 text-white py-5 rounded-[1.75rem] font-black text-base shadow-2xl shadow-slate-900/20 hover:bg-black active:scale-[0.98] transition-all flex items-center justify-center gap-3"
          >
            Start Adventure
          </button>
        </div>
      </div>
    </div>
  );
};

export default TripDetail;
