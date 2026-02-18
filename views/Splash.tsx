
import React from 'react';
import { PlaneTakeoff } from 'lucide-react';

const Splash: React.FC = () => {
  return (
    <div className="h-screen bg-emerald-600 flex flex-col items-center justify-center text-white">
      <div className="animate-bounce mb-4">
        <PlaneTakeoff size={64} />
      </div>
      <h1 className="text-4xl font-bold tracking-tight mb-2">Dzayer Travel</h1>
      <p className="text-emerald-100 font-medium">Discover the Magic of Algeria</p>
      
      <div className="absolute bottom-12 flex space-x-2">
        <div className="w-2 h-2 rounded-full bg-white opacity-40 animate-pulse"></div>
        <div className="w-2 h-2 rounded-full bg-white opacity-70 animate-pulse delay-75"></div>
        <div className="w-2 h-2 rounded-full bg-white opacity-100 animate-pulse delay-150"></div>
      </div>
    </div>
  );
};

export default Splash;
