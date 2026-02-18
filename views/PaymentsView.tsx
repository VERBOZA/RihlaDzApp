
import React, { useState } from 'react';
import { ChevronLeft, CreditCard, Trash2, Plus, CheckCircle2 } from 'lucide-react';

interface PaymentsViewProps {
  onBack: () => void;
  showToast: (msg: string, type?: 'success' | 'info') => void;
}

const PaymentsView: React.FC<PaymentsViewProps> = ({ onBack, showToast }) => {
  const [cards, setCards] = useState([
    { id: '1', number: '4242 4242 4242 1234', exp: '12/26', brand: 'Visa', color: 'bg-gray-900' },
    { id: '2', number: '5555 4444 3333 2222', exp: '08/25', brand: 'MasterCard', color: 'bg-emerald-700' }
  ]);

  const removeCard = (id: string) => {
    setCards(cards.filter(c => c.id !== id));
    showToast("Payment method removed");
  };

  const addCard = () => {
    showToast("Opening card scanner...");
    setTimeout(() => {
      const newCard = { 
        id: Date.now().toString(), 
        number: '**** **** **** ' + Math.floor(1000 + Math.random() * 9000), 
        exp: '01/29', 
        brand: 'Visa', 
        color: 'bg-blue-800' 
      };
      setCards([...cards, newCard]);
      showToast("Card added successfully!", "success");
    }, 1500);
  };

  return (
    <div className="h-full bg-white flex flex-col">
      <div className="p-6 bg-white flex items-center gap-4 border-b border-gray-50 sticky top-0 z-10">
        <button onClick={onBack} className="p-2 -ml-2 text-gray-400">
          <ChevronLeft size={24} />
        </button>
        <h2 className="text-xl font-bold text-gray-900">Payment Methods</h2>
      </div>

      <div className="flex-1 p-6 space-y-6 overflow-y-auto no-scrollbar">
        <div className="space-y-4">
          {cards.map(card => (
            <div key={card.id} className={`${card.color} p-6 rounded-[32px] text-white shadow-xl shadow-gray-200 relative overflow-hidden group`}>
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
              <div className="flex justify-between items-start mb-8">
                <span className="text-lg font-black tracking-widest italic">{card.brand}</span>
                <button 
                  onClick={() => removeCard(card.id)}
                  className="p-2 bg-white/10 rounded-xl hover:bg-red-500/80 transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </div>
              <div className="space-y-4">
                <p className="text-xl font-mono tracking-[4px]">{card.number}</p>
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-[10px] text-white/60 uppercase font-bold tracking-widest">Expires</p>
                    <p className="text-sm font-bold">{card.exp}</p>
                  </div>
                  <CheckCircle2 size={24} className="text-white/40" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <button 
          onClick={addCard}
          className="w-full py-6 border-4 border-dashed border-gray-100 rounded-[32px] flex flex-col items-center justify-center gap-2 text-gray-400 hover:border-emerald-200 hover:text-emerald-600 transition-all hover:bg-emerald-50"
        >
          <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-emerald-100">
            <Plus size={24} />
          </div>
          <span className="text-sm font-bold uppercase tracking-widest">Add New Card</span>
        </button>
      </div>
    </div>
  );
};

export default PaymentsView;
