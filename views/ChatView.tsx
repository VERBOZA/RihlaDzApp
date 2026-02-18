
import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, Send, MapPin, MoreHorizontal } from 'lucide-react';
import { User, Message } from '../types';

interface ChatViewProps {
  user: User;
  partner: User;
  onBack: () => void;
}

const ChatView: React.FC<ChatViewProps> = ({ user, partner, onBack }) => {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', senderId: partner.id, text: `Hello ${user.name}! How can I help you today?`, timestamp: '10:00 AM' },
    { id: '2', senderId: user.id, text: 'Hi! I have a question about the equipment for the Sahara trip.', timestamp: '10:05 AM' }
  ]);
  const [inputText, setInputText] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (!inputText.trim()) return;
    const newMessage: Message = {
      id: Date.now().toString(),
      senderId: user.id,
      text: inputText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages([...messages, newMessage]);
    setInputText('');

    // Mock response
    setTimeout(() => {
      const response: Message = {
        id: (Date.now() + 1).toString(),
        senderId: partner.id,
        text: "That's a great question. Let me double-check the packing list for you!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, response]);
    }, 1500);
  };

  return (
    <div className="h-full flex flex-col bg-gray-50">
      <div className="p-4 bg-white border-b border-gray-100 flex items-center gap-4 sticky top-0 z-10">
        <button onClick={onBack} className="p-1 text-gray-400">
          <ChevronLeft size={24} />
        </button>
        <div className="flex items-center gap-3 flex-1">
          <img src={partner.avatar} className="w-10 h-10 rounded-full object-cover shadow-sm" alt="" />
          <div>
            <h3 className="font-bold text-gray-900 text-sm">{partner.name}</h3>
            <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-widest flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span> Online
            </p>
          </div>
        </div>
        <button className="p-2 text-gray-400">
          <MoreHorizontal size={20} />
        </button>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4 no-scrollbar">
        {messages.map(msg => {
          const isMe = msg.senderId === user.id;
          return (
            <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] p-4 rounded-3xl text-sm shadow-sm ${
                isMe ? 'bg-emerald-600 text-white rounded-tr-none' : 'bg-white text-gray-800 rounded-tl-none'
              }`}>
                <p>{msg.text}</p>
                <p className={`text-[10px] mt-1 text-right opacity-60`}>{msg.timestamp}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="p-6 bg-white border-t border-gray-100">
        <div className="flex gap-3 bg-gray-50 rounded-2xl p-2 items-center border border-gray-100 focus-within:border-emerald-300 focus-within:ring-2 focus-within:ring-emerald-50 transition-all">
          <input 
            type="text" 
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type a message..."
            className="flex-1 bg-transparent border-none outline-none px-3 text-sm text-gray-900"
          />
          <button 
            onClick={handleSend}
            disabled={!inputText.trim()}
            className="w-10 h-10 bg-emerald-600 text-white rounded-xl flex items-center justify-center shadow-lg shadow-emerald-100 active:scale-95 disabled:opacity-50 transition-all"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatView;
