
import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, Github, Chrome } from 'lucide-react';

interface LoginProps {
  onLogin: (email: string) => void;
  onNavigateRegister: () => void;
  showToast: (msg: string) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin, onNavigateRegister, showToast }) => {
  const [email, setEmail] = useState('traveler@algeria.com');
  const [password, setPassword] = useState('traveler123');
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      showToast("Please fill in all fields");
      return;
    }
    onLogin(email);
  };

  const handleSocialLogin = (provider: string) => {
    showToast(`Connecting to ${provider}...`);
    setTimeout(() => onLogin('traveler@algeria.com'), 1000);
  };

  return (
    <div className="p-8 h-screen flex flex-col justify-center bg-white">
      <div className="mb-8 text-center sm:text-left">
        <h2 className="text-3xl font-bold text-gray-900">Welcome Back!</h2>
        <p className="text-gray-500 mt-2">Enter your credentials to continue exploring</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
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

        <button 
          type="button"
          onClick={() => showToast("Reset link sent to email")}
          className="text-sm font-medium text-emerald-600 hover:text-emerald-700 block ml-auto"
        >
          Forgot Password?
        </button>

        <button
          type="submit"
          className="w-full bg-emerald-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-emerald-100 hover:bg-emerald-700 active:scale-[0.98] transition-all"
        >
          Sign In
        </button>
      </form>

      <div className="my-8 flex items-center gap-4">
        <div className="h-[1px] bg-gray-200 flex-1"></div>
        <span className="text-xs text-gray-400 font-medium">OR CONTINUE WITH</span>
        <div className="h-[1px] bg-gray-200 flex-1"></div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <button 
          onClick={() => handleSocialLogin('Google')}
          className="flex items-center justify-center gap-2 border border-gray-200 py-3 rounded-xl hover:bg-gray-50 active:scale-95 transition-all"
        >
          <Chrome size={20} className="text-red-500" />
          <span className="text-sm font-semibold text-gray-700">Google</span>
        </button>
        <button 
          onClick={() => handleSocialLogin('GitHub')}
          className="flex items-center justify-center gap-2 border border-gray-200 py-3 rounded-xl hover:bg-gray-50 active:scale-95 transition-all"
        >
          <Github size={20} className="text-gray-900" />
          <span className="text-sm font-semibold text-gray-700">GitHub</span>
        </button>
      </div>

      <p className="text-center text-gray-500 text-sm">
        Don't have an account?{' '}
        <button onClick={onNavigateRegister} className="text-emerald-600 font-bold hover:underline">
          Register Now
        </button>
      </p>

      <div className="mt-8 p-4 bg-emerald-50 rounded-xl border border-emerald-100">
        <p className="text-xs text-emerald-800 font-semibold mb-1 text-center">Quick Login Buttons:</p>
        <div className="flex flex-col gap-2">
          <button onClick={() => onLogin('traveler@algeria.com')} className="text-[10px] text-white bg-emerald-600 py-1.5 rounded-lg font-bold">Traveler Demo</button>
          <button onClick={() => onLogin('guide@algeria.com')} className="text-[10px] text-white bg-emerald-800 py-1.5 rounded-lg font-bold">Guide Demo</button>
        </div>
      </div>
    </div>
  );
};

export default Login;
