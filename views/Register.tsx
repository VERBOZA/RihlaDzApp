
import React, { useState } from 'react';
import { Mail, Lock, User, Eye, EyeOff, Github, Chrome, ChevronLeft } from 'lucide-react';

interface RegisterProps {
  onRegister: () => void;
  onNavigateLogin: () => void;
}

const Register: React.FC<RegisterProps> = ({ onRegister, onNavigateLogin }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, logic for registration would go here
    onRegister();
  };

  return (
    <div className="p-8 min-h-screen flex flex-col bg-white">
      <button onClick={onNavigateLogin} className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 mb-8 border border-gray-100">
        <ChevronLeft size={20} />
      </button>

      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Create Account</h2>
        <p className="text-gray-500 mt-2">Join Dzayer Travel and start your adventure in Algeria.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1">
          <label className="text-sm font-semibold text-gray-700">Full Name</label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 pl-10 pr-4 outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
              placeholder="John Doe"
              required
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-sm font-semibold text-gray-700">Email Address</label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 pl-10 pr-4 outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
              placeholder="name@example.com"
              required
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-sm font-semibold text-gray-700">Password</label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type={showPass ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 pl-10 pr-10 outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
              placeholder="••••••••"
              required
            />
            <button
              type="button"
              onClick={() => setShowPass(!showPass)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            >
              {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        <div className="flex items-start gap-2 pt-2">
          <input type="checkbox" className="mt-1 rounded text-emerald-600 focus:ring-emerald-500" required />
          <p className="text-xs text-gray-500">
            I agree to the <span className="text-emerald-600 font-bold">Terms of Service</span> and <span className="text-emerald-600 font-bold">Privacy Policy</span>.
          </p>
        </div>

        <button
          type="submit"
          className="w-full bg-emerald-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-emerald-100 hover:bg-emerald-700 transition-all mt-4"
        >
          Sign Up
        </button>
      </form>

      <div className="my-8 flex items-center gap-4">
        <div className="h-[1px] bg-gray-200 flex-1"></div>
        <span className="text-xs text-gray-400 font-medium">OR REGISTER WITH</span>
        <div className="h-[1px] bg-gray-200 flex-1"></div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <button className="flex items-center justify-center gap-2 border border-gray-200 py-3 rounded-xl hover:bg-gray-50 transition-all">
          <Chrome size={20} className="text-red-500" />
          <span className="text-sm font-semibold text-gray-700">Google</span>
        </button>
        <button className="flex items-center justify-center gap-2 border border-gray-200 py-3 rounded-xl hover:bg-gray-50 transition-all">
          <Github size={20} className="text-gray-900" />
          <span className="text-sm font-semibold text-gray-700">GitHub</span>
        </button>
      </div>

      <p className="text-center text-gray-500 text-sm mt-auto pb-4">
        Already have an account?{' '}
        <button onClick={onNavigateLogin} className="text-emerald-600 font-bold">
          Sign In
        </button>
      </p>
    </div>
  );
};

export default Register;
