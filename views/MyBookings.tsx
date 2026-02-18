
import React, { useState } from 'react';
import { 
  Calendar, MapPin, MessageSquare, AlertCircle, X, 
  Sparkles, Trash2, CheckCircle2, Clock, ShieldCheck, ChevronRight, 
  CreditCard, Users, Settings as LucideSettings 
} from 'lucide-react';
import { Booking, Trip } from '../types';
import { MOCK_USERS } from '../constants';
import { geminiService } from '../services/geminiService';

interface MyBookingsProps {
  bookings: Booking[];
  trips: Trip[];
  onCancelBooking: (id: string) => void;
  showToast: (msg: string) => void;
  onStartChat: (partnerId: string) => void;
}

type TabType = 'upcoming' | 'history' | 'cancelled';

const MyBookings: React.FC<MyBookingsProps> = ({ bookings, trips, onCancelBooking, showToast, onStartChat }) => {
  const [activeTab, setActiveTab] = useState<TabType>('upcoming');
  const [selectedBookingId, setSelectedBookingId] = useState<string | null>(null);
  const [isItineraryVisible, setIsItineraryVisible] = useState(false);
  const [itinerary, setItinerary] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);

  const filteredBookings = bookings.filter(b => {
    if (activeTab === 'upcoming') return b.status === 'confirmed' || b.status === 'pending';
    if (activeTab === 'history') return b.status === 'completed';
    if (activeTab === 'cancelled') return b.status === 'cancelled';
    return false;
  });

  const selectedBooking = bookings.find(b => b.id === selectedBookingId);
  const selectedTrip = selectedBooking ? trips.find(t => t.id === selectedBooking.tripId) : null;
  const guide = selectedBooking ? MOCK_USERS.find(u => u.id === selectedBooking.guideId) : null;

  const handleViewItinerary = async () => {
    if (!selectedTrip) return;
    setIsItineraryVisible(true);
    if (!itinerary) {
      setIsGenerating(true);
      const res = await geminiService.generateItinerary(selectedTrip.title, selectedTrip.location, selectedTrip.duration);
      setItinerary(res || "Itinerary could not be generated.");
      setIsGenerating(false);
      showToast("AI Roadmap generated!");
    }
  };

  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'confirmed': return { color: 'bg-emerald-50 text-emerald-600 border-emerald-100', icon: CheckCircle2, label: 'Confirmed' };
      case 'pending': return { color: 'bg-amber-50 text-amber-600 border-amber-100', icon: Clock, label: 'Pending' };
      case 'cancelled': return { color: 'bg-red-50 text-red-600 border-red-100', icon: Trash2, label: 'Cancelled' };
      case 'completed': return { color: 'bg-blue-50 text-blue-600 border-blue-100', icon: CheckCircle2, label: 'Success' };
      default: return { color: 'bg-slate-50 text-slate-600 border-slate-100', icon: AlertCircle, label: status };
    }
  };

  return (
    <div className="pb-40 min-h-screen bg-white">
      {/* Premium Header */}
      <div className="p-8 pb-0">
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-1">Your Journey</p>
        <h2 className="text-3xl font-black text-slate-900 mb-8">My Adventures</h2>
        
        <div className="flex p-2 bg-slate-50 rounded-[2rem] border border-slate-100/50 mb-8">
          {(['upcoming', 'history', 'cancelled'] as TabType[]).map((tab) => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-4 rounded-[1.5rem] text-[10px] font-black uppercase tracking-widest transition-all ${
                activeTab === tab ? 'bg-white text-slate-900 shadow-xl shadow-slate-200/50 scale-[1.05] z-10' : 'text-slate-400'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Bookings List */}
      <div className="px-8 space-y-8">
        {filteredBookings.length > 0 ? (
          filteredBookings.map(booking => {
            const trip = trips.find(t => t.id === booking.tripId);
            if (!trip) return null;
            const statusInfo = getStatusInfo(booking.status);
            const StatusIcon = statusInfo.icon;

            return (
              <div key={booking.id} className="bg-white border border-slate-50 rounded-[2.5rem] p-6 shadow-[0_15px_40px_rgba(0,0,0,0.03)] hover:shadow-[0_15px_40px_rgba(0,0,0,0.06)] transition-all group active:scale-[0.98]">
                <div className="flex justify-between items-center mb-6">
                  <div className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${statusInfo.color}`}>
                    <StatusIcon size={14} />
                    <span>{statusInfo.label}</span>
                  </div>
                  <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">#{booking.id.slice(-4)}</span>
                </div>

                <div className="flex gap-6 mb-8">
                  <div className="w-24 h-24 rounded-[1.5rem] overflow-hidden flex-shrink-0 border-2 border-slate-50 shadow-sm">
                    <img src={trip.images[0]} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="" />
                  </div>
                  <div className="flex-1 flex flex-col justify-center">
                    <h4 className="font-black text-slate-900 text-lg leading-tight line-clamp-2 mb-2">{trip.title}</h4>
                    <div className="flex items-center gap-2 text-slate-400">
                      <Calendar size={12} className="text-emerald-500" />
                      <span className="text-[11px] font-bold">{booking.date}</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button 
                    onClick={() => setSelectedBookingId(booking.id)}
                    className="flex-1 py-4 text-xs font-black uppercase tracking-widest bg-slate-900 text-white rounded-[1.25rem] flex items-center justify-center gap-2 shadow-lg shadow-slate-900/10 active:scale-95 transition-all"
                  >
                    <LucideSettings size={16} />
                    Details
                  </button>
                  <button 
                    onClick={() => onStartChat('support')}
                    className="w-14 h-14 bg-slate-50 text-slate-400 rounded-[1.25rem] flex items-center justify-center border border-slate-100 active:scale-95 transition-all hover:bg-emerald-50 hover:text-emerald-500"
                  >
                    <MessageSquare size={20} />
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center opacity-40">
            <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-6 border-4 border-slate-100">
              <Calendar size={40} className="text-slate-200" />
            </div>
            <p className="text-sm font-black text-slate-900 uppercase tracking-[0.2em]">Desert Silence</p>
            <p className="text-xs font-bold text-slate-400 mt-2">No adventures found in this category.</p>
          </div>
        )}
      </div>

      {/* Booking Management Overlay - Full Redesign */}
      {selectedBooking && selectedTrip && (
        <div className="fixed inset-0 z-[150] bg-slate-900/90 backdrop-blur-md flex items-end justify-center animate-in fade-in duration-300">
          <div className="w-full max-w-md bg-white rounded-t-[3.5rem] p-10 max-h-[94vh] overflow-y-auto no-scrollbar shadow-2xl animate-in slide-in-from-bottom duration-500">
            <div className="flex justify-center mb-8">
              <div className="w-16 h-1.5 bg-slate-100 rounded-full"></div>
            </div>
            
            <div className="flex justify-between items-start mb-10">
              <div>
                <h3 className="text-3xl font-black text-slate-900 leading-tight">Booking Info</h3>
                <div className="flex items-center gap-2 mt-2">
                  <div className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border ${getStatusInfo(selectedBooking.status).color}`}>
                    {getStatusInfo(selectedBooking.status).label}
                  </div>
                  <span className="text-[9px] text-slate-300 font-black uppercase tracking-widest">#{selectedBooking.id.slice(-6).toUpperCase()}</span>
                </div>
              </div>
              <button onClick={() => setSelectedBookingId(null)} className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-slate-100 transition-all">
                <X size={24} />
              </button>
            </div>

            <div className="space-y-8">
              {/* Trip Summary Card */}
              <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100 flex gap-5">
                <img src={selectedTrip.images[0]} className="w-24 h-24 rounded-2xl object-cover shadow-md" alt="" />
                <div className="flex-1 flex flex-col justify-center">
                  <h4 className="font-black text-slate-900 leading-tight text-base mb-2">{selectedTrip.title}</h4>
                  <div className="flex items-center gap-1.5 text-slate-400">
                    <MapPin size={14} className="text-emerald-500" />
                    <span className="text-[11px] font-bold">{selectedTrip.location}</span>
                  </div>
                </div>
              </div>

              {/* Actions Grid */}
              <div className="grid grid-cols-2 gap-5">
                <button 
                  onClick={handleViewItinerary} 
                  className="flex flex-col items-center gap-4 p-8 bg-emerald-500 rounded-[2.5rem] text-white active:scale-95 transition-all shadow-xl shadow-emerald-500/20"
                >
                  <Sparkles size={28} />
                  <span className="text-[11px] font-black uppercase tracking-widest">Roadmap</span>
                </button>
                <button 
                  onClick={() => onStartChat(selectedBooking.guideId)} 
                  className="flex flex-col items-center gap-4 p-8 bg-slate-900 rounded-[2.5rem] text-white active:scale-95 transition-all shadow-xl shadow-slate-900/20"
                >
                  <MessageSquare size={28} />
                  <span className="text-[11px] font-black uppercase tracking-widest">Chat Guide</span>
                </button>
              </div>

              {/* AI Itinerary View */}
              {isItineraryVisible && (
                <div className="animate-in slide-in-from-top-4 duration-500">
                  <div className="flex items-center justify-between mb-4 px-2">
                    <h5 className="text-[10px] font-black text-emerald-600 uppercase tracking-widest flex items-center gap-2">
                      <Sparkles size={16} />
                      AI Dynamic Schedule
                    </h5>
                    <button onClick={() => setIsItineraryVisible(false)} className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Hide</button>
                  </div>
                  <div className="bg-slate-50 border border-slate-100 rounded-[2rem] p-8 max-h-80 overflow-y-auto no-scrollbar shadow-inner">
                    {isGenerating ? (
                      <div className="flex flex-col items-center justify-center py-10 gap-4">
                        <div className="w-8 h-8 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
                        <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest animate-pulse">Calculating Journey...</p>
                      </div>
                    ) : (
                      <div className="text-sm text-slate-600 leading-relaxed whitespace-pre-line font-medium italic">
                        {itinerary}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Reservation Stats */}
              <div className="p-8 bg-slate-900 rounded-[2.5rem] text-white space-y-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Calendar size={18} className="text-emerald-500" />
                    <span className="text-xs font-bold opacity-60">Date</span>
                  </div>
                  <span className="text-sm font-black tracking-tight">{selectedBooking.date}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Users size={18} className="text-blue-500" />
                    <span className="text-xs font-bold opacity-60">Group Size</span>
                  </div>
                  <span className="text-sm font-black tracking-tight">{selectedBooking.guests} Adults</span>
                </div>
                <div className="pt-5 border-t border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <CreditCard size={18} className="text-emerald-500" />
                    <span className="text-xs font-bold opacity-60">Paid</span>
                  </div>
                  <span className="text-2xl font-black text-emerald-500">${selectedBooking.totalPrice}</span>
                </div>
              </div>

              {/* Cancellation */}
              {selectedBooking.status !== 'cancelled' && selectedBooking.status !== 'completed' && (
                <div className="pt-6">
                  {showCancelConfirm ? (
                    <div className="p-8 bg-red-50 rounded-[2.5rem] border border-red-100 animate-in zoom-in-95">
                      <h6 className="text-base font-black text-red-900 mb-2">Cancel Adventure?</h6>
                      <p className="text-xs text-red-700/70 font-bold mb-8 leading-relaxed">
                        This action cannot be undone. You will be refunded according to our travel policy.
                      </p>
                      <div className="flex gap-4">
                        <button 
                          onClick={() => { onCancelBooking(selectedBooking.id); setSelectedBookingId(null); }}
                          className="flex-1 py-5 bg-red-600 text-white text-xs font-black uppercase tracking-widest rounded-2xl shadow-xl shadow-red-500/20 active:scale-95 transition-all"
                        >
                          Yes, Cancel
                        </button>
                        <button 
                          onClick={() => setShowCancelConfirm(false)}
                          className="flex-1 py-5 bg-white text-slate-600 text-xs font-black uppercase tracking-widest rounded-2xl border border-red-100 active:scale-95 transition-all"
                        >
                          Wait, Keep It
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button 
                      onClick={() => setShowCancelConfirm(true)}
                      className="w-full py-6 rounded-2xl border-2 border-slate-50 text-slate-400 text-xs font-black uppercase tracking-[0.3em] flex items-center justify-center gap-3 hover:bg-red-50 hover:text-red-500 hover:border-red-50 transition-all active:scale-[0.98]"
                    >
                      Cancel Booking
                    </button>
                  )}
                </div>
              )}

              <p className="text-[9px] text-center text-slate-300 font-black uppercase tracking-widest px-10 leading-relaxed">
                Thank you for choosing Algeria for your next adventure.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyBookings;
