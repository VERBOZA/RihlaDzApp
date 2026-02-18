
import React, { useState } from 'react';
import { ChevronLeft, Calendar as CalendarIcon, Users, CreditCard, CheckCircle } from 'lucide-react';
import { Trip, Booking } from '../types';

interface BookingFlowProps {
  trip: Trip;
  onCancel: () => void;
  onComplete: (booking: Booking) => void;
}

const BookingFlow: React.FC<BookingFlowProps> = ({ trip, onCancel, onComplete }) => {
  const [step, setStep] = useState(1);
  const [guests, setGuests] = useState(1);
  const [selectedDate, setSelectedDate] = useState('2024-12-15');

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
    else {
      const newBooking: Booking = {
        id: `b${Math.random().toString(36).substr(2, 9)}`,
        tripId: trip.id,
        travelerId: 'u1', // Default current user
        guideId: trip.guideId,
        date: selectedDate,
        status: 'confirmed',
        totalPrice: trip.price * guests,
        guests: guests
      };
      onComplete(newBooking);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="p-6 bg-white flex items-center gap-4 border-b border-gray-100">
        <button onClick={onCancel} className="p-2 -ml-2 text-gray-400">
          <ChevronLeft size={24} />
        </button>
        <h2 className="text-xl font-bold text-gray-900">Book Trip</h2>
      </div>

      {/* Progress */}
      <div className="p-6 flex justify-between px-12">
        {[1, 2, 3].map(i => (
          <div key={i} className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
              step >= i ? 'bg-emerald-600 text-white' : 'bg-gray-200 text-gray-500'
            }`}>
              {i}
            </div>
            {i < 3 && <div className={`h-1 w-8 rounded ${step > i ? 'bg-emerald-600' : 'bg-gray-200'}`}></div>}
          </div>
        ))}
      </div>

      <div className="flex-1 p-6 flex flex-col">
        {step === 1 && (
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <CalendarIcon size={20} className="text-emerald-500" />
              Choose Date
            </h3>
            <div className="grid grid-cols-3 gap-3">
              {['15 Dec', '16 Dec', '17 Dec', '18 Dec', '19 Dec', '20 Dec'].map(d => (
                <button 
                  key={d} 
                  onClick={() => setSelectedDate(`2024-12-${d.split(' ')[0]}`)}
                  className={`p-4 rounded-2xl border text-center transition-all ${
                    selectedDate.includes(d.split(' ')[0]) 
                    ? 'border-emerald-600 bg-emerald-50 text-emerald-700 font-bold' 
                    : 'border-gray-200 bg-white text-gray-500'
                  }`}
                >
                  <span className="block text-sm">{d}</span>
                </button>
              ))}
            </div>

            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2 mt-8">
              <Users size={20} className="text-emerald-500" />
              Guests
            </h3>
            <div className="bg-white p-6 rounded-3xl border border-gray-100 flex items-center justify-between shadow-sm">
              <span className="font-semibold text-gray-700">Number of travelers</span>
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setGuests(Math.max(1, guests - 1))}
                  className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50"
                >
                  -
                </button>
                <span className="text-xl font-bold w-6 text-center text-gray-900">{guests}</span>
                <button 
                  onClick={() => setGuests(guests + 1)}
                  className="w-10 h-10 rounded-full border border-emerald-600 bg-emerald-50 flex items-center justify-center text-emerald-600 hover:bg-emerald-100"
                >
                  +
                </button>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
             <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <CreditCard size={20} className="text-emerald-500" />
              Payment Details
            </h3>
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4">
              <div className="flex items-center gap-3 p-4 border border-emerald-500 bg-emerald-50 rounded-2xl">
                <div className="w-12 h-8 bg-emerald-600 rounded flex items-center justify-center text-white font-bold text-[10px]">VISA</div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-emerald-900">•••• •••• •••• 4242</p>
                  <p className="text-[10px] text-emerald-600">Expires 12/26</p>
                </div>
                <CheckCircle size={20} className="text-emerald-600" />
              </div>
              <button className="w-full py-4 border-2 border-dashed border-gray-200 rounded-2xl text-gray-400 font-bold text-sm hover:border-emerald-300 hover:text-emerald-500 transition-all">
                + Add New Card
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-gray-900">Review Booking</h3>
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4">
              <div className="flex gap-4 border-b border-gray-50 pb-4">
                <img src={trip.images[0]} className="w-20 h-20 rounded-xl object-cover" alt="" />
                <div>
                  <h4 className="font-bold text-gray-900">{trip.title}</h4>
                  <p className="text-xs text-gray-500">{trip.location}</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Date</span>
                  <span className="font-bold text-gray-900">{selectedDate}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Travelers</span>
                  <span className="font-bold text-gray-900">{guests} Adults</span>
                </div>
                <div className="pt-4 border-t border-gray-50 flex justify-between items-center">
                  <span className="font-bold text-gray-900">Total</span>
                  <span className="text-xl font-bold text-emerald-600">${trip.price * guests}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="mt-auto pt-8">
          <button 
            onClick={handleNext}
            className="w-full bg-emerald-600 text-white font-bold py-5 rounded-2xl shadow-xl shadow-emerald-100 hover:bg-emerald-700 transition-all flex items-center justify-center gap-2"
          >
            {step === 3 ? 'Confirm Booking' : 'Continue'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookingFlow;
